# Blurb (`divi/blurb`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_blurb`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `imageIcon`, `module`, `title`, `content`, `contentContainer`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `contentContainer.decoration.sizing.maxWidth` | Content Width | divi/range | RHS |
| `imageIcon.advanced.color` | Icon Color | divi/color-picker | RHS |
| `imageIcon.advanced.placement` | Image/Icon Placement | top, left | R |
| `imageIcon.decoration.animation` |  |  |  |
| `imageIcon.decoration.background` |  |  |  |
| `imageIcon.innerContent.icon` | Icon | divi/icon-picker | RH |
| `imageIcon.innerContent.src` | Image | divi/upload | RH |
| `imageIcon.innerContent.useIcon` | Use Icon | divi/toggle |  |

## Group paths

- `imageIcon.innerContent.groupType`
- `imageIcon.innerContent.items`
- `imageIcon.advanced.color`
- `imageIcon.advanced.placement`
- `imageIcon.decoration.background`
- `imageIcon.decoration.spacing`
- `imageIcon.decoration.animation`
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
- `module.decoration.order`
- `module.decoration.overflow`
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
- `content.innerContent.item`
- `content.decoration.bodyFont`
- `contentContainer.decoration.sizing`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "imageIcon": {
      "innerContent": {
        "desktop": {
          "value": {
            "useIcon": "off"
          }
        }
      },
      "advanced": {
        "color": {
          "desktop": {
            "value": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$"
          }
        },
        "placement": {
          "desktop": {
            "value": "top"
          }
        }
      }
    },
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Blurb"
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
    "imageIcon": {
      "advanced": {
        "width": {
          "desktop": {
            "value": {
              "icon": "96px",
              "image": "100%"
            }
          }
        }
      }
    },
    "title": {
      "innerContent": {
        "desktop": {
          "value": {
            "target": "off"
          }
        }
      }
    },
    "contentContainer": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "maxWidth": "550px"
            }
          }
        }
      }
    }
  }
}
```
