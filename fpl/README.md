# FPL OR1 Decision System

A lightweight, auditable FPL decision engine for the 2026/27 OR1 project.

**Stable validated base:** **OR1 v4.4** — validated 4 Dec 2026.  
**Current operational build:** **OR1 v4.5 RC1** on `fpl/or1-machine-v45-canonical` — Tasks 1–6 complete; Task 5 kill-test and Task 6 browser/deployment validation passed 15 Dec 2026.

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**
>
> **Be early versus consensus, late versus uncertainty, and never let useful optionality die unused.**

## Architecture

- `index.html` — permanent dashboard shell with no pre-seeded Gameweek or player.
- `styles.css` — self-contained visual system.
- `app.js` — live Transfer, CC #3 execution/freshness, Chip Slack, Starting XI/Bench, Goalkeeper and Captaincy engines.
- `data/gates.json` — permanent eight-gate transfer definitions and thresholds.
- `data/v45.json` — v4.5 overlay: BUY/HOLD/SELL asymmetry, combinatorial route search, hard no-upside-hit doctrine, calibrated Tail Upside and Season Regime Engine.
- `data/captaincy.json` — permanent MAX-EV captaincy scoring logic.
- `data/cheatcodes.json` — confirmed four-Cheat-Code stack, execution policy, CC #3 freshness gate and CC #4 expiry policy.
- `data/lineup.json` — Starting XI + Bench Engine specification.
- `data/goalkeeper.json` — Goalkeeper Engine specification.
- `docs/current/` — canonical master tracker and current machine-development documentation.
- `docs/research/` — OR1 research and Cheat Code evidence.
- `docs/archive/` — frozen historical audits and snapshots preserved for provenance.
- `AI_HANDOFF.md` — mandatory instructions/state handoff for future assistants.
- `docs/current/NEXT_ASSISTANT_START_HERE_2026-12-26.md` — current GW17 deadline handoff and chip sequence decision.

## Runtime / stale-state policy

There is **no repository-level live squad/Gameweek JSON snapshot**. The old GW12 `state.json` demo was removed because it could be mistaken for current truth.

Browser state is deliberately split:

- **Weekly decision workspaces** — transfer candidate, captain pool and CC #3 freshness ledger — use `sessionStorage`. They survive an accidental page refresh but do not silently return in a later browser session/Gameweek.
- **Owned 15-man squad workspace** uses `localStorage` so the user does not need to rebuild the squad after every refresh/session. It contains user-entered workspace data, not repository truth.
- Legacy persistent candidate/captain/freshness keys are deleted on boot.

Current prices, projections, injuries, market information and deadline evidence must still be researched or entered fresh for each decision.

## Transfer Engine

The eight gates determine **eligibility for ranking**, not an automatic buy.

- Ordinary transfers are evaluated over both 3GW and 5GW horizons.
- A bad next fixture does not close the gate by itself.
- Price is an affordability and whole-squad opportunity-cost input; a predicted rise/fall can affect execution timing but cannot create expected value.
- A passing player must still be compared with other passing candidates and the best alternative use of the transfer/budget.
- A falsifier is written before entry.

## Cheat Code #3 — Information Optionality + Freshness Gate

**Research early. Commit late.**

The default execution window is approximately the final 24 hours, but early execution remains allowed when a qualified move faces genuinely plan-breaking price/structure risk and no major information event remains pending.

Before an execution path is approved:

- record source/model name and its actual update timestamp;
- require at least one credible source updated within 24 hours;
- retain older sources for provenance but mark them **STALE** and exclude them from current disagreement;
- if current credible start probabilities span **more than 20 percentage points**, flag **HIGH MODEL DISAGREEMENT** and require manual review;
- direct current conflict between ruled-out and playable availability also blocks automatic execution;
- expected-minutes spread is displayed but is not yet a standalone blocker.

This is an information-quality control, not a new source of football EV.

## Starting XI + Bench Engine

The owned 15-man squad is entered without any pre-seeded Gameweek/player state.

The engine:

- requires the official 2 GKP / 5 DEF / 5 MID / 3 FWD squad structure;
- enumerates every legal starting formation;
- uses current consensus xPts as the primary XI-selection signal;
- uses availability/role validity as hard eligibility controls;
- uses start probability, expected minutes and model spread only as near-tie/confidence inputs when xPts already includes minutes;
- reports the closest legal starter-versus-bench xPts margin;
- labels close calls **LOW / MEDIUM / HIGH confidence** rather than pretending certainty.

Outcome regret never rewrites the ex-ante rule.

## Goalkeeper Engine

Goalkeeper selection is separate from goalkeeper transfers.

- consensus xPts ranks the two owned keepers;
- availability and role integrity are hard gates;
- model spread, expected minutes and start probability break genuine near-ties;
- the output shows the xPts edge and a confidence label.

A small edge such as 3.3 vs 3.0 is a preference, not certainty.

## Captaincy Engine

Captaincy is a separate decision layer from player acquisition.

The captain engine:

