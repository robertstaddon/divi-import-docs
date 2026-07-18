# Social Media Follow (`divi/social-media-follow`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_social_media_follow`
- Category: `module`
- Parent: `none`
- Children: `divi/social-media-follow-network`
- Elements: `module`, `icon`, `socialNetwork`, `button`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button` |  |  |  |
| `icon.advanced.color` | Icon Color | divi/color-picker | RHS |
| `icon.advanced.size.size` | Icon Font Size | divi/range | RHS |
| `icon.advanced.size.useSize` | Use Custom Icon Size | divi/toggle | RH |
| `module.advanced.text.text.orientation` | Module Alignment | left, center, right | R |
| `socialNetwork.advanced.followButton` | Follow Button | off, on | RH |
| `socialNetwork.advanced.followButton` |  | divi/button-link |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.background`
- `module.decoration.sizing`
- `module.decoration.spacing`
- `module.decoration.border`
- `module.decoration.boxShadow`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.transform`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.layout`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.transition`
- `module.decoration.position`
- `module.decoration.zIndex`
- `module.decoration.sticky`
- `module.decoration.scroll`
- `module.meta.meta`
- `icon.advanced.color`
- `icon.advanced.size`
- `socialNetwork.advanced.followButton`
- `button.innerContent.groupType`
- `button.innerContent.item` — `divi/button-link`
- `button.decoration.button` — `divi/button`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Social Media Follow"
          }
        }
      },
      "advanced": {
        "html": {
          "desktop": {
            "value": {
              "elementType": "ul"
            }
          }
        },
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "light"
              }
            }
          }
        }
      },
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": ""
            }
          }
        }
      }
    },
    "icon": {
      "advanced": {
        "size": {
          "desktop": {
            "value": {
              "useSize": "off",
              "size": "16px"
            }
          }
        }
      }
    },
    "socialNetwork": {
      "advanced": {
        "followButton": {
          "desktop": {
            "value": "off"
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
              "flexDirection": "row",
              "columnGap": "10px",
              "rowGap": "10px"
            }
          }
        },
        "border": {
          "desktop": {
            "value": {
              "radius": {
                "sync": "on",
                "topLeft": "3px",
                "topRight": "3px",
                "bottomRight": "3px",
                "bottomLeft": "3px"
              },
              "styles": {
                "all": {
                  "width": "0px"
                }
              }
            }
          }
        }
      }
    },
    "button": {
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": ""
            }
          }
        },
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "14px",
                "color": ""
              }
            }
          }
        },
        "border": {
          "desktop": {
            "value": {
              "radius": {
                "bottomLeft": "3px",
                "bottomRight": "3px",
                "sync": "on",
                "topLeft": "3px",
                "topRight": "3px"
              },
              "styles": {
                "all": {
                  "width": "0px"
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
