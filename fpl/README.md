# FPL OR1 Decision System

A lightweight, auditable FPL decision engine for the 2026/27 OR1 project.

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**

## Architecture

- `index.html` — dashboard shell
- `styles.css` — self-contained visual system
- `app.js` — gate engine, charts, candidate comparison and local persistence
- `data/state.json` — current season/team/decision snapshot
- `data/gates.json` — permanent eight-gate definitions
- `docs/current/` — canonical master tracker and current Gameweek audit
- `docs/research/` — OR1 / market-mispricing research
- `docs/archive/` — previous Markdown snapshots, preserved for provenance
- `AI_HANDOFF.md` — instructions for future assistants

## Why no backend yet?

The system is currently deterministic and personal. GitHub is the canonical knowledge store; the browser uses localStorage for temporary edits. A backend becomes useful only when we need cross-device persistence, automatic imports, accounts or scheduled data ingestion.

## Rule

Never rewrite a frozen pre-deadline audit after results. Append reality after the Gameweek.

## Branch policy

Work only on feature branches. Never commit directly to `main`.
