# Field (`divi/contact-field`)

> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.

- D4 shortcode: `et_pb_contact_field`
- Category: `child-module`
- Parent: `none`
- Children: none
- Elements: `module`, `field`, `checkbox`, `radio`, `fieldTitle`, `fieldItem`, `conditionalLogic`

## Field paths

`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.

| Attribute path | Label | Component / allowed values | States |
|---|---|---|---|
| `conditionalLogic.advanced.enable` | Enable | divi/toggle |  |
| `conditionalLogic.advanced.relation` | Relation | off, on |  |
| `conditionalLogic.innerContent` | Rules | divi/conditions |  |
| `fieldItem.advanced.allowedSymbols` | Allowed Symbols | all, letters, numbers, alphanumeric |  |
| `fieldItem.advanced.checkboxOptions` | Options | divi/sortable-list |  |
| `fieldItem.advanced.id` | Field ID | divi/text |  |
| `fieldItem.advanced.maxLength` | Maximum Length | divi/range |  |
| `fieldItem.advanced.minLength` | Minimum Length | divi/range |  |
| `fieldItem.advanced.radioOptions` | Options | divi/sortable-list |  |
| `fieldItem.advanced.required` | Required Field | divi/toggle |  |
| `fieldItem.advanced.selectOptions` | Options | divi/sortable-list |  |
| `fieldItem.advanced.type` | Type | input, email, text, checkbox, radio, select |  |
| `fieldItem.innerContent` | Title | divi/text | RH |

## Group paths

- `module.advanced.elements`
- `module.advanced.html`
- `module.advanced.link`
- `module.advanced.loop`
- `module.advanced.text`
- `module.decoration.layout`
- `module.decoration.background`
- `module.decoration.border`
- `module.decoration.animation`
- `module.decoration.attributes`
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
- `fieldTitle.decoration.font`
- `fieldItem.innerContent.groupType`
- `fieldItem.innerContent.item` — `divi/text`
- `fieldItem.advanced.id`
- `fieldItem.advanced.type`
- `fieldItem.advanced.minLength`
- `fieldItem.advanced.maxLength`
- `fieldItem.advanced.allowedSymbols`
- `fieldItem.advanced.checkboxOptions`
- `fieldItem.advanced.radioOptions`
- `fieldItem.advanced.selectOptions`
- `fieldItem.advanced.required`
- `conditionalLogic.innerContent.groupType`
- `conditionalLogic.innerContent.item` — `divi/conditions`
- `conditionalLogic.advanced.enable`
- `conditionalLogic.advanced.relation`

## Default attributes

```json
{
  "render": {
    "_comment": "!!! THIS IS AN AUTOMATICALLY GENERATED FILE - DO NOT EDIT !!!",
    "module": {
      "decoration": {
        "sizing": {
          "desktop": {
            "value": {
              "flexType": "24_24"
            }
          }
        }
      }
    },
    "fieldItem": {
      "advanced": {
        "id": {
          "desktop": {
            "value": ""
          }
        },
        "type": {
          "desktop": {
            "value": "input"
          }
        },
        "required": {
          "desktop": {
            "value": "on"
          }
        }
      },
      "innerContent": {
        "desktop": {
          "value": "New Field"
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
              "rowGap": "10px",
              "columnGap": "10px"
            }
          }
        }
      }
    },
    "fieldItem": {
      "advanced": {
        "minLength": {
          "desktop": {
            "value": "0"
          }
        },
        "maxLength": {
          "desktop": {
            "value": "0"
          }
        },
        "allowedSymbols": {
          "desktop": {
            "value": "all"
          }
        }
      }
    }
  }
}
```
