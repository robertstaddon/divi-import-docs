# Accordion Item (`divi/accordion-item`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_accordion_item`
- Category: `child-module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `closedToggleIcon`, `openToggle`, `closedToggle`, `content`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `closedToggle.decoration.background.color` | Closed Toggle Background Color | divi/color-picker | RH |
| `closedToggle.decoration.font` |  | divi/font |  |
| `closedToggle.decoration.font.font.color` | Closed Title Text Color | divi/color-picker | RH |
| `closedToggleIcon.decoration.icon` | Closed Icon | divi/icon-picker | RHS |
| `closedToggleIcon.decoration.icon` |  | divi/icon |  |
| `content.innerContent` | Body | divi/richtext | RH |
| `openToggle.decoration.background.color` | Open Toggle Background Color | divi/color-picker | RH |
| `openToggle.decoration.font.font.color` | Open Title Text Color | divi/color-picker | RH |
| `title.innerContent` | Title | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.border`
- `module.decoration.boxShadow`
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
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`
- `closedToggleIcon.decoration.icon`
- `openToggle.decoration.background`
- `openToggle.decoration.font`
- `closedToggle.decoration.background`
- `closedToggle.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "open": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "closedToggleIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "useSize": "off"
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
                "size": "16px",
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "closedToggle": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "16px",
                "letterSpacing": "0px",
                "lineHeight": "1.7em"
              }
            }
          }
        }
      }
    },
    "closedToggleIcon": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "16px",
                "lineHeight": "1em"
              }
            }
          }
        },
        "icon": {
          "desktop": {
            "value": {
              "size": "16px"
            }
          }
        }
      }
    }
  }
}
```
