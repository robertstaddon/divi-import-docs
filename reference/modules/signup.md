# Email Optin (`divi/signup`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_signup`
- Category: `module`
- Parent: `none`
- Children: none
- Elements: `module`, `title`, `content`, `resultMessage`, `formField`, `button`, `field`, `checkbox`, `radio`, `footerContent`, `customFields`, `success`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `button.innerContent.text` | Button | divi/text | RH |
| `content.innerContent` | Body | divi/richtext | RH |
| `customFields.advanced.enable` | Use Custom Fields | divi/toggle |  |
| `field.advanced.emailFullwidth` | Email Fullwidth | divi/toggle | R |
| `field.advanced.firstNameField` | Show First Name Field | divi/toggle |  |
| `field.advanced.firstNameFullwidth` | First Name Fullwidth | divi/toggle | R |
| `field.advanced.ipAddress` | Include IP Address | divi/toggle |  |
| `field.advanced.lastNameField` | Show Last Name Field | divi/toggle |  |
| `field.advanced.lastNameFullwidth` | Last Name Fullwidth | divi/toggle | R |
| `field.advanced.nameField` | Use Single Name Field | divi/toggle |  |
| `field.advanced.nameFieldOnly` | Name | divi/toggle |  |
| `field.advanced.nameFullwidth` | Name Fullwidth | divi/toggle | R |
| `footerContent.innerContent` | Footer | divi/richtext | RH |
| `success.advanced.action` | Action | message, redirect |  |
| `success.advanced.message` | Message | divi/text |  |
| `success.advanced.redirectQuery` | Redirect URL Query | 0, 1, 2, 3, 4 |  |
| `success.advanced.redirectUrl` | Redirect URL | divi/text |  |

## Group paths

- `module.advanced.elements`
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
- `module.decoration.layout`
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
- `title.decoration.font`
- `content.innerContent.groupType`
- `content.innerContent.item` — `divi/richtext`
- `content.decoration.bodyFont`
- `resultMessage.decoration.font`
- `button.innerContent.groupType`
- `button.innerContent.groups`
- `button.decoration.background`
- `button.decoration.border`
- `button.decoration.boxShadow`
- `button.decoration.button`
- `button.decoration.font`
- `button.decoration.sizing`
- `button.decoration.spacing`
- `field.advanced.nameFieldOnly`
- `field.advanced.nameField`
- `field.advanced.firstNameField`
- `field.advanced.lastNameField`
- `field.advanced.nameFullwidth`
- `field.advanced.firstNameFullwidth`
- `field.advanced.lastNameFullwidth`
- `field.advanced.emailFullwidth`
- `field.advanced.ipAddress`
- `footerContent.innerContent.groupType`
- `footerContent.innerContent.item` — `divi/richtext`
- `customFields.advanced.enable`
- `customFields.advanced.fields`
- `customFields.advanced.notice`
- `success.advanced.action`
- `success.advanced.message`
- `success.advanced.redirectUrl`
- `success.advanced.redirectQuery`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "meta": {
        "adminLabel": {
          "desktop": {
            "value": "Email Optin"
          }
        }
      },
      "advanced": {
        "text": {
          "text": {
            "desktop": {
              "value": {
                "color": "dark"
              }
            }
          }
        },
        "spamProtection": {
          "desktop": {
            "value": {
              "enabled": "off"
            }
          }
        }
      },
      "decoration": {
        "background": {
          "desktop": {
            "value": {
              "color": "$variable({\"type\":\"color\",\"value\":{\"name\":\"gcid-primary-color\",\"settings\":{}}})$",
              "enableColor": "on"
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
                "headingLevel": "h2"
              }
            }
          }
        }
      }
    },
    "content": {
      "decoration": {
        "bodyFont": {
          "body": {
            "font": {
              "desktop": {
                "value": {
                  "size": "14px"
                }
              }
            }
          },
          "link": {
            "font": {
              "desktop": {
                "value": {
                  "size": "14px"
                }
              }
            }
          },
          "ul": {
            "font": {
              "desktop": {
                "value": {
                  "size": "14px"
                }
              }
            }
          },
          "ol": {
            "font": {
              "desktop": {
                "value": {
                  "size": "14px"
                }
              }
            }
          },
          "quote": {
            "font": {
              "desktop": {
                "value": {
                  "size": "14px"
                }
              }
            }
          }
        }
      }
    },
    "resultMessage": {
      "decoration": {
        "font": {
          "font": {
            "desktop": {
              "value": {
                "lineHeight": "1em",
                "size": "26px"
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
            "text": "Subscribe",
            "linkUrl": "#"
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
        }
      }
    },
    "field": {
      "advanced": {
        "nameFieldOnly": {
          "desktop": {
            "value": "on"
          }
        },
        "nameField": {
          "desktop": {
            "value": "off"
          }
        },
        "firstNameField": {
          "desktop": {
            "value": "on"
          }
        },
        "lastNameField": {
          "desktop": {
            "value": "on"
          }
        },
        "firstNameFullwidth": {
          "desktop": {
            "value": "on"
          }
        },
        "lastNameFullwidth": {
          "desktop": {
            "value": "on"
          }
        },
        "nameFullwidth": {
          "desktop": {
            "value": "on"
          }
        },
        "emailFullwidth": {
          "desktop": {
            "value": "on"
          }
        },
        "ipAddress": {
          "desktop": {
            "value": "on"
          }
        },
        "focusUseBorder": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "customFields": {
      "advanced": {
        "enable": {
          "desktop": {
            "value": "off"
          }
        }
      }
    },
    "success": {
      "advanced": {
        "action": {
          "desktop": {
            "value": "message"
          }
        },
        "message": {
          "desktop": {
            "value": "Success!"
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
              "flexDirection": "column"
            }
          }
        }
      }
    },
    "button": {
      "innerContent": {
        "desktop": {
          "value": {
            "text": "Subscribe"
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
        }
      }
    },
    "field": {
      "advanced": {
        "focus": {
          "border": {
            "desktop": {
              "value": {
                "radius": {
                  "sync": "on",
                  "topLeft": "3px",
                  "topRight": "3px",
                  "bottomLeft": "3px",
                  "bottomRight": "3px"
                }
              }
            }
          }
        }
      },
      "decoration": {
        "border": {
          "desktop": {
            "value": {
              "radius": {
                "sync": "on",
                "topLeft": "3px",
                "topRight": "3px",
                "bottomLeft": "3px",
                "bottomRight": "3px"
              }
            }
          }
        }
      }
    }
  }
}
```
