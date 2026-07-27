---
name: divi-json-import-skill
description: >-
  Convert a rendered web page into Divi 5 Visual Builder portability JSON.
  Use when importing HTML/CSS into Divi 5, building et_builder layouts, or
  validating Divi portability JSON.
---

# Divi 5 page-reconstruction protocol

Use this skill to convert a rendered web page into a Divi 5 Visual Builder portability JSON. The output goal is highest visual/behavioral fidelity while preserving native Builder editability.

## Non-negotiable output contract

1. Output one valid JSON object matching `schema/top-level.schema.json`.
2. Set `context` to `"et_builder"`.
3. Put one serialized block tree in `data` under any numeric-looking string key (use `"1"`).
4. Wrap the entire tree exactly once:
   `<!-- wp:divi/placeholder -->...<!-- /wp:divi/placeholder -->`.
5. Use native `divi/*` modules present in `schema/modules-index.json`.
6. Nest ordinary content: `placeholder > section > row > column > module`.
7. Nest fullwidth modules directly under `section`.
8. Use paired block delimiters for structures/parents; use self-closing `... /-->` for leaf modules.
9. Every opening block's attributes must be valid JSON after comment-safe escaping.
10. Include `builderVersion` and `modulePreset` on every block except `placeholder` to mirror native exports. Use the version observed in the installed Divi export/source. `modulePreset` accepts a preset ID string or an array; use `["default"]` for standalone generated modules.
11. Use only attribute paths supported by that module's `schema/modules/<slug>.json`.
12. Put shared CSS/design values in the exact shapes defined by `schema/decoration-groups.json`.
13. Validate with `node scripts/validate.js OUTPUT.json`; zero errors is mandatory.
14. Import and visually compare desktop/tablet/phone. Offline validation cannot prove render fidelity.

## Required workflow

### 1. Capture the target

At minimum collect:

- Full DOM after client-side rendering, with **verbatim** text for every heading, paragraph, and list item (never invent or condense copy). Verbatim includes rich HTML structure (`<br>`, nested inline links, lists) and exact `href` / `target` / `rel` — do not retarget links to in-page anchors unless the source does.
- Computed CSS for every visually relevant element at representative desktop, tablet, and phone widths — including **`zoom` and `transform`**.
- **Effective (post-zoom) px lengths — resolve PER ELEMENT.** `getComputedStyle(el).fontSize` is the *specified* size and ignores `zoom`. Divi has no `zoom` control. Multiply every px length by that element's own cumulative `zoom`/`transform` scale (self + ancestors; see `reference/06-html-to-divi-mapping.md` §0). Do not assume a page-wide zoom factor: a site may zoom only `h1`–`h6` while display-styled `<p>` titles stay at zoom 1. Example: heading `72px` + `zoom:0.7` → `50px`; a sibling display `<p>` at `48px` + zoom 1 → keep `48px`.
- **Source tag semantics:** map by real DOM tag, not visual size. An eyebrow `<h2>` (even if small/mono) stays `divi/heading`. A large display-styled `<p>` stays `divi/text` — never promote it to a heading just because it looks like one.
- **Row / content widths:** measure each section's content container `max-width` (often Tailwind `max-w-7xl`/`6xl`/`3xl`/…) and emit that on the Divi row. Do not use one global row width for the whole page.
- **Multi-band sections:** within one visual section, capture each stacked band separately (e.g. centered eyebrow+title, then a two-column body|media grid). Record bounding boxes so a full-width / centered header whose bottom sits above the media grid is not folded into a left column of that grid.
- **Tailwind utility classes:** treat class strings as structural hypotheses (`grid`, `grid-cols-*`, `sm:`/`md:`/`lg:` breakpoints, `gap-*`, `max-w-*`, borders, padding). Translate intent into native Divi responsive attrs — never copy class names into Divi expecting them to work. Confirm with computed CSS because Tailwind breakpoints differ from Divi's and can be customized ([Tailwind docs](https://tailwindcss.com/docs/installation/using-vite)).
- Element bounding rectangles, stacking order, display/flex/grid rules, gaps, widths, min/max sizes, padding, margins, and overflow.
- Loaded fonts and exact weight/style files.
- Colors, gradients, borders, radii, shadows, opacity, transforms, filters, backgrounds.
- Image/video source URLs, intrinsic dimensions, crop behavior, focal position, responsive source sets. Do **not** invent radius/border/padding the source does not have.
- **Asset completeness:** enumerate every rendered `<img>` (and meaningful CSS `background-image`) per section, then reconcile against emitted `divi/image` modules / background attrs. Silently dropping photos (e.g. a detail grid between two other blocks) is a fidelity failure — emit each or log it as skipped with a reason.
- **Control metrics:** for buttons/CTAs, read computed `font-size`, `padding`, and `letter-spacing` from the actual control element (Tailwind `text-xs` is often `12px`, not body size).
- **Button padding path:** for standalone `divi/button`, emit padding under `module.decoration.spacing` — **not** `button.decoration.spacing` (native 5.9 presets do this; wrong path is ignored and Divi falls back to `0.3em 1em`). Font/background/border stay on `button.decoration`. Contact-form submit uses `button.decoration.spacing` (button is a nested element of the form).
- **Label typography:** capture `font-family` (mono vs sans), `text-transform`, and `letter-spacing` on roles, eyebrows, and definition-list keys. Map `text-transform: uppercase` → font value key `capitalization: "uppercase"`.
- **Blockquotes / pull quotes:** map to `divi/text` with a per-side left border (`border.styles.left`, e.g. `4px solid #D80B0B`) + left padding. Keep attribution that sits inside the source `<blockquote>` in the same bordered module so the red line spans both. Preserve source DOM order for author photo/credentials (often at the bottom after long-form body, not under the quote).
- **Definition-list / spec tables:** two-column `row` + `1_2` columns when source is `grid-cols-2`; key/value rows as styled paragraphs (mono uppercase keys, bold right-aligned values, row padding + border-bottom). Do not collapse into one full-width bold/float table.
- **Centered constrained blocks:** when source uses `mx-auto` / auto side margins with a `max-width`, record that centering intent — Divi needs `sizing.alignment: "center"`.
- Interactive states: hover, sticky, accordions, tabs, sliders, menus, forms, video controls.
- Repeated component patterns and shared design tokens.

