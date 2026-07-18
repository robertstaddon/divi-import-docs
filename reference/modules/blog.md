# Blog (`divi/blog`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_blog`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `post`, `image`, `readMore`, `pagination`, `meta`, `title`, `content`, `overlay`, `overlayIcon`, `fullwidth`, `blogGrid`, `masonry`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `fullwidth.decoration.border` |  | divi/border |  |
| `image` |  |  |  |
| `image.advanced.enable` | Show Featured Image | divi/toggle | RH |
| `masonry.decoration.background.color` | Grid Tile Background Color | divi/color-picker | RHS |
| `meta.advanced.showAuthor` | Show Author | divi/toggle | RH |
| `meta.advanced.showCategories` | Show Categories | divi/toggle | RH |
| `meta.advanced.showComments` | Show Comment Count | divi/toggle | RH |
| `meta.advanced.showDate` | Show Date | divi/toggle | RH |
| `overlay.advanced.enable` | Featured Image Overlay | divi/toggle |  |
| `overlay.decoration.background.color` | Overlay Background Color | divi/color-picker | RS |
| `overlayIcon.decoration.icon` | Overlay Icon | divi/icon-picker | RS |
| `overlayIcon.decoration.icon.color` | Overlay Icon Color | divi/color-picker | RS |
| `pagination.advanced.enable` | Show Pagination | divi/toggle | RH |
| `post.advanced.categories` | Included Categories |  |  |
| `post.advanced.dateFormat` | Date Format | divi/text |  |
| `post.advanced.excerptContent` | Content Length | off, on | RH |
| `post.advanced.excerptLength` | Excerpt Length | divi/text |  |
| `post.advanced.excerptManual` | Use Post Excerpts | divi/toggle |  |
| `post.advanced.number` | Post Count | divi/text |  |
| `post.advanced.offset` | Post Offset Number | divi/text |  |
| `post.advanced.showExcerpt` | Show Excerpt | divi/toggle | RH |
| `post.advanced.type` | Post Type |  |  |
| `post.advanced.useCurrentLoop` | Posts For Current Page | divi/toggle |  |
| `post.decoration.border` |  | divi/border |  |
| `readMore.advanced.enable` | Show Read More Button | divi/toggle | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.text`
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
- `module.decoration.spacing`
- `module.decoration.sticky`
- `module.decoration.boxShadow`
- `module.decoration.transform`
- `module.decoration.transition`
- `module.decoration.zIndex`
- `module.meta.meta`
- `post.advanced.useCurrentLoop`
- `post.advanced.type`
- `post.advanced.number`
- `post.advanced.categories`
- `post.advanced.dateFormat`
- `post.advanced.excerptContent`
- `post.advanced.excerptManual`
- `post.advanced.excerptLength`
- `post.advanced.offset`
- `post.advanced.showExcerpt`
- `post.decoration.border`
- `image.advanced.enable`
- `image.decoration.image` — `divi/image`
- `readMore.advanced.enable`
- `readMore.decoration.font`
- `pagination.advanced.enable`
- `pagination.decoration.font`
- `meta.advanced.showAuthor`
- `meta.advanced.showDate`
- `meta.advanced.showCategories`
- `meta.advanced.showComments`
- `meta.decoration.font`
- `title.decoration.font`
- `content.decoration.bodyFont`
- `overlay.advanced.enable`
- `overlay.decoration.background`
- `overlayIcon.decoration.icon`
- `fullwidth.decoration.border`
- `blogGrid.decoration.layout`
- `masonry.decoration.background`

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
                "color": "light"
              }
            }
          }
        }
      },
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Blog"
          }
        }
      }
    },
    "post": {
      "advanced": {
        "type": {
          "desktop": {
            "value": "post"
          }
        },
        "number": {
          "desktop": {
            "value": "10"
          }
        },
        "dateFormat": {
          "desktop": {
            "value": "M j, Y"
          }
        },
        "offset": {
          "desktop": {
            "value": "0"
          }
        },
        "excerptContent": {
          "desktop": {
            "value": "off"
          }
        },
        "excerptManual": {
          "desktop": {
            "value": "on"
          }
        },
        "showExcerpt": {
          "desktop": {
            "value": "on"
          }
        },
        "excerptLength": {
          "desktop": {
            "value": "270"
          }
        }
      }
    },
    "image": {
      "advanced": {
        "enable": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "readMore": {
      "advanced": {
        "enable": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "pagination": {
      "advanced": {
        "enable": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "meta": {
      "advanced": {
        "showAuthor": {
          "desktop": {
            "value": "on"
          }
        },
        "showDate": {
          "desktop": {
            "value": "on"
          }
        },
        "showCategories": {
          "desktop": {
            "value": "on"
          }
        },
        "showComments": {
          "desktop": {
            "value": "off"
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
    "overlayIcon": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "unicode": "&#xe050;",
              "type": "divi",
              "weight": "400"
            }
          }
        }
      }
    },
    "fullwidth": {
      "advanced": {
        "enable": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "blogGrid": {
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "display": "grid",
              "gridColumnCount": "3"
            }
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "blogGrid": {
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "display": "grid",
              "gridColumnCount": "3",
              "columnGap": "60px",
              "flexDirection": "column"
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
                "size": "18px",
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "post": {
      "decoration": {
        "border": {
          "desktop": {
            "value": {
              "styles": {
                "all": {
                  "width": "1px"
                }
              }
            }
          }
        }
      }
    },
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
