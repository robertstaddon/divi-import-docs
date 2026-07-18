# Video (`divi/video`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_video`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `overlay`, `video`, `playIcon`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `overlay.decoration.background.color` | Overlay Background Color | divi/color-picker | RHS |
| `playIcon.decoration.icon` | Play Icon | divi/icon |  |
| `thumbnail.innerContent.src` | Overlay Image | divi/composite | RH |
| `video.innerContent.src` | Video MP4 File Or Youtube URL | divi/upload | RH |
| `video.innerContent.webm` | Video WEBM File | divi/upload | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.decoration.layout`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.border`
- `module.decoration.background`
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
- `overlay.innerContent.groupType`
- `overlay.innerContent.items`
- `overlay.decoration.background`
- `video.innerContent.groupType`
- `video.innerContent.items`
- `playIcon.decoration.icon`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Video"
          }
        }
      }
    },
    "overlay": {
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": "rgba(0,0,0,.6)"
            }
          }
        }
      }
    },
    "playIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "size": "96px",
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
    }
  }
}
```
