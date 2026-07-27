# 06 — HTML/CSS → Divi 5 Import Pipeline (agent runbook)

> Audience: an AI agent, not humans. Deterministic procedure to convert a target web page (DOM + computed CSS + assets) into the closest **native Divi 5** JSON import.
> Authoritative module list: `../schema/modules-index.json`. Per-module attr paths + defaults: `../reference/modules/<slug>.md` and `../schema/modules/<slug>.json`. Validate output with `node ../scripts/validate.js <file.json>`.
> Rule of primacy: **behavioral native module (only when its runtime behavior is required) > composition of simple modules (`heading`/`text`/`image`/`button`/`icon`/`divider` in row/column/group) > safe rich HTML in `divi/text` > `divi/code` fallback**. Appearance-only composites (`blurb`, `testimonial`, `team-member`, `pricing-tables`, `cta`, `number-counter`, `icon-list`) are **not** preferred — compose primitives instead. Never emit custom CSS when a native attribute exists. Use only `divi/*` names exactly as spelled in `modules-index.json`.

---

## 0. Inputs required (fail fast if missing)

Collect per candidate page, using a real browser render (not raw HTML):

1. `DOM` — final rendered DOM tree (post-JS), each node with tag, attributes, text, `role`, and source order. Capture **verbatim** text of headings, paragraphs, and every list/`li` item — never invent or condense body copy. Verbatim includes rich HTML (`<br>`, nested `<a>`) and exact `href` / `target` / `rel`.
2. `CSS` — `getComputedStyle()` for every rendered element (desktop) **plus** re-render at tablet (`<=980px`, sample 782px) and phone (`<=767px`, sample 480px) to capture breakpoint deltas. **Must include `zoom` and `transform`** (Divi has no `zoom` control).
3. `BOX` — bounding boxes (x, y, w, h) at all three widths for layout/columns/visibility inference. Use tops/bottoms to detect **stacked bands** inside a section (header above grid vs title beside media).
4. `ASSETS` — every `<img>`/`srcset`, CSS `background-image`, `<svg>`, `<video>`/`<source>`, icon-font glyphs, fonts. Do not invent radius/border chrome the source lacks.
5. `META` — `document.title`, lang, canonical, viewport.
6. `EFFECTIVE_PX` — for every length you will emit, bake cumulative zoom/scale (resolver below). Never emit raw `font-size`/`padding`/etc. when `zoom ≠ 1`.

### Effective-px resolver (required)

`getComputedStyle(el).fontSize` returns the **specified** size; it does **not** reflect CSS `zoom`. Divi cannot apply `zoom`, so emit the post-zoom size.

```js
function cumulativeScale(el) {
  let scale = 1;
  for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
    const cs = getComputedStyle(node);
    const z = cs.zoom;
    if (z && z !== 'normal') {
      const n = parseFloat(z);
      if (!Number.isNaN(n) && n !== 1) scale *= n;
    }
    const t = cs.transform;
    if (t && t !== 'none') {
      // matrix(a,b,c,d,tx,ty) → scaleX = a; matrix3d → scaleX = m[0]
      const m = t.match(/matrix\(([^)]+)\)/);
      const m3 = t.match(/matrix3d\(([^)]+)\)/);
      if (m) {
        const a = parseFloat(m[1].split(',')[0]);
        if (!Number.isNaN(a) && a !== 1) scale *= a;
      } else if (m3) {
        const a = parseFloat(m3[1].split(',')[0]);
        if (!Number.isNaN(a) && a !== 1) scale *= a;
      }
    }
  }
  return scale;
}
function effectivePx(specifiedPx, el) {
  return Math.round(parseFloat(specifiedPx) * cumulativeScale(el)) + 'px';
}
```

Rules:
- Apply **per element**. Never assume a page-wide zoom. A stylesheet may set `h1,h2,h3 { zoom: 0.7 }` while display-styled `<p>` titles remain at zoom 1 — bake only where that element's cumulative scale ≠ 1.
- Apply to every px length on that element: font-size, line-height (when px), letter-spacing, padding, margin, gap, width/height, border-radius, border-width.
- Do **not** emit `zoom` into Divi attrs. Do **not** use `transform.scale` as a substitute for baked font sizes (it scales layout boxes incorrectly vs typography).
- `rect.width / offsetWidth` is **unreliable** for detecting zoom in Chromium; always read `computedStyle.zoom`.
- Example: heading with `font-size: 72px` and `zoom: 0.7` → emit `size: "50px"`. Sibling display `<p>` at `48px` + zoom 1 → emit `48px`.

### Source tag semantics

