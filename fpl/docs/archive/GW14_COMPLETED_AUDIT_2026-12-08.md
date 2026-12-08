# GW14 Completed Audit — 8 Dec 2026

**Status:** COMPLETED / POST-RESULT  
**Machine tested:** OR1 v4.4  
**Frozen baseline:** `GW14_FROZEN_SYSTEM_OUTPUT_2026-12-05.md`  
**Integrity rule:** the frozen pre-deadline output is preserved unchanged in the archive.

## Official account result from user screenshots

- GW14 points: **55**
- GW14 average: **48**
- Difference vs average: **+7**
- GW rank: **3,126,258**
- Total points: **841**
- Overall rank: **768,403**
- Previous OR: **907,725**
- Rank improvement: **139,322 places**
- Squad value: **£101.5m**
- Bank: **£0.5m**
- Chips used: **none**

The GW14 team screenshot contains Muharemović and no Van Hecke, matching the frozen transfer recommendation. A separate post-Gameweek transfer panel shows 0 current Gameweek transfers; this is treated as the post-GW14/current-GW counter rather than evidence against the GW14 squad sheet.

## Realised team

### Starting XI
- Verbruggen — **9**
- Muharemović — **4**
- Hill — **1**
- Gabriel — **10**
- Wirtz — **2**
- Tavernier — **2**
- Mbeumo — **2**
- Groß — **3**
- Evanilson — **2**
- Barry — **8**
- Haaland (C) — **12** from 6 raw

### Bench
- Kinsky — **3**
- De Cuyper — **6**
- Ajer — **2**
- M. Sangaré — **2**

Total: **55**

---

# Module scorecard

## 1. Transfer Engine — PROCESS PASS / ONE-WEEK OUTCOME MIXED

Frozen move:
> **Van Hecke → Muharemović**

Realised pair comparison:
- Muharemović: **4**
- Van Hecke: **2**
- pair-level realised gain: **+2**

But the whole-team counterfactual is more subtle.

The frozen no-transfer optimiser had De Cuyper in the XI and Van Hecke benched. De Cuyper scored **6**. Therefore:
- actual post-transfer XI slot: Muharemović **4**
- no-transfer optimal XI slot: De Cuyper **6**
- immediate whole-team marginal effect vs rolling: **−2**

This does **not** invalidate the transfer decision:
- the Machine projected the transfer to raise the GW14 XI by **+1.23 xPts**;
- the transfer thesis was explicitly **3–5GW**, not one week;
- the incoming beat the outgoing directly;
- the negative one-week team marginal came from De Cuyper outperforming his projection.

### Transfer thesis status
- 1GW pair result: **+2**
- 1GW whole-team marginal vs no-transfer optimiser: **−2**
- 3GW thesis: **OPEN — audit after GW16**
- 5GW thesis: **OPEN — audit after GW18**

Do not change transfer weights from this result.

## 2. Goalkeeper Engine — STRONG PASS

Frozen:
- Verbruggen consensus: **3.50**
- Kinsky consensus: **2.80**
- edge: **+0.70**
- confidence: **MEDIUM**

Realised:
- Verbruggen: **9**
- Kinsky: **3**

Realised GK selection gain: **+6**

This is a clean success for the new Goalkeeper Engine.

## 3. Starting XI / Bench Engine — PROCESS PASS / REALISED BENCH MISS

The frozen XI was legal and MAX-EV.

The closest call was explicitly:
> **Groß over De Cuyper by +0.27 xPts — LOW confidence**

Realised:
- Groß: **3**
- De Cuyper: **6**

So the close call reversed by **3 points**, exactly the kind of outcome LOW confidence is supposed to allow.

A hindsight-optimal use of De Cuyper could have replaced one of the 2-point starters and added up to **+4**. That is diagnostic only.

Mbeumo was also labelled LOW-confidence because of model disagreement. He ultimately played **75 minutes** and scored **2**, showing the minutes warning was real but did not justify an automatic bench/sell.

No XI thresholds should be changed from one Gameweek.

## 4. Captaincy Engine — ACCEPTABLE PROCESS / OUTCOME MISS / COVERAGE WARNING

Frozen:
- Haaland machine score: **6.07**
- Hill: **5.80**
- Tavernier: **5.55**
- Evanilson: **5.36**
- Wirtz: **5.16**
- Barry: **4.94**
- Mbeumo excluded from captaincy due unresolved role/minutes disagreement

