# Gallery (`divi/gallery`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_gallery`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `caption`, `pagination`, `item`, `image`, `overlay`, `galleryGrid`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `image` |  |  |  |
| `image.advanced.galleryIds` | Images | divi/upload-gallery |  |
| `image.advanced.galleryOrderby` | Image Order | default, rand |  |
| `image.advanced.orientation` | Thumbnail Orientation | landscape, portrait |  |
| `module.advanced.fullwidth` | Layout | off, on |  |
| `module.advanced.postsNumber` | Image Count | divi/text |  |
| `module.advanced.showTitleAndCaption` | Show Title and Caption | divi/toggle | RH |
| `overlay.advanced.hoverOverlayColor` | Overlay Background Color | divi/color-picker | RS |
| `overlay.advanced.zoomIconColor` | Overlay Icon Color | divi/color-picker | RS |
| `overlay.innerContent.icon` | Overlay Icon | divi/icon-picker | RS |
| `pagination.advanced.showPagination` | Show Pagination | divi/toggle | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link` — `divi/link`
- `module.advanced.text` — `divi/text`
- `module.advanced.fullwidth`
- `module.advanced.postsNumber`
- `module.advanced.showTitleAndCaption`
- `module.advanced.auto`
- `module.advanced.autoSpeed`
- `module.decoration.animation`
- `module.decoration.attributes`
- `module.decoration.background` — `divi/background`
- `module.decoration.conditions` — `divi/conditions`
- `module.decoration.disabledOn` — `divi/disabled-on`
- `module.decoration.order`
- `module.decoration.overflow` — `divi/overflow`
- `module.decoration.position` — `divi/position`
- `module.decoration.scroll`
- `module.decoration.sizing` — `divi/sizing`
- `module.decoration.spacing` — `divi/spacing`
- `module.decoration.sticky` — `divi/sticky`
- `module.decoration.transform` — `divi/transform`
- `module.decoration.transition` — `divi/transition`
- `module.decoration.zIndex` — `divi/z-index`
- `module.decoration.boxShadow` — `divi/box-shadow`
- `module.decoration.filters` — `divi/filters`
- `module.decoration.interactions`
- `module.meta.meta`
- `title.decoration.font` — `divi/font`
- `caption.decoration.font` — `divi/font`
- `pagination.advanced.showPagination`
- `pagination.decoration.font` — `divi/font`
- `item.decoration.border`
- `image.advanced.orientation`
- `image.advanced.galleryIds`
- `image.advanced.galleryOrderby`
- `image.decoration.image` — `divi/image`
- `overlay.innerContent.groupType`
- `overlay.innerContent.items`
- `overlay.advanced.zoomIconColor`
- `overlay.advanced.hoverOverlayColor`
- `galleryGrid.decoration.layout`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Gallery"
          }
        }
      },
      "advanced": {
        "fullwidth": {
          "desktop": {
            "value": "off"
          }
        },
        "showTitleAndCaption": {
          "desktop": {
            "value": "on"
          }
        },
        "postsNumber": {
          "desktop": {
            "value": "4"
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
        },
        "autoSpeed": {
          "desktop": {
            "value": "7000"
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
                "headingLevel": "h3"
              }
            }
          }
        }
      }
    },
    "pagination": {
      "advanced": {
        "showPagination": {
          "desktop": {
            "value": "on"
          }
        }
      }
    },
    "galleryGrid": {
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "display": "grid",
              "gridColumnCount": "4"
            }
          }
        }
      }
    },
    "image": {
      "advanced": {
        "galleryOrderby": {
          "desktop": {
            "value": "default"
          }
        },
        "orientation": {
          "desktop": {
            "value": "landscape"
          }
        }
      }
    }
  },
  "printedStyle": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "galleryGrid": {
      "decoration": {
        "layout": {
          "desktop": {
            "value": {
              "display": "grid",
              "gridColumnCount": "4"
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
                "size": "16px",
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "caption": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "18px"
              }
            }
          }
        }
      }
    },
    "pagination": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "size": "16px",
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