Map by **DOM tag**, not visual weight:
- `<h1>`–`<h6>` → `divi/heading` (including small mono "eyebrow" h2s).
- Display-sized `<p>` / `<div>` titles → `divi/text` with large font attrs. Do **not** invent a heading level for them.

### Tailwind utility interpretation

Treat class strings as high-value layout metadata (see [Tailwind CSS docs](https://tailwindcss.com/docs/installation/using-vite)):

1. Parse base utilities and breakpoint prefixes (`sm:`, `md:`, `lg:`, …) into a layout hypothesis: display (`grid`/`flex`), column counts, gaps, padding, max-width, alignment, borders, typography, responsive changes.
2. Example: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4` → 1 column at base, 2 at `sm`, 3 at `lg`, 32px column gap, 16px row gap. Prefer `divi/row` + columns when the grid is a few large regions. For many equal cells inside a column, prefer a CSS-grid `divi/group` (§4c pattern 5); use flex-wrap + per-item widths only when cell widths are irregular. Never hard-code a desktop-only grid.
3. Example: `max-w-7xl mx-auto` → row `sizing.maxWidth: "1280px"` (confirm with computed `max-width`).
4. **Never copy Tailwind class names into Divi** expecting them to style anything. Emit native Divi attrs only.
5. **Computed CSS remains authoritative.** Tailwind default breakpoints (`sm=640`, `lg=1024`) differ from Divi's model, themes customize them, and classes can be overridden. Confirm every utility-derived hypothesis with `getComputedStyle()` and boxes at desktop/tablet/phone capture widths.

### Row / content widths

Set each `divi/row` `module.decoration.sizing.desktop.value.maxWidth` from that section's measured content wrapper (`max-w-7xl`→1280, `max-w-6xl`→1152, `max-w-5xl`→1024, `max-w-4xl`→896, `max-w-3xl`→768, `max-w-2xl`→672, etc.). Nested narrower blocks (copy column, chip grid) get their own max-width via group/module sizing. Do not use one global row width for the page.

If a browser render is unavailable, downgrade fidelity target (§9) and record it in the run report. Do not guess computed values.

---

## 1. Output contract (the envelope)

Emit one JSON object. Required top-level keys (validator: `MISSING_EXPORT_KEY`):

```json
{
  "context": "et_builder",
  "data": { "<postId>": "<block-markup-string>" },
  "presets": { "module": {} },
  "global_colors": [],
  "global_variables": [],
  "page_settings_meta": null,
  "canvases": { "local": [], "global": [] },
  "images": {},
  "thumbnails": []
}
```

- `context` MUST be `"et_builder"`.
- `data.<postId>`: `postId` is any integer-like string; value is the **block-markup string** (Gutenberg comment blocks), CRLF-joined.
- Every layout begins with exactly one outer `<!-- wp:divi/placeholder -->` … `<!-- /wp:divi/placeholder -->` (validator: `PLACEHOLDER`).

### Block markup grammar
```
<!-- wp:divi/<name> {<attrsJson>} -->      // container open
...children...
<!-- /wp:divi/<name> -->                    // container close
<!-- wp:divi/<name> {<attrsJson>} /-->      // leaf (self-closing)
```
- `attrsJson` MUST be valid JSON (validator: `BLOCK_ATTRS_JSON`). Escape `/` as `\/`, `&` as `\u0026`, and encode all HTML entities as `\uXXXX` inside string values (match real exports).
- Every non-`placeholder` block SHOULD include `"builderVersion"` (string matching the installed/exported build) and `"modulePreset"` (preset ID string or array; use `["default"]` unless bound to a preset). Missing → warnings `NO_BUILDER_VERSION` / `NO_MODULE_PRESET`.
- Structural blocks MUST be paired, never self-closing (validator: `STRUCTURE_SELF_CLOSING`).

---

## 2. Attribute value shape (single source of truth)

Every styleable value lives at:

```
<element>.<area>.<group>.<breakpoint>.<state>[.<prop>]
```

- `<element>`: `module` for the module itself; other elements per that module's `elements` list (e.g. `content`, `title`, `image`, `button`, `imageIcon`).
- `<area>`: `advanced` | `decoration` | `innerContent` | `meta`.
- `<group>`: the group key (e.g. `background`, `spacing`, `border`, `font`, `sizing`, `layout`, `attributes`). Valid groups per module = "Group paths" in `reference/modules/<slug>.md`.
- `<breakpoint>`: `desktop` | `tablet` | `phone`.
- `<state>`: `value` (base) | `hover` | `sticky`. Only add `hover`/`sticky` where the field's States column includes `H`/`S`.

Example (section bg + text body + tablet override):
```json
{"module":{"decoration":{"background":{"desktop":{"value":{"color":"#072130"}}}}}}
{"content":{"innerContent":{"desktop":{"value":"<p>…</p>"},"tablet":{"value":"<p>…</p>"}}}}
```
Rules:
- Only emit `desktop` when a value exists; add `tablet`/`phone` **only** when they differ from the inherited value (§6).
- Never invent group/prop keys. If a computed CSS declaration has no matching native group for the chosen module, escalate per §8.

---

## 3. Structural mapping (DOM → Divi skeleton)

Divi enforces a fixed hierarchy (validator `INVALID_NESTING`):

```
divi/placeholder
└─ divi/section            (parent: placeholder)     — full-width bands
   └─ divi/row             (parent: section)          — max-width content wrapper
      └─ divi/column       (parent: row)              — flex column, type e.g. "4_4","1_2","1_3"
         └─ <content modules>
   └─ <fullwidth-module>   (parent: section, only if section is fullwidth)
```
Inner nesting: `divi/row-inner` (parent `divi/column`/`divi/group`) → `divi/column-inner` (parent `divi/row-inner`). `divi/group` groups modules inside a column.

Deterministic segmentation:
1. **Section** = each top-level full-bleed horizontal band (a direct child of `<body>`/`<main>` whose box spans ~100% viewport width, or a semantic `<section>`/`<header>`/`<footer>`). One visual band = one `divi/section`.
2. **Row** = each distinct **visual band** inside that section — not only a single max-width wrapper. Common pattern: a centered header stack (`max-w-*` + `mx-auto` + `text-center`) **then** a content grid/flex → **two** `divi/row`s. If the band has no constrained wrapper, synthesize one `divi/row` at `4_4`. Geometry rule: when a title/eyebrow block's bottom sits above the media/content grid's top and the title is full-bleed or centered, it is its own row — do **not** fold it into a column of the grid below.
3. **Column** = the row's flex/grid children. Map to Divi column ratios from box widths at desktop:
   - Sum children widths; snap each to nearest of `4_4`(100), `1_2`(50), `1_3`(33.3), `2_3`(66.6), `1_4`(25), `3_4`(75), `1_5`,`2_5`,`3_5`,`4_5`, `1_6`. Column type → `module.advanced.type.desktop.value`.
   - >6 columns or non-snappable → use nested `divi/row-inner`/`divi/column-inner`, or a `divi/group`.
4. **Modules** = leaf content inside a column (§4). Prefer **side-by-side** when *that band* is two columns (e.g. copy+CTAs | image) — one `divi/row` with two `divi/column`s — over stacking that band's halves as full-width rows. Side-by-side applies to the side-by-side band only; a stacked header above it stays a separate preceding row.
5. **Layout-container precedence (row/column first):** for section-level grid/flex arrangements, use `divi/row` + `divi/column` first. Introduce `divi/group` only when the cluster lives *inside* a column (button pairs, chip grids, logo strips) or when row/column structure cannot express it. Never wrap a whole row's worth of columns in a group. Heuristic: few large regions → columns; many small repeating items or clusters within a column → group.
6. **Inline clusters** (two+ buttons, icon+label pairs sitting on one line *inside* a column): wrap in `divi/group` with `module.decoration.layout.desktop.value.flexDirection: "row"` (and gap as needed). Do not invent extra columns for button pairs.

Set each container's own background/spacing/border from the corresponding wrapper element's computed CSS (§5). Do not duplicate a wrapper's padding onto both the section and row—assign to whichever element actually owns it in the DOM.

---

## 4. HTML pattern → native module selection (decision table)

Evaluate top-to-bottom; first match wins. Names are exact `divi/*`.

### 4a. Behavior classification

| Class | Modules | Rule |
|---|---|---|
| **Behavioral** — justified; use when the source needs that runtime | `contact-form`(+`contact-field`), `signup`, `accordion`/`toggle`/`tabs`, `slider`/`carousel`/`slide`, `video`/`audio`, `menu`/`fullwidth-menu`, `map`(+`map-pin`), `gallery` (lightbox), `countdown-timer`, `lottie`, `search`, `login`, `blog`/`shop`/woo modules, `code` | Pick the composite; primitives cannot submit forms, toggle panels, slide, embed media, etc. |
| **Appearance-only** — compose by default | `blurb`, `testimonial`, `team-member`, `pricing-tables`(+`pricing-table`), `cta`, `number-counter`, `icon-list`(+`icon-list-item`) | Prefer `heading`/`text`/`image`/`button`/`icon`/`divider` in row/column/group. Use the composite only if it matches with zero styling friction *and* decomposition would not improve fidelity. |

### 4b. Pattern → module

| DOM pattern (rendered) | Module |
|---|---|
| `<h1>`–`<h6>` standalone heading (incl. small mono eyebrows) | `divi/heading` (`headingLevel` from tag; **per-element** effective/post-zoom `font.size`) |
| Display-sized `<p>` that looks like a title | `divi/text` with large weight/size — **not** `divi/heading` |
| Rich body copy: `<p>`, lists, mixed inline formatting | `divi/text` (`content.innerContent`) — copy **verbatim** from DOM (preserve `<br>`, nested `<a href>` / `target` / `rel`; do not flatten multi-block copy or rewrite URLs) |
| Section-level grid/flex of few large regions (cards, hero halves) | `divi/row` + `divi/column` ratios; confirm with computed CSS |
| Centered eyebrow + display title **above** a two-column body\|media grid | Header `row` (`4_4`, centered constrained group) **then** content `row` (`1_2` \| `1_2`). Never put the title in the left column beside the image |
| Many small repeating items inside a column (chips, logos, feature lines) | `divi/group` flex-wrap + per-breakpoint item widths (Tailwind `grid-cols-*` → widths); not 12+ columns |
| `<ul>`/`<ol>` of plain feature lines (no card chrome) | Responsive bordered `divi/text` grid in a group (or `icon-list` only if icons are real) — one item per source `<li>`; **do not** collapse into fewer invented blurbs |
| Two+ sibling CTAs on one line inside a column | `divi/group` (`layout.flexDirection: "row"`) wrapping `divi/button` modules |
| Side-by-side hero (copy/CTAs \| media) | One `divi/row` with two columns (`1_2`/`1_2`) for **that band** only; a stacked section header above stays a separate preceding row |
| `<a>`/`<button>` styled as a single CTA button | `divi/button` — padding under `module.decoration.spacing` (see §5 control metrics) |
| `<blockquote>` / pull quote with accent border | `divi/text` with `border.styles.left` + left padding; keep in-blockquote attribution in the same module |
| Definition list / key-value spec table (`grid-cols-2`) | Two `1_2` columns; per-row flex paragraphs (mono uppercase key + bold value) |
| `<img>` standalone (not decorative bg) | `divi/image` |
| Icon/image + title + paragraph "feature card" cluster | Column (or group inside column) of `image` + `heading` + `text` (+ optional `button`). `divi/blurb` only if zero styling friction |
| Icon + label + sub-label card (checkmark / icon chrome is real) | Prefer **source inline SVG** → `divi/svg` + `divi/text` in a bordered flex `group` (bake `stroke`/`fill` colors; `currentColor` will not resolve like on the source page). Avoids Font Awesome / ETmodules icon-font Dynamic Assets. Reserve FA `divi/blurb` (`imageIcon` with `useIcon: "on"`, `icon: { unicode, type: "fa", weight }`) only when the source itself uses FA chrome **and** Dynamic Icons / FA load is acceptable |
| Title + body + CTA promotional block | Compose `heading` + `text` + `button` in column/group. Skip `divi/cta` unless its fixed chrome matches exactly |
| Multiple `<img>` in a grid/lightbox set | `divi/gallery` when lightbox/behavior is needed; else row/columns or group of `divi/image` |
| `<ul>` of icon+label lines | Prefer composed `icon`/`image` + `text` (or bordered text grid). `divi/icon-list` only when list semantics + icons match with no friction |
| Single icon/glyph, decorative | `divi/icon` |
| Inline/standalone `<svg>` graphic | `divi/svg` |
| `<video>`/YouTube/Vimeo embed | `divi/video` |
| Horizontal rule / visual separator | `divi/divider` |
| Accordion (headers toggling panels) | `divi/accordion` + `divi/accordion-item` |
| Single collapsible panel | `divi/toggle` |
| Tabbed panels | `divi/tabs` + `divi/tab` |
| Carousel/slideshow of full slides | `divi/slider` + `divi/slide` (fullwidth band → `divi/fullwidth-slider`) |
| Pricing plan cards | Bordered `1_3` (or similar) columns: `heading`/`text` (title) + large price `text` + body `text` + optional `button`. Skip `divi/pricing-tables` unless feature-list chrome is required |
| Testimonial/quote w/ author | Follow source DOM order. Typical: eyebrow + heading + bordered quote `text` (attribution inside if source puts it in `<blockquote>`) + long-form body + bottom author row (`group`: photo + credentials). Skip `divi/testimonial` unless its markup matches |
| Team/person card (photo+name+role) | Row of columns; each column: `image` + `heading` + `text` (role with mono/`capitalization`/`letterSpacing` when source uses them). Skip `divi/team-member` unless social networks behavior is needed |
| Animated number / stat | Static `divi/text` or `divi/heading` by default. `divi/number-counter` / `circle-counter` / `counters` only when count-up animation is wanted |
| Countdown to a date | `divi/countdown-timer` |
| Social profile icon row | `divi/social-media-follow` + `divi/social-media-follow-network` |
| `<form>` contact/lead | `divi/contact-form` + `divi/contact-field` |
| Newsletter/email opt-in | `divi/signup` |
| Primary site nav bar | `divi/menu` (fullwidth band → `divi/fullwidth-menu`) |
| Post loop / blog grid | `divi/blog` |
| Google map w/ pins | `divi/map` + `divi/map-pin` |
| Lottie/JSON animation | `divi/lottie` |
| Hero band: bg + heading + subhead + buttons | Compose in section/row/columns. `divi/fullwidth-header` only when its fixed structure matches |
| Full-bleed banner image | `divi/fullwidth-image` |

Fullwidth variants (`divi/fullwidth-*`) are children of `divi/section` **directly** (no row/column) and only when the band is edge-to-edge. Confirm each chosen module + its element/group names against `reference/modules/<slug>.md` before emitting.

### 4c. Composition patterns (row-first)

Heuristic: **few large regions → columns; many small repeating items or clusters within a column → group.** Groups nest (`group` in `group`); validator accepts `group` in `column` / `column-inner` / `group`.

**1. Row/column grid** — default for top-level section grids (e.g. 3 benefit cards as `1_3` columns):

```json
{"module":{"decoration":{"layout":{"desktop":{"value":{"display":"flex","columnGap":"32px","alignItems":"stretch"}}},"sizing":{"desktop":{"value":{"width":"100%","maxWidth":"1280px"}}}}}}
```
Row children: N × `divi/column` with `module.advanced.type.desktop.value` = `"1_3"` (etc.). Put card chrome (bg, pad, border) on each column or on leaf modules inside — not on a wrapping group around the columns.

**2. Inline cluster inside a column** — button pairs, icon+label on one line:

```json
{"module":{"decoration":{"layout":{"desktop":{"value":{"display":"flex","flexDirection":"row","columnGap":"16px","rowGap":"16px","alignItems":"center","flexWrap":"wrap","justifyContent":"flex-start"}}}}}}
```
Children: leaf `divi/button` (or other) modules. Parent must be `column`/`column-inner`/`group`.

**3. Wrapped responsive flex grid inside a column** — irregular item widths, or mixed breakpoints that don't map cleanly to equal columns (e.g. feature lines with borders where each item sets its own width):

```json
{"module":{"decoration":{"layout":{"desktop":{"value":{"display":"flex","flexDirection":"row","flexWrap":"wrap","columnGap":"32px","rowGap":"16px","alignItems":"stretch"}}},"sizing":{"desktop":{"value":{"width":"100%","maxWidth":"1024px","alignment":"center"}}}}}}
```
Each child module sets responsive widths, e.g. `sizing`: desktop `calc(33.333% - 22px)`, tablet `calc(50% - 16px)`, phone `100%`. Prefer this over inventing 12+ Divi columns. For **uniform** equal-column Tailwind grids, prefer pattern 5 (CSS-grid group).

**4. Constrained stack** — narrow copy block inside a wide row (no need if a dedicated column already owns the width):

```json
{"module":{"decoration":{"layout":{"desktop":{"value":{"display":"flex","flexDirection":"column","rowGap":"16px","alignItems":"stretch"}}},"sizing":{"desktop":{"value":{"width":"100%","maxWidth":"768px","alignment":"center"}}}}}}
```

**Required:** any module/group with `maxWidth` narrower than its container that is centered in the source (`mx-auto` / `margin-inline: auto`) MUST emit `sizing.alignment: "center"`. Divi does **not** auto-center constrained blocks; omitting alignment leaves them left-aligned.

**5. CSS-grid group** — preferred for uniform Tailwind `grid-cols-N` / `md:grid-cols-N` equal-column grids (logo strips, photo grids). Observed in Divi 5.9 exports:

```json
{
  "module": {
    "decoration": {
      "layout": {
        "desktop": {"value": {"display": "grid", "gridColumnWidths": "equal", "gridColumnCount": "4", "columnGap": "24px", "rowGap": "24px"}},
        "phone": {"value": {"display": "grid", "gridColumnWidths": "equal", "gridColumnCount": "2", "columnGap": "16px", "rowGap": "16px"}}
      },
      "sizing": {"desktop": {"value": {"width": "100%", "maxWidth": "1280px", "alignment": "center"}}}
    },
    "advanced": {
      "flexColumnStructure": {
        "desktop": {"value": "css-grid-grids_6"},
        "phone": {"value": "css-grid-grids_4"}
      }
    }
  }
}
```

`flexColumnStructure` tokens observed: `css-grid-grids_6` with `gridColumnCount: "4"`; `css-grid-grids_10` with count `"8"`; phone 4-col uses `css-grid-grids_6`. Pattern: token suffix ≈ count + 2. Prefer CSS-grid over flex-wrap + per-item widths when every cell is equal width.

Plain vertical stacks of modules inside a column need **no** group — emit the modules as direct column children.

Selection tie-breakers:
- **Compose primitives** for appearance-only patterns. Pick a composite only when its runtime behavior is needed (see §4a).
- If a composite's fixed markup fights the source design, **decompose** into simple modules even if a composite exists.
- **Row/columns before groups** for section-level arrangement. Groups only wrap clusters *inside* a column (or many-small-item grids where per-item columns are impractical).
- **Multi-band before side-by-side:** if boxes show a full-width/centered header above a two-column grid, emit two rows. Folding the header into the left column is a structural fidelity failure.
- If a cluster is ambiguous, prefer the composition whose leaf modules you can style independently to match the source.
- **Never invent or paraphrase** body/list copy. If the DOM has 12 list items, emit 12 items. Summarizing into fewer modules is a fidelity failure.
- **Verbatim = words + markup + links:** preserve `<br>` / paragraph structure and exact `href`/`target`/`rel`. Do not invent radius, borders, or padding the source lacks.

---

## 5. Computed CSS → Divi attribute mapping

For the chosen element, translate computed CSS to the module's native groups. Only map declarations that visibly affect rendering; drop browser defaults and values equal to the module default (see the module's "Default attributes").

| Computed CSS | Divi group.prop (under `<element>.decoration.<bp>.value`) |
|---|---|
| `background-color` | `background.color` |
| `background-image: linear/radial-gradient(...)` | `background.gradient` (`stops`, `type`, `enabled:"on"`) |
| `background-image: url(...)` | `background.image` (`url`,`size`,`position`,`repeat`,`blend`) — register asset (§7) |
| `color` (text) | text group: `module.advanced.text.text.<bp>.value.color` (or element `font.font…color`) |
| `font-family/size/weight/style/line-height/letter-spacing/text-align/text-transform/text-decoration` | `<textElement>.decoration.font.font.<bp>.value.{family,size,weight,style,lineHeight,letterSpacing,textAlign,capitalization,…}` — map CSS `text-transform: uppercase` → `capitalization: "uppercase"` |
| `padding-*` | `spacing.padding.{top,right,bottom,left}` (units preserved) |
| `border-left` accent (blockquote) | `border.styles.left.{width,color,style}` (per-side; do not force `styles.all`) |
| `margin-*` | `spacing.margin.{…}` |
| `border-width/style/color/radius` | `border.styles.all.{width,style,color}` and `border.radius` |
| `box-shadow` | `boxShadow` (`horizontal`,`vertical`,`blur`,`spread`,`color`,`position`) |
| `width/max-width/min-height/height` | `sizing.{width,maxWidth,minHeight,height}` |
| `margin-inline: auto` / centered constrained block (`mx-auto`) | `sizing.alignment: "left"\|"center"\|"right"` (required when `maxWidth` is set and source is centered) |
| `display/flex-direction/justify-content/align-items/gap` | `layout.{display,flexDirection,justifyContent,alignItems,columnGap,rowGap}` |
| `display: grid` + equal columns (`grid-cols-N`) | `layout.display: "grid"`, `gridColumnWidths: "equal"`, `gridColumnCount`, plus `module.advanced.flexColumnStructure` (§4c pattern 5) |
| `opacity` | `filters.opacity` |
| `filter: blur/brightness/…` | `filters.{blur,brightness,contrast,…}` |
| `transform: translate/scale/rotate/skew` | `transform.{translate,scale,rotate,skew,origin}` |
| `position/top/left/z-index` | `position.{mode,offset}` and `zIndex` |
| `overflow-x/y` | `overflow.{x,y}` |
| `object-fit/object-position` (img) | `image.decoration.fit.{objectFit,objectPosition}` |
| `transition-*` | `transition.{duration,delay,speedCurve}` |

Mapping rules:
- **Zoom/scale first:** before mapping any px length, multiply by `cumulativeScale(el)` from §0. Example: `font-size:72px` + `zoom:0.7` → emit `font.size: "50px"`. Never map CSS `zoom` to a Divi attribute.
- **Control metrics:** for `divi/button` (and similar controls), capture `font-size`, `padding`, and `letter-spacing` from the **computed style of the actual `<a>`/`<button>` element** (e.g. Tailwind `text-xs` → `12px`, `tracking-widest` → `1.2px`, `px-7 py-4` → `28px`/`16px`). Never infer button type scale from surrounding heading/body text.
- **Button spacing path (critical):** for standalone `divi/button`, put padding under `module.decoration.spacing.desktop.value.padding`. Native Divi 5.9 button presets do this. Putting spacing under `button.decoration.spacing` is ignored — the rendered control falls back to Divi's default `0.3em 1em`. Keep font / background / border on `button.decoration`. For `divi/contact-form` submit, use `button.decoration.spacing` (button is a nested element; schema exposes that path).
- **Label / mono uppercase:** roles, eyebrows, and definition-list keys often use `font-mono` + `uppercase` + wide tracking. Emit `family` (e.g. `"JetBrains Mono"`), `capitalization: "uppercase"`, and the computed `letterSpacing`. Do not leave them as sentence-case Inter body text.
- **Blockquote composition:** map `<blockquote class="border-l-4 …">` to a single `divi/text` with `border.styles.left` + matching left padding (no gray box unless source has one). If `<footer>` attribution is inside the blockquote, keep it in the same module so the accent line spans both. Author photo + full credentials that appear *after* the long-form body stay at the bottom (flex `group` with border-top) — do not invent a photo block under the quote.
- **Definition-list / spec tables:** when source is `grid md:grid-cols-2`, emit a two-column row (`1_2`/`1_2`) with per-row flex key/value paragraphs (mono uppercase key, bold right-aligned value, `padding: 16px 0`, border-bottom). Do not flatten into one full-width bold/float column.
- **Image sizing path:** native Divi 5.9 exports often place constrained image `maxWidth` at `module.advanced.sizing` (alongside `module.advanced.align`). `module.decoration.sizing` also appears for logos; prefer `advanced.sizing` for primary/constrained product images to match exports.
- Colors: emit as authored hex/rgba unless promoted to a global color (§ presets/global colors in step below → use `$variable(...)$`).
- Preserve original units (`px`,`%`,`em`,`rem`,`vw`). Do not convert (except baking zoom into the numeric px value).
- If a paint comes from a CSS class the site relies on, you MAY additionally preserve the class via `module.decoration.attributes.<bp>.value.attributes:[{"id":"<11hex>","name":"class","value":"<class>","adminLabel":"CSS Class","targetElement":""}]` — but native attrs remain the primary carrier of the style.

---

## 6. Responsive inference (desktop / tablet / phone)

1. Author base values from the **desktop** render into `desktop.value`.
2. Diff the tablet render (≈782px) against desktop; for each element+prop that changed, write `tablet.value` with only the changed props.
3. Diff phone (≈480px) against the effective tablet value; write `phone.value` for remaining deltas.
4. Divi inherits desktop→tablet→phone, so **omit** any breakpoint whose computed value equals the inherited one. Never write identical triplets.
5. Visibility: if an element is `display:none` at a breakpoint, set `module.decoration.disabledOn.<bp>.value` accordingly instead of deleting the module.
6. Column reflow (row becomes single-column stack on phone) is Divi's default; only override `column.advanced.type` per breakpoint if the source keeps a multi-column layout on smaller widths.
7. Text realignment/size changes are common—capture `font.size`, `textAlign`, and `spacing` deltas per breakpoint; these carry most of the responsive fidelity.

---

## 7. Assets & image strategy

For each referenced asset, register it and reference it natively.

1. **`<img>` / `srcset`**: pick the highest-resolution intrinsic source (or the one matching the rendered box). Add to `images[<sourceUrl>] = {"encoded":"<base64 without data: prefix>","url":"<sourceUrl>","id":<int>}`. Reference from the module's image field value (`image` element `innerContent` `src`/`url`), also setting `alt` and, if wrapped in `<a>`, the link target.
2. **CSS `background-image: url(...)`**: register the same way; reference via `<element>.decoration.background.<bp>.value.image.url`.
3. **`<svg>` inline**: prefer `divi/svg` (embed markup) or `imageIcon`/icon fields; if it is a logo, keep as image.
4. **Icon fonts / known glyph sets**: map to Divi icon fields (`divi/icon-picker` value) when the glyph is identifiable; otherwise fall back to `divi/svg` with the extracted path.
5. **`<video>`**: set `video.decoration`/`innerContent` source URLs; do not base64 videos—reference by URL. YouTube/Vimeo → the embed URL.
6. **Fonts**: map `font-family` to the Divi font name if it is a known Google/system font; otherwise keep the family string and note that custom `@font-face` files must be uploaded to the site separately (record in run report; do not fabricate).
7. Reuse one `images` entry per unique source URL; keep `id` unique and stable within the document.
8. If an asset URL is unreachable, keep the `url` reference without `encoded` and flag it; never emit a broken/placeholder base64 blob.

---

## 8. Global colors, presets & typography

**Global colors** (`global_colors`): build a frequency map of colors used ≥2 times across the page (brand palette). For each, create `["gcid-<uuid>", {"color":"<hex|rgba>","status":"active","label":""}]`. Replace those literal color values in attrs with:
```
"$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-<uuid>\",\"settings\":{}}})$"
```
Decision: promote a color to global only if it recurs or is clearly brand (primary/secondary/bg/text). One-off colors stay literal. This maximizes editability without over-tokenizing.

**Presets** (`presets.module`): when the same module type repeats with an identical style signature (e.g. all H2s share font/color/spacing), create one preset:
```
presets.module["divi/<slug>"] = {
  "default": "<presetId>",
  "items": { "<uuid>": { "id":"<uuid>","moduleName":"divi/<slug>","name":"<label>",
    "attrs":{…}, "styleAttrs":{…}, "renderAttrs":{…} } }
}
```
Bind instances via the block's `"modulePreset":["<uuid>"]` and keep only per-instance overrides (content, unique deltas) inline. Decision: create a preset when a style signature repeats ≥3× or is the page's dominant style; otherwise keep styles inline with `"modulePreset":["default"]`. Do not over-generate presets for singletons.

**Typography**: derive a small type scale from the distinct heading/body computed styles. Apply via the text element's `font` group (family, size, weight, lineHeight, letterSpacing, color, textAlign). Promote the base body font + heading font into presets/global styling when consistent site-wide. Keep responsive font deltas per §6.

---

## 9. Interactions & unsupported-feature fallback policy

Order of preference, always native-first:

1. **Native attribute** — hover states (`hover`), sticky (`sticky`), `divi/*` transitions, scroll effects, filters, transforms, animation group. Use these for hover color/scale, fade/slide entrance, sticky headers, parallax backgrounds, etc.
2. **Native composite module** — if a JS widget maps to a native module (slider, accordion, tabs, counter, countdown), use it and discard the source JS.
3. **Safe rich HTML in `divi/text`** — only for markup that Divi text can carry when no better semantic module fits.
4. **`divi/code`** — only when behavior/markup cannot be reproduced natively (custom embeds, third-party scripts, bespoke interactive widgets). Place the minimal required HTML/JS here.
4. **Raw HTML in `divi/text`** — last resort for static markup fragments that have no cleaner native representation and need no scripts.

Never emit custom `<style>`/inline CSS to recreate something a native group already supports. If a source interaction is purely decorative and unsupported (e.g. exotic scroll-jacking), drop it and record the omission rather than forcing brittle code. Log every step-3/step-4/`divi/code` fallback in the run report with the reason.

---

## 10. Fidelity prioritization (when you must trade off)

Spend effort in this order; sacrifice lower items first when perfect parity is impossible:

1. **Content & structure** — all text, images, links (exact URLs), and reading order present, correctly nested (section/row/column). Multi-band sections keep stacked rows. Never lose or rewrite content.
2. **Layout** — column ratios, spacing, alignment, and responsive stacking.
3. **Typography** — font family/size/weight/line-height/color per breakpoint.
4. **Color & background** — backgrounds, gradients, brand palette via global colors.
5. **Borders/shadows/radius/sizing** — box treatment (only when present on source).
6. **Interactions/animation** — hover, transitions, entrance effects.
7. **Pixel-exact micro-details** — sub-pixel offsets, non-brand one-off tweaks.

Prefer native fidelity (editable in the builder) over visual pixel-perfection that requires code. A slightly simpler native result beats a brittle code-heavy clone.

---

## 11. Final validation loop (repeat until clean)

1. **Schema/name check**: every emitted `divi/*` name exists in `../schema/modules-index.json`; every attr `<element>.<area>.<group>` exists in that module's `reference/modules/<slug>.md` group paths. Fix unknowns.
2. **Structural validator**: run `node ../scripts/validate.js <out.json>`. Resolve all `errors` (BLOCK_*, INVALID_NESTING, PLACEHOLDER, CONTEXT, DATA_*). Reduce `warnings` (`NO_BUILDER_VERSION`, `NO_MODULE_PRESET`, `UNKNOWN_MODULE`) to zero where legitimate.
3. **JSON integrity**: each block's `attrsJson` parses; entities escaped; single outer `divi/placeholder`; structural blocks paired.
4. **Asset integrity**: every referenced image URL has an `images` entry (or a flagged reason); no orphan `images` entries.
5. **Reference parity check**: mentally (or via screenshot diff if a render is available) compare output structure against §10 priorities at all three breakpoints. For each mismatch above the current fidelity floor, patch the responsible attr and re-run from step 1.
6. **Convergence**: stop when validator reports `valid:true`, zero unknown modules, and no priority-1–4 discrepancies remain. Emit the final JSON plus a short run report: modules used, presets/global colors created, assets registered, and every fallback/omission with its reason.
