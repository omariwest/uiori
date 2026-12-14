# OR1 Machine v4.5 — Task 4/6
## Season Regime Engine

Status: **IMPLEMENTED ON `fpl/or1-machine-v45` — current/contrast regression tests passed; thresholds provisional**

### Problem

FPL strategy should not assume every season has the same economic structure.

A Salah-dominant season, a value-heavy season and a season where defence supplies many of the highest-scoring assets create different constraints. The scarce resource can be:
- cash;
- premium access;
- squad slots;
- defensive-team slots;
- bench quality;
- captain research attention.

v4.5 therefore promotes **season regime** to an explicit state variable.

### Regime axes

#### 1. Budget value

Inputs:
- percentage of current top-10 scorers priced at £8.0m or less;
- number of current top-10 scorers priced under £6.0m.

States:
- VALUE_ABUNDANT
- BALANCED
- VALUE_SCARCE

Current provisional thresholds:
- VALUE_ABUNDANT: top-10 ≤£8m share >=60% AND at least 3 top-10 players under £6m;
- VALUE_SCARCE: share <=35% AND no more than 1 top-10 player under £6m.

#### 2. Premium midfield

Metric:

`best premium MID points / best MID priced ≤£8.0m points`

Premium is currently defined as £9.0m+.

States:
- PREMIUM_SCARCE: ratio <0.90
- BALANCED
- PREMIUM_DOMINANT: ratio >1.10

This is not a claim that premium players are permanently bad or good. It asks whether the price tier is currently buying a real scoring advantage.

#### 3. Defensive concentration

Metric:

`mean clean-sheet rate of top-three teams / league clean-sheet rate`

States:
- CONCENTRATED: >1.50
- BALANCED
- BROAD: <1.20

This corrects a common perception error: a season can feel bad for clean sheets while the real issue is that they are concentrated in unexpected teams.

#### 4. Positional mix

Input:
- DEF/GKP among the top 10 overall scorers.

States:
- DEFENSIVE_HEAVY: >=4
- MIXED
- ATTACK_HEAVY: <=1

#### 5. Captaincy concentration

Input:
- average xPts gap between the top two captain candidates across the last four Gameweeks.

States:
- OPEN: <=0.50
- MIXED
- ANCHOR_HEAVY: >=1.50
- UNRESOLVED when a consistent series is not stored.

Season points are **not** accepted as a substitute for captain xPts.

### Derived states

#### CASH_LOOSE_SLOT_SCARCE

Activated when:
- VALUE_ABUNDANT
- PREMIUM_SCARCE

Strategic meaning:
- money in the bank is not automatically wasted;
- productive squad slots can be more scarce than budget;
- do not spend money merely because it exists;
- a premium player must earn the slot on football EV.

#### CASH_TIGHT_PREMIUM_PRESSURE

Activated when:
- VALUE_SCARCE
- PREMIUM_DOMINANT

Strategic meaning:
- funding access matters more;
- premium access can justify planning;
- cheap enablers carry more structural importance.

#### Bench environment

- 3+ sub-£6m players in top 10 → CHEAP_DEPTH_AVAILABLE
- 0 → CHEAP_DEPTH_SCARCE
- otherwise BALANCED

This is deliberately a rough regime signal, not a substitute for current bench xPts.

### Current 2026/27 snapshot through GW15

Research snapshot stored 14 Dec 2026:

- Current top 10: Haaland 101 (£15.8), Groß 92 (£6.3), De Cuyper 91 (£5.7), Vuskovic 89 (£5.5), Gabriel 82 (£8.3), Verbruggen 82 (£4.9), Wirtz 82 (£8.0), Tavernier 81 (£6.9), Jackson 81 (£7.1), Evanilson 80 (£6.7).
- 8/10 = **80%** cost £8.0m or less.
- 3/10 cost under £6.0m.
- Best premium midfielder: Bruno Fernandes, 71 at £11.7m.
- Best ≤£8m midfielder: Pascal Groß, 92 at £6.3m.
- Premium/value midfielder ratio: **0.772**.
- League clean-sheet rate: ~28%.
- Brighton: 60%; Arsenal: 47%; Spurs: 43%.
- Top-three mean clean-sheet rate: **50%**.
- Defensive-concentration ratio: **1.79x**.
- 4 DEF/GKP are in the top 10 overall.
- Captaincy concentration: **UNRESOLVED**.

Sources:
- https://fantasy.premierleague.com/en/player-list/
- https://www.thekneejerk.uk/fpl-stats
- https://statz.ai/fpl/stats/points
- https://statz.ai/competitions/premier-league/stats/teams/clean-sheets
- https://theyshoot.com/stats/premier-league/clean-sheets/