Realised:
- Haaland: **6 raw → 12 captain**
- Hill: **1**
- Tavernier: **2**
- Evanilson: **2**
- Wirtz: **2**
- Barry: **8**

Within the frozen captain pool, Barry was the best realised alternative. Barry captain instead of Haaland would have added **+2** total team points.

Across the full starting XI, Gabriel scored **10** and was the best realised captain. Gabriel captain instead of Haaland would have added **+4**.

### Engineering warning
The permanent doctrine says captaincy should be MAX-EV among owned starters, but the live captain pool was manually curated and did not automatically enumerate every owned starter (e.g. Gabriel, Verbruggen, Muharemović, Groß).

This did not obviously change the ex-ante winner because Gabriel's frozen lineup xPts was materially below Haaland's, but it is a real coverage gap.

**Required engineering fix before a future deadline:** automatically seed/evaluate every eligible owned starter in the Captaincy Engine, while keeping the same scoring weights.

Do **not** increase rank-leverage or alter captaincy weights because Gabriel happened to score 10.

## 5. Chip Engine — PASS

Frozen:
- WC + FH unused
- Chip Slack = **+4 / COMFORTABLE**
- no chip

Realised team:
- **55 vs 48 average**
- no evidence that a structural chip was required

Entering GW15:
- remaining legal slots GW15–GW19 = **5**
- unused chips = **2**
- **Chip Slack = +3 / COMFORTABLE**

No chip-rule change.

---

# Cheat Code audit

## CC #1 — Market mispricing before consensus
**PASS / thesis open**

Muharemović entered with a forward-looking football case and beat Van Hecke 4–2 in GW14. The multi-GW thesis remains open.

## CC #2 — The market has a timing problem
**PASS / first-week evidence consistent, not proof**

Barnes was the most-bought GW14 player after a 15-point GW13 haul. He scored **2** in GW14. Mbeumo also scored **2**.

The Machine correctly refused to rank Barnes above a stronger marginal transfer simply because the market was chasing him.

One week is consistent with CC #2's historical regression but does not independently prove it.

## CC #3 — Information optionality
**STRONG PASS**

Muharemović's final-window models converged tightly (93–94%) and execution passed.

Mbeumo's models disagreed materially. The Machine exposed the disagreement instead of hiding it, but did not convert uncertainty into an automatic sell/bench. Mbeumo then started and played 75 minutes.

This is exactly the intended behaviour:
> disagreement requires review; it does not manufacture a football conclusion.

## CC #4 — Expiry congestion
**PASS**

No chip was forced with comfortable slack.

Entering GW15: **+3 / COMFORTABLE**.

## CC #5
**EMPTY**

No change.

---

# Forecast calibration

Frozen post-transfer raw XI projection: **52.57 xPts**.

Frozen projected total including Haaland captain extra: approximately **58.35**.

Realised:
- raw XI before captain extra: **49**
- final total: **55**

Errors:
- raw XI error: **−3.57**
- final captain-adjusted error: **−3.35**

This is a small miss relative to the team total and does not indicate a systematic calibration problem.

---

# Hindsight ceiling — diagnostic only

From the same 15:
- best obvious lineup hindsight improvement: De Cuyper 6 replacing a 2-point starter → **+4**
- best realised captain: Gabriel 10 instead of Haaland 6 → **+4**

Approximate same-15 hindsight ceiling: **63**

Actual: **55**

Gap: **8**

This is not a claim that the Machine “lost 8 predictable points.” Most of the gap comes from outcomes that were not ex-ante favourites.

---

# Overall v4.4 verdict after first live Gameweek

> **🟢 CORE WORKING — FIRST LIVE TEST PASSED, WITH ONE ENGINEERING GAP**

What worked:
- team beat average by **+7**
- OR improved by **139,322 places**
- transfer pair won **+2**
- GK engine won **+6**
- CC #3 behaved exactly as designed
- no unnecessary chip
- projection finished only ~3.35 points above actual

What needs attention:
1. **Captaincy candidate coverage must auto-include every eligible owned starter.**
2. Continue tracking transfer decisions at the **whole-team marginal level**, not just incoming vs outgoing.
3. Do not change XI/GK/captaincy weights from one realised Gameweek.
4. Keep the Muharemović transfer thesis open through GW16/GW18.

No evidence supports a v4.5-style model rewrite. The correct response is a small engineering hardening of captaincy coverage before the next live deadline.
