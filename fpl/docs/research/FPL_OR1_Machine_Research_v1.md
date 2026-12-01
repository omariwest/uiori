# FPL OR1 Machine — Research v1

**Created:** 1 December 2026  
**Purpose:** turn repeatable historical signals into machine guardrails without converting anecdotes into superstition.

> Research creates questions. Current evidence makes decisions.

---

## 1. Crowd-transfer reaction test — last three complete seasons

### Question

Is the popular story true that the most-transferred-in player usually becomes a trap, while the most-transferred-out player often punishes sellers?

### Dataset and method

Source: Vaastav Anand's public Fantasy Premier League historical dataset:
- https://github.com/vaastav/Fantasy-Premier-League
- seasons: 2023/24, 2024/25, 2025/26
- file used per season: `data/<season>/gws/merged_gw.csv`

For each Gameweek, player rows were aggregated by FPL element ID, then the single player with the highest `transfers_in` and the single player with the highest `transfers_out` were identified. Their points in that Gameweek were compared with the prior Gameweek where available.

Sample: **114 Gameweeks**.

### Combined result

| Signal | Avg pts | Median | 0–2 pts | 5+ pts | 10+ pts |
|---|---:|---:|---:|---:|---:|
| Most transferred in | **5.43** | 5 | 42.1% | 52.6% | 15.8% |
| Most transferred out | **2.18** | 0 | 78.9% | 18.4% | 5.3% |

The most-sold player outscored the most-bought player in only **15.8%** of the 114 Gameweeks.

### Regression signal

The most-bought player averaged **9.91 points in the previous Gameweek** and **5.46 in the Gameweek after the buying wave**.

That does **not** make the player a bad buy. It shows that the market often buys immediately after an unusually visible score and that the score naturally regresses.

The most-sold player averaged **1.73 before the selling wave** and **2.14 afterward**. There is mild bounce-back, but the average remains poor.

### Examples that create the myth

Most-sold punishments did happen:
- Chris Wood, 2024/25 GW24: 17 after 2.
- Declan Rice, 2025/26 GW20: 17 after 0.
- Ollie Watkins, 2023/24 GW32: 13 after 0.
- Mohamed Salah, 2023/24 GW36: 13 after 1.
- Bryan Mbeumo, 2024/25 GW15: 13 after 2.

Most-bought blanks also happened:
- Jack Grealish, 2025/26 GW4: 2 after 10.
- Phil Foden, 2023/24 GW21: 2 after 12.
- Bryan Mbeumo, 2025/26 GW10: 2 after 15.
- Harry Wilson, 2025/26 GW17: 2 after 16.
- Raheem Sterling, 2023/24 GW4: 2 after 19.

These are memorable because millions of managers make the same move at once. They are not proof that opposing the crowd is profitable by itself.

### Machine rule

Add **market psychology signals**, not automatic scores:

- **CHASE RISK:** top-three transfer-in momentum immediately after a 10+ point haul while underlying evidence has not improved.
- **SELL-OFF WATCH:** top-three transfer-out momentum after a blank while minutes, role and underlying evidence remain intact.
- **ELITE-BEFORE-MASS:** elite ownership materially leads global ownership after the football gates pass.

None can override availability, repeatability, EV or squad structure.

---

## 2. “They will destroy them” — fixture certainty test

### Question

Should a supposedly easy fixture be allowed to dominate transfer, start or captain decisions?

### Method

Using the same public historical repository's `fixtures.csv`, a rough FPL Fixture Difficulty Rating proxy was tested across 2023/24–2025/26.

A match was placed in the strong-favourite sample when one side's FDR was <=2 while the opponent's FDR was >=4.

**Important caveat:** FPL difficulty is not a bookmaker probability and may change during a season. This test is a guardrail against certainty language, not a predictive betting model.

### Combined sample

**212 matches**

- strong favourite won: **78.3%**
- strong favourite failed to win: **21.7%**
- strong favourite lost: **7.5%**
- favourite clean sheet: **41.5%**
- favourite conceded: **58.5%**

### Machine rule

Add **ONE-FIXTURE FRAGILITY** whenever a transfer/captain thesis depends mostly on one matchup.

An easy fixture is useful evidence. It is never permission to say:
- “they will definitely win”;
- “clean sheet guaranteed”;
- “this player must haul.”

The machine should prefer a 3–5 Gameweek case with repeatable routes over a one-match story.

---

## 3. What the last three champions actually teach

### 2023/24 — Jonas Sand Labakk

Final top three:
1. Jonas Sand Labakk — 2,799
2. Euan Thompson — 2,748
3. Ashley Marsh — 2,738

