# Image (`divi/image`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_image`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `image`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `module.advanced.sizing.forceFullwidth` | Force Fullwidth | divi/toggle | R |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.loop`
- `module.advanced.align`
- `module.advanced.sizing`
- `module.advanced.spacing`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.layout`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.position`
- `module.decoration.scroll`
- `module.decoration.sticky`
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `module.meta.meta`
- `image.innerContent.groupType`
- `image.innerContent.items`
- `image.advanced.lightbox`
- `image.advanced.overlay`
- `image.advanced.overlayIcon`
- `image.decoration.fit`
- `image.decoration.border`
- `image.decoration.boxShadow`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Image"
          }
        }
      },
      "advanced": {
        "spacing": {
          "desktop": {
            "value": {
              "showBottomSpace": "on"
            }
          }
        },
        "forceFullwidth": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "image": {
      "innerContent": {
        "desktop": {
          "value": {
            "linkTarget": "off"
          }
        }
      },
      "advanced": {
        "lightbox": {
          "desktop": {
            "value": "off"
          }
        },
        "overlay": {
          "desktop": {
            "value": {
              "use": "off"
            }
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "image": {
      "decoration": {
        "fit": {
          "desktop": {
            "value": {
              "objectFit": "fill",
              "objectPosition": "center center"
            }
          }
        }
      }
    }
  }
}
```
