# OR1 Machine v4.5 — Task 2/6
## Combinatorial Transfer Search + OR1 No-Upside-Hit Doctrine — canonical RC

**Canonical implementation:** `fpl/or1-machine-v45-canonical`.

Affordability failure expands the search; it does not automatically reject the target.

### Route order

1. ROLL / HOLD
2. DIRECT 1FT
3. FUNDED 2FT
4. BANK FT / BUILD ROUTE
5. EMERGENCY HIT RESCUE

A target can now be **FOOTBALL QUALIFIED · ROUTE REQUIRED** when its football/EV gates pass but no complete feasible route has been loaded.

### Whole-route accounting

A funded route includes:
- main-target next-five edge;
- funding-leg next-five gain/loss;
- cost of consuming the extra FT;
- hit cost if an emergency hit is legally eligible.

Task 5 found that a single 0.75 xPts “FT flexibility cost” created false precision. RC1 now stress-tests a range:
- **0.25 best-case**
- **0.75 central**
- **1.25 worst-case**

A funded route is auto-executable only if it clears the relevant Task-1 hurdle even at the **1.25 worst-case** flexibility cost. If only the central case clears, output **ROUTE SENSITIVE · MANUAL REVIEW**.

### Hard hit doctrine

> **NO UPSIDE HITS.**

A -4 cannot be unlocked by price, EO, rank chasing, a good fixture, captaincy leverage, or medium-term upside.

A single hit may enter only when ALL are true:
1. fewer than 11 expected available starters OR no legal XI;
2. the route restores a legal XI;
3. every incoming independently passes its acquisition screen;
4. at most one hit is needed;
5. explicit one-Gameweek EV **after subtracting -4** is non-negative;
6. the complete route also clears the medium-term execution hurdle.

Task 5 removed an unsafe approximation: emergency-hit EV is now evaluated using explicit **candidate/current GW xPts**, never 3GW edge divided by three.

### Regression

- Healthy XI + enormous 2-transfer upside + only 1 FT → **ROLL / BANK FT**.
- Same route with 2 FTs → **EXECUTE FUNDED 2FT** when robust under the flexibility-cost range.
- Broken XI + one hit + restored XI + non-negative immediate EV → hit may enter as **EMERGENCY HIT RESCUE**.
- Two hits → blocked.
- Jackson-type unaffordable target no longer has to be conceptually discarded because of price; however Jackson himself still fails the fresh acquisition case on preserved pre-deadline evidence.

### Status

**SURVIVES TASK 5 WITH RECALIBRATION.** The architecture is retained; flexibility cost is now a sensitivity band and emergency-hit testing requires explicit one-week projections.
