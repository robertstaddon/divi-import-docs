# Divi 5 import file format

> Evidence: Divi 5 export `Test Page.json` (builder 5.0.0-public-beta.1 / 5.3) + `includes/builder-5` source. Machine schema: `../schema/top-level.schema.json`. Parser/invariants mirror `scripts/validate.js`.

## Root

- JSON root MUST be an object (not array).
- Encoding: UTF-8. Non-ASCII inside block-content strings is `\uXXXX`-escaped (see `02-block-format.md`).
- Path separators in URLs/values are `/`; in the raw file JSON `/` is often written `\/` (both parse to `/`).

## Top-level keys (exact set observed)

| Key | Type | Required | Notes |
|---|---|---|---|
| `context` | string | yes | MUST equal `"et_builder"` for Visual Builder import. |
| `data` | object | yes | Keyed by arbitrary layout/post ID string; value = block-content string. |
| `presets` | object | yes | `{ "module": { "<blockName>": <presetGroup> } }`. See `05-presets-and-global-colors.md`. |
| `global_colors` | array | yes | Array of `[id, {color,status,label}]` pairs. |
| `global_variables` | array | yes | Empty `[]` in sample. |
| `page_settings_meta` | object\|null | yes | `null` in sample. |
| `canvases` | object | yes | `{ "local": [], "global": [] }` in sample. |
| `images` | object | yes | Keyed by source URL → base64 payload. May be `{}`. |
| `thumbnails` | array | yes | Empty `[]` in sample. |

All nine keys are present in real exports. Import tolerates missing optional keys (validator emits `MISSING_EXPORT_KEY` warning, not error), but emit all nine for fidelity.

## `context`

```json
{ "context": "et_builder" }
```

Invariant: any other value blocks Visual Builder import (`CONTEXT` error).

## `data`

- Object. Each key is an arbitrary ID string (the source post/layout ID, e.g. `"75"`). Do NOT assume it is `"1"` or sequential.
- Each value is a **block-content string** (Gutenberg comment markup). See `02-block-format.md`.
- One export may contain multiple entries (multiple layouts); each entry is parsed independently.
- Legacy tolerance: a value may also be `{ "post_content": "<string>" }`; real exports use the bare string.

Invariants per entry:
- MUST contain exactly one outer `divi/placeholder` block, and it MUST be the first block.
- MUST contain ≥1 Divi block (`NO_BLOCKS` otherwise).

```json
{
  "context": "et_builder",
  "data": {
    "75": "<!-- wp:divi/placeholder --><!-- wp:divi/section {\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} -->...<!-- /wp:divi/section --><!-- /wp:divi/placeholder -->"
  }
}
```

## `presets`

Shape (full detail in `05-presets-and-global-colors.md`):

```json
{
  "presets": {
    "module": {
      "divi/section": {
        "default": "6a2b29aa999de",
        "items": {
          "5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6": {
            "id": "5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6",
            "moduleName": "divi/section",
            "name": "Dark Background",
            "attrs": {},
            "styleAttrs": {},
            "renderAttrs": {},
            "version": "5.0.0-public-beta.1",
            "type": "module",
            "created": 1781213610,
            "updated": 1781213610
          }
        }
      }
    }
  }
}
```

Invariant: `presets` MUST be an object (never array). `module` is the observed sub-key; a parallel `group` sub-key (same collection shape) is also allowed by the schema.

## `global_colors`

Array of 2-tuples `[gcid, definition]`:

```json
{
  "global_colors": [
    ["gcid-2352d280-fe84-43b1-a71e-f400c35a526a", { "color": "#072130", "status": "active", "label": "" }],
    ["gcid-688c464a-d6f2-4296-b592-395352c71c79", { "color": "rgba(255,255,255,0.04)", "status": "active", "label": "" }]
  ]
}
```

- `gcid` referenced by color-variable tokens in attributes (see `03-attribute-system.md`, `05-presets-and-global-colors.md`).
- `color`: hex or `rgba()`. `status`: `"active"`. `label`: string (often `""`).
- MUST be an array (`GLOBAL_COLORS_TYPE` error otherwise).

## `global_variables`

Array. Empty `[]` in sample. Holds site-defined non-color variables when present.

## `page_settings_meta`

`null` when no page-level settings; otherwise an object (may hold e.g. `{ "_et_pb_custom_css": ["..."] }`). Import tolerates `null`.

## `canvases`

```json
{ "canvases": { "local": [], "global": [] } }
```

Both empty in sample. `local`/`global` may each be an array OR an object. Carries saved canvas/library layout references.

## `images`

Object keyed by absolute source URL. Each value:

```json
{
  "images": {
    "https://example.com/wp-content/uploads/2026/07/pic.jpg": {
      "encoded": "/9j/4AAQSkZJRgABAQAAAQABAAD...",
      "url": "https://example.com/wp-content/uploads/2026/07/pic.jpg",
      "id": 78
    }
  }
}
```

| Field | Type | Notes |
|---|---|---|
| `encoded` | string | Base64 of the raw image bytes (JPEG in sample). No data-URI prefix. |
| `url` | string | Original source URL (== the key). |
| `id` | number | Source attachment ID. `0` when unknown. |

- On import Divi re-uploads `encoded` to the destination media library and rewrites references.
- Key MUST be the URL; `images` MUST be an object (`IMAGES_TYPE` error otherwise). May be `{}` when a layout uses no images.

## `thumbnails`

Empty `[]` in sample; may be an array OR object. Holds layout preview thumbnails when present.

## Minimal valid document

```json
{
  "context": "et_builder",
  "data": {
    "1": "<!-- wp:divi/placeholder --><!-- wp:divi/section {\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} --><!-- wp:divi/row {\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} --><!-- wp:divi/column {\"module\":{\"advanced\":{\"type\":{\"desktop\":{\"value\":\"4_4\"}}}},\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} --><!-- wp:divi/text {\"content\":{\"innerContent\":{\"desktop\":{\"value\":\"\\u003cp\\u003eHello\\u003c/p\\u003e\"}}},\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} /--><!-- /wp:divi/column --><!-- /wp:divi/row --><!-- /wp:divi/section --><!-- /wp:divi/placeholder -->"
  },
  "presets": { "module": {} },
  "global_colors": [],
  "global_variables": [],
  "page_settings_meta": null,
  "canvases": { "local": [], "global": [] },
  "images": {},
  "thumbnails": []
}
```

## Caveats

- `data` keys are arbitrary; never hardcode.
- Mixed `builderVersion` values appear across blocks in one export (e.g. `5.0.0-public-alpha.23`, `5.0.0-public-beta.1`, `5.3`); do not assume uniformity.
- `presets.<group>.default` may reference a preset id NOT present in `items` (built-in default lives server-side). See `05`.
