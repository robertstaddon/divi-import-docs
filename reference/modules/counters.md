# Bar Counters (`divi/counters`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_counters`
- Category: `module`
- Parent: `none`
- Children: `divi/counter`
- Elements: `module`, `barCounter`, `title`, `barProgress`, `children`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `barProgress.advanced.usePercentages` | Show Percentage | off, on | RH |
| `children.barProgress.decoration.background.color` | Bar Background Color | divi/color-picker |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.animation`
- `module.decoration.attributes`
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
- `barCounter.decoration.background`
- `barCounter.decoration.border`
- `barCounter.decoration.boxShadow`
- `title.decoration.font`
- `barProgress.advanced.usePercentages`
- `barProgress.decoration.font`
- `children.decoration.background` — `divi/composite`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Bar Counters"
          }
        }
      },
      "advanced": {
        "html": {
          "desktop": {
            "value": {
              "elementType": "ul"
            }
          }
        },
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "light"
              }
            }
          }
        }
      }
    },
    "barProgress": {
      "advanced": {
        "usePercentages": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "children": {
      "barProgress": {
        "decoration": {
          "background": {
            "desktop": {
              "value": {
                "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$"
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
        }
      }
    },
    "title": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "12px",
                "lineHeight": "1.7em"
              }
            }
          }
        }
      }
    },
    "barProgress": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "12px",
                "lineHeight": "1.7em"
              }
            }
          }
        }
      }
    }
  }
}
```
