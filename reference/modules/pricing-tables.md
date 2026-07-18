# Pricing Tables (`divi/pricing-tables`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_pricing_tables`
- Category: `module`
- Parent: `none`
- Children: `divi/pricing-table`
- Elements: `module`, `title`, `subtitle`, `price`, `currencyFrequency`, `content`, `excluded`, `featuredTable`, `featuredTitle`, `featuredContent`, `featuredSubtitle`, `featuredPrice`, `featuredCurrencyFrequency`, `featuredExcluded`, `button`, `children`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `featuredContent.decoration.font.font.color` | Featured Body Text Color | divi/color-picker | RHS |
| `featuredCurrencyFrequency.decoration.font.font.color` | Featured Currency & Frequency Text Color | divi/color-picker | RHS |
| `featuredExcluded.decoration.font.font.color` | Featured Excluded Item Color | divi/color-picker | RHS |
| `featuredPrice.decoration.font.font.color` | Featured Price Text Color | divi/color-picker | RHS |
| `featuredSubtitle.decoration.font.font.color` | Featured Subtitle Text Color | divi/color-picker | RHS |
| `featuredTitle.decoration.font.font.color` | Featured Title Text Color | divi/color-picker | RHS |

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
- `title.decoration.background`
- `title.decoration.font`
- `subtitle.decoration.font`
- `price.decoration.background`
- `price.decoration.font`
- `price.decoration.border`
- `currencyFrequency.decoration.font`
- `content.advanced.bulletColor`
- `content.advanced.showBullet`
- `content.decoration.bodyFont`
- `excluded.decoration.font`
- `featuredTable.advanced.showDropShadow`
- `featuredTable.decoration.background`
- `featuredTitle.decoration.background`
- `featuredTitle.decoration.font`
- `featuredContent.advanced.bulletColor`
- `featuredContent.decoration.font`
- `featuredSubtitle.decoration.font`
- `featuredPrice.decoration.background`
- `featuredPrice.decoration.font`
- `featuredCurrencyFrequency.decoration.font`
- `featuredExcluded.decoration.font`
- `button.innerContent.groups`
- `button.decoration.background`
- `button.decoration.border`
- `button.decoration.boxShadow`
- `button.decoration.button` — `divi/button`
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
            "value": "Pricing Tables"
          }
        }
      }
    },
    "content": {
      "advanced": {
        "showBullet": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "featuredTable": {
      "advanced": {
        "showDropShadow": {
          "desktop": {
            "value": "on"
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
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "decoration": {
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
        },
        "layout": {
          "desktop": {
            "value": {
              "display": "flex",
              "flexDirection": "row",
              "columnGap": "30px",
              "rowGap": "0px"
            }
          },
          "phone": {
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
    }
  }
}
```
