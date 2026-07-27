# Divi 5 presets and global colors

> `presets`, `global_colors`, `global_variables` top-level keys, and the `$variable(...)$` token. Machine schema: `../schema/top-level.schema.json`.

## `presets`

```json
{
  "presets": {
    "module": {
      "divi/section": { "default": "6a2b29aa999de", "items": { "<presetId>": { } } },
      "divi/heading": { "default": "53c6cd6c-2c66-4cf7-9a45-a7d82b845f1b", "items": { } }
    }
  }
}
```

- `presets` → optional `module` and/or `group` maps.
- Each maps `"divi/<name>"` → a **preset collection**.

### Preset collection

```json
{
  "default": "6a2b29aa999de",
  "items": {
    "5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6": { }
  }
}
```

| Field | Type | Notes |
|---|---|---|
| `default` | string | Preset id used when a block sets `modulePreset: ["default"]`. |
| `items` | object | Map of `presetId → preset item`. |

Invariant: `default` and `items` are both required. **`default` may reference an id that is NOT a key of `items`** (built-in default lives server-side and is not exported). Blocks using `["default"]` then rely on the destination site's built-in preset.

### Preset item

```json
{
  "id": "5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6",
  "moduleName": "divi/section",
  "name": "Dark Background",
  "attrs": {
    "module": { "decoration": { "background": { "desktop": { "value": {
      "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-2352d280-fe84-43b1-a71e-f400c35a526a\",\"settings\":{}}})$",
      "gradient": { "enabled": "off" },
      "enableColor": "on"
    } } } } }
  },
  "styleAttrs": { "module": { "decoration": { "background": { "desktop": { "value": {} } } } } },
  "renderAttrs": { "module": { "decoration": { "background": { "desktop": { "value": {} } } } } },
  "version": "5.0.0-public-beta.1",
  "type": "module",
  "created": 1781213610,
  "updated": 1781213610
}
```

| Field | Type | Req | Notes |
|---|---|---|---|
| `id` | string | yes | Equals its key in `items`. UUID or short base36 id. |
| `moduleName` | string | yes | `divi/*`; matches the collection key. |
| `name` | string | yes | Human label (e.g. `"Dark Background"`). |
| `attrs` | object | yes | Attr tree (same nesting as block attrs; see `03-attribute-system.md`). |
| `styleAttrs` | object | yes | Style-only subset applied by the preset. |
| `renderAttrs` | object | yes | Render-only subset. |
| `version` | string | yes | Builder version that authored the preset. |
| `type` | string | yes | `"module"` or `"group"`. |
| `created` | integer | no | Unix epoch seconds. |
| `updated` | integer | no | Unix epoch seconds. |

### Preset id forms

- UUID v4: `5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6`.
- Short base36-ish: `6a2b29aa999de`, `9y76e387i5`.
- Both appear; treat ids as opaque strings.

### Block → preset linkage

In a block's attrs (`02-block-format.md`), `modulePreset` references a collection for that block name:

- `["default"]` → the collection `default`.
- `["<presetId>"]` → a key in `items` (or the `default` id).
- Bare string `"<presetId>"` also observed (e.g. section `"6a2b29aa999de"` = the group `default`).

Only `items` presets that are referenced/customized are exported; unreferenced built-in presets are omitted.

## `global_colors`

Array of `[gcid, definition]` tuples.

```json
{
  "global_colors": [
    ["gcid-2352d280-fe84-43b1-a71e-f400c35a526a", { "color": "#072130", "status": "active", "label": "" }],
    ["gcid-688c464a-d6f2-4296-b592-395352c71c79", { "color": "rgba(255,255,255,0.04)", "status": "active", "label": "" }],
    ["gcid-1f1b4e15-7cc6-4e13-8154-74d77a956460", { "color": "#0047ff", "status": "active", "label": "" }]
  ]
}
```

