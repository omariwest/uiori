# START HERE — Next Assistant Handoff
## FPL OR1 Project — 15 Dec 2026

This file is the operational bridge from the completed v4.5 engineering conversation to the next live FPL conversation.

## 1. Canonical machine

**Use:** `fpl/or1-machine-v45-canonical`

**Machine:** OR1 **v4.5 RC1**  
**Task 1–6:** COMPLETE  
**Task 5 kill-test:** PASS WITH RECALIBRATION  
**Task 6 browser/deployment validation:** PASS  
**Validated commit:** `e683af9c094824578f815dc27709e94df48fb688`

Do **not** use the obsolete `fpl/or1-machine-v45` branch as the release base.

Task 6 report:
`docs/research/OR1_v4.5_TASK6_DEPLOYMENT_VALIDATION_2026-12-15.md`

Preview deployment:
- project: `fpl-or1-machine`
- deployment: `dpl_FR2qsMxuhzMKL5UWP52JntmiYtZC`
- target: preview
- state: READY
- branch URL: `https://fpl-or1-machine-git-fpl-or1-machine-v-6bffce-amarsaaliomer-6121.vercel.app`

The preview may require Vercel Authentication. Generate a new temporary share link if the user needs direct access; do not rely on an expired token.

## 2. First live task in the new conversation

**Do not redesign the Machine.**

The first job is:

> **Verify whether GW15 is fully complete. If complete, finish the GW15 audit from the frozen/executed decision, update the master/current state, archive the completed GW15 record, then immediately prepare the GW16 INITIAL v4.5 Machine output.**

If GW15 is not yet complete, preserve the frozen decision and wait for the final match/result before closing the audit.

Use fresh web research for current FPL facts and GitHub for canonical project state.

## 3. Critical GW15 repository gap

GitHub currently contains:

`docs/current/GW15_INITIAL_SYSTEM_OUTPUT_2026-12-08.md`

That file is **early-window historical evidence only**. It is not the final executed GW15 command.

The prior conversation froze and the user executed the following final command, but a canonical frozen GW15 file was not written to GitHub before the deadline.

### Executed GW15 final command — preserve exactly

**Transfer**
- Mbeumo → Gibbs-White
- no second transfer
- no hit

**Formation: 4-4-2**

**Starting XI**
- GK: Verbruggen
- DEF: Muharemović — De Cuyper — Gabriel — Ajer
- MID: Wirtz — Tavernier — Gibbs-White — Groß
- FWD: Barry — Haaland

**Captain:** Haaland  
**Vice:** De Cuyper

**Bench**
- GK: Kinsky
- 1: Hill
- 2: Evanilson
- 3: M. Sangaré

**Chips**
- Free Hit: NO
- Wildcard: NO

The transfer was executed by the user before the GW15 deadline.

### Post-deadline information

After the deadline Brentford confirmed that **Kris Ajer was absent because of a bug picked up during the week**. This was not actionable after lock and must not be used to rewrite the pre-deadline process.

Because Hill was first outfield bench, verify the official autosub outcome when auditing GW15.

The user also showed a LiveFPL post about possible Van Hecke absence causing large autosub exposure among top managers, including Muharemović/Hill. Treat this only as post-deadline outcome/rank context, not as pre-deadline decision evidence.

## 4. GW15 audit rules

Do not infer final points/rank from this handoff.

Before writing a completed audit, verify:
- official final GW15 points;
- final overall rank;
- all player points;
- actual autosubs;
- captain/vice result;
- Mbeumo vs Gibbs-White realised comparison;
- transfer pair delta AND whole-team marginal delta;
- XI/bench close calls;
- GK decision;
- chip decision;
- current squad value / money in bank if available;
- current unused chips and Chip Slack entering GW16.

Keep the audit ex ante:
- bad result ≠ bad decision;
- good result ≠ good decision;
- do not tune v4.5 because of one outcome.

The user explicitly wants the Machine examined for structural failures, but not hindsight fitted.

## 5. Current intended squad after the executed GW15 transfer

Unless official team state/user screenshot shows otherwise:

**GKP**
- Verbruggen
- Kinsky

**DEF**
- Muharemović
- De Cuyper
- Gabriel
- Ajer
- Hill

**MID**
- Wirtz
- Tavernier
- Gibbs-White
- Groß
- M. Sangaré

**FWD**
- Barry
- Haaland
- Evanilson

Before the next decision, verify the actual FPL squad, bank, free transfers, flags and prices. Repository state is not a substitute for fresh account state.

## 6. v4.5 rules that are now mandatory

