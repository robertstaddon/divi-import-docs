# Circle Counter (`divi/circle-counter`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_circle_counter`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `circle`, `title`, `number`, `contentContainer`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `circle.advanced.background.color` | Circle Background Color | divi/color-picker | RHS |
| `circle.advanced.background.opacity` | Circle Background Opacity | divi/range |  |
| `circle.advanced.color` | Circle Color | divi/color-picker | RHS |
| `number.advanced.percentSign` | Percent Sign | off, on | RH |
| `number.innerContent` | Number | divi/text | RHS |
| `title.innerContent` | Title | divi/text | RHS |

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
- `circle.advanced.circle` — `divi/composite`
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`
- `number.innerContent.groupType`
- `number.innerContent.item` — `divi/text`
- `number.advanced.percentSign`
- `number.decoration.font`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Circle Counter"
          }
        }
      },
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "orientation": "center",
                "color": "light"
              }
            }
          }
        }
      },
      "decoration": {
        "spacing": {
          "desktop": {
            "value": {
              "margin": {
                "top": "0px",
                "right": "auto",
                "bottom": "30px",
                "left": "auto"
              }
            }
          }
        }
      }
    },
    "circle": {
      "advanced": {
        "color": {
          "desktop": {
            "value": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$"
          }
        },
        "background": {
          "desktop": {
            "value": {
              "color": "",
              "opacity": "0.1"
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
                "headingLevel": "h3"
              }
            }
          }
        }
      }
    },
    "number": {
      "advanced": {
        "percentSign": {
          "desktop": {
            "value": "on"
          }
        }
      },
      "innerContent": {
        "desktop": {
          "value": "0"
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
        "sizing": {
          "desktop": {
            "value": {
              "maxWidth": "225px"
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
        },
        "spacing": {
          "desktop": {
            "value": {
              "margin": {
                "top": "0px",
                "right": "auto",
                "bottom": "30px",
                "left": "auto"
              }
            }
          }
        }
      }
    },
    "circle": {
      "advanced": {
        "background": {
          "desktop": {
            "value": {
              "opacity": "0.1"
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
    "number": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "46px"
              }
            }
          }
        }
      }
    }
  }
}
```