Do not infer appearance from DOM classes alone. Prefer computed styles and rendered geometry.

### 2. Create a page model before writing blocks

Represent the target as:

```text
page
  designTokens: colors, fonts, spacing, radii, shadows
  sections[]
    type: regular | fullwidth | specialty
    geometry/background
    rows[]          ← one entry per visual band (header stack, content grid, …)
      role: header | content | footer | …
      columns[]: fraction + responsive behavior
      components[]: semantic role + content + styles + states
```

Split sections at background, full-bleed, major spacing, or semantic boundaries. Merge wrapper elements that do not affect layout or styling. **Within** a section, still emit multiple `rows[]` when the source stacks distinct bands (centered header above a two-column grid is two rows, not one).

### 3. Select native modules

Read `schema/modules-index.json`. For each component:

1. **Behavioral composites only when behavior is required** — forms, sliders, accordions/tabs/toggles, video/audio, menus, maps, gallery lightbox, countdown, lottie, search, login, blog/shop. See the behavior classification table in `reference/06-html-to-divi-mapping.md` §4a.
2. **Compose simple modules by default** for appearance-only patterns (cards, testimonials, team, pricing, stats, CTAs, feature lists): `heading` / `text` / `image` / `button` / `icon` / `divider` in columns or groups. Do **not** default to `blurb`, `testimonial`, `team-member`, `pricing-tables`, `cta`, or `number-counter`.
3. **Container precedence:** section-level grids/flex → `divi/row` + `divi/column` first. Use `divi/group` only for clusters *inside* a column (button pairs, chip/logo grids) or when many small items make per-item columns impractical. Never wrap a whole row of columns in a group. Plain vertical stacks need no group.
4. Prefer a two-column row for a **side-by-side band** (copy/CTAs | image) over stacking that band's halves as separate full-width rows. This applies only to that band — do **not** fold a full-width / centered header that sits *above* the side-by-side band into the left column.
5. For bulleted feature lists, emit one module/item per source `<li>` (bordered text grid or icon-list). Do **not** collapse a long list into fewer invented blurbs.
6. Use `divi/code` only when native composition cannot reproduce required markup/behavior. Never put an entire page in one code module.

