# Pricing Table (`divi/pricing-table`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_pricing_table`
- Category: `child-module`
- Parent: `none`
- Children: none
- Elements: `module`, `currencyFrequency`, `subtitle`, `title`, `price`, `button`, `excluded`, `content`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button.innerContent` |  | divi/button-link |  |
| `button.innerContent` |  |  |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.featured`
- `module.advanced.text`
- `module.advanced.loop`
- `module.decoration.layout`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.boxShadow`
- `module.decoration.border`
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
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `currencyFrequency.innerContent.groupType`
- `currencyFrequency.innerContent.items`
- `currencyFrequency.decoration.font`
- `subtitle.innerContent.groupType`
- `subtitle.innerContent.item` — `divi/text`
- `subtitle.decoration.font`
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.background`
- `title.decoration.font`
- `price.innerContent.groupType`
- `price.innerContent.item` — `divi/text`
- `price.decoration.background`
- `price.decoration.font`
- `price.decoration.border`
- `button.innerContent.groupType`
- `button.innerContent.groups`
- `button.decoration.background`
- `button.decoration.border`
- `button.decoration.boxShadow`
- `button.decoration.button`
- `button.decoration.font`
- `button.decoration.sizing`
- `button.decoration.spacing`
- `excluded.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.advanced.bulletColor` — `divi/composite`
- `content.decoration.bodyFont`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "featured": {
          "desktop": {
            "value": "off"
          }
        }
      },
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "flexType": "12_24"
            }
          },
          "phone": {
            "value": {
              "flexType": "24_24"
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
        "border": {
          "desktop": {
            "value": {
              "styles": {
                "all": {
                  "width": "1px",
                  "color": "#bebebe",
                  "style": "solid"
                }
              }
            }
          }
        }
      }
    },
    "currencyFrequency": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "16px"
              }
            }
          }
        }
      }
    },
    "subtitle": {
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
    "price": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "80px",
                "lineHeight": "82px"
              }
            }
          }
        },
        "border": {
          "desktop": {
            "value": {
              "styles": {
                "all": {
                  "width": "0px",
                  "color": "#bebebe",
                  "style": "solid"
                },
                "bottom": {
                  "width": "1px",
                  "color": "#bebebe",
                  "style": "solid"
                }
              }
            }
          }
        }
      }
    }
  }
}
```
