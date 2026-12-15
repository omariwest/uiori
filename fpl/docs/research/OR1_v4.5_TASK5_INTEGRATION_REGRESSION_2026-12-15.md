# OR1 Machine v4.5 — Task 5/6
## Canonical Integration + Historical Regression / Attempt to Kill v4.5

**Date:** 15 Dec 2026  
**Branch:** `fpl/or1-machine-v45-canonical`  
**Base:** `fpl/or1-system-v1` (validated OR1 v4.4)  
**Build state:** **v4.5 RC1**

## Purpose

Task 5 is not a feature-design task. Its job is to try to make Tasks 1–4 fail against preserved pre-deadline evidence, detect integration regressions, and remove or recalibrate anything that would make the validated v4.4 Machine worse.

Frozen outcomes are not allowed to rewrite pre-deadline inputs.

## Canonical-source discovery

The first v4.5 development branch, `fpl/or1-machine-v45`, had been forked from the older `fpl/or1-machine-v2` branch.

That was a real integration regression because the mature live v4.4 system is on `fpl/or1-system-v1` and contains later hardening that the older base did not have:
- CC #3 timestamped Freshness Gate;
- >20pp model-disagreement block;
- Chip Slack / Expiry Congestion engine;
- formal Starting XI + Bench engine;
- dedicated Goalkeeper Engine and confidence labels;
- session-scoped weekly decision state;
- post-GW14 captaincy-coverage requirement.

**Action:** do not promote the old v4.5 branch. A new canonical feature branch was created from `fpl/or1-system-v1`:  
`fpl/or1-machine-v45-canonical`.

All v4.5 RC work now lives there.

## Historical sources used

Exact repository sources:
- `docs/archive/GW13_FROZEN_AUDIT_2026-12-02.md`
- `docs/archive/GW13_COMPLETED_AUDIT_2026-12-04.md`
- `docs/archive/GW14_FROZEN_SYSTEM_OUTPUT_2026-12-05.md`
- `docs/archive/GW14_COMPLETED_AUDIT_2026-12-08.md`
- `docs/current/GW15_INITIAL_SYSTEM_OUTPUT_2026-12-08.md`

GW15 final command was preserved in the project conversation before results and is used only as a command-level regression reference. There is no immutable repository GW15 final file, so Task 5 does not pretend one exists.

## Immutable-history check

`GW13_FROZEN_AUDIT_2026-12-02.md` SHA on the canonical v4.5 branch:

`d3c1e29b7628bcc33dd1b55b4eb767167a88803a`

This exactly matches the original frozen SHA.

**PASS — no historical rewrite.**

---

# Regression findings

## 1. BUY / HOLD / SELL Asymmetry

### GW13 — Hill vs Calafiori

Frozen horizon:
- Hill next 3: 13.2
- Calafiori next 3: 11.3
- edge: +1.9
- Hill next 5: 22.3
- Calafiori next 5: 19.7
- edge: +2.6

A naive replay using the old frozen ~92% Calafiori start input would classify him HOLDABLE and put +2.6 below the +3 healthy-player execution hurdle.

But the completed audit preserves a timestamped pre-execution source with Calafiori at about **18% start / 45 expected minutes**. Under v4.5 that is a **BROKEN / SELL CANDIDATE**, so the execution hurdle is 0 and Hill still qualifies.

This exposes a crucial integration rule:

> The outgoing player's state must use the same final-window freshness discipline as the incoming player's state.

v4.5 RC now:
- requires current timestamped evidence for **both** candidate and current player before final execution;
- blocks >20pp current disagreement on either;
- blocks when the start-probability input used by the Transfer Gate differs by >20pp from the current ledger mean;
- instructs **RERUN GATE** when newer evidence has moved materially.

Freshness stress:
- 92% + 18% both current → 74pp range → **BLOCKED / MANUAL REVIEW**.
- 92% stale + 18% current → stale source excluded → current state may proceed using the fresh evidence after the gate is rerun.

