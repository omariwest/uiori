# GW13 Completed Audit — 4 Dec 2026

**Status:** COMPLETED / POST-RESULT  
**Compared against:** `GW13_FROZEN_AUDIT_2026-12-02.md`  
**Integrity rule:** the frozen pre-deadline record remains unchanged. This file judges the decisions separately from the realised outcomes.

## Headline result

- GW13 points: **54**
- Gameweek average: **43**
- Relative to average: **+11**
- GW rank: **1,824,928**
- Total points: **786**
- Overall rank after GW13: **907,725**
- Frozen pre-GW13 rank: **1,047,158**
- Rank improvement: **139,433 places**
- Squad value after GW13: **£100.9m**
- Frozen squad value: **£100.6m**
- Bank: **£0.6m**

The headline result was positive, but total points alone do not decide whether the machine worked.

## Decision-by-decision audit

| Module | Frozen decision | Realised result | Process verdict |
|---|---|---:|---|
| Transfer | Calafiori → Hill, no hit | Hill **8**; Calafiori **0 / DNP** | **STRONG PASS** |
| Mbeumo | HOLD | **4** | **OPEN / defensible** |
| Captaincy | Haaland C, Wirtz VC | Haaland **8 raw / 16 captain**; Wirtz **10** | **PASS process; -2 hindsight captain gap** |
| Goalkeeper | Kinsky over Verbruggen | Kinsky **3**; Verbruggen **10** | **Defensible process; -7 realised gap** |
| Bench/XI | De Cuyper 1st bench | De Cuyper **5**; Van Hecke **0**; Tavernier **1** | **Hindsight miss; ex-ante choice defensible** |
| Chip | No chip | WC + FH preserved | **PASS** |

## 1. Transfer Engine — strong live validation

**James Hill: 8 points. Riccardo Calafiori: 0 and did not play.**

Immediate realised transfer gain: **+8 points**, with no hit.

More important than the raw eight:
- Hill played **90 minutes**.
- His GW13 return contained **no goal, assist or bonus**.
- His season defensive-contribution total remained elite; the return therefore matched the repeatable defensive route that helped him pass Gate 2 rather than depending on a random attacking haul.
- Hill has now completed **13/13 league matches for 90 minutes**.
- The market moved after the decision: Hill recorded heavy net buying in GW13 and a **£0.1m price rise**.

The original transfer thesis was 3–5 Gameweeks, so this is **not closed after one match**. The transfer is ahead after GW13, but the proper checkpoints remain after GW15 and GW17.

**Transfer Engine grade: STRONG PASS.**

## 2. CC #1 — Market mispricing before consensus

GW13 is positive live evidence for CC #1.

The machine bought Hill only after the football/EV gates passed. The immediate return was strong and the broader market then accelerated toward him.

This does **not** prove every low-owned player is valuable. It supports the intended mechanism: football evidence first, market lag second.

**CC #1 verdict: PASS / thesis strengthened.**

## 3. CC #2 — The market has a timing problem

The machine refused to spend the transfer selling Mbeumo simply because of recent blanks and sell pressure.

Mbeumo returned **4**, so there was no immediate haul that “proves” the hold. The important comparison is opportunity cost: the free transfer was used on Hill, where the immediate realised gain over Calafiori was +8.

CC #2 remains a process edge, not a one-week prediction that every mass sell will fail.

**CC #2 verdict: OPEN / no reason to change the rule.**

## 4. CC #3 — Information optionality

Execution timing worked as designed: the transfer was held until the final window and made about 56 minutes before the deadline.

However, this audit found a **data-freshness / disagreement weakness** that must be recorded.

The frozen audit recorded Calafiori's start probability at approximately **92%**. A timestamped FPLWise forecast available before execution (updated 16:36 UTC, about 58 minutes before the 17:34 UTC transfer) had Calafiori at only **18% start probability**, 45 adjusted expected minutes and 1.6 GW13 xPts.

We cannot prove from the frozen file whether the ~92% figure came from a different live model or from stale input. Either way, the machine failed to expose a very large late-model disagreement in the audit.

The transfer still went the correct direction, but **waiting has value only if the newest information is actually ingested and timestamped**.

**CC #3 verdict: PASS on timing, CALIBRATION WARNING on information freshness.**

Required upgrade:
- every final-window decision must record source timestamp for availability/minutes inputs;
- if credible start-probability models differ by >20 percentage points, flag **HIGH DISAGREEMENT** and force a manual review before execution.

## 5. Captaincy Engine

Haaland returned **8 raw**, so captaincy produced **16**. Wirtz returned **10**.

