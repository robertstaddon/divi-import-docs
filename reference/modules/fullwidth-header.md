# Hero (`divi/fullwidth-header`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_fullwidth_header`
- Category: `fullwidth-module`
- Parent: `none`
- Children: none
- Elements: `module`, `image`, `logo`, `title`, `subhead`, `content`, `buttonOne`, `buttonTwo`, `scrollDown`, `overlay`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `buttonOne.innerContent.linkUrl` | Button #1 Link URL | divi/text |  |
| `buttonOne.innerContent.text` | Button #1 | divi/text | RH |
| `buttonTwo.innerContent.linkUrl` | Button #2 Link URL | divi/text |  |
| `buttonTwo.innerContent.text` | Button #2 | divi/text | RH |
| `content.advanced.maxWidth` | Content Width | divi/range | R |
| `content.advanced.orientation` | Text Vertical Alignment | divi/select |  |
| `content.innerContent` | Body |  | RH |
| `image.advanced.orientation` | Image Alignment | divi/select |  |
| `image.innerContent.src` | Header Image | divi/upload | RHS |
| `logo.innerContent.src` | Logo Image | divi/upload | RHS |
| `module.advanced.headerFullscreen` | Make Fullscreen | divi/toggle |  |
| `module.advanced.text.text.orientation` | Text & Logo Alignment | left, center, right |  |
| `overlay.decoration.background.color` | Background Overlay Color | divi/color-picker |  |
| `scrollDown.decoration.icon` | Icon | divi/icon-picker | R |
| `scrollDown.decoration.icon.color` | Scroll Down Icon Color | divi/color-picker | RH |
| `scrollDown.decoration.icon.show` | Show Scroll Down Button | divi/toggle |  |
| `scrollDown.decoration.icon.size` | Scroll Down Icon Size | divi/range | RH |
| `subhead.innerContent` | Subtitle | divi/text | RH |
| `title.innerContent` | Title | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.advanced.headerFullscreen`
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
- `image.innerContent.groupType`
- `image.innerContent.items`
- `image.advanced.orientation`
- `logo.innerContent.groupType`
- `logo.innerContent.items`
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font` — `divi/font`
- `subhead.innerContent.groupType`
- `subhead.innerContent.item` — `divi/text`
- `subhead.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item`
- `content.advanced.orientation`
- `content.advanced.maxWidth`
- `content.decoration.bodyFont` — `divi/font-body`
- `buttonOne.innerContent.groupType`
- `buttonOne.innerContent.items`
- `buttonOne.decoration.background`
- `buttonOne.decoration.border`
- `buttonOne.decoration.boxShadow`
- `buttonOne.decoration.button`
- `buttonOne.decoration.font`
- `buttonOne.decoration.sizing`
- `buttonOne.decoration.spacing`
- `buttonTwo.innerContent.groupType`
- `buttonTwo.innerContent.items`
- `buttonTwo.decoration.background`
- `buttonTwo.decoration.border`
- `buttonTwo.decoration.boxShadow`
- `buttonTwo.decoration.button`
- `buttonTwo.decoration.font`
- `buttonTwo.decoration.sizing`
- `buttonTwo.decoration.spacing`
- `scrollDown.decoration.icon`
- `overlay.decoration.background`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Hero"
          }
        }
      },
      "advanced": {
        "html": {
          "desktop": {
            "value": {
              "elementType": "section"
            }
          }
        },
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "dark",
                "orientation": "left"
              }
            }
          }
        },
        "headerFullscreen": {
          "desktop": {
            "value": "off"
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
      }
    },
    "image": {
      "advanced": {
        "orientation": {
          "desktop": {
            "value": "center"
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
                "headingLevel": "h1"
              }
            }
          }
        }
      }
    },
    "content": {
      "advanced": {
        "orientation": {
          "desktop": {
            "value": "center"
          }
        },
        "maxWidth": {
          "desktop": {
            "value": "100%"
          }
        }
      }
    },
    "buttonOne": {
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
    "buttonTwo": {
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
    "scrollDown": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "show": "off",
              "unicode": "&#x3b;",
              "type": "divi",
              "weight": "400",
              "size": "50px"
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
        },
        "position": {
          "desktop": {
            "value": {
              "mode": "relative"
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
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "subhead": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "18px",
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