| Element | Type | Notes |
|---|---|---|
| `[0]` gcid | string | Global color id, prefix `gcid-`. Referenced by color tokens. |
| `[1].color` | string | Hex (`#RRGGBB`) or `rgba(...)`. |
| `[1].status` | string | `"active"` \| `"inactive"`. |
| `[1].label` | string | Optional display name; often `""`. |

Invariants: array (never object); each tuple exactly 2 items; gcid starts with `gcid-`.

## `global_variables`

Array. Empty `[]` in sample. Holds exported design variables (non-color) when present. Referenced by `$variable(...)$` tokens of non-color types.

## `$variable(...)$` token

A value string that resolves to a global color/variable instead of a literal.

Grammar (after JSON parse of block/preset attrs):

```
$variable(<jsonObject>)$
```

Color token payload:

```json
{ "type": "color", "value": { "name": "gcid-2352d280-fe84-43b1-a71e-f400c35a526a", "settings": {} } }
```

- `type`: `"color"` (other types resolve against `global_variables`).
- `value.name`: the `gcid` (must exist in `global_colors`) or variable name.
- `value.settings`: object, usually `{}`.

### Escaping

The token embeds its own JSON. To survive inside a block's attrs JSON (itself inside an HTML comment inside the `data` string), the token's inner `"` are written as `\u0022` in raw source.

Raw source form (as it appears in the `data` string):

```
"color":"$variable({\u0022type\u0022:\u0022color\u0022,\u0022value\u0022:{\u0022name\u0022:\u0022gcid-2352d280-fe84-43b1-a71e-f400c35a526a\u0022,\u0022settings\u0022:{}}})$"
```

After parsing the block attrs JSON, the string value is:

```
$variable({"type":"color","value":{"name":"gcid-2352d280-fe84-43b1-a71e-f400c35a526a","settings":{}}})$
```

In `presets.items[*].attrs` (already inside the file's JSON, not a comment) the same string appears with standard JSON escaping `\"`.

### Usage

Anywhere a color value is accepted, e.g.:

```json
{ "module": { "decoration": { "background": { "desktop": { "value": {
  "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-ce695d38-7b45-4ff3-bae8-e54df8b6593b\",\"settings\":{}}})$"
} } } } } }
```

## `images`

Top-level object keyed by the original absolute image URL. Required when the imported layout should create WordPress Media Library attachments.

```json
{
  "images": {
    "https://origin.example/wp-content/uploads/photo.png": {
      "encoded": "<raw base64 of file bytes>",
      "url": "https://origin.example/wp-content/uploads/photo.png",
      "id": 0
    }
  }
}
```

| Field | Type | Notes |
|---|---|---|
| map key / `url` | string | Must match the URL used in module attrs (`src`/`url`) and each other. |
| `encoded` | string | Raw base64 (no `data:` prefix). Empty/malformed entries are skipped by the importer. |
| `id` | number | Source attachment ID when known; use `0` for generated embeds. |

Import behavior (Divi `Portability::upload_images` / `replace_images_urls`):

1. Decode `encoded`, sideload via `media_handle_sideload`.
2. De-dupe against existing attachments by file content when allowed.
3. Rewrite matching URLs in `data` to the new attachment URLs.

`images: {}` with remote URLs in attrs = hot-links only; **no** Media Library upload. After generation run `node scripts/embed-images.js OUTPUT.json`.

## Caveats

- A `$variable` color token MUST reference a gcid present in `global_colors`; otherwise it resolves to nothing on import.
- `default` preset ids are frequently absent from `items` — do not assume resolvability from the export alone.
- Preset `attrs`/`styleAttrs`/`renderAttrs` follow the same attribute nesting as blocks (`03`), but the split determines what the preset overrides at edit vs render time; when authoring, mirror the same attrs into all three (or minimally into `attrs`).
- Match preset `version`/`moduleName` to the target module; mismatched `moduleName` presets are ignored.
- Image URLs without a matching non-empty `images` record stay remote; the validator warns `IMAGE_NOT_EMBEDDED`.
