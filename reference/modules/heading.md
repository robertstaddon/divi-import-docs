# Heading (`divi/heading`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_heading`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `title.innerContent` | Heading | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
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
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Heading"
          }
        }
      }
    },
    "title": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "headingLevel": "h1"
              }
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
        "layout": {
          "desktop": {
            "value": {
              "flexDirection": "column"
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
        }
      }
    },
    "title": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    }
  }
}
```