**Task 1 verdict: SURVIVES.**

### GW14 — Muharemović vs Van Hecke

Frozen five-GW edge: **+5.53**.

Even if Van Hecke is classified HOLDABLE, +5.53 clears the +3 hurdle.

**Replay: EXECUTE DIRECT 1FT.**

### GW15 initial — Barnes vs Tavernier

Frozen initial five-GW edge: **+3.1**.  
Tavernier ~90% start / 81 expected minutes → HOLDABLE.

+3.1 clears the +3 transaction hurdle.

**Replay: QUALIFIES**, but this does not override the frozen early-window CC #3 call: **WAIT**.

This is the intended separation:
- transaction quality can pass;
- execution timing can still say WAIT.

### GW15 final — Gibbs-White vs Mbeumo

Final project evidence had Mbeumo around 91% start / 67 expected minutes → HOLDABLE. The final multi-model medium-term comparison cleared +3 on aggregate.

**Replay: EXECUTE DIRECT 1FT.**

### Jackson

Pre-deadline project snapshot:
- ~85% start
- ~67 expected minutes

Fresh BUY standard requires 70 expected minutes.

**Replay: REJECT BUY.**

If already owned, the same 85% / 67 profile is HOLDABLE.

This preserves:
> correct HOLD does not imply correct BUY.

---

## 2. Combinatorial Transfer Search / Hit Doctrine

### Branch search regression

A healthy squad with only 1 FT was given an extremely strong two-transfer funded route.

Result:
> **ROLL / BANK FT**

The -4 is blocked despite very large medium-term upside.

The exact same route with 2 FTs:
> **EXECUTE FUNDED 2FT**

This is the desired asymmetry.

### Task 5 recalibration: FT flexibility cost

The original 0.75 next-five xPts extra-FT cost was too precise for an uncalibrated opportunity-cost variable.

RC1 now tests:
- 0.25 best-case
- 0.75 central
- 1.25 worst-case

A funded route is auto-executable only when it clears the transaction hurdle at the **1.25 worst-case** assumption.

Central pass / worst-case fail:
> **ROUTE SENSITIVE · MANUAL REVIEW**

### Task 5 correction: emergency-hit immediate EV

The first canonical merge briefly used 3GW edge / 3 as an immediate-EV proxy.

Rejected.

Emergency-hit eligibility now requires explicit:
- candidate current-GW xPts;
- current-player current-GW xPts;
- funding OUT current-GW xPts;
- funding IN current-GW xPts.

A -4 can never be approved from an averaged multi-GW approximation.

### Route-verdict semantic fix

Direct unaffordability without a loaded funding route must not label a football-valid target **REJECT BUY**.

RC1 separates:
- non-route football hard gates;
- transaction hurdle;
- route feasibility.

A player can now be:
> **FOOTBALL QUALIFIED · ROUTE REQUIRED**

Execution remains blocked until a complete feasible route exists.

**Task 2 verdict: SURVIVES WITH RECALIBRATION.**

---

## 3. Tail-Upside Layer

Original development settings:
- broad close tier: 0.35
- max tail adjustment: ±0.18

Task 5 rejected this. Opposite ±0.18 adjustments can create a 0.36 head-to-head swing, enough to overturn the entire 0.35 close-call band.

RC1:
- existing captain close-call context remains 0.35;
- Tail Upside activates only within **0.20** of the top existing captain score;
- maximum tail adjustment is **±0.10**;
- all candidates in the active tail tier must have complete P10/P15/P20 evidence.

Stress tests:
- 1.00 base gap + extreme tail → tail OFF, higher EV wins.
- 0.25 gap → tail OFF.
- 0.10 gap + complete materially stronger tail → tail may decide.
- missing tail data → tail OFF.

### Historical limitation

GW13–GW15 did not freeze P10/P15/P20 distributions.

