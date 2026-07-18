# Call To Action (`divi/cta`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_cta`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `content`, `button`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button.innerContent` |  |  |  |
| `button.innerContent.text` | Button | divi/text | RH |
| `title.innerContent` | Title | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.layout`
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
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item`
- `content.decoration.bodyFont`
- `button.innerContent.groupType`
- `button.innerContent.groups`
- `button.decoration.background`
- `button.decoration.border`
- `button.decoration.boxShadow`
- `button.decoration.button`
- `button.decoration.font`
- `button.decoration.sizing`
- `button.decoration.spacing`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Call To Action"
          }
        }
      },
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$"
            }
          }
        }
      },
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "orientation": "center",
                "color": "dark"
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
                "headingLevel": "h2"
              }
            }
          }
        }
      }
    },
    "button": {
      "decoration": {
        "button": {
          "desktop": {
            "value": {
              "icon": {
                "enable": "on"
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
              "flexDirection": "column",
              "rowGap": "20px"
            }
          }
        },
        "spacing": {
          "desktop": {
            "value": {
              "padding": {
                "top": "40px",
                "bottom": "40px"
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
