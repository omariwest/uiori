# OR1 Machine v4.5 — Task 2/6
## Combinatorial Transfer Search

Status: **IMPLEMENTED ON `fpl/or1-machine-v45` — syntax/UI checks passed; thresholds provisional**

### Problem

v4.4 could correctly reject a direct move on affordability, but that was not enough. A target can be good while the direct route is impossible. The correct question is:

> **Can we reach the target through a better complete transfer combination?**

Affordability failure must therefore expand the search rather than terminate it.

### Search order

1. **ROLL / HOLD**
2. **DIRECT 1FT**
3. **FUNDED 2FT**
4. **BANK FT / BUILD ROUTE**
5. **EMERGENCY HIT RESCUE**

### Whole-route scoring

For a funded route:

`netNext5 = mainTargetEdge + fundingLegEdge - secondFTFlexibilityCost - hitCost(if any)`

Current provisional values:
- second-FT flexibility cost: **0.75 next-five xPts**
- route-switch buffer: **0.50 next-five xPts**
- hit cost: **4 actual points**
- maximum emergency hits: **1**

The funding incoming player must have passed its own acquisition gates. A cheap downgrade cannot be used merely because it releases money.

### Direct route

If:

`bank + main outgoing sale value >= target price`

the direct route is feasible.

It still has to clear the BUY/HOLD/SELL execution hurdle from Task 1.

### Funded route

If direct is unaffordable, or a second move improves the complete board, test:

`bank + main outgoing sale + funding outgoing sale >= target price + funding incoming price`

The funding move may lose projected points. That loss is explicitly included in the complete route.

A two-transfer route is not preferred over a direct route unless its net next-five value beats the direct route by the route-switch buffer after the flexibility charge.

### Bank-and-build

If the best route requires two transfers but only one FT is available:

> **ROLL / BANK FT**

The Machine records the funded path for the next deadline instead of converting the missing FT into a -4.

This is the default response to an attractive but non-urgent two-transfer route.

### OR1 hit doctrine

Public tracking checked 14 Dec 2026 showed Michael Roberts / Michael's Team at OR1 with **0 hits through GW15**. This is observational evidence, not causal proof.

The OR1 project nevertheless adopts a stronger hard operating rule:

> **NO UPSIDE HITS.**

A hit cannot be justified by:
- price movement;
- ownership or EO;
- rank chasing;
- a one-week fixture;
- captaincy leverage;
- medium-term upside alone.

A hit enters the route set only when ALL conditions are true:
1. fewer than 11 expected available starters OR the current squad cannot field a legal XI;
2. the route restores a legal XI;
3. every incoming player independently passes acquisition gates;
4. at most one hit is required;
5. immediate expected points after subtracting the -4 are non-negative.

Sources for the OR1 observation:
- https://fpl.jammythings.com/
- https://fplcat.com/blog/michaels-team-new-fpl-number-one

### Regression cases

#### A — 1 FT, strong 2FT route, healthy squad
Example:
- main target next-five edge +6
- funding loss -1
- second-FT flexibility cost -0.75
- only 1 FT

Whole route before any hit: **+4.25**.

Expected v4.5 output:
- hit branch **BLOCKED**
- **ROLL / BANK FT → build route**

#### B — 2 FTs, same route
No hit is required.

Whole-route edge: **+4.25**.

Expected output:
- **EXECUTE FUNDED 2FT** when the Task-1 execution hurdle is cleared.

#### C — huge upside but healthy legal XI
Even if a hit-funded route projects a very large medium-term edge, if the current squad can field a legal XI:

Expected output:
- **HIT BLOCKED · OR1 NO-HIT RULE**

This is intentional. Upside does not unlock a hit.

#### D — broken XI, hit still negative immediately
If the squad has fewer than 11 expected starters but the move produces negative immediate EV after -4:

Expected output:
- **HIT BLOCKED**

#### E — broken XI, route restores XI, one hit, immediate EV >= 0
If all incoming players pass and the net immediate edge after -4 is non-negative:

Expected output:
- **EMERGENCY HIT RESCUE** may enter the candidate set.

It is still not automatic; the whole route must clear the relevant execution hurdle.

#### F — route needs two hits
Expected output:
- **BLOCKED**

v4.5 allows at most one emergency hit.

### Code integration

Implemented in:
- `fpl/data/machine.json`
- `fpl/data/research.json`
- `fpl/app.js`
- `fpl/index.html`
- `fpl/README.md`
- `fpl/AI_HANDOFF.md`
- season master discovery board

### Guardrails

- An unaffordable player is not automatically bad.
- A funding move is not free.
- Two transfers are not automatically better than one.
- A price rise is feasibility information, not expected points.
- Hits are emergency repair tools, not aggression tools.
- Route thresholds remain provisional until Task 5 regression testing.


### Validation snapshot — 14 Dec 2026

- JavaScript syntax: **PASS**
- machine.json parse: **PASS**
- route-search UI fields: **PASS**
- 1 FT + healthy squad + strong funded route: **PASS → ROLL / BANK FT**
- 2 FTs + same route: **PASS → EXECUTE FUNDED 2FT**
- huge upside + healthy legal XI + -4 required: **PASS → HIT BLOCKED**
- broken XI + negative immediate EV after -4: **PASS → HIT BLOCKED**
- broken XI + restored legal XI + non-negative immediate EV after -4: **PASS → EMERGENCY HIT RESCUE eligible**
- route requiring two hits: **PASS → BLOCKED**
