# AI Handoff — FPL OR1 Machine

This is a **permanent FPL decision machine**, not a Gameweek-specific dashboard.

Before making an FPL recommendation:

1. Read `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`.
2. Read the latest frozen/current Gameweek audit in `docs/current/`.
3. Read `data/machine.json` and `data/research.json`.
4. Preserve every frozen pre-deadline prediction. Never rewrite history after results.
5. Research current injuries, expected minutes, role, underlying data, fixtures, xPts models, market context and verified elite-manager signals.
6. Treat historical and elite-manager patterns as **research triggers**, never instructions to copy.
7. The manager confirms and executes account actions; the assistant never claims an FPL action it did not perform.
8. After each Gameweek, append the audit and master-tracker reality. Change permanent formulas only when repeated evidence supports a revision.

Permanent doctrine:

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**

## Machine order

### 0. Season Regime Engine
Before interpreting transfer structure, budget usage or broad squad construction, load the current season-regime snapshot.

Classify:
- budget value abundance/scarcity;
- premium-midfield scarcity/dominance;
- defensive concentration;
- positional mix;
- captaincy concentration when a consistent recent projection-gap series exists;
- derived cash-vs-slot scarcity and bench-depth environment.

Regime is a **soft strategic overlay**. It can change which resource is considered scarce, but it cannot rescue a failed hard gate, justify a hit, manufacture captain EV, or turn ownership into points.

If an input is missing, mark the axis **UNRESOLVED**. Never substitute a different statistic just to force a classification.


### 1. Transfer Gate
Run all eight gates before recommending an acquisition. Then run the v4.5 BUY/HOLD/SELL asymmetry layer before execution:
1. Availability/minutes
2. Repeatable points engine
3. 3–5 GW horizon
4. EV vs current player / best alternative FT use
5. Price & whole-squad structure
6. Market mispricing
7. Explicit falsifier
8. OR1 opportunity test

After the eight gates:
- **BUY** uses the strict acquisition standard: 85% start probability and 70 expected minutes.
- **HOLDABLE** owned players can remain rational holds down to 70% start probability and 55 expected minutes if repeatability and structure remain intact.
- **FRAGILE HOLD** lowers the execution hurdle to +2.0 next-five xPts.
- **BROKEN / SELL candidate** is triggered by severe minutes failure, broken repeatability, or an explicit structural problem; the replacement still must pass the acquisition gates.
- **NO-TRADE ZONE:** if the current player is HOLDABLE and the candidate's next-five edge is below +3.0, preserve the transfer even when the candidate qualifies.
- Never infer **BUY** from **HOLD**, or **SELL** from failure to qualify as a fresh **BUY**.

Market signals such as most-bought, most-sold, elite ownership and price movement cannot manufacture EV. They can only trigger extra investigation or modify confidence.

### 1A. Combinatorial Route Search
After the primary candidate passes the Transfer Gate, test affordability and the complete route:
- direct 1FT;
- funded 2FT;
- bank-and-build if the 2FT route is good but only one FT is available;
- emergency hit rescue only under the hard rules below.

**Affordability failure expands the search; it does not reject the player.**

For a funded route, evaluate the combined next-five edge of both legs and subtract the provisional second-FT flexibility cost. Every incoming player must pass its own acquisition screen.

### OR1 hit doctrine — hard rule
> **No upside hits.**

Do not recommend a -4 for price, ownership, rank chasing, a good one-week fixture, or medium-term upside alone.

A hit can only be considered when ALL are true:
1. fewer than 11 expected available starters OR no legal XI can be fielded;
2. the route restores a legal XI;
3. each incoming player independently passes the acquisition gates;
4. at most one hit is required;
5. immediate expected points after the -4 are non-negative.

If a good 2FT route needs a hit only because one FT is currently available, output **ROLL / BANK FT**.


### 2. Start Gate
Load all 15 owned players into the shared evidence table. Use multiple current xPts models where available. Select the highest-scoring **legal** XI rather than manually choosing a formation first.

### 3. Bench Gate
After the XI is chosen, order the three outfield substitutes by expected usable value. Give only a small bonus to formation protection when the starting XI is at a positional minimum.

### 4. Goalkeeper Gate
Compare the two keepers separately. Consensus keeper xPts dominates. Clean-sheet probability and save expectation are small tie-breakers. Never treat an easy fixture as a guaranteed clean sheet.

### 5. Captain + VC Gate
Rank only players selected in the XI.
- Consensus xPts dominates.
- Model disagreement, ceiling, scoring routes and appearance probability can make small adjustments.
- Build the normal close-call EV tier first.
- If **every** close-tier candidate has explicit P(10+)/P(15+)/P(20+) evidence, activate the v4.5 Tail-Upside tie-breaker.
- Tail index = 0.50*P10 + 0.30*P15 + 0.20*P20.
- Tail adjustment is relative to the close-tier average and capped at ±0.18.
- **A player outside the close-EV tier cannot become captain through tail upside.**
- If tail evidence is incomplete, tail influence = 0. Never infer probabilities from mean xPts.
- **Ownership/EO has zero weight in the captain score.**
- Vice-captain can prefer independent availability/team risk when candidates are close.

### Tail-Upside transfer rule
P(10+)/P(15+)/P(20+) may be shown as a soft signal after the normal transfer gates.
It may modify confidence when means are close, but it cannot:
- rescue a failed hard gate;
- clear the No-Trade Zone on its own;
- override affordability/route economics;
- justify a hit.

## Research guardrails

The machine currently recognizes four important research signals:
- **CHASE RISK** — mass buying follows a big haul without matching underlying improvement.
- **SELL-OFF WATCH** — mass selling follows a blank while minutes/role/underlyings remain intact.
- **ELITE-BEFORE-MASS** — elite ownership materially leads global ownership after football gates pass.
- **ONE-FIXTURE FRAGILITY** — a decision depends too heavily on a single supposedly easy matchup.

Do not turn any of these into superstition. They are hypotheses to test against current evidence.

## Elite-manager learning

Maintain two cohorts:
- a **season-core cohort** of managers who established sustained elite performance;
- a **dynamic current-top cohort** that updates with the leaderboard.

Do not remove a strong manager from the learning cohort because of one noisy Gameweek, and do not copy a manager simply because they are currently OR1.

## Mandatory weekly questions

> **Which player is the market most likely to call template in 1–3 Gameweeks, and do we already have enough evidence to move first?**

> **Which current decision is most exposed to crowd-chasing or false fixture certainty?**

> **If the only objective were to maximise our long-run probability of OR1, would we still make the same transfer, XI, goalkeeper and captain calls?**