- hard-checks availability and role integrity;
- uses cross-model xPts consensus as the dominant input;
- makes small auditable adjustments for ceiling, points routes, fixture and model robustness;
- uses ownership/rank leverage only as a tiny tie-breaker;
- returns a captain and vice-captain ranking.

The permanent formula is stored in `data/captaincy.json`. No player is pre-seeded.

## Confirmed Cheat Code stack

1. **Market mispricing before consensus** — who deserves investigation/entry.
2. **The market has a timing problem** — when wider consensus is arriving and whether we are chasing.
3. **Information optionality** — when we should commit, with the final-window freshness/disagreement gate.
4. **Expiry congestion** — when waiting on chips becomes more expensive than preserving optionality.

Combined doctrine:

> **Be early versus consensus, late versus uncertainty, and never let useful optionality die unused.**

The Cheat Codes never override availability, repeatability, 3–5GW EV, affordability, falsifiers or the OR1 opportunity test.

## Chip Slack Engine

**Chip Slack = remaining legal execution slots in the current half (including the current GW) − unused chips remaining.**

- Comfortable slack: normal chip hurdles.
- Tight slack: pre-plan sequencing and lower additive TC/BB hurdles.
- Zero slack: every remaining Gameweek is an execution slot if all remaining chips are to be used.
- TC/BB are additive and may use relaxed validated thresholds as expiry pressure rises.
- FH/WC are structural; expiry creates urgency but cannot manufacture expected value. Wildcard is never auto-forced.

Reference thresholds live in `data/cheatcodes.json`.

## Historical integrity

Never rewrite a frozen pre-deadline audit after results. When an audit is no longer current, archive it and write a separate completed audit.

Post-Gameweek audits must grade modules separately:
- Transfer
- Captaincy
- Starting XI / Bench
- Goalkeeper
- Chips
- Cheat Code execution / information quality

A bad realised outcome is not automatically a bad decision.

## Branch policy

Work only on feature branches. Never commit directly to `main`.


## OR1 v4.5 RC1 — Task 5 integration state

v4.5 is layered onto the canonical v4.4 branch rather than replacing it.

New decision layers:
- **BUY / HOLD / SELL asymmetry** with HOLDABLE / FRAGILE / BROKEN states and a No-Trade Zone.
- **Combinatorial Transfer Search**: direct 1FT, funded 2FT, bank-and-build, emergency rescue only.
- **Hard no-upside-hit doctrine**: a -4 is not an aggression tool.
- **Tail Upside** using explicit P(10+)/P(15+)/P(20+) only in genuinely near-equal decisions.
- **Season Regime Engine** with a GW8 maturity floor.

Task 5 recalibrations:
- Tail activation tightened to **0.20** with maximum **±0.10** adjustment.
- extra-FT opportunity cost is stress-tested over **0.25–1.25 next-five xPts**, central 0.75, rather than treated as exact.
- emergency-hit break-even uses explicit one-GW projections, never a 3GW-average proxy.
- final CC #3 freshness applies to **both candidate and outgoing player** and blocks execution when the gate input materially disagrees with the current ledger.
- an unaffordable but football-valid target can be **FOOTBALL QUALIFIED · ROUTE REQUIRED** rather than falsely labelled a bad player.
- captaincy refuses to finalize until **every selected starter** has captain evidence.

Canonical kill-test:
`docs/research/OR1_v4.5_TASK5_INTEGRATION_REGRESSION_2026-12-15.md`

The immutable GW13 frozen audit remains byte-identical by SHA.


## v4.5 Task 6 deployment state

Task 6 is complete. The canonical v4.5 RC1 branch was deployed to Vercel and browser-tested against the real rendered app.

- branch: `fpl/or1-machine-v45-canonical`
- validated commit: `e683af9c094824578f815dc27709e94df48fb688`
- preview deployment: `dpl_FR2qsMxuhzMKL5UWP52JntmiYtZC`
- deployment state: **READY / preview**
- report: `docs/research/OR1_v4.5_TASK6_DEPLOYMENT_VALIDATION_2026-12-15.md`

The next step is live FPL operation, not another engineering stage: complete the GW17 vs GW18 Free Hit optimization and deadline run. GW16 audit completed; GW17 is not frozen.


## v5 research branch only — 26 Dec 2026
The operational v4.5 system described above is unchanged. The six-stage v5 initial research implementation is integrated separately at `fpl/v5/index.html`. **Do not use v5 as an operational decision authority.** Start with `fpl/docs/current/OR1_V5_TASK6_CHECKPOINT_2026-12-26.md` (paths relative to repository root), then Task5 prospective holdout and existing actual-account handoff. Run local static server from repository root and open `/fpl/v5/`. Full archived integration, static MILP and catalog-enriched tests passed; browser E2E, direct live transport, model calibration, availability/transfer gate and competitive release criteria remain open. No deployment or production promotion. Strict zero subscription/freemium dependencies. Do not alter the frozen GW17 research holdout or canonical v4.5 branch.