### BUY / HOLD / SELL asymmetry
- BUY is harder than HOLD.
- HOLDABLE: >=70% start and >=55 expected minutes with repeatability/structure intact; healthy replacement hurdle +3 next-five xPts.
- FRAGILE HOLD: +2 hurdle.
- BROKEN / SELL candidate: <60% start, <45 expected minutes, broken repeatability or structural failure; hurdle 0, while incoming still must pass acquisition gates.
- Correct HOLD does not imply correct BUY.

### Combinatorial Transfer Search
If a target is unaffordable, do not discard him.
Search:
- direct 1FT;
- funded 2FT;
- bank-and-build;
- emergency rescue only.

A football-valid target can be:
> **FOOTBALL QUALIFIED · ROUTE REQUIRED**

Stress-test extra-FT opportunity cost at 0.25 / 0.75 / 1.25 next-five xPts.

### Hit doctrine
> **NO UPSIDE HITS.**

A -4 enters only for emergency squad repair:
- fewer than 11 expected starters / no legal XI;
- route restores XI;
- incoming players pass;
- max one hit;
- explicit immediate EV after -4 is non-negative;
- medium-term route hurdle clears.

Do not use hits for rank chasing, EO, price, captaincy leverage or attractive upside.

### Tail Upside
Captaincy remains MAX-EV first.

Tail evidence must be explicit P(10+)/P(15+)/P(20+). Never derive it from mean xPts.

Tail activates only within **0.20** of the captain leader and is capped at **±0.10**.

If tail distributions are missing, Tail = OFF.

GW13–GW15 do not contain frozen tail distributions, so do not claim hindsight hauls prove tail alpha.

### Season Regime
No structural regime classification before **GW8**.

Regime is strategic context only. It cannot:
- rescue a failed transfer gate;
- justify a hit;
- create captain EV;
- manufacture an ownership edge.

### CC #3 freshness hardening
Final execution needs timestamped current evidence for:
- incoming candidate;
- outgoing/current player.

Current credible start-probability spread >20pp on either side blocks automatic execution.

If the Transfer Gate input has drifted >20pp from the current evidence ledger, output:
> **RERUN GATE**

Fresh evidence must feed the decision, not merely be displayed beside it.

### Captaincy coverage
Run XI first.

Every selected starter must have captain evidence before finalizing.

Missing one starter:
> **CAPTAIN POOL INCOMPLETE**

Rank leverage remains tiny. CC #5 is still EMPTY.

## 7. Confirmed Cheat Codes — exactly four

1. **Market Mispricing Before Consensus**
2. **The Market Has a Timing Problem**
3. **Information Optionality — Research Early, Commit Late**
4. **Expiry Congestion — Optionality Has a Deadline**

Do not invent CC #5.

Permanent guardrails:

> **Don't target differentials. Target mispricing.**

> **Be early versus consensus, but late versus uncertainty.**

> **FPL points are only valuable before they happen.**

> **Careful. Chasing rank is not permission to make worse decisions.**

> **Never manufacture leverage. Earn the right to use leverage by first having near-equal EV.**

## 8. User operating style

For weekly runs the user wants **Machine output, not a conversational football opinion**.

Prefer:
- concise decision boards;
- evidence/gates;
- explicit WAIT / EXECUTE / HOLD / CHIP verdicts;
- strong challenge when evidence disagrees with the user;
- no repetitive explanation of doctrine already stored in GitHub.

The user wants the system to become the manager.

Do not ask unnecessary clarifying questions if fresh research/account screenshots can resolve the state.

## 9. Required read order for the next assistant

1. `AI_HANDOFF.md`
2. this file
3. `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`
4. `docs/research/OR1_v4.5_TASK5_INTEGRATION_REGRESSION_2026-12-15.md`
5. `docs/research/OR1_v4.5_TASK6_DEPLOYMENT_VALIDATION_2026-12-15.md`
6. `data/v45.json`
7. `data/gates.json`
8. `data/captaincy.json`
9. `data/cheatcodes.json`
10. `data/lineup.json`
11. `data/goalkeeper.json`
12. GW14 frozen/completed audits and GW15 initial board as historical evidence.

## 10. Immediate completion sequence

Once GW15 is final:

**A. Audit GW15**  
Create the completed/frozen canonical GW15 record without changing pre-deadline facts.

**B. Update master state**  
Record final points, OR, squad state, chip state and v4.5 lessons only if structural.

**C. Clean current folder**  
Move/mark the GW15 initial board historical as appropriate. Do not leave it looking like an active instruction.

**D. Start GW16**  
Run a fresh v4.5 INITIAL cycle:
- Season Regime;
- squad health;
- BUY/HOLD/SELL states;
- combinatorial candidate branches;
- XI + GK;
- full-starting-XI captain pool;
- Chip Slack;
- CC #3 execution state.

Do not freeze GW16 early unless the Machine says execution is justified.

---

**Handoff status: READY.**

The engineering conversation ends here. The next conversation should return to playing the game.
