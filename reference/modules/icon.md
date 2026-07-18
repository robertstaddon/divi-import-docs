# Icon (`divi/icon`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_icon`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `icon`, `iconLink`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `icon.innerContent` | Icon | divi/icon-picker | RHS |
| `icon.innerContent` |  | divi/link |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background` — `divi/background`
- `module.decoration.border`
- `module.decoration.boxShadow`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.layout`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.position`
- `module.decoration.scroll`
- `module.decoration.sizing`
- `module.decoration.spacing`
- `module.decoration.sticky`
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `module.meta.meta`
- `icon.innerContent.groupType`
- `icon.innerContent.groups`
- `icon.advanced.color`
- `icon.advanced.size`
- `icon.advanced.align`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Icon"
          }
        }
      }
    },
    "icon": {
      "innerContent": {
        "desktop": {
          "value": {
            "unicode": "&#x21;",
            "type": "divi",
            "weight": "400",
            "target": "off"
          }
        }
      },
      "advanced": {
        "color": {
          "desktop": {
            "value": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$"
          }
        },
        "size": {
          "desktop": {
            "value": "96px"
          }
        },
        "align": {
          "desktop": {
            "value": "center"
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "alignSelf": "center"
            }
          }
        }
      }
    }
  }
}
```
