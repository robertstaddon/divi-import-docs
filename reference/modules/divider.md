# Divider (`divi/divider`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_divider`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `divider`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `divider.advanced.line.color` | Line Color | divi/color-picker | RHS |
| `divider.advanced.line.position` | Line Position | top, center, bottom | RH |
| `divider.advanced.line.show` | Show Divider | divi/toggle | RH |
| `divider.advanced.line.style` | Line Style | solid, dashed, dotted, double, groove, ridge, inset, outset, none |  |
| `divider.advanced.line.weight` | Divider Weight | divi/range | RH |

## Group paths

- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.border`
- `module.decoration.boxShadow`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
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
- `divider.advanced.line`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Divider"
          }
        }
      }
    },
    "divider": {
      "advanced": {
        "line": {
          "desktop": {
            "value": {
              "show": "on",
              "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
              "style": "solid",
              "position": "top",
              "weight": "1px"
            }
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "decoration": {
        "position": {
          "desktop": {
            "value": {
              "mode": "relative",
              "offset": {
                "horizontal": "0px",
                "vertical": "0px"
              },
              "origin": {
                "relative": "top left"
              }
            }
          }
        }
      }
    }
  }
}
```
