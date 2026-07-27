# Divi 5 block-content format

> The value of each `data.<id>` entry. Gutenberg-style HTML comment blocks. Parser reference: `scripts/validate.js` (`parseBlocks`).

## Delimiters

Each block is a WordPress block comment.

- Open (container): `<!-- wp:divi/<name> <attrsJSON> -->`
- Close (container): `<!-- /wp:divi/<name> -->`
- Self-closing (leaf): `<!-- wp:divi/<name> <attrsJSON> /--> `

Rules:
- Namespace is always `divi/`. Block name regex: `divi/[a-z0-9-]+`.
- `<attrsJSON>` is a single JSON object; omitted when there are no attrs (rare for real modules).
- Self-closing form ends with space + `/-->`. The `/` MUST be after the attrs JSON: `... } /-->`.
- Leaf vs container is determined by whether the block **contains children**, not solely by module type. A module that supports children but has none is emitted self-closing (e.g. `divi/signup` with no fields → `/-->`).
- Between blocks Divi emits `\r\n` (CRLF) whitespace; whitespace between blocks is insignificant.

## Placeholder wrapper

Every `data` entry is wrapped by exactly one `divi/placeholder` container, first block in the string, closed last.

```
<!-- wp:divi/placeholder -->
  ...top-level sections...
<!-- /wp:divi/placeholder -->
```

Invariants:
- `divi/placeholder` is **paired** (open + close), NOT self-closing, and carries no attrs.
- Exactly one placeholder per entry; it MUST be the first block (`PLACEHOLDER` error otherwise).
- Its parent is the document root (`null`).

## Structural blocks (always paired)

`divi/placeholder`, `divi/section`, `divi/row`, `divi/row-inner`, `divi/column`, `divi/column-inner`, `divi/group` MUST use paired delimiters even when empty (`STRUCTURE_SELF_CLOSING` error if self-closed).

## Nesting invariants

| Block | Required parent |
|---|---|
| `divi/placeholder` | document root (`null`) |
| `divi/section` | `divi/placeholder` |
| `divi/row` | `divi/section` |
| `divi/column` | `divi/row` |
| `divi/row-inner` | `divi/column` or `divi/group` |
| `divi/column-inner` | `divi/row-inner` |
| fullwidth-module (`category":"fullwidth-module"`) | `divi/section` |
| child-module (has `parentName`) | its declared `parentName` |
| leaf/regular module | `divi/column`, `divi/column-inner`, or `divi/group` |

- Closing tags MUST match the innermost open block (`BLOCK_CLOSE_MISMATCH`).
- Every opened container MUST be closed (`BLOCK_UNCLOSED`).
- Standard tree: `placeholder > section > row > column > module`.

## Attribute JSON payload

The `<attrsJSON>` object per block. Common top-level keys:

| Key | Type | Notes |
|---|---|---|
| `module` | object | Element attrs for the module's `module` element (see `03-attribute-system.md`). |
| `<elementName>` | object | Per-element attr trees (e.g. `title`, `content`, `button`, `field`, `video`, `thumbnail`). Element names come from the module's `module.json` `attributes` keys. |
| `builderVersion` | string | e.g. `"5.0.0-public-beta.1"`. Include on every real block (absent → `NO_BUILDER_VERSION` warning). |
| `modulePreset` | array\|string | Preset reference. Canonically an array (see below). |
| `locked` | object | Optional. Responsive lock flag. |

### `builderVersion`

Per-block string. Values vary within one export. Placeholder has none.

### `modulePreset`

- Canonical: array of one preset reference: `["default"]` or `["<presetId>"]`.
- `"default"` (literal keyword) = use the module type's default preset.
- `"<presetId>"` = a key in `presets.module["divi/<name>"].items` OR the group `default` id. See `05-presets-and-global-colors.md`.
- Observed variant: a **bare string** `"6a2b29aa999de"` (not array) is emitted by Divi for a block whose preset equals the group default id. `validate.js` accepts both native forms. Prefer the array form when generating.
- Absent → `NO_MODULE_PRESET` warning; emit `["default"]` unless deliberately omitted.

