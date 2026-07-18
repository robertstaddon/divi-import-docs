# Slider (`divi/slider`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_slider`
- Category: `module`
- Parent: `none`
- Children: `divi/slide`
- Elements: `module`, `arrows`, `pagination`, `title`, `button`, `content`, `children`, `image`, `dotNav`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `arrows.advanced.color` | Arrow Color | divi/color-picker | RHS |
| `arrows.advanced.show` | Show Arrows | divi/toggle | RH |
| `button` |  |  |  |
| `children.button.advanced.showOnMobile` | Show CTA On Mobile | divi/toggle |  |
| `children.content.advanced.showOnMobile` | Show Content On Mobile | divi/toggle |  |
| `children.contentOverlay.advanced.use` | Use Text Overlay | divi/toggle |  |
| `children.contentOverlay.decoration.background.color` | Text Overlay Color | divi/color-picker | R |
| `children.contentOverlay.decoration.border.radius` | Text Overlay Border Radius | divi/border-radius | R |
| `children.module.decoration.background` |  |  |  |
| `children.slideOverlay.advanced.use` | Use Background Overlay | divi/toggle |  |
| `children.slideOverlay.decoration.background.color` | Background Overlay Color | divi/color-picker | R |
| `content.decoration.sizing.maxWidth` | Content Max Width | divi/range |  |
| `content.decoration.sizing.width` | Content Width | divi/range |  |
| `dotNav.decoration.background.color` | Dot Navigation Color | divi/color-picker | RHS |
| `image` |  |  |  |
| `image.advanced.showOnMobile` | Show Image / Video On Mobile | divi/toggle |  |
| `module.advanced.auto` | Automatic Animation | divi/toggle |  |
| `module.advanced.autoIgnoreHover` | Continue Automatic Slide on Hover | divi/toggle |  |
| `module.advanced.autoSpeed` | Automatic Animation Speed (in ms) | divi/text |  |
| `pagination.advanced.show` | Show Controls | divi/toggle | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.advanced.auto`
- `module.advanced.autoSpeed`
- `module.advanced.autoIgnoreHover`
- `module.decoration.layout`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.conditions`
- `module.decoration.disabledOn`
- `module.decoration.filters`
- `module.decoration.interactions`
- `module.decoration.border`
- `module.decoration.boxShadow`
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
- `arrows.advanced.color`
- `arrows.advanced.show`
- `pagination.advanced.show`
- `title.decoration.font`
- `button.decoration.button`
- `content.decoration.bodyFont`
- `content.decoration.sizing`
- `children.advanced.slideOverlay`
- `children.advanced.contentOverlay`
- `children.advanced.content`
- `children.advanced.button`
- `children.decoration.background`
- `children.decoration.border`
- `image.advanced.showOnMobile`
- `image.decoration.image` — `divi/image`
- `dotNav.decoration.background`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Slider"
          }
        }
      },
      "advanced": {
        "autoSpeed": {
          "desktop": {
            "value": "7000"
          }
        }
      }
    },
    "arrows": {
      "advanced": {
        "show": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "pagination": {
      "advanced": {
        "show": {
          "desktop": {
            "value": "on"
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
    "children": {
      "button": {
        "advanced": {
          "showOnMobile": {
            "desktop": {
              "value": "on"
            }
          }
        }
      },
      "content": {
        "advanced": {
          "showOnMobile": {
            "desktop": {
              "value": "on"
            }
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "orientation": "center"
              }
            }
          },
          "textShadow": {
            "desktop": {
              "value": {
                "style": "preset1",
                "horizontal": "0px",
                "vertical": "1px",
                "blur": "3px",
                "color": "rgba(0,0,0,0.3)"
              }
            }
          }
        }
      },
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "rowGap": "0px",
              "columnGap": "0px"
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
                "size": "46px",
                "lineHeight": "1em",
                "headingLevel": "h2"
              }
            }
          }
        }
      }
    },
    "content": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "maxWidth": "auto",
              "width": "100%"
            }
          }
        }
      }
    },
    "children": {
      "content": {
        "advanced": {
          "showOnMobile": {
            "desktop": {
              "value": "on"
            }
          }
        }
      },
      "button": {
        "advanced": {
          "showOnMobile": {
            "desktop": {
              "value": "on"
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
      }
    }
  }
}
```