Official Premier League review:
https://www.premierleague.com/en/news/4022717

Durable lessons:
- analytics / expected value over a four-to-six-Gameweek span;
- avoid unnecessary hits;
- value late information over small early price gains;
- risk-aversion can be rational;
- enter strong assets before the market fully catches up;
- chip timing can create enormous edge.

His Free Hit in DGW34 produced 143 points, 38 more than runner-up Thompson that week.

### 2024/25 — Lovro Budisin

Champion: Lovro Budisin — 2,810, winning by 23.

Official Premier League review:
https://www.premierleague.com/en/news/4317606

Final podium reporting also lists Jack Brennan/Brannan second and Blythe Oakman third.

Durable lesson:
- captaincy can be a major edge when the decisions are genuinely strong; official analysis credited Budisin with **819 captain points**, 29.1% of his total.

This is evidence that captaincy deserves a dedicated engine. It is not evidence that captaincy should automatically be differential.

### 2025/26 — Erik Ibsen

Final top three:
1. Erik Ibsen — 2,582
2. Ian Foster — 2,544
3. Ivan Peula — 2,538

Official champion review:
https://www.premierleague.com/en/news/4665363

Durable lessons from official post-season interviews:
- use all 15 squad slots rather than carrying dead bench players;
- two playable goalkeepers can create options, although Ibsen admitted the rotation itself often frustrated him;
- his title-winning squad frequently left large points on the bench, showing that bench regret is unavoidable even for OR1;
- he used six different legal formations rather than committing to one shape;
- captaincy was mostly risk-controlled: Haaland 22 times, Bruno Fernandes seven;
- he preferred taking calculated risks with the other starters;
- patience with chips and transfers mattered.

Official squad/transfer interview:
https://www.premierleague.com/en/news/4671982

Official captain/chip interview:
https://www.premierleague.com/en/news/4672128/fpl-champion-how-to-pick-your-captain-and-maximise-your-chips

---

## 4. Current-season elite cohort design

A live leaderboard is noisy. One Gameweek can move a strong manager from OR1 to sixth without erasing the process that put them there.

The machine therefore tracks two cohorts:

### Season-core cohort

Managers who established sustained elite performance:
- Jasper Selvaraj — Jake Crow Sliced Jam
- Marko Kalinic — ĐOGERI
- Isik Caner — Isik's Team

### Dynamic current-top cohort

Recomputed every Gameweek from the latest verified leaderboard.

After GW12, the frozen top-1,000 group was led by ĐOGERI, followed by Michael's Team and The Tonali Files, while Jake Crow Sliced Jam had dropped to sixth within that saved group.

Reference:
https://fplcat.com/top-fpl-teams

### Machine rule

Elite behavior is a **research trigger**:
- who are they buying early?
- which assets are elite-template before mass-template?
- where are they rolling rather than acting?
- where are captain/chip decisions diverging?

Never copy a move merely because an elite manager made it.

---

## 5. Current “cheat code” map

### Established

**A. Market mispricing before consensus**  
Our strongest current edge. Transfer Gate owns this.

**B. Decision separation**  
Transfer, XI, bench, goalkeeper and captaincy are different decisions. A player can be the right buy and wrong captain.

**C. Freeze → audit**  
The system learns only if predictions are frozen before results.

### Promising but not fully proven

**D. Crowd-chase regression**  
Real regression exists after visible hauls, but the most-bought player still scores well on average. Use as a warning, never an automatic fade.

**E. Sell-off overreaction**  
Occasional large punishments exist, but most heavily sold players still perform poorly. Only oppose the crowd when football evidence survives.

**F. False fixture certainty**  
Upsets are too common for one fixture to carry a thesis. Use 3–5 GW evidence and probability language.

**G. Stable elite cohort vs moving leaderboard**  
Sustained process may be more informative than one-week rank. Track both.

### Still to calibrate

**H. Starting XI model**  
Need repeated frozen xPts-vs-actual audits.

**I. Bench-order model**  
Need to measure expected auto-sub value, not hindsight bench points.

**J. Goalkeeper model**  
Our own GW8–12 selection gap shows the decision process needs formal testing.

**K. Captain model**  
The three champions show different successful paths. The robust common principle is not “different captain”; it is to avoid sacrificing a real EV edge to narrative, while not forcing variance through the armband.

---

## Permanent research rule

> **The secret sauce is not one magic statistic. It is finding where the market turns uncertainty into certainty, recent points into future expectation, or popularity into evidence — and refusing to make the same mistake.**
