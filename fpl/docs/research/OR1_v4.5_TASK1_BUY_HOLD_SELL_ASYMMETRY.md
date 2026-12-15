# OR1 Machine v4.5 — Task 1/6
## BUY / HOLD / SELL Asymmetry Engine — canonical RC

**Canonical implementation:** `fpl/or1-machine-v45-canonical` on top of OR1 v4.4.

> **BUY ≠ HOLD ≠ SELL.**

A fresh acquisition has a higher evidence burden than retaining an already-owned player. Failure to qualify as a new BUY is not a SELL instruction.

### Current thresholds

Fresh BUY still requires the normal eight-gate entry process, including:
- start probability >= 85%
- expected minutes >= 70
- repeatable points engine
- 3–5 GW EV
- complete route/structure feasibility
- falsifier and OR1 test

Owned-player states:
- **HOLDABLE:** start >=70%, expected minutes >=55, repeatable role intact, no structural failure. Replacement hurdle: **+3.0 next-five xPts**.
- **FRAGILE HOLD:** below normal hold floor but not broken. Replacement hurdle: **+2.0**.
- **BROKEN / SELL CANDIDATE:** start <60%, minutes <45, repeatability broken, or explicit role/structure failure. Replacement hurdle: **0.0**, but the incoming still must pass acquisition gates.

### No-Trade Zone

A candidate can be a good FPL player and still be a bad transaction. If the current player is HOLDABLE and the replacement edge does not clear +3.0 next-five xPts, preserve the transfer.

### Task 5 regression

- **GW13 Hill over Calafiori:** survives only when the final-window outgoing-player evidence is used. The current timestamped Calafiori evidence (~18% start) classifies him BROKEN, so Hill's +2.6 five-GW edge clears the 0 hurdle. Using the older ~92% input would have put the move in the No-Trade Zone; this is why v4.5 now applies the CC3 freshness ledger to both candidate and outgoing player and blocks execution if fresh evidence has moved materially from the gate input.
- **GW14 Muharemović over Van Hecke:** +5.53 five-GW edge clears the +3 HOLDABLE hurdle.
- **GW15 initial Barnes over Tavernier:** +3.1 clears the +3 HOLDABLE hurdle, but eligibility does not override CC3 timing; initial board remains WAIT.
- **GW15 final Gibbs-White over Mbeumo:** Mbeumo's ~91% start / ~67 expected minutes is HOLDABLE; the final multi-model medium-term edge clears +3, so the final direct move remains compatible with v4.5.
- **Jackson:** ~85% start / ~67 expected minutes fails the fresh BUY minutes standard, while the same player would be HOLDABLE if already owned. This preserves the Mike/OR1 hold-vs-buy distinction without using Jackson's later haul as evidence.

### Status

**SURVIVES TASK 5.** Thresholds remain operational defaults and should continue to be audited, but no GW13–GW15 replay requires removal or reversal.