Therefore Task 5 proves the layer is **bounded and non-destructive**, but does **not** prove predictive alpha and does **not** claim it would have identified Jackson's 20-point outcome.

**Task 3 verdict: SURVIVES WITH MATERIAL RECALIBRATION; ALPHA UNPROVEN.**

---

## 4. Season Regime Engine

Task 5 identified an early-sample overfitting risk.

RC1 adds:
> **minimum Gameweek for structural classification = GW8**

Before GW8:
> **SAMPLE IMMATURE / UNRESOLVED**

Missing inputs after GW8 remain UNRESOLVED.

### Current GW15 snapshot replay

Result:
- VALUE_ABUNDANT
- PREMIUM_SCARCE
- CONCENTRATED defence
- DEFENSIVE_HEAVY
- CASH_LOOSE_SLOT_SCARCE
- CHEAP_DEPTH_AVAILABLE
- captaincy UNRESOLVED

### Early-season stress

Same data labelled as GW5:
> **UNRESOLVED**

### Opposite-regime stress

Synthetic mature premium-heavy season:
- 25% top-10 <=£8m
- 0 top-10 under £6m
- premium MID 300 vs cheaper MID 210
- broad clean sheets
- 1 DEF/GKP in top 10

Result:
- VALUE_SCARCE
- PREMIUM_DOMINANT
- BROAD defence
- ATTACK_HEAVY
- CASH_TIGHT_PREMIUM_PRESSURE

The engine is not hard-coded to call every season “2026/27”.

**Task 4 verdict: SURVIVES WITH MATURITY GUARDRAIL; THRESHOLD ALPHA STILL TO CALIBRATE.**

---

# v4.4 preservation / integration regression

The canonical RC retains:
- 24h CC #3 freshness boundary;
- >20pp current start-probability disagreement block;
- direct availability-conflict block;
- Chip Slack / additive-vs-structural chip asymmetry;
- legal XI enumeration;
- bench-order logic and starter-vs-bench confidence;
- dedicated Goalkeeper Engine and confidence labels;
- session-scoped weekly candidate/captain/freshness state;
- no live repository `state.json`;
- immutable historical audit files.

### Captaincy coverage hardening

GW14 exposed that a manually curated captain pool could omit an owned starter.

RC1 now requires:
1. run the Starting XI engine;
2. load captain evidence for **every player in the selected XI**;
3. if even one starter is missing, captaincy outputs **CAPTAIN POOL INCOMPLETE** and refuses to finalize.

Only selected starters are ranked.

Tail Upside then acts only inside the tighter 0.20 near-equal tier.

---

# Test board

| Regression | RC1 result |
|---|---|
| JS syntax | PASS |
| JSON configs | PASS |
| New UI wiring | PASS |
| Immutable GW13 SHA | PASS |
| v4.4 freshness retained | PASS |
| v4.4 Chip Slack retained | PASS |
| v4.4 XI/Bench retained | PASS |
| v4.4 GK Engine retained | PASS |
| weekly stale-state protection retained | PASS |
| GW13 Hill with fresh outgoing evidence | EXECUTE |
| GW13 92 vs 18 both current | BLOCK / REVIEW |
| GW14 Muharemović +5.53 | EXECUTE |
| GW15 initial Barnes +3.1 | QUALIFIES; timing still WAIT |
| GW15 final Gibbs-White route | EXECUTE |
| Jackson fresh BUY | REJECT |
| healthy squad + huge -4 upside | ROLL / BANK |
| same funded route with 2FT | EXECUTE |
| tail 1.00 gap | OFF |
| tail 0.25 gap | OFF |
| tail 0.10 gap | MAY DECIDE |
| regime snapshot at GW15 | expected current regime |
| same regime data at GW5 | UNRESOLVED |

---

# What Task 5 killed / changed

