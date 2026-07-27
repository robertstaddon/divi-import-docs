# Gold-standard native export observations

Source: `gold-standard-export.json`, copied without modification from a Divi 5 Visual Builder portability export. Treat observed forms as accepted even when they differ from generated examples.

## Envelope

```text
context                "et_builder"
data                   object; key "75"; value is one block-content string
presets                object; presets.module has 6 module types
global_colors          6 [gcid, definition] tuples
global_variables       []
page_settings_meta     null
canvases               {"local":[],"global":[]}
images                 2 URL-keyed base64 image records
thumbnails             []
```

## Block inventory

```text
divi/placeholder   1
divi/section       4
divi/row           5
divi/column       10
divi/heading       5
divi/text         13
divi/video         1
divi/blurb         3
divi/image         2
divi/button        3
divi/signup        1
total             48
```

Container blocks (`placeholder`, `section`, `row`, `column`) use paired delimiters. Leaf modules use `... /-->`.

## Exact observed forms

- Outer delimiter: `<!-- wp:divi/placeholder -->...<!-- /wp:divi/placeholder -->`.
- Block attrs include `builderVersion`, usually `modulePreset`, and sometimes `locked`.
- `modulePreset` has **both accepted forms** in this export:
  - Array: `["5ca0172d-..."]` or `["default"]`.
  - String: `"6a2b29aa999de"`.
- `page_settings_meta` may be `null`, not only an object.
- Canvas collections may be arrays when empty.
- Rich HTML in attrs uses comment-safe Unicode escapes: `\u003cp\u003e...\u003c/p\u003e`.
- Ampersands and quotes may be escaped as `\u0026` and `\u0022`.
- Column layout is at `module.advanced.type.desktop.value`, e.g. `"4_4"`.
- Heading content is at `title.innerContent.desktop.value`.
- Text HTML is at `content.innerContent.desktop.value`.
- Button content is an object at `button.innerContent.desktop.value`, e.g. `{text,id,...}`.
- Image data is at `image.innerContent.desktop.value` and can contain `src`, attachment `id`, dimensions, `srcset`, and `sizes`.
- `divi/video` may include a top-level `thumbnail` element even when it is absent from that module's generated `module.json` attribute list. Prefer native-export evidence over incomplete catalogs for such cases.
- Custom HTML attributes/CSS classes are records at `module.decoration.attributes.desktop.value.attributes`.
- A global color reference is a string token, not a JSON object:

```text
$variable({"type":"color","value":{"name":"gcid-...","settings":{}}})$
```

Inside serialized block JSON the token's quotes can appear as `\u0022`.

## Preset record

`presets.module["divi/section"]` contains:

```json
{
  "default": "6a2b29aa999de",
  "items": {
    "<uuid>": {
      "id": "<uuid>",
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
```

Do not assume `default` references an item exported in the same collection; the native sample's default ID and custom item ID differ.

## Image record

Each `images` key is the original absolute URL:

```json
{
  "encoded": "<raw base64>",
  "url": "https://origin.example/wp-content/uploads/image.jpg",
  "id": 79
}
```

The importer creates Media Library attachments from `encoded` via `media_handle_sideload`, then rewrites matching source URLs in `data` to the new attachment URLs. De-dupes by comparing decoded bytes to existing attachments.

**Critical:** remote-URL-only modules with `images: {}` import as hot-links. Divi does **not** download those URLs into the Media Library. To get library uploads, every referenced image URL must have a matching `{encoded,url,id}` record. Use `node scripts/embed-images.js <file.json>` after generation.