Read `reference/06-html-to-divi-mapping.md` §4 (decision table + composition patterns). Before emitting a module, load `schema/modules/<slug>.json`; do not guess its element names or paths.

### 4. Map structure

Use these defaults:

```text
regular:   divi/section > divi/row > divi/column > leaf modules
nested:    divi/column > divi/row-inner > divi/column-inner > leaf modules
fullwidth: divi/section > divi/fullwidth-*
children:  parent module > declared child module(s)
```

Set column fraction at:

```text
module.advanced.type.desktop.value = "4_4" | "1_2" | "1_3" | "2_3" | "1_4" | "3_4" | ...
```

Confirm parent/children names in each module catalog.

### 5. Map content and styles

Attribute addressing pattern:

```text
<element>.<area>.<group>.<breakpoint>.<state>
breakpoint = desktop | tablet | phone
state      = value | hover | sticky
```

Common examples:

```text
content.innerContent.desktop.value
title.innerContent.desktop.value
module.decoration.spacing.desktop.value.padding.top
module.decoration.background.desktop.value.color
title.decoration.font.font.desktop.value.size
module.decoration.border.desktop.value.radius.topLeft
```

Use `schema/decoration-groups.json` for exact value keys. Use module catalogs for element-specific paths.

Rules:

- Emit explicit desktop values needed for fidelity.
- Emit tablet/phone only when target styles or layout differ; Divi inherits omitted values.
- Preserve CSS units (`px`, `%`, `em`, `rem`, `vw`, `vh`, `clamp(...)`) when supported by the field.
- Translate CSS grid to Divi rows/columns or module flex layout unless the target requires exact grid semantics unsupported by that module.
- Put HTML only in rich-content values, not between leaf block comments.
- Sanitize rich HTML to WordPress-allowed markup; do not include scripts in rich text. Preserve source `<br>`, paragraph breaks, and inline `<a>` markup when present — flattening multi-block copy into one run-on paragraph is a fidelity failure.
- Copy link `href` / `target` / `rel` exactly from the source. Do not rewrite PDF/external URLs to `#cta` or other in-page anchors unless the source uses that target.
- Use `module.decoration.attributes.desktop.value.attributes` for CSS IDs/classes/ARIA/data attributes when necessary.
- Keep custom CSS in `page_settings_meta._et_pb_custom_css` only for fidelity gaps that module attrs cannot express. Prefer attrs.

### 6. Handle design tokens and assets

- Repeated colors: create `global_colors` tuples and use `$variable(...)$` tokens.
- One-off colors: use literal CSS color values.
- Repeated complete module designs: use module presets only when the benefit outweighs ID/remapping complexity. Inline attrs are safer for generated one-page imports.
- **Required for Media Library import:** every image URL referenced in module attrs (or rich HTML) MUST have a matching top-level `images` record:

```json
"images": {
  "https://origin.example/path/photo.png": {
    "encoded": "<raw base64 of file bytes>",
    "url": "https://origin.example/path/photo.png",
    "id": 0
  }
}
```

- Divi's importer (`upload_images` / `replace_images_urls`) only sideloads attachments from this map. Empty `images: {}` leaves absolute URLs as hot-links and creates no Media Library items.
- Keep the same absolute URL in module attrs (`src`/`url`) as the `images` map key so rewrite can match.
- Do not invent WordPress attachment IDs. Use `id: 0` for generated embeds; source IDs only when copying from a native export with matching embedded records.
- After writing the JSON, run `node scripts/embed-images.js OUTPUT.json` to download and base64-embed all discovered image URLs. The importer de-dupes by file content and rewrites URLs to the new attachment URLs during import.
- Store all client-specific builders, reports, assets, and generated JSON under `client-projects/<client-or-project>/`. This directory is Git-ignored; never place client deliverables in public `examples/`.

Read `reference/05-presets-and-global-colors.md`.

### 7. Serialize safely

For each attrs object:

1. JSON-stringify it.
2. Apply WordPress comment-safe substitutions at minimum:
   `-- → \u002d\u002d`, `< → \u003c`, `> → \u003e`, `& → \u0026`.
3. Emit a parent:
   `<!-- wp:divi/name {ATTRS} -->CHILDREN<!-- /wp:divi/name -->`.
