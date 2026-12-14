# OR1 Machine v4.5 — Task 1/6
## BUY / HOLD / SELL Asymmetry Engine

Status: **IMPLEMENTED ON `fpl/or1-machine-v45` — regression-tested architecture, thresholds provisional**

### Problem

v4.4 used one acquisition framework for transfer decisions. That is correct for deciding whether a new player deserves entry, but incomplete for deciding whether an already-owned player should be sold.

The missing distinction is:

> **BUY ≠ HOLD ≠ SELL**

An owned player has no acquisition cost. Selling them consumes transfer flexibility and may force the manager to rebuy later. Therefore failure to meet a fresh BUY threshold is not, by itself, a SELL signal.

### v4.5 states

#### Candidate acquisition standard
A fresh BUY still uses the strict eight-gate entry test, including:
- start probability >= 85%
- expected minutes >= 70
- repeatable points engine
- 3–5 GW horizon
- competitive EV
- squad structure
- falsifier
- OR1 opportunity test

#### Current-player state

**HOLDABLE**
- start probability >= 70%
- expected minutes >= 55
- repeatable engine intact
- no explicit role/squad-structure problem

Execution hurdle against a HOLDABLE player: **+3.0 next-five xPts**.

**FRAGILE HOLD**
- below the normal HOLD floor but not below the broken floor
- no hard repeatability/structure break

Execution hurdle: **+2.0 next-five xPts**.

**BROKEN / SELL CANDIDATE**
Any of:
- start probability < 60%
- expected minutes < 45
- repeatable engine broken
- explicit role/squad-structure problem

Execution hurdle falls to **0.0 next-five xPts**, but the replacement must still pass the acquisition gates. A broken asset does not justify buying a bad replacement.

### No-Trade Zone

When:
1. the candidate passes the hard acquisition gates;
2. the current player remains HOLDABLE; and
3. the candidate edge is positive but below +3.0 next-five xPts,

the output is:

> **NO-TRADE ZONE · HOLD CURRENT**

This is deliberately different from REJECT BUY. The candidate may be good; the transaction is not yet good enough.

### Regression cases

#### Case A — Jackson: HOLD can be correct while BUY is wrong
GW15 project snapshot:
- Jackson start probability: ~85%
- expected minutes: ~67

As a fresh candidate, 67 expected minutes fails the 70-minute BUY threshold.

As an already-owned player, 85% / 67 minutes sits comfortably inside HOLDABLE territory.

Expected result:
- **Unowned Jackson:** not automatically BUY.
- **Owned Jackson:** HOLD unless a replacement clears the transfer hurdle.

This formalises the Mike/OR1 example without hindsight-fitting his 20-point haul.

#### Case B — Mbeumo → Gibbs-White
GW15 project snapshot:
- Mbeumo: ~91% start, ~67 expected minutes → HOLDABLE
- Gibbs-White: strong minutes and a material medium-term projection edge

Because the current player is HOLDABLE, the candidate must earn at least +3.0 next-five xPts. On the final GW15 evidence used by the project, the edge cleared that level.

Expected result:
- **EXECUTE BUY / SELL CURRENT**

This shows that HOLDABLE does not mean untouchable.

#### Case C — broken asset
If an owned player falls to 55% start probability / 40 expected minutes, or loses the repeatable role, the current state becomes BROKEN.

A candidate that passes all acquisition gates and is not worse over the next five can replace them immediately.

Expected result:
- **BROKEN / SELL CANDIDATE**
- execution hurdle 0.0
- still no permission to buy a weak replacement

### Guardrails

- Market ownership cannot turn HOLD into SELL.
- A price rise cannot turn REJECT BUY into BUY.
- CHASE RISK cannot force a sale.
- Failure to qualify as a fresh BUY does not imply an owned player should be sold.
- The thresholds above are **v4.5 provisional calibration defaults** and must survive later regression/holdout testing before being treated as stable constants.

### Code integration

Implemented in:
- `fpl/data/machine.json`
- `fpl/app.js`
- `fpl/index.html`
- `fpl/README.md`
- `fpl/AI_HANDOFF.md`

New Transfer Gate outcomes:
- **EXECUTE BUY / SELL CURRENT**
- **NO-TRADE ZONE · HOLD CURRENT**
- **HOLD CURRENT · DO NOT BUY**
- **REJECT BUY**
- **QUALIFIES · CURRENT STATE NEEDED**

Task 1 is complete when syntax and regression checks pass.
