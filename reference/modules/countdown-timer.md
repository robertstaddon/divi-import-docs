# Countdown Timer (`divi/countdown-timer`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_countdown_timer`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `content`, `number`, `separator`, `label`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `content.advanced.dateTime` | Date | divi/timepicker |  |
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
- `content.advanced.dateTime`
- `number.decoration.font`
- `separator.decoration.font`
- `label.decoration.font`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Countdown Timer"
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
                "headingLevel": "h4"
              }
            }
          }
        }
      }
    },
    "content": {
      "advanced": {
        "dateTime": {
          "desktop": {
            "value": "2020-03-23 01:30"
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
                "size": "22px",
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "number": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "54px",
                "lineHeight": "54px",
                "weight": "400"
              }
            }
          }
        }
      }
    },
    "separator": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "54px",
                "lineHeight": "54px",
                "weight": "400"
              }
            }
          }
        }
      }
    },
    "label": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "14px",
                "lineHeight": "25px",
                "weight": "400"
              }
            }
          }
        }
      }
    }
  }
}
```
