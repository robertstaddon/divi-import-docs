# divi-json-import-skill

Portable **Agent Skill** for converting a rendered web page into Divi 5 Visual Builder portability JSON. Optimized for agentic coding tools (Cursor, Claude Code, and any agent that can load a `SKILL.md`), not sequential human reading.

## Install

### Cursor

Copy or clone this repository into your skills directory:

```bash
# Personal (all projects)
git clone https://github.com/robertstaddon/divi-json-import-skill.git ~/.cursor/skills/divi-json-import-skill

# Or project-scoped
git clone https://github.com/robertstaddon/divi-json-import-skill.git .cursor/skills/divi-json-import-skill
```

Cursor discovers `SKILL.md` automatically. Invoke when converting HTML/CSS into Divi 5 import JSON.

### Claude Code / other agents

Add this repo root to the agent’s skill path, or instruct the agent:

> Read `SKILL.md` in this repository first, then follow its file-routing table.

### Generic (any agent)

1. Clone the repo next to your work (or open it as a workspace folder).
2. Tell the agent to follow [`SKILL.md`](SKILL.md).
3. Run validators with Node 18+ from the skill root (no npm dependencies).

## Start here

Agents: read [`SKILL.md`](SKILL.md), then load only the files it routes you to.

| Path | Purpose |
|---|---|
| `SKILL.md` | Skill entrypoint — conversion procedure, invariants, completion checks |
| `schema/top-level.schema.json` | Import envelope schema |
| `schema/decoration-groups.json` | Shared CSS/design value shapes |
| `schema/modules-index.json` | Searchable index of all native modules |
| `schema/modules/*.json` | Exact field/group/default catalog per module |
| `reference/*.md` | Compact explanations for formats and conversion decisions |
| `reference/modules/*.md` | Generated readable references for common modules |
| `examples/gold-standard-export.json` | Unmodified native Divi 5 export used as ground truth |
| `examples/landing-page.json` | Smaller generated and validated example |
| `scripts/generate.js` | Regenerates catalogs from an installed Divi source tree (maintainer) |
| `scripts/embed-images.js` | Downloads referenced image URLs and embeds base64 into `images` |
| `scripts/validate.js` | Offline structural validator for generated imports |

`AGENTS.md` is a short redirect stub for older bookmarks; the protocol lives in `SKILL.md`.

## Commands

Node 18+; no package dependencies.

```bash
npm run check
node scripts/embed-images.js path/to/generated-layout.json
node scripts/generate.js --divi "D:\path\to\Divi"
node scripts/validate.js path/to/generated-layout.json
```

Keep client-specific builders, reports, assets, and generated JSON under
`client-projects/<client-or-project>/`. The entire `client-projects/` tree is
ignored by Git and must not be used for public examples.

The catalog generator (`scripts/generate.js`) is **optional maintainer tooling**. Point it at your local Divi copy with `--divi`, the `DIVI_SOURCE` environment variable, or a git-ignored `.divi-source` file (one line: path relative to the skill root, or absolute). It otherwise falls back to a `Divi` directory beside this repository. Everyday conversions only need the checked-in `schema/` catalogs plus `validate` / `embed-images`.

## Accuracy boundary

The catalogs are generated from an installed Divi build. The validator checks the portability envelope, block JSON, known module names, delimiter balance, and structural nesting. Only importing into the matching Divi 5 build and visually comparing all target viewport widths can prove render fidelity.
