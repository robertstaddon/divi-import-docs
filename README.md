# Divi 5 JSON Import Skill

Turn a rendered web page into **Divi 5 Visual Builder portability JSON** — native modules, editable in the Builder, validated offline before import.

This repository is an **Agent Skill** (`SKILL.md` + schemas + scripts). It is built for Cursor, Claude Code, and any agent that can load a skill folder — not for reading cover-to-cover like a book.

**Goal:** highest visual and behavioral fidelity while keeping layouts natively editable in Divi 5.

## What it includes

| Area | Contents |
|---|---|
| Protocol | [`SKILL.md`](SKILL.md) — capture → map → serialize → validate → import checklist |
| Schemas | `schema/` — envelope, decoration groups, and per-module field catalogs |
| References | `reference/` — format, attributes, HTML→Divi mapping (load on demand) |
| Scripts | `scripts/validate.js`, `embed-images.js`, optional `generate.js` |
| Examples | Gold-standard native export + small landing-page sample |

Client deliverables belong under gitignored `client-projects/` — never in public `examples/`.

## Quick start for agents

1. Install this skill (see below) or open the repo as a workspace.
2. Read [`SKILL.md`](SKILL.md) first.
3. Follow its file-routing table — open only the schema/reference files you need.
4. Validate output:

```bash
node scripts/validate.js path/to/generated-layout.json
node scripts/embed-images.js path/to/generated-layout.json   # Media Library embeds
```

## Install

### Cursor

```bash
# Personal (all projects)
git clone https://github.com/robertstaddon/divi-json-import-skill.git ~/.cursor/skills/divi-json-import-skill

# Or project-scoped
git clone https://github.com/robertstaddon/divi-json-import-skill.git .cursor/skills/divi-json-import-skill
```

Cursor discovers `SKILL.md` automatically. Use when converting HTML/CSS into Divi 5 import JSON, building `et_builder` layouts, or validating portability files.

### Claude Code / other agents

Add this repo root to the agent’s skill path, or instruct:

> Read `SKILL.md` in this repository first, then follow its file-routing table.

### Generic (any agent)

1. Clone or open this repository.
2. Tell the agent to follow [`SKILL.md`](SKILL.md).
3. Use Node 18+ from the skill root (no npm package dependencies).

`AGENTS.md` is a short redirect for older bookmarks; the live protocol is in `SKILL.md`.

## Repository map

| Path | Purpose |
|---|---|
| [`SKILL.md`](SKILL.md) | Skill entrypoint — procedure, invariants, completion checks |
| `schema/top-level.schema.json` | Import envelope schema |
| `schema/decoration-groups.json` | Shared CSS / design value shapes |
| `schema/modules-index.json` | Index of native `divi/*` modules |
| `schema/modules/*.json` | Per-module field / group / default catalog |
| `reference/*.md` | Compact format and conversion notes |
| `reference/modules/*.md` | Readable references for common modules |
| `examples/gold-standard-export.json` | Unmodified native Divi 5 export (ground truth) |
| `examples/landing-page.json` | Smaller generated, validated example |
| `scripts/validate.js` | Offline structural validator |
| `scripts/embed-images.js` | Download URLs and base64-embed into `images` |
| `scripts/generate.js` | Regenerates catalogs from an installed Divi tree (maintainer) |

## Commands

```bash
npm run check
node scripts/embed-images.js path/to/generated-layout.json
node scripts/generate.js --divi "D:\path\to\Divi"
node scripts/validate.js path/to/generated-layout.json
```

`scripts/generate.js` is **optional maintainer tooling**. Point it at a local Divi copy with `--divi`, `DIVI_SOURCE`, or a git-ignored `.divi-source` file. Everyday conversions use the checked-in `schema/` catalogs plus `validate` / `embed-images`.

## Accuracy boundary

Offline validation covers the portability envelope, block JSON, known module names, delimiter balance, and nesting. It cannot prove pixel fidelity. Always import into the matching Divi 5 build and compare desktop, tablet, and phone against the source page.
