# Section (`divi/section`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_section`
- Category: `structure`
- Parent: `none`
- Children: `divi/row`
- Elements: `module`, `column1`, `column2`, `column3`, `innerSizing`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `column1.decoration.background` |  | divi/background |  |
| `column1.decoration.spacing` |  | divi/spacing |  |
| `column2.decoration.background` |  | divi/background |  |
| `column2.decoration.spacing` |  | divi/spacing |  |
| `column3.decoration.background` |  | divi/background |  |
| `column3.decoration.spacing` |  | divi/spacing |  |
| `module.advanced.innerShadow` | Show Inner Shadow | divi/toggle |  |
| `module.decoration.layout` |  | divi/layout |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.loop`
- `module.advanced.link`
- `module.advanced.innerShadow`
- `module.advanced.dividers` — `divi/dividers`
- `module.advanced.gutter`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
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
- `column1.decoration.background`
- `column1.decoration.spacing`
- `column2.decoration.background`
- `column2.decoration.spacing`
- `column3.decoration.background`
- `column3.decoration.spacing`
- `innerSizing.decoration.sizing`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "innerShadow": {
          "desktop": {
            "value": "off"
          }
        }
      },
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Section"
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "flexDirection": "column",
              "alignItems": "center"
            }
          }
        },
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
        },
        "zIndex": {
          "desktop": {
            "value": "auto"
          }
        }
      }
    },
    "innerSizing": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "width": "auto",
              "maxWidth": "1080px"
            }
          }
        }
      }
    }
  }
}
```
