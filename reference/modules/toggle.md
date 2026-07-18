# Toggle (`divi/toggle`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_toggle`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `openToggleIcon`, `closedToggleIcon`, `title`, `closedTitle`, `content`, `openToggle`, `closedToggle`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `closedToggleIcon.decoration.icon` | Closed Icon | divi/icon |  |
| `content.innerContent` | Content | divi/richtext | RH |
| `module.advanced.open` | State | off, on | S |
| `openToggle.decoration.background.color` | Open Toggle Background Color | divi/color-picker | RH |
| `openToggle.decoration.font.font.color` | Open Title Text Color | divi/color-picker | RH |
| `openToggleIcon.decoration.icon` | Open Icon | divi/icon |  |
| `title.decoration.font` | Title | divi/font |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.advanced.open`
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
- `openToggleIcon.decoration.icon`
- `closedToggleIcon.decoration.icon`
- `title.decoration.font`
- `closedTitle.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont`
- `openToggle.decoration.background`
- `openToggle.decoration.font`
- `closedToggle.decoration.background`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Toggle"
          }
        }
      },
      "advanced": {
        "open": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "openToggleIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "useSize": "off"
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
              "origin": {
                "relative": "top left"
              }
            }
          }
        }
      }
    },
    "openToggleIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "size": "16px"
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
              "size": "16px"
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
    },
    "closedTitle": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "16px",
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
