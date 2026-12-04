# GW13 Frozen Pre-Deadline Audit — 2 Dec 2026

**Status:** FROZEN / PRE-RESULT  
**Purpose:** This file is the immutable baseline for the post-GW13 audit. Do not rewrite it after results.

## Account state at lock

- Overall points before GW13: **732**
- Overall rank shown at lock: **1,047,158**
- Squad value: **£100.6m**
- Money in bank after transfer: **£0.6m**
- GW13 transfers used: **1**
- Transfer cost: **0 pts**
- Remaining first-half chips: **Wildcard, Free Hit**
- Bench Boost: already used GW1
- Triple Captain: already used GW3

## Executed transfer

**2 Dec 2026, 01:34 local time**

> **IN: James Hill**  
> **OUT: Riccardo Calafiori**

The transfer history marks this move as **GW13**.

### Frozen machine rationale

The OR1 Machine ranked Hill above retaining Calafiori over the 3–5GW horizon.

Reference evidence used by the machine at decision time:
- Hill start probability: approximately **100%**
- Calafiori start probability: approximately **92%**
- Hill next-3 xPts: approximately **13.2**
- Calafiori next-3 xPts: approximately **11.3**
- Hill next-5 xPts: approximately **22.3**
- Calafiori next-5 xPts: approximately **19.7**
- Hill was low-owned relative to Calafiori, but ownership was treated only as market information after football EV passed.

**Transfer Gate verdict:** qualified and ranked #1.  
**Hit verdict:** no hit.  
**CC #3 execution verdict:** final window; execution approved after late recheck.

Frozen falsifier:
> Hill loses his nailed role, Bournemouth's defensive/DefCon profile materially deteriorates, or his five-GW advantage over retaining Calafiori disappears.

## Cheat Code audit at lock

### CC #1 — Market mispricing before consensus
Hill qualified as a lower-owned player with a forward-looking EV case that passed the football gates. Low ownership itself was not treated as value.

### CC #2 — The market has a timing problem
The machine explicitly rejected selling Mbeumo merely because of recent blanks / sell pressure. Forward EV had not deteriorated enough to justify spending the FT there.

### CC #3 — Information optionality
The move was executed inside the final deadline window after waiting for late information. Execution time was about **56 minutes before the 02:30 deadline**.

### CC #4 — Expiry congestion
Unused first-half chips at lock: **WC + FH = 2**.

Remaining legal execution slots from GW13 through GW19, including GW13: **7**.

> **Chip Slack = 7 − 2 = +5**

Verdict: **COMFORTABLE**.  
No chip was used. Expiry pressure was not high enough to manufacture a Wildcard or Free Hit case.

## Final GW13 team

### Starting XI

**GK**
- Kinsky

**DEF**
- Van Hecke
- Hill
- Gabriel

**MID**
- Wirtz **(VC)**
- Tavernier
- Mbeumo
- Groß

**FWD**
- Evanilson
- Barry
- Haaland **(C)**

### Bench order

1. **GK:** Verbruggen
2. **1st outfield substitute:** De Cuyper
3. **2nd outfield substitute:** Ajer
4. **3rd outfield substitute:** M. Sangaré

## Captaincy freeze

**Captain:** Haaland  
**Vice-captain:** Wirtz

The captaincy engine treated this separately from the transfer decision and selected the highest owned-squad MAX-EV option rather than using transfer novelty or ownership protection as the deciding rule.

## Chip freeze

**No chip.**

Wildcard and Free Hit remain available for the first half.

## What must be measured after GW13

Do not judge only by total Gameweek points.

Post-GW13 audit must separately compare:

1. **Hill vs Calafiori**
   - GW13 raw points
   - minutes / start
   - underlying defensive and attacking routes
   - whether the 3–5GW transfer thesis remains alive

2. **Mbeumo hold**
   - points and minutes
   - whether the market sell wave was justified by new evidence or was mostly reaction to past blanks

3. **Captaincy**
   - Haaland raw and doubled return
   - Wirtz raw return
   - best realistic owned alternative
   - process grade vs realised outcome

4. **Goalkeeper**
   - Kinsky vs Verbruggen

5. **Bench**
   - De Cuyper / Ajer / M. Sangaré vs lowest-scoring starter
   - whether bench order was defensible ex ante

6. **CC #4**
   - confirm no structural chip opportunity was missed
   - recalculate Chip Slack for the next deadline

7. **Forecast calibration**
   - compare any locked expected-points estimate/range with actual only if a numerical forecast was frozen before deadline

## Integrity rule

This file must remain unchanged after GW13 results. The post-Gameweek review must be written as a separate audit so the project cannot rewrite the pre-deadline thesis with hindsight.
