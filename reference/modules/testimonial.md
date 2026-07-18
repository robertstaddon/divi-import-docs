# Testimonial (`divi/testimonial`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_testimonial`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `company`, `quoteIcon`, `content`, `author`, `jobTitle`, `portrait`, `testimonialDescription`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `author.decoration.font` | Author Text | divi/font |  |
| `author.innerContent` | Author | divi/text | RH |
| `company.decoration.font` | Company Text | divi/font |  |
| `company.innerContent.linkTarget` | Company Link Target | off, on |  |
| `company.innerContent.linkUrl` | Company Link URL | divi/text |  |
| `company.innerContent.text` | Company | divi/text | RH |
| `content.decoration.bodyFont` |  | divi/font-body |  |
| `content.innerContent` | Body | divi/richtext | RH |
| `jobTitle.decoration.font` | Position Text | divi/font |  |
| `jobTitle.innerContent` | Job Title | divi/text | RH |
| `portrait` |  |  |  |
| `portrait.innerContent.src` | Image | divi/upload | RH |
| `quoteIcon.decoration.background.color` | Quote Icon Background Color | divi/color-picker | RHS |
| `quoteIcon.decoration.icon` | Quote Icon | divi/icon |  |
| `quoteIcon.decoration.icon.show` | Show Quote Icon | divi/toggle | RH |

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
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.position`
- `module.decoration.scroll`
- `module.decoration.sizing`
- `module.decoration.border`
- `module.decoration.boxShadow`
- `module.decoration.spacing`
- `module.decoration.sticky`
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `module.meta.meta`
- `company.innerContent.groupType`
- `company.innerContent.items`
- `company.decoration.font`
- `quoteIcon.decoration.background`
- `quoteIcon.decoration.icon`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont`
- `author.innerContent.groupType`
- `author.innerContent.item` — `divi/text`
- `author.decoration.font`
- `jobTitle.innerContent.groupType`
- `jobTitle.innerContent.item` — `divi/text`
- `jobTitle.decoration.font`
- `portrait.innerContent.groupType`
- `portrait.innerContent.item` — `divi/upload`
- `portrait.decoration.image` — `divi/image`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Testimonial"
          }
        }
      },
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": "#f5f5f5"
            }
          }
        }
      },
      "advanced": {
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
    "company": {
      "innerContent": {
        "desktop": {
          "value": {
            "linkTarget": "off"
          }
        }
      }
    },
    "quoteIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "show": "on",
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
              "flexDirection": "column"
            }
          }
        },
        "position": {
          "desktop": {
            "value": {
              "mode": "relative",
              "offset": {
                "horizontal": "0px",
                "vertical": "0px"
              },
              "origin": {
                "relative": "top left"
              }
            }
          }
        }
      }
    },
    "company": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "weight": "400",
                "size": "14px",
                "letterSpacing": "0px",
                "lineHeight": "1.5em",
                "lineStyle": "solid"
              }
            }
          }
        }
      }
    },
    "quoteIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "size": "32px"
            }
          }
        }
      }
    },
    "author": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "weight": "700",
                "size": "14px",
                "letterSpacing": "0px",
                "lineHeight": "1.5em",
                "lineStyle": "solid"
              }
            }
          }
        }
      }
    },
    "jobTitle": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "weight": "400",
                "size": "14px",
                "letterSpacing": "0px",
                "lineHeight": "1.5em",
                "lineStyle": "solid"
              }
            }
          }
        }
      }
    },
    "portrait": {
      "decoration": {
        "fit": {
          "desktop": {
            "value": {
              "objectFit": "cover"
            }
          }
        },
        "border": {
          "desktop": {
            "value": {
              "radius": {
                "topLeft": "90px",
                "topRight": "90px",
                "bottomLeft": "90px",
                "bottomRight": "90px",
                "sync": "on"
              }
            }
          }
        },
        "sizing": {
          "desktop": {
            "value": {
              "width": "90px",
              "height": "90px"
            }
          }
        }
      }
    }
  }
}
```
