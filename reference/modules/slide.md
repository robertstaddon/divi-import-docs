# Slide (`divi/slide`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_slide`
- Category: `child-module`
- Parent: `none`
- Children: none
- Elements: `module`, `image`, `title`, `contentOverlay`, `button`, `content`, `slideOverlay`, `arrows`, `dotNav`, `video`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `arrows.advanced.color` | Arrow Color | divi/color-picker | RHS |
| `button` |  |  |  |
| `button.innerContent` |  | divi/button-link |  |
| `button.innerContent` |  |  |  |
| `button.innerContent.text` | Button | divi/text | RH |
| `content.decoration.sizing` |  |  |  |
| `content.decoration.spacing` |  |  |  |
| `content.innerContent` | Body | divi/richtext | RH |
| `contentOverlay.advanced.use` | Use Text Overlay | divi/toggle |  |
| `contentOverlay.decoration.background.color` | Text Overlay Color | divi/color-picker | R |
| `contentOverlay.decoration.border.radius` | Text Overlay Border Radius | divi/border-radius | R |
| `dotNav.decoration.background.color` | Dot Navigation Color | divi/color-picker | RHS |
| `image.advanced.alignment` | Image Alignment | center, bottom | RH |
| `image.innerContent.src` | Image | divi/upload | RHS |
| `slideOverlay.advanced.use` | Use Background Overlay | divi/toggle |  |
| `slideOverlay.decoration.background.color` | Background Overlay Color | divi/color-picker | R |
| `title.innerContent` | Title | divi/text | RH |
| `video.innerContent` | Video | divi/upload | RHS |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.layout`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.sizing`
- `module.decoration.spacing`
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `module.meta.meta`
- `image.innerContent.groupType`
- `image.innerContent.items`
- `image.advanced.alignment`
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`
- `contentOverlay.advanced.useTextOverlay`
- `contentOverlay.decoration.background`
- `contentOverlay.decoration.border`
- `button.innerContent.groupType`
- `button.innerContent.items`
- `button.decoration.button`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont`
- `slideOverlay.advanced.useBackgroundOverlay`
- `slideOverlay.decoration.background`
- `arrows.advanced.color`
- `dotNav.advanced.color`
- `video.innerContent.groupType`
- `video.innerContent.item` — `divi/upload`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "dark"
              }
            }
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
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": ""
          }
        }
      }
    },
    "image": {
      "advanced": {
        "alignment": {
          "desktop": {
            "value": "center"
          }
        }
      }
    },
    "contentOverlay": {
      "decoration": {
        "border": {
          "desktop": {
            "value": {
              "radius": {
                "sync": "on",
                "bottomLeft": "3px",
                "bottomRight": "3px",
                "topLeft": "3px",
                "topRight": "3px"
              }
            }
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
        }
      }
    },
    "title": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "46px",
                "lineHeight": "1em",
                "headingLevel": "h2"
              }
            }
          }
        }
      }
    }
  }
}
```