1. **Old v4.5 branch as release base — KILLED.**
2. **±0.18 tail bonus / full 0.35 activation — KILLED.**
3. **Single-point-estimate extra-FT cost — KILLED as false precision; replaced by sensitivity range.**
4. **3GW/3 emergency-hit EV approximation — KILLED.**
5. **“Unaffordable = reject player” semantics — KILLED.**
6. **Candidate-only final freshness — strengthened to both sides + gate-input drift protection.**
7. **Regime classification before GW8 — KILLED.**

# What Task 5 kept

- Task 1 asymmetry and No-Trade Zone.
- Task 2 combinatorial route-search concept.
- Hard no-upside-hit doctrine.
- Task 3 explicit tail-distribution concept with tighter bounds.
- Task 4 season-regime concept with maturity control.
- Every mature v4.4 module and frozen-history guardrail.

# Task 5 verdict

> **PASS — v4.5 RC1 survives the kill-test.**

This is not a claim that every new threshold has proven historical alpha.

What is proven at this stage:
- the new architecture does not need to overturn the key preserved GW13–GW15 decisions;
- it closes genuine blind spots;
- it preserves v4.4's validated modules;
- its most dangerous new components have been bounded or made fail-safe when evidence is absent.

Task 6 can now focus on final UI hardening, full browser-level validation and deployment/preview.


## Final route-engine unit-test addendum

The last source-level route tests found and fixed three implementation edge cases after the first Task 5 report draft:

1. **Funding financial affordability vs funding-player qualification were conflated.**
   - Fixed: cash feasibility is now calculated separately from whether the funding incoming passed its own gates.
   - Result: a cash-feasible but unqualified funding leg is correctly labelled **FUNDING INCOMING NOT GATE-QUALIFIED**, not “still unaffordable”.

2. **Direct-route structural failure could be bypassed after affordability.**
   - Fixed: direct and funded execution branches now explicitly block on the whole-route structure condition.
   - Result: structurally invalid route → **ROLL / HOLD**, never execute.

3. **Bank-and-build was incorrectly carrying the -4 into the future route.**
   - Fixed: the banked route is evaluated without hit cost because banking the FT is precisely what avoids the hit.
   - Unit test: healthy 1FT route with future central edge +4.25 → **ROLL / BANK FT**; same route with 2FT → **EXECUTE FUNDED 2FT · ROBUST**.

Additional direct-emergency unit test:
- 0 FT, broken XI, direct qualified replacement, route restores legal XI, explicit immediate EV after -4 positive → **EMERGENCY HIT RESCUE** is eligible without any irrelevant funding-leg checkbox.

All fixes preserve the hard rule that hits are emergency repair only.


## Final canonical validation snapshot

Final source validation after all Task 5 fixes:

- app.js syntax: **PASS**
- v45.json parse: **PASS**
- gates.json parse: **PASS**
- captaincy.json parse: **PASS**
- cheatcodes.json parse: **PASS**
- lineup.json parse: **PASS**
- goalkeeper.json parse: **PASS**
- build version: **4.5-rc1**
- canonical base recorded as v4.4: **PASS**
- tail activation window = 0.20: **PASS**
- tail cap = ±0.10: **PASS**
- regime maturity floor = GW8: **PASS**
- hard no-upside-hit policy: **PASS**
- Gate 5 complete-route semantics: **PASS**
- canonical v4.4 captaincy config SHA unchanged: **PASS**
- canonical v4.4 lineup config SHA unchanged: **PASS**
- canonical v4.4 goalkeeper config SHA unchanged: **PASS**
- immutable GW13 frozen audit SHA unchanged: **PASS**
- both-player freshness enforcement: **PASS**
- fresh-ledger vs gate-input drift guard: **PASS**
- full starting-XI captain coverage guard: **PASS**
- bank-and-build avoided-hit calculation: **PASS**
- football-qualified / route-required state: **PASS**
- no live `fpl/state.json`: **PASS**
- README / AI handoff updated for RC1: **PASS**

**TASK 5 FINAL STATUS: COMPLETE / PASS WITH RECALIBRATION.**
