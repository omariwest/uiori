# FPL OR1 Decision System

A lightweight, auditable FPL decision engine for the 2026/27 OR1 project.

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**
>
> **Be early versus consensus, late versus uncertainty, and never let useful optionality die unused.**

## Architecture

- `index.html` — permanent dashboard shell with no pre-seeded Gameweek
- `styles.css` — self-contained visual system
- `app.js` — transfer-gate, execution-timing, Chip Slack/expiry-congestion and captaincy engines plus browser-local temporary workspace
- `data/gates.json` — permanent eight-gate definitions and thresholds
- `data/captaincy.json` — permanent captaincy scoring logic
- `data/cheatcodes.json` — confirmed Cheat Code stack and execution policy
- `docs/current/` — canonical master tracker and only genuinely active current documents
- `docs/research/` — OR1 / market-mispricing research
- `docs/archive/` — frozen historical audits and snapshots, preserved for provenance
- `AI_HANDOFF.md` — instructions for future assistants

## Runtime policy

There is **no repository-level live squad/Gameweek JSON snapshot**. The old GW12 `state.json` demo was removed because it could be mistaken for current truth.

The browser stores temporary candidate inputs and the captain pool in versioned `localStorage`. Current squad, prices, projections, injuries and market data must be researched or entered fresh for the decision being made.

## Transfer Gate rule

The eight gates determine **eligibility for ranking**, not an automatic buy.

- Ordinary transfers are evaluated over both 3GW and 5GW horizons.
- A bad next fixture does not close the gate by itself.
- Price is an affordability and whole-squad opportunity-cost input; a predicted rise/fall can affect execution timing but cannot create expected value.
- A passing player must still be compared with other passing candidates and the best alternative use of the transfer/budget.

## Historical integrity

Never rewrite a frozen pre-deadline audit after results. When an audit is no longer current, archive it rather than leaving it in the active machine.

## Branch policy

Work only on feature branches. Never commit directly to `main`.

## Captaincy engine

Captaincy is a separate decision layer from player acquisition.

The captain engine:
- hard-checks availability and role integrity;
- uses cross-model xPts consensus as the dominant input;
- makes small auditable adjustments for ceiling, points routes, fixture and model robustness;
- uses ownership/rank leverage only as a tiny tie-breaker;
- returns a captain and vice-captain ranking.

The permanent formula is stored in `data/captaincy.json`. No player is pre-seeded.


## Confirmed Cheat Code stack

1. **Market mispricing before consensus** — identifies *who* deserves investigation/entry.
2. **The market has a timing problem** — measures consensus lag and chase risk.
3. **Information optionality** — governs *when we commit*: research early, default to the final ~24h window, and execute earlier only when a qualified move faces material structural price risk and no major information event remains.

Combined doctrine:

> **Be early versus consensus, but late versus uncertainty.**

The Cheat Codes never override availability, repeatability, 3–5GW EV, affordability, falsifiers or the OR1 opportunity test.

## Chip Slack engine

The dashboard includes a permanent Cheat Code #4 execution module.

**Chip Slack = remaining legal execution slots in the current half (including the current GW) − unused chips remaining.**

- Comfortable slack: keep normal chip hurdles.
- Tight slack: pre-plan sequencing and lower additive TC/BB hurdles.
- Zero slack: every remaining Gameweek must contain a chip if all are to be used.
- TC/BB are additive and may be deliberately exercised before expiry.
- FH/WC are structural; expiry creates urgency but cannot manufacture expected value. Wildcard is never auto-forced.

The validated reference thresholds stored in `data/cheatcodes.json` are TC captain xPts ~8 normally / ~6.5 when urgent, BB bench xPts ~10 normally / ~7 when urgent, with WC/FH remaining structural-review decisions.
