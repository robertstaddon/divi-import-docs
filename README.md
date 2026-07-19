# Divi 5 import JSON agent reference

This repository is a machine-first reference for generating Divi 5 Visual Builder portability JSON from an existing web page. It is optimized for Cursor agents, not sequential human reading.

## Start here

Agents: read [`AGENTS.md`](AGENTS.md), then load only the files it routes you to.

| Path | Purpose |
|---|---|
| `AGENTS.md` | Mandatory conversion procedure, invariants, and completion checks |
| `schema/top-level.schema.json` | Import envelope schema |
| `schema/decoration-groups.json` | Shared CSS/design value shapes |
| `schema/modules-index.json` | Searchable index of all 108 native modules |
| `schema/modules/*.json` | Exact generated field/group/default catalog per module |
| `reference/*.md` | Compact explanations for formats and conversion decisions |
| `reference/modules/*.md` | Generated readable references for common modules |
| `examples/gold-standard-export.json` | Unmodified native Divi 5 export used as ground truth |
| `examples/landing-page.json` | Smaller generated and validated example |
| `tools/generate.js` | Regenerates catalogs from an installed Divi source tree |
| `tools/embed-images.js` | Downloads referenced image URLs and embeds base64 into `images` |
| `tools/validate.js` | Offline structural validator for generated imports |

## Commands

Node 18+; no package dependencies.

```bash
npm run check
node tools/embed-images.js path/to/generated-layout.json
node tools/generate.js --divi "D:\path\to\Divi"
node tools/validate.js path/to/generated-layout.json
```

Keep client-specific builders, reports, assets, and generated JSON under
`client-projects/<client-or-project>/`. The entire `client-projects/` tree is
ignored by Git and must not be used for public examples.

The generator reads the installed Divi source. Point it at your local copy with the
`--divi` flag, the `DIVI_SOURCE` environment variable, or a git-ignored `.divi-source`
file (one line: a path relative to the repo root, or absolute). It otherwise falls back
to a `Divi` directory beside this repository.

## Accuracy boundary

The catalogs are generated from the Divi build installed beside this repository. The validator checks the portability envelope, block JSON, known module names, delimiter balance, and structural nesting. Only importing into the matching Divi 5 build and visually comparing all target viewport widths can prove render fidelity.
