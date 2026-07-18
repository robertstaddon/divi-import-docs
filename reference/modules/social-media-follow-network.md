# Social Network (`divi/social-media-follow-network`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_social_media_follow_network`
- Category: `child-module`
- Parent: `none`
- Children: none
- Elements: `module`, `icon`, `socialNetwork`, `iconLink`, `button`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button` |  |  |  |
| `icon.advanced.color` | Icon Color | divi/color-picker | RHS |
| `icon.advanced.size.size` | Icon Font Size | divi/range | RHS |
| `icon.advanced.size.useSize` | Use Custom Icon Size | divi/toggle | RH |
| `socialNetwork.innerContent.link` | Account Link URL | divi/text |  |
| `socialNetwork.innerContent.skypeAction` | Skype Button Action | call, chat |  |
| `socialNetwork.innerContent.skypeUrl` | Account Name | divi/text |  |
| `socialNetwork.innerContent.title` | Social Network | divi/select |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.loop`
- `module.decoration.layout`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background`
- `module.decoration.spacing`
- `module.decoration.border`
- `module.decoration.boxShadow`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.transform`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.overflow`
- `module.decoration.order`
- `module.decoration.transition`
- `module.decoration.position`
- `module.decoration.zIndex`
- `module.decoration.scroll`
- `module.decoration.sizing`
- `module.meta.meta`
- `icon.advanced.color`
- `icon.advanced.size`
- `socialNetwork.innerContent.groupType`
- `socialNetwork.innerContent.items`
- `button.decoration.button` — `divi/button`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "html": {
          "desktop": {
            "value": {
              "elementType": "li"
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
      "innerContent": {
        "desktop": {
          "value": {
            "title": "facebook",
            "label": "Facebook",
            "skypeUrl": "",
            "skypeAction": "call"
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
              "alignItems": "center",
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
