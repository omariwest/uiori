# FPL OR1 Machine

A permanent, auditable decision operating system for the OR1 project.

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**

The machine is **not tied to a Gameweek**. A Gameweek supplies evidence; the same engines process it, produce calls, and are then audited after the deadline.

## Engine order

1. **Transfer Gate** — eight-gate acquisition test plus the v4.5 BUY/HOLD/SELL asymmetry layer and market-overreaction warnings.
2. **Start Gate** — selects the highest-scoring legal XI from the 15-player squad.
3. **Bench Gate** — ranks first, second and third outfield substitutes while respecting formation protection.
4. **Goalkeeper Gate** — compares both keepers with a dedicated model.
5. **Captain + VC Gate** — ranks only the selected XI using MAX-EV; ownership has zero scoring weight.

## Architecture

- `index.html` — permanent OR1 Machine interface.
- `styles.css` — self-contained visual system.
- `app.js` — all five decision engines and browser persistence.
- `data/machine.json` — permanent engine rules, formulas and thresholds.
- `data/research.json` — measured historical priors and elite-manager research triggers.
- `docs/current/` — canonical season master and frozen/current Gameweek audits.
- `docs/research/` — research that may inform future engine revisions.
- `docs/archive/` — historical snapshots preserved for provenance.
- `AI_HANDOFF.md` — mandatory protocol for future assistants.

There is deliberately **no live GW12/GW13 seed file**. The 15-player workspace starts blank and persists locally in the browser. Historical Gameweek evidence belongs in audits and research, not in permanent engine defaults.

## Evidence philosophy

The browser never invents football data. For each deadline, load current evidence such as:
- multiple xPts models;
- appearance probability and expected minutes;
- role/underlying statistics;
- clean-sheet and save projections for goalkeepers;
- ownership and elite ownership for context;
- current transfer-market signals.

Consensus xPts is the dominant input for XI, goalkeeper and captaincy decisions. Reliability and ceiling adjustments are intentionally small.

## Market-overreaction layer

Historical transfer data is used as a **warning system**, not a contrarian scoring bonus.

- A heavily bought player after a haul can trigger **CHASE RISK**.
- A heavily sold player whose role/underlyings remain sound can trigger **SELL-OFF WATCH**.
- A large elite-vs-global ownership gap can trigger **ELITE-BEFORE-MASS** research.
- A thesis dominated by one supposedly easy fixture triggers **ONE-FIXTURE FRAGILITY**.

None of these signals can rescue a move that fails minutes, repeatability, EV or structure.

## BUY / HOLD / SELL asymmetry (v4.5)

The Machine no longer assumes that the threshold to **buy** a player is the same as the threshold to **keep** one already owned.

- **BUY standard:** candidate still uses the strict acquisition gates, including 85% start probability and 70 expected minutes.
- **HOLDABLE:** an owned player can remain a valid hold down to 70% start probability and 55 expected minutes when role/repeatability remain intact.
- **FRAGILE HOLD:** below the normal hold floor, a replacement needs only a +2.0 next-five edge to execute.
- **BROKEN / SELL candidate:** severe minutes failure, broken repeatability, or a structural problem reduces the execution hurdle to 0, but the replacement must still pass the acquisition gates.
- **NO-TRADE ZONE:** when the owned player is healthy and a candidate passes the eight gates but creates less than +3.0 next-five xPts, default to **HOLD CURRENT / DO NOT BUY**.

This formalises the project's transfer-cost asymmetry: **attractive is not enough; a transfer must earn the transaction.** Thresholds are provisional v4.5 calibration defaults, not universal FPL constants.

## Freeze and audit

Before each deadline:
1. Load current evidence.
2. Run all relevant engines.
3. Challenge the outputs.
4. Freeze the final decision record.

After the Gameweek:
1. Append actual outcomes.
2. Grade process separately from result.
3. Update the master tracker.
4. Revise a permanent formula only when repeated evidence justifies it.

Never rewrite a frozen forecast after seeing the result.

## Persistence and backend

The current version is deterministic and personal. Browser `localStorage` keeps temporary workspace inputs. GitHub remains the canonical knowledge store.

A backend should be added only when we want automatic FPL sync, cross-device persistence, scheduled evidence ingestion, or structured historical model calibration.

## Branch policy

Work on feature branches. Never commit directly to `main`.