### Current Machine classification

- VALUE_ABUNDANT
- PREMIUM_SCARCE
- CONCENTRATED defence
- DEFENSIVE_HEAVY
- CASH_LOOSE_SLOT_SCARCE
- CHEAP_DEPTH_AVAILABLE
- captaincy UNRESOLVED

### Strategic output for the current season

1. **Cash is not the scarce resource.**
   Leaving money in the bank is allowed when the best football assets are cheaper.

2. **Slots are scarce.**
   Especially in productive positions, the question is not “how do we spend £100m?” but “which five mids / five defenders / three forwards deserve the limited places?”

3. **Do not force premium midfield.**
   A premium midfielder must beat cheaper options after role, minutes, fixtures and whole-squad opportunity cost.

4. **Defence is concentrated, not dead.**
   Prefer proven defensive ecosystems over traditional-club reputation.

5. **Cheap playable depth is real.**
   Bench order and rotation have more value when inexpensive substitutes are capable of genuine returns.

6. **Captaincy remains evidence-led.**
   The Machine refuses to label the season OPEN or ANCHOR_HEAVY until a consistent recent captain-projection-gap series exists.

### Historical contrast

2024/25 entered with six midfielders priced £9.5m or higher, five of whom had exceeded 200 points in the previous campaign. Salah then scored a record 344 points and became an unusually powerful captain anchor.

Sources:
- https://www.premierleague.com/en/news/4079934
- https://www.premierleague.com/en/news/4320685

2025/26 finished with Haaland 239, Bruno Fernandes 235, Gabriel 209 and Semenyo 202 above 200, a different scoring/economic distribution from the current 2026/27 value-heavy snapshot.

Source:
- https://www.fantasyfootballretro.com/seasons/2025-26/players/

### Guardrails

Season regime is a **strategic overlay** only.

It cannot:
- rescue a failed hard Transfer Gate;
- bypass BUY/HOLD/SELL asymmetry;
- make an unaffordable route good;
- justify a hit;
- create captain EV;
- turn ownership into expected points.

If an axis is missing evidence, output **UNRESOLVED**.

### Regression design

#### Current 2026/27 case

Inputs:
- 80% top-10 ≤£8m
- 3 top-10 under £6m
- premium MID 71 vs value MID 92
- league CS 28%, top-three mean 50%
- 4 DEF/GKP in top 10
- captain gap missing

Expected:
- VALUE_ABUNDANT
- PREMIUM_SCARCE
- CONCENTRATED
- DEFENSIVE_HEAVY
- CASH_LOOSE_SLOT_SCARCE
- CHEAP_DEPTH_AVAILABLE
- captaincy UNRESOLVED

#### Opposite synthetic regime

Inputs:
- 25% top-10 ≤£8m
- 0 top-10 under £6m
- premium MID 300 vs value MID 210
- league CS 30%, top-three mean 34%
- 1 DEF/GKP in top 10
- captain gap 1.8

Expected:
- VALUE_SCARCE
- PREMIUM_DOMINANT
- BROAD defence
- ATTACK_HEAVY
- CASH_TIGHT_PREMIUM_PRESSURE
- CHEAP_DEPTH_SCARCE
- ANCHOR_HEAVY captaincy

This confirms the engine is not hard-coded to call every season “2026/27”.

### Code integration

Implemented in:
- `fpl/data/machine.json`
- `fpl/data/research.json`
- `fpl/app.js`
- `fpl/index.html`
- `fpl/styles.css`
- `fpl/README.md`
- `fpl/AI_HANDOFF.md`
- season master log

### Status

Task 4 architecture is complete.

All thresholds remain provisional until Task 5 historical regression testing.


### Validation snapshot — 15 Dec 2026

- JavaScript syntax: **PASS**
- machine.json parse: **PASS**
- Regime UI + six-item navigation: **PASS**
- Current 2026/27 snapshot: **PASS → VALUE_ABUNDANT / PREMIUM_SCARCE / CONCENTRATED / DEFENSIVE_HEAVY / CASH_LOOSE_SLOT_SCARCE / CHEAP_DEPTH_AVAILABLE / captaincy UNRESOLVED**
- Opposite synthetic premium-heavy season: **PASS → VALUE_SCARCE / PREMIUM_DOMINANT / BROAD / ATTACK_HEAVY / CASH_TIGHT_PREMIUM_PRESSURE / CHEAP_DEPTH_SCARCE / ANCHOR_HEAVY**
- Missing evidence: **PASS → all dependent axes UNRESOLVED**
- Regime overlay changes strategic warnings only; Transfer hard-gate and no-hit logic remains unchanged.
