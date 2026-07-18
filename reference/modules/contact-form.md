# Contact Form (`divi/contact-form`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_contact_form`
- Category: `module`
- Parent: `none`
- Children: `divi/contact-field`
- Elements: `module`, `title`, `captcha`, `field`, `checkbox`, `radio`, `button`, `email`, `redirect`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button.innerContent.text` | Submit Button | divi/text | RH |
| `email.advanced.receiver` | Email Address | divi/text |  |
| `email.innerContent` | Message Pattern | divi/textarea |  |
| `module.advanced.successMessage` | Success Message | divi/text |  |
| `redirect.advanced.useRedirect` | Enable Redirect URL | divi/toggle |  |
| `redirect.innerContent` | Redirect URL | divi/text |  |
| `title.innerContent` | Title | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.advanced.successMessage`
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
- `title.innerContent.groupType`
- `title.innerContent.item` — `divi/text`
- `title.decoration.font`
- `captcha.decoration.font`
- `button.innerContent.groupType`
- `button.innerContent.item` — `divi/text`
- `button.decoration.background`
- `button.decoration.border`
- `button.decoration.boxShadow`
- `button.decoration.button`
- `button.decoration.font`
- `button.decoration.sizing`
- `button.decoration.spacing`
- `email.innerContent.groupType`
- `email.innerContent.item` — `divi/textarea`
- `email.advanced.receiver`
- `redirect.innerContent.groupType`
- `redirect.innerContent.item` — `divi/text`
- `redirect.advanced.useRedirect`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Contact Form"
          }
        }
      },
      "advanced": {
        "spamProtection": {
          "desktop": {
            "value": {
              "enabled": "off",
              "useBasicCaptcha": "on"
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
                "headingLevel": "h1"
              }
            }
          }
        }
      }
    },
    "button": {
      "innerContent": {
        "desktop": {
          "value": {
            "text": "Submit"
          }
        }
      },
      "decoration": {
        "button": {
          "desktop": {
            "value": {
              "icon": {
                "enable": "on"
              }
            }
          }
        },
        "sizing": {
          "desktop": {
            "value": {
              "alignment": "right"
            }
          }
        }
      }
    },
    "redirect": {
      "advanced": {
        "useRedirect": {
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
              "columnGap": "15px",
              "flexDirection": "row",
              "flexWrap": "wrap",
              "rowGap": "15px"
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
                "size": "26px",
                "lineHeight": "1em"
              }
            }
          }
        }
      }
    },
    "captcha": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "1.7em"
              }
            }
          }
        }
      }
    }
  }
}
```
