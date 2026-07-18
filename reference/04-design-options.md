# Design Options (shared `decoration` groups)

> Compact lookup. **Source of truth: [`../schema/decoration-groups.json`](../schema/decoration-groups.json)** — it has exact fields, types, examples, CSS mapping, source paths, and uncertainty flags. This page only orients you.

Every Divi 5 module reuses the same shared design option groups under each element's `decoration` area. Per-module coverage (which groups/fields a module actually renders) lives in `../schema/modules/<slug>.json`.

## Attribute path + wrapper

```
<element>.decoration.<group>[.<subAttr>].<breakpoint>.<state> = <value>
```

- `<element>`: element slug (`module`, `title`, `content`, …). `module` is the outer wrapper on every module.
- `<breakpoint>`: `desktop` (base, required) → `tablet` → `phone` (cascading overrides).
- `<state>`: `value` (normal, always used), `hover`, `sticky` (siblings under a breakpoint). `sticky` needs `decoration.sticky` enabled.
- Wrapper sits on the innermost node. Simple groups: `module.decoration.spacing.desktop.value`. The composite `font` group wraps each sub-attr: `title.decoration.font.font.desktop.value`.

```json
{ "module": { "decoration": { "spacing": {
  "desktop": { "value": { "padding": { "top": "20px", "bottom": "20px" } } },
  "tablet":  { "value": { "padding": { "top": "10px" } } }
} } } }
```

Value encodings: booleans are `"on"`/`"off"`; lengths are unit strings (`"10px"`, `"50%"`); colors are hex/rgba/hsla or Divi global-variable tokens.

## Group index

| Group | Canonical path | Value (top-level keys) | Consumed as |
|---|---|---|---|
| spacing | `module.decoration.spacing` | `margin`, `padding` (`{top,right,bottom,left}`) | CSS |
| background | `module.decoration.background` | `color`, `gradient`, `image`, `video`, `pattern`, `mask` | CSS + HTML + script |
| font | `<el>.decoration.font` | sub-attrs: `font`, `textEffects`, `textShadow`, `list`, `border` | CSS (+html for headingLevel) |
| textShadow | `<el>.decoration.font.textShadow` | `style` preset, `horizontal`, `vertical`, `blur`, `color` | CSS (part of font) |
| border | `module.decoration.border` | `radius` (4 corners), `styles` (`all`/sides → `width`/`color`/`style`) | CSS |
| boxShadow | `module.decoration.boxShadow` | `style` preset, `horizontal`, `vertical`, `blur`, `spread`, `color`, `position` | CSS |
| sizing | `module.decoration.sizing` | `width`, `maxWidth`, `height`, `minHeight`, `maxHeight`, `alignment`, `aspectRatio`, flex/grid keys | CSS |
| layout | `module.decoration.layout` | `display`, `flex*`, `justifyContent`, `alignItems`, gaps, `grid*` | CSS |
| position | `module.decoration.position` | `mode`, `origin`, `offset` (`{vertical,horizontal}`) | CSS |
| zIndex | `module.decoration.zIndex` | scalar (bare string number) | CSS |
| transform | `module.decoration.transform` | `scale`, `translate`, `rotate`, `skew` (`{x,y[,z]}`), `origin` | CSS |
| filters | `module.decoration.filters` | `hueRotate`, `saturate`, `brightness`, `contrast`, `invert`, `sepia`, `opacity`, `blur`, `blendMode` | CSS |
| animation | `module.decoration.animation` | `style`, `direction`, `duration`, `delay`, `intensity`, `startingOpacity`, `speedCurve`, `repeat` | script |
| overflow | `module.decoration.overflow` | `x`, `y` (`visible`/`scroll`/`hidden`/`auto`) | CSS |
| order | `module.decoration.order` | `order` (int) | CSS |
| scroll | `module.decoration.scroll` | `verticalMotion`, `horizontalMotion`, `fade`, `scaling`, `rotating`, `blur` (each `{enable,…}`) | script |
| sticky | `module.decoration.sticky` | `position`, `offset`, `limit`, `transition` | script |
| transition | `module.decoration.transition` | `duration`, `delay`, `speedCurve` | CSS |
| disabledOn | `module.decoration.disabledOn` | scalar `"on"`/`"off"` **per breakpoint** | CSS/HTML |
| attributes | `module.decoration.attributes` | `attributes: [{name,value,targetElement}]` | HTML |

`background` sub-objects: `gradient{enabled,type,direction,directionRadial,stops[{color,position}],repeat,length,overlaysImage}`, `image{url,size,position,repeat,blend,parallax{enabled,method},…}`, `video{mp4,webm,…}`, `pattern{style,enabled,color,…}`, `mask{style,enabled,color,…}`. See JSON for full shapes.

## Notes / uncertainty

- Two groups store a **bare scalar** (no inner key): `zIndex` (`…zIndex.desktop.value = "10"`) and `disabledOn` (`…disabledOn.phone.value = "on"`).
- `textShadow` has **no standalone group** — it is a sub-attr of `font`.
- Not every module exposes every group/field — check the per-module schema.
- Fields whose exact enum/shape is unconfirmed are marked `"uncertain": true` in the JSON; verify against a real exported `module.json` before depending on precise strings.
