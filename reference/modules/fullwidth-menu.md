# Fullwidth Menu (`divi/fullwidth-menu`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_fullwidth_menu`
- Category: `fullwidth-module`
- Parent: `none`
- Children: none
- Elements: `module`, `logo`, `menu`, `menuDropdown`, `menuMobile`, `cartQuantity`, `cartIcon`, `searchIcon`, `hamburgerMenuIcon`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `cartIcon.advanced.show` | Show Shopping Cart Icon | off, on | RHS |
| `cartIcon.decoration.font.font.color` | Shopping Cart Icon Color | divi/color-picker | RHS |
| `cartIcon.decoration.font.font.size` | Shopping Cart Icon Font Size | divi/range | RHS |
| `cartQuantity.advanced.show` | Show Cart Quantity | off, on | RHS |
| `hamburgerMenuIcon.decoration.font.font.color` | Hamburger Menu Icon Color | divi/color-picker | RHS |
| `hamburgerMenuIcon.decoration.font.font.size` | Hamburger Menu Icon Font Size | divi/range | RHS |
| `logo.innerContent.linkTarget` | Logo Link Target | off, on |  |
| `logo.innerContent.linkUrl` | Logo Link URL | divi/text |  |
| `logo.innerContent.src` | Logo | divi/upload | RH |
| `menu.advanced.activeLinkColor` | Active Link Color | divi/color-picker | RHS |
| `menu.advanced.fullwidth` | Make Menu Links Fullwidth | off, on | RHS |
| `menu.advanced.menuId` | Menu |  |  |
| `menu.advanced.style` | Style | left_aligned, centered, inline_centered_logo |  |
| `menuDropdown.advanced.activeLinkColor` | Dropdown Menu Active Link Color | divi/color-picker | HS |
| `menuDropdown.advanced.animation` | Dropdown Menu Animation | expand, fade, flip, slide |  |
| `menuDropdown.advanced.direction` | Dropdown Menu Direction | downwards, upwards |  |
| `menuDropdown.advanced.lineColor` | Dropdown Menu Line Color | divi/color-picker | RHS |
| `menuDropdown.decoration.background.color` | Dropdown Menu Background Color | divi/color-picker | HS |
| `menuDropdown.decoration.font.font.color` | Dropdown Menu Text Color | divi/color-picker | HS |
| `menuMobile.decoration.background.color` | Mobile Menu Background Color | divi/color-picker | RHS |
| `menuMobile.decoration.font.font.color` | Mobile Menu Text Color | divi/color-picker | RHS |
| `searchIcon.advanced.show` | Show Search Icon | off, on | RHS |
| `searchIcon.decoration.font.font.color` | Search Icon Color | divi/color-picker | RHS |
| `searchIcon.decoration.font.font.size` | Search Icon Font Size | divi/range | RHS |

## Group paths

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
- `logo.innerContent.groupType`
- `logo.innerContent.items`
- `logo.decoration.border`
- `logo.decoration.boxShadow`
- `logo.decoration.filters`
- `logo.decoration.sizing`
- `menu.advanced.menuId`
- `menu.advanced.style`
- `menu.advanced.activeLinkColor`
- `menu.advanced.fullwidth`
- `menu.decoration.font`
- `menuDropdown.advanced.direction`
- `menuDropdown.advanced.animation`
- `menuDropdown.advanced.lineColor`
- `menuDropdown.advanced.activeLinkColor`
- `menuDropdown.decoration.background`
- `menuDropdown.decoration.font`
- `menuMobile.decoration.background`
- `menuMobile.decoration.font`
- `cartQuantity.advanced.show`
- `cartQuantity.decoration.font`
- `cartIcon.advanced.show`
- `cartIcon.decoration.font`
- `searchIcon.advanced.show`
- `searchIcon.decoration.font`
- `hamburgerMenuIcon.decoration.font`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Fullwidth Menu"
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
            },
            "tablet": {
              "value": {
                "orientation": "right"
              }
            },
            "phone": {
              "value": {
                "orientation": "right"
              }
            }
          }
        }
      },
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": "#ffffff"
            }
          }
        }
      }
    },
    "logo": {
      "innerContent": {
        "desktop": {
          "value": {
            "linkTarget": "off"
          }
        }
      }
    },
    "menu": {
      "advanced": {
        "style": {
          "desktop": {
            "value": "left_aligned"
          }
        }
      }
    },
    "menuDropdown": {
      "advanced": {
        "direction": {
          "desktop": {
            "value": "downwards"
          }
        },
        "animation": {
          "desktop": {
            "value": "fade"
          }
        }
      }
    },
    "cartQuantity": {
      "advanced": {
        "show": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "cartIcon": {
      "advanced": {
        "show": {
          "desktop": {
            "value": "off"
          }
        }
      },
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
                "size": "17px"
              }
            }
          }
        }
      }
    },
    "searchIcon": {
      "advanced": {
        "show": {
          "desktop": {
            "value": "off"
          }
        }
      },
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
                "size": "17px"
              }
            }
          }
        }
      }
    },
    "hamburgerMenuIcon": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
                "size": "32px"
              }
            }
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "menu": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "logo": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "maxWidth": "100%"
            }
          }
        }
      }
    },
    "cartQuantity": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    }
  }
}
```
