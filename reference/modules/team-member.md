# Person (`divi/team-member`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_team_member`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `name`, `position`, `image`, `content`, `social`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `image` |  |  |  |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.layout`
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
- `name.innerContent.groupType`
- `name.innerContent.item` — `divi/text`
- `name.decoration.font`
- `position.innerContent.groupType`
- `position.innerContent.item` — `divi/text`
- `position.decoration.font`
- `image.innerContent.groupType`
- `image.innerContent.items`
- `image.decoration.image` — `divi/image`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont` — `divi/font-body`
- `social.innerContent.groupType`
- `social.innerContent.items`
- `social.decoration.icon`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Person"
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
            }
          }
        }
      }
    },
    "name": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "headingLevel": "h4"
              }
            }
          }
        }
      }
    },
    "image": {
      "innerContent": {
        "desktop": {
          "value": {
            "animation": "off"
          }
        }
      }
    },
    "social": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "size": "16px"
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
              "rowGap": "20px"
            }
          }
        }
      }
    },
    "name": {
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
    "social": {
      "decoration": {
        "icon": {
          "desktop": {
            "value": {
              "size": "16px"
            }
          }
        }
      }
    }
  }
}
```