The realised hindsight captain gap was only **2 points**.

The process was supported by timestamped pre-deadline evidence: FPLWise ranked Haaland at **5.7 xPts** and Wirtz at **5.1 xPts** before GW13. The machine therefore chose the higher expected-value owned option even though Wirtz won the single realised outcome.

**Captaincy verdict: PASS. No weight change from this result.**

## 6. Goalkeeper selection

Kinsky returned **3**; Verbruggen returned **10**.

Realised hindsight gap: **7 points**.

This is a bad outcome, but not evidence that the goalkeeper decision was irrational. A timestamped pre-deadline forecast had Kinsky at **3.3 xPts** and Verbruggen at **3.0 xPts**. The expected edge was only 0.3, so the important lesson is not “always start Verbruggen”; it is that the machine should report **confidence and projection overlap**.

**Goalkeeper verdict: defensible process, poor outcome.**

Required upgrade:
- label goalkeeper calls **LOW / MEDIUM / HIGH confidence**;
- when the central xPts edge is very small and projection ranges overlap, treat the call as near-coinflip rather than presenting false precision.

## 7. Starting XI / bench

De Cuyper returned **5** from first bench while Van Hecke returned **0** and Tavernier **1**.

This is a realised bench opportunity, but current pre-deadline evidence did not clearly prefer De Cuyper: FPLWise had Van Hecke at **4.7 xPts**, Tavernier at **4.9**, and De Cuyper at **3.6**. Therefore the correct diagnosis is **outcome miss, not demonstrated process failure**.

Still, GW12 and GW13 both produced visible bench-value regret. The system should stop handling this as an informal afterthought.

Required upgrade:
- build a dedicated Starting XI + Bench optimiser;
- enumerate every legal formation;
- rank the XI on expected points, minutes/start probability and uncertainty;
- preserve autosub ordering separately from starting-XI optimisation;
- display the xPts margin between the final starter and first bench player.

## 8. Hindsight ceiling — diagnostic only

From the exact same 15-man GW13 squad, the maximum realised score in hindsight was **69**:
- Verbruggen instead of Kinsky: **+7**
- De Cuyper instead of Van Hecke: **+5**
- M. Sangaré instead of Tavernier: **+1**
- Wirtz captain instead of Haaland: **+2**

Actual: **54**. Hindsight ceiling: **69**.

This **15-point difference is not “15 points the machine should have predicted.”** It is a diagnostic decomposition. Pre-deadline projections supported several of the choices that lost in the realised sample.

The useful signal is structural: **13 of the 15 hindsight points sat in lineup/goalkeeper selection; the transfer itself added value.**

## 9. CC #4 — Expiry congestion

No chip was used in GW13, correctly preserving the structural options.

At the GW14 deadline:
- remaining legal slots GW14–GW19: **6**
- unused first-half chips: **2** (WC + FH)
- **Chip Slack = 6 - 2 = +4**

Band: **COMFORTABLE**.

There is still no reason to manufacture a Wildcard or Free Hit purely because of expiry.

**CC #4 verdict: PASS.**

## System verdict after first four-code live test

The OR1 Machine is **not 100%**, and no probabilistic FPL system can honestly be 100%.

It is also **not broken**.

The strongest conclusion from GW13 is:

> **The core transfer / mispricing / timing / chip architecture is working, but the decision system is not finished. Its biggest remaining engineering needs are data-freshness controls and explicit confidence-aware lineup/GK optimisation.**

### Keep unchanged
- Player Entry Gates
- CC #1
- CC #2
- CC #4
- MAX-EV captaincy doctrine
- no-hit default
- 3–5GW transfer horizon

### Upgrade before calling the machine mature
1. **Final-window freshness ledger** — timestamp every critical minutes/availability source and flag large model disagreement.
2. **Starting XI + Bench optimiser** — legal-formation enumeration with xPts and uncertainty.
3. **Goalkeeper confidence layer** — expose near-coinflip decisions instead of false precision.
4. **Module scorecard** — track transfer, captaincy, XI/bench, GK and chips separately over many Gameweeks.
5. **3GW/5GW transfer follow-through** — Hill must be re-audited after GW15 and GW17; one good week cannot close a multi-week thesis.

## Forecast calibration note

No total GW13 points forecast was frozen in the immutable audit. Therefore no honest total-forecast error should be invented after the fact.

## Next state

GW13 is complete.  
GW14 begins with **54 GW13 points, 786 total points, OR 907,725, £100.9m squad value, £0.6m ITB, WC + FH unused, Chip Slack +4**.

No GW14 transfer/captain/lineup decision is frozen yet.