### `locked` (optional)

Responsive-state boolean-ish flag; omit when not locking.

```json
{ "locked": { "desktop": { "value": "off" } } }
```

## Escaping inside `<attrsJSON>`

The attrs JSON lives inside an HTML comment, and the whole `data` value is itself a JSON string, so two escaping layers apply.

- HTML in content values is stored with markup as unicode escapes so it does not break the comment/JSON: `<p>` → `\u003cp\u003e`, `</p>` → `\u003c/p\u003e`, `&` → `\u0026`.
- After JSON-parsing the attrs, `content.innerContent.desktop.value` is real HTML: `<p>...</p>`.
- Forward slashes are frequently written `\/` in the raw file (`https:\/\/`, `divi\/section`); both are valid JSON for `/`.
- Color/variable tokens embed their own JSON; inner quotes are unicode-escaped `\u0022` so the token survives inside the attrs JSON. See `03`/`05`.

Example (raw, as it appears in the `data` string — note double escaping):

```
<!-- wp:divi\/text {\"content\":{\"innerContent\":{\"desktop\":{\"value\":\"\\u003cp\\u003eHello \\u0026 welcome\\u003c\/p\\u003e\"}}},\"builderVersion\":\"5.0.0-public-beta.1\",\"modulePreset\":[\"default\"]} \/-->
```

After the outer `data`-string JSON parse, one block is:

```
<!-- wp:divi/text {"content":{"innerContent":{"desktop":{"value":"\u003cp\u003eHello \u0026 welcome\u003c/p\u003e"}}},"builderVersion":"5.0.0-public-beta.1","modulePreset":["default"]} /-->
```

After parsing that block's attrs JSON, `content.innerContent.desktop.value` === `<p>Hello & welcome</p>`.

## Full leaf-block examples

Heading (self-closing leaf):

```json
{
  "module": { "decoration": { "spacing": { "desktop": { "value": { "margin": { "bottom": "10px" } } } } } },
  "title": {
    "decoration": { "font": { "font": { "desktop": { "value": { "color": "#FFFFFF" } } } } },
    "innerContent": { "desktop": { "value": "About Us" } }
  },
  "builderVersion": "5.0.0-public-beta.1",
  "modulePreset": ["5cc275b2-b54a-44e7-a32c-abf79622799f"]
}
```

Button (self-closing leaf):

```json
{
  "module": { "decoration": { "layout": { "desktop": { "value": { "display": "block" } } } } },
  "button": {
    "decoration": { "background": { "desktop": { "value": { "color": "#70a4bb" } } } },
    "innerContent": { "desktop": { "value": { "text": "Donate Now", "id": 0 } } }
  },
  "builderVersion": "5.0.0-public-beta.1",
  "modulePreset": ["fd900b14-7333-4b65-bbdc-198354697477"]
}
```

Section (paired container) open tag attrs:

```json
{
  "module": {
    "decoration": {
      "background": { "desktop": { "value": { "color": "#072130" } } },
      "layout": { "desktop": { "value": { "display": "block" } } }
    },
    "meta": { "adminLabel": { "desktop": { "value": "Header & Video" } } }
  },
  "builderVersion": "5.0.0-public-alpha.23",
  "modulePreset": ["5ca0172d-92d0-465d-bd0d-1f5afa9d3ac6"],
  "locked": { "desktop": { "value": "off" } }
}
```

## Caveats

- Column type lives at `module.advanced.type.desktop.value` (e.g. `"4_4"`), required for layout.
- `adminLabel` (`module.meta.adminLabel...`) is optional display metadata.
- Do not self-close structural blocks; do not pair a childless leaf.
- Preserve exact block name casing (lowercase); parser lowercases but generate correctly.
