# Number Counter (`divi/number-counter`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_number_counter`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `number`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| — | No explicit fields | — | — |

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
- `number.innerContent.groupType`
- `number.innerContent.item` — `divi/text`
- `number.advanced.enablePercentSign`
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
            "value": "Number Counter"
          }
        }
      },
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "light",
                "orientation": "center"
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
                "headingLevel": "h3"
              }
            }
          }
        }
      }
    },
    "number": {
      "innerContent": {
        "desktop": {
          "value": "0"
        }
      },
      "advanced": {
        "enablePercentSign": {
          "desktop": {
            "value": "on"
          }
        }
      },
      "decoration": {
        "font": {
          "font": {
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
        "layout": {
          "desktop": {
            "value": {
              "flexDirection": "column",
              "rowGap": "20px"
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
                "letterSpacing": "0px",
                "lineStyle": "solid",
                "weight": "400",
                "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
                "size": "72px",
                "lineHeight": "72px"
              }
            }
          }
        }
      }
    }
  }
}
```
