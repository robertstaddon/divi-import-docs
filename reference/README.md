# Reference routing

Do not read this directory sequentially. Start at `../AGENTS.md`, then load only the needed reference.

| File | Load when |
|---|---|
| `01-import-file-format.md` | Constructing or debugging the top-level portability envelope |
| `02-block-format.md` | Serializing blocks, choosing paired/self-closing syntax, nesting, escaping |
| `03-attribute-system.md` | Addressing content/design attrs and responsive/hover/sticky values |
| `04-design-options.md` | Translating computed CSS to shared Divi design groups |
| `05-presets-and-global-colors.md` | Reusing designs/colors or embedding importable images |
| `06-html-to-divi-mapping.md` | Choosing modules and translating a rendered page |
| `modules/INDEX.md` | Human-readable module lookup; machine tasks should prefer `../schema/modules-index.json` |

Machine-readable sources have priority over explanatory markdown:

1. `../schema/modules/<slug>.json` for module capability and defaults.
2. `../schema/decoration-groups.json` for shared design values.
3. `../schema/top-level.schema.json` for the envelope.
4. Markdown for rules, caveats, and decisions not expressible as schemas.
