# OR1 Machine Upgrade Roadmap — 4 Dec 2026

**Purpose:** controlled post-GW13 build. Small checkpoints are intentional so a mistake in one module does not silently contaminate the whole machine.

## Stage 1 — Formalise the missing lineup modules
**Status: COMPLETE**

Created:
- `data/lineup.json` — formal Starting XI + Bench Engine specification.
- `data/goalkeeper.json` — formal Goalkeeper Engine specification.

Principles locked:
- xPts chooses the XI; confidence explains closeness.
- no hindsight rule changes because a bench player happened to score more.
- every legal FPL formation must be considered.
- goalkeeper calls must expose their xPts margin and confidence.
- start probability/minutes cannot be blindly multiplied into xPts if the projection already includes expected minutes.

## Stage 2 — Integrate XI/Bench + GK into the live OR1 app
**Status: COMPLETE**

Build:
- squad-entry workspace for 15 players;
- legal-formation enumeration;
- optimal XI calculation;
- dedicated goalkeeper comparison;
- bench order;
- starter-vs-bench margins;
- LOW/MEDIUM/HIGH confidence outputs;
- local-storage state with no pre-seeded Gameweek/player data.

Validation:
- use GW13 as a replay test, not as training data;
- the engine should still prefer Van Hecke over De Cuyper if fed the frozen projections;
- it should label Kinsky vs Verbruggen LOW confidence at a 0.3 xPts edge.

### Stage 2 validation completed
- `app.js` syntax check: PASS.
- DOM selector/ID regression check: PASS.
- All eight legal outfield formations are recognised.
- GW13 replay guardrail: Van Hecke 4.7 xPts remains ahead of De Cuyper 3.6 xPts; no hindsight flip.
- GW13 goalkeeper guardrail: Kinsky 3.3 vs Verbruggen 3.0 returns Kinsky with **LOW confidence**.
- Unavailable/ruled-out bench options are demoted below viable autosubs.
- No current player or Gameweek is pre-seeded; the squad workspace is user-entered and stored locally.

## Stage 3 — Strengthen CC #3 with a Final-Window Freshness Gate
**Status: COMPLETE**

Add:
- source name + timestamp for material start/minutes/availability evidence;
- stale-source warning;
- cross-model start-probability disagreement calculation;
- **HIGH MODEL DISAGREEMENT** when credible start-probability inputs differ by >20 percentage points;
- preserve existing early-transfer exception when a qualified move faces genuinely plan-breaking price/structure risk.

This is an implementation upgrade to Information Optionality, not a rejection of the historical early-vs-late research.

### Stage 3 validation completed
- Evidence ledger records candidate, source/model name, actual source-update timestamp, start probability, expected minutes, availability and credibility.
- Credible evidence older than **24h** is marked **STALE** for execution and excluded from the current-model disagreement calculation.
- At least one current timestamped credible source is required before any execution path can be approved.
- Current credible start-probability range **>20 percentage points** triggers **HIGH MODEL DISAGREEMENT** and manual review.
- Direct current conflict between `ruled_out` and a playable availability status also blocks execution.
- Expected-minutes spread is displayed for transparency but is not yet a separate automatic blocker.
- Exact GW13 stress test passes: **92% vs 18% = 74pp → HIGH MODEL DISAGREEMENT → block/manual review**.
- A stale 92% source plus a current 18% source does not manufacture disagreement; the stale source is retained only for provenance.
- The legitimate early-transfer exception still passes when the candidate has already qualified, price/structure risk is genuinely plan-breaking, no major information event is pending, and current evidence passes the freshness gate.
- Cosmetic/non-blocking price movement still returns **WAIT**.
- App syntax and DOM wiring checks pass.

## Stage 4 — System validation + handoff
**Status: COMPLETE**

Completed:
- full regression checks on Transfer, Captaincy, Chip Slack, XI/Bench, Goalkeeper and CC #3 freshness;
- targeted GW13 replay using only historically preserved inputs;
- immutable frozen-audit SHA verification;
- runtime stale-state scan;
- stale weekly localStorage bug found and fixed by session-scoping transfer/captain/freshness workspaces;
- README/runtime architecture documentation refreshed;
- Master Log and AI handoff updated;
- stable promotion approved: **OR1 Machine v4.4**.

Canonical validation record:
`docs/current/OR1_MACHINE_VALIDATION_v4.4_2026-12-04.md`.

### Stage 4 release verdict

> **v4.4 is validated for live GW14 use.**

This is a reliability/architecture promotion, not a claim of perfect predictive accuracy.

## Change-control rule

Do not change engine weights because of one realised Gameweek. Separate:
1. bad information,
2. bad model/process,
3. correct ex-ante decision + variance.

Only #1 and #2 justify engineering changes.
