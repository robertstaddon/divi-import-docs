# Accordion (`divi/accordion`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_accordion`
- Category: `module`
- Parent: `none`
- Children: `divi/accordion-item`
- Elements: `module`, `title`, `closedToggleIcon`, `content`, `openToggle`, `closedToggle`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `closedToggle.decoration.background.color` | Closed Toggle Background Color | divi/color-picker | RHS |
| `closedToggle.decoration.font` |  | divi/font |  |
| `closedToggleIcon.decoration.icon` |  | divi/icon |  |
| `openToggle.decoration.background.color` | Open Toggle Background Color | divi/color-picker | RHS |
| `openToggle.decoration.font.font.color` | Open Title Text Color | divi/color-picker | RHS |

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
- `module.decoration.layout`
- `module.decoration.border`
- `module.decoration.boxShadow`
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
- `title.decoration.font`
- `closedToggleIcon.decoration.icon`
- `content.decoration.bodyFont`
- `openToggle.decoration.background`
- `openToggle.decoration.font`
- `closedToggle.decoration.background`
- `closedToggle.decoration.font`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Accordion"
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
                "headingLevel": "h5"
              }
            }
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
        "layout": {
          "desktop": {
            "value": {
              "flexDirection": "column",
              "rowGap": "10px"
            }
          }
        },
        "border": {
          "desktop": {
            "value": {
              "styles": {
                "all": {
                  "width": "1px"
                }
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
