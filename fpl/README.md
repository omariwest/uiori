# FPL OR1 Machine

A permanent, auditable decision operating system for the OR1 project.

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**

The machine is **not tied to a Gameweek**. A Gameweek supplies evidence; the same engines process it, produce calls, and are then audited after the deadline.

## Engine order

0. **Season Regime Engine** — detects whether the current FPL environment is value-abundant, premium-driven, defence-concentrated, attack-heavy, bench-rich or captain-anchor-heavy.
1. **Transfer Gate + Route Search** — eight-gate acquisition test, BUY/HOLD/SELL asymmetry, combinatorial direct/funded route search, and market-overreaction warnings.
2. **Start Gate** — selects the highest-scoring legal XI from the 15-player squad.
3. **Bench Gate** — ranks first, second and third outfield substitutes while respecting formation protection.
4. **Goalkeeper Gate** — compares both keepers with a dedicated model.
5. **Captain + VC Gate** — ranks only the selected XI using MAX-EV, robustness and the bounded v4.5 tail-upside tie-breaker; ownership has zero scoring weight.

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

## Combinatorial transfer search (v4.5)

Affordability is no longer a terminal rejection.

If a target is too expensive directly, the Machine can evaluate:
- **ROLL / HOLD**;
- **DIRECT 1FT** when affordable;
- **FUNDED 2FT** using a downgrade/funding leg;
- **BANK FT / BUILD ROUTE** when the 2FT route is attractive but only one free transfer exists;
- **EMERGENCY HIT RESCUE** only when the squad is genuinely broken.

The funded route is scored on the **whole combination**:

`main target next-5 edge + funding-leg next-5 edge - second-FT flexibility cost`

The second free transfer currently carries a provisional **0.75 next-five xPts flexibility cost**. A funded route must beat the direct route by at least **0.5** after that cost before the Machine prefers the extra transaction. Both values are provisional and will be stress-tested in Task 5.

### OR1 hit discipline

> **Never take a -4 for upside.**

A hit is blocked for:
- a price rise;
- ownership / EO;
- a one-week fixture;
- captaincy leverage;
- a larger medium-term ceiling by itself.

A hit can enter the candidate set only when:
1. the current squad cannot reasonably field a legal XI or has fewer than 11 expected available starters;
2. the proposed route restores that XI;
3. every incoming player independently passes the acquisition gates;
4. no more than one hit is required; and
5. immediate expected points **after the -4** are non-negative.

If a strong two-transfer route needs a hit only because we have one FT, the default is **ROLL / BANK FT**, not `-4`.


## Tail-upside layer (v4.5)

A mean projection does not describe the whole scoring distribution. v4.5 can therefore ingest explicit:
- **P(10+ points)**
- **P(15+ points)**
- **P(20+ points)**

These probabilities are optional evidence inputs. The Machine **does not derive them from mean xPts**. If reliable probabilities are unavailable, the tail layer turns itself off rather than inventing a distribution.

### Captaincy

The captain process is now:

1. **Mean/reliable EV** creates the existing close-call tier.
2. **Robustness** adjusts for model disagreement, routes and availability.
3. **Tail upside** may break the tie only when every player in that close tier has complete P10/P15/P20 evidence.

Tail index:

`0.50*P10 + 0.30*P15 + 0.20*P20`

The tail adjustment is relative to the close-tier average and capped at **±0.18 score**.

Critical guardrail:

> **A player outside the close-EV tier cannot become captain because of tail upside.**

Ownership/EO remains zero weight.

### Transfers

For transfers, P10/P15/P20 is a **soft distribution signal only**. It can reveal that two players with similar means have different explosive ceilings, but it cannot:
- rescue a failed hard gate;
- clear the no-trade zone by itself;
- make an unaffordable route good;
- justify a hit.

The point is to understand the **shape of uncertainty**, not replace expected value with ceiling chasing.


## Season Regime Engine (v4.5)

The Machine no longer assumes every FPL season has the same economics.

It can classify:
- **VALUE_ABUNDANT / BALANCED / VALUE_SCARCE**
- **PREMIUM_SCARCE / BALANCED / PREMIUM_DOMINANT**
- **CONCENTRATED / BALANCED / BROAD defence**
- **DEFENSIVE_HEAVY / MIXED / ATTACK_HEAVY**
- **OPEN / MIXED / ANCHOR_HEAVY captaincy**
- derived **CASH_LOOSE_SLOT_SCARCE** vs **CASH_TIGHT_PREMIUM_PRESSURE**
- **CHEAP_DEPTH_AVAILABLE** vs scarce bench depth

The current research snapshot is loaded from `data/research.json`; users can overwrite it with fresher evidence in the Regime panel.

### What regime is allowed to change

Regime is a **strategic overlay**, not a player picker.

It can change:
- whether cash or squad slots are treated as the scarce resource;
- how suspicious we are of forcing expensive premiums;
- whether defensive value should be concentrated into proven ecosystems;
- whether playable bench depth has low or high opportunity cost;
- how broad captaincy research should be.

It cannot:
- rescue a failed hard Transfer Gate;
- bypass BUY/HOLD/SELL;
- justify a hit;
- create captain EV;
- turn ownership into points.

### Current 2026/27 snapshot through GW15

The stored research snapshot classifies the season as:
- **VALUE_ABUNDANT**
- **PREMIUM_SCARCE** in midfield
- **CONCENTRATED defence**
- **DEFENSIVE_HEAVY** top-end scoring
- **CASH_LOOSE_SLOT_SCARCE**
- **CHEAP_DEPTH_AVAILABLE**
- captaincy **UNRESOLVED** until a consistent four-GW projection-gap series is stored

This means the Machine should be comfortable leaving money in the bank, treat productive squad slots as more scarce than cash, avoid buying premium midfielders for status alone, and respect proven defensive ecosystems.

All thresholds remain provisional until Task 5 regression testing.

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
