# Divi 5 attribute system

> Structure of a block's `<attrsJSON>`. Field catalog per module: `../schema/modules/<slug>.json`; module list: `../schema/modules-index.json`; deep refs: `./modules/<slug>.md`.

## Nesting order (top → leaf)

```
<element>.<area>.<group>.<breakpoint>.<state>  = <value>
```

1. **element** — a module element key from `module.json.attributes` (e.g. `module`, `title`, `content`, `button`, `field`, `video`, `thumbnail`, `column1`). `module` is always present.
2. **area** — one of: `innerContent`, `advanced`, `decoration`, `meta`.
3. **group** — feature group within the area (e.g. `background`, `spacing`, `layout`, `font`, `border`, `type`, `adminLabel`). Some areas (e.g. `innerContent`) may hold the breakpoint map directly with no group.
4. **breakpoint** — `desktop` | `tablet` | `phone`.
5. **state** — `value` | `hover` | `sticky`.

Every populated leaf terminates in a breakpoint → state → concrete value. Only set the paths you need; unset paths inherit defaults/presets.

## Areas

| Area | Purpose | Example groups |
|---|---|---|
| `innerContent` | The element's content payload | (direct value), `text`, `link`, `src` |
| `advanced` | Behavioral / semantic options | `type`, `html`, `link`, `elements`, `text`, `emailService` |
| `decoration` | Visual styling ("design") | `background`, `spacing`, `border`, `font`, `layout`, `boxShadow`, `sizing`, `filters`, `transform`, `animation`, `position`, `sticky`, `attributes` |
| `meta` | Editor metadata | `adminLabel` |

## Breakpoints

Keys: `desktop`, `tablet`, `phone`. `desktop` is the base; `tablet`/`phone` override at smaller widths. Set `desktop` when a value should apply everywhere.

```json
{ "decoration": { "layout": {
  "desktop": { "value": { "flexDirection": "row" } },
  "tablet":  { "value": { "flexDirection": "column" } }
} } }
```

## States

Within each breakpoint:

| State | Meaning |
|---|---|
| `value` | Normal/static value. Always used. |
| `hover` | Value applied on `:hover`. Only when the field supports hover. |
| `sticky` | Value applied in sticky mode. Only when the field supports sticky. |

```json
{ "decoration": { "background": {
  "desktop": {
    "value": { "color": "#072130" },
    "hover": { "color": "#0a2f45" }
  }
} } }
```

Support is per-field (`module.json` `features.responsive|hover|sticky`, default true unless set `false`). In `reference/modules/<slug>.md` the `States` column shows `R`/`H`/`S`. The sample export uses only `value` (no hover/sticky present), but the shape is fixed.

## Value shapes

The leaf `value` is field-specific:

- **Scalar string**: `"4_4"`, `"block"`, `"off"`, `"About Us"`, `"#FFFFFF"`.
- **HTML string** (content): `"\u003cp\u003e...\u003c/p\u003e"` (unicode-escaped in source; real HTML after parse).
- **Object** (structured group): e.g. spacing/margin, background, link, media.

Structured examples:

```json
{ "decoration": { "spacing": { "desktop": { "value": {
  "margin": { "top": "", "right": "", "bottom": "10px", "left": "", "syncVertical": "off", "syncHorizontal": "off" }
} } } } }
```

```json
{ "video": { "innerContent": { "desktop": { "value": {
  "src": "https://www.youtube.com/watch?v=FkQuawiGWUw", "id": 0
} } } } }
```

Empty-string subvalues (`""`) are meaningful placeholders ("unset"); Divi emits them inside structured objects like `margin`/`padding`.

## `module` element core paths

| Path | Value | Notes |
|---|---|---|
| `module.meta.adminLabel.desktop.value` | string | Editor label. Optional. |
| `module.advanced.type.desktop.value` | `"4_4"`, `"1_2"`, `"1_3"`, ... | Column width fraction (columns only). |
| `module.advanced.html.desktop.value` | `{ "elementType": "a" }` | Rendered tag override. |
| `module.decoration.layout.desktop.value` | `{ "display": "block" }` | Display/flex layout. |
| `module.decoration.background.desktop.value` | `{ "color": "...", "gradient": {...}, "enableColor": "on" }` | Background group. |

## Content elements (examples by module)

| Module | Content path | Value |
|---|---|---|
| `divi/heading` | `title.innerContent.desktop.value` | plain text string |
| `divi/text` | `content.innerContent.desktop.value` | HTML string |
| `divi/button` | `button.innerContent.desktop.value` | `{ "text": "...", "id": 0 }` |
| `divi/video` | `video.innerContent.desktop.value` | `{ "src": "...", "id": 0 }` |
| `divi/video` | `thumbnail.innerContent.desktop.value` | `{ "src","id","width","height","srcset","sizes" }` |

## Custom HTML attributes group

`decoration.attributes` holds arbitrary HTML attributes as an array:

```json
{ "decoration": { "attributes": { "desktop": { "value": { "attributes": [
  { "id": "6a5bc7af5db6c", "name": "class", "value": "et_pb_text_align_left", "adminLabel": "CSS Class", "targetElement": "" }
] } } } } }
```

## Value tokens (variables / dynamic)

A value string may be a Divi token instead of a literal. Format:

```
$variable({<json>})$
```

Color example (references a `global_colors` gcid):

```
$variable({"type":"color","value":{"name":"gcid-2352d280-fe84-43b1-a71e-f400c35a526a","settings":{}}})$
```

- The token's inner `"` are `\u0022`-escaped in the raw block source so the token survives inside the attrs JSON; after parse they are literal `"`.
- Used anywhere a color/value is accepted, e.g. `module.decoration.background.desktop.value.color`.
- See `05-presets-and-global-colors.md` for the token grammar and gcid resolution.

## Defaults

- Each module ships `module-default-render-attributes.json` and `module-default-printed-style-attributes.json` (surfaced as `defaults.render` / `defaults.printedStyle` in `../schema/modules/<slug>.json`).
- Unspecified attrs fall back to: block preset → module default → built-in. Only emit attrs that differ from the desired preset/default.

## Caveats

- Element keys are module-specific; read `../schema/modules/<slug>.json` `elements` + `fields` before generating.
- Do not invent breakpoints/states beyond `desktop|tablet|phone` × `value|hover|sticky`.
- Structured `value` objects must match the group schema (e.g. `margin` needs its sync flags) — copy shapes from deep module refs (`./modules/<slug>.md`) / `../schema/modules/<slug>.json` `defaults`.
- `id: 0` in media/link values means "no attachment"; a positive int references a WP attachment (mirror it in top-level `images` when embedding).