4. Emit a leaf:
   `<!-- wp:divi/name {ATTRS} /-->`.
5. JSON-stringify the full block string again as the `data["1"]` value. Do not hand-escape both layers.

`scripts/build-example.js` is a working serializer pattern.

### 8. Validate and iterate

Run:

```bash
node scripts/validate.js OUTPUT.json
```

Then import into the matching Divi 5 build and compare screenshots at the same viewport dimensions as the target:

1. Macro geometry: section heights, content width, columns, alignment.
2. Typography: font availability, size, weight, line height, wrapping.
3. Spacing and element dimensions.
4. Colors/backgrounds/borders/shadows.
5. Responsive stacking and visibility.
6. Hover/sticky/interactions.

Fix the largest visual delta first. Repeat until remaining differences require unsupported behavior or are below the requested tolerance.

## File routing

| Need | Load |
|---|---|
| Envelope/top-level keys | `schema/top-level.schema.json`, `reference/01-import-file-format.md` |
| Block delimiters/nesting/escaping | `reference/02-block-format.md` |
| Attr addressing/responding states | `reference/03-attribute-system.md` |
| CSS → design value shape | `schema/decoration-groups.json`, `reference/04-design-options.md` |
| Choose module | `schema/modules-index.json`, `reference/06-html-to-divi-mapping.md` |
| Exact fields for one module | `schema/modules/<slug>.json` |
| Presets/colors/images | `reference/05-presets-and-global-colors.md` |
| Native accepted edge cases | `examples/gold-standard-annotated.md` |
| Small complete output | `examples/landing-page.json` |

## Completion checklist

- [ ] JSON parses.
- [ ] `context === "et_builder"`.
- [ ] All native-export envelope keys exist.
- [ ] Exactly one outer placeholder.
- [ ] Every block name exists in module index.
- [ ] Parent/child structure is legal.
- [ ] Structural blocks are paired; leaf modules self-close.
- [ ] Every attrs payload parses independently.
- [ ] `builderVersion` and `modulePreset` are present on non-placeholder blocks.
- [ ] Every emitted attr path exists in module catalog or shared group schema.
- [ ] No unsupported CSS was silently discarded; fallback is documented/implemented.
- [ ] No CSS `zoom`/`transform` scale left unbaked — emitted px lengths are effective/post-zoom sizes, resolved per element.
- [ ] Source heading tags preserved (`h1`–`h6` → `divi/heading`); display-sized `<p>` titles stay `divi/text`.
- [ ] Row max-widths match measured section content containers (not a single global width).
- [ ] Tailwind grid/flex utilities translated to Divi responsive layout (not copied as class names).
- [ ] Composite modules used only where their behavior is required; appearance-only patterns are composed from simple modules.
- [ ] Section-level grids use row/columns; groups only wrap clusters inside a column.
- [ ] Multi-band sections use multiple Divi rows (centered header above a body|media grid is two rows — header not folded into a column).
- [ ] Uniform equal-column grids use CSS-grid groups (`display: grid` + `gridColumnCount` + `flexColumnStructure`) when appropriate.
- [ ] Constrained-width modules/groups centered in the source carry `sizing.alignment: "center"`.
- [ ] Buttons use computed control metrics (font-size / padding / letter-spacing from the real `<a>`/`<button>`).
- [ ] Standalone `divi/button` padding is under `module.decoration.spacing` (not `button.decoration.spacing`).
- [ ] Label/role/eyebrow typography captures mono family + `capitalization: "uppercase"` + letter-spacing when present on source.
- [ ] Blockquotes use per-side left border; author photo/credentials follow source DOM order.
- [ ] Definition-list / spec tables use two-column rows when source is multi-column.
- [ ] Every source `<img>` is emitted as a module (or logged as skipped with a reason).
- [ ] No invented radius/border/padding on images or cards the source does not have.
- [ ] All source list items and body copy are present verbatim (no invented/condensed text), including `<br>` breaks and inline link markup.
- [ ] Link `href` / `target` / `rel` match the source (no rewritten URLs).
- [ ] Every image URL in content has a matching non-empty `images[url].encoded` record (validator warns `IMAGE_NOT_EMBEDDED` otherwise).
- [ ] Validator returns `valid: true`.
- [ ] Imported render compared at desktop/tablet/phone.
