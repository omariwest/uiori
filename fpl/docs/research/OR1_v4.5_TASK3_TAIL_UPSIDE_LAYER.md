# OR1 Machine v4.5 — Task 3/6
## Tail-Upside Layer

Status: **IMPLEMENTED ON `fpl/or1-machine-v45` — core regression tests passed; weights provisional**

### Problem

A mean projection can hide the shape of the scoring distribution.

Two players can both project around 6 xPts while one has a much larger probability of 10+, 15+ or 20+ points. That matters most for captaincy, but it must not become an excuse to chase volatility.

v4.5 therefore adds explicit:

- **P(10+)**
- **P(15+)**
- **P(20+)**

### Data rule

> **Do not infer tail probabilities from mean xPts.**

Tail fields are optional.

If reliable probabilities from a projection/simulation source are unavailable, leave them blank. The Machine turns the tail layer off rather than fabricating a distribution.

### Tail index

`tailIndex = 0.50*P10 + 0.30*P15 + 0.20*P20`

Probabilities are expressed on a 0–1 scale internally.

### Captaincy integration

The captain engine remains EV-first.

1. Reliable mean EV creates the existing close-call tier.
2. Robustness adjusts for model spread, scoring routes and availability.
3. Only when **every candidate in the close tier** has complete P10/P15/P20 evidence does Tail Upside activate.

Final close-tier score:

`robustScore + clamp((tailIndex - closeTierAverageTailIndex), -0.18, +0.18)`

The ±0.18 cap is provisional.

Critical rule:

> **A player outside the close-call EV tier cannot become captain through tail upside.**

This prevents a high-variance but materially worse mean-EV option from being manufactured into a captain.

Ownership and EO remain zero weight.

### Transfer integration

Transfer tail evidence is soft only.

The Machine compares candidate versus current:
- P10 delta;
- P15 delta;
- P20 delta.

Current provisional material-signal thresholds:
- P10: +5 percentage points
- P15: +3 pp
- P20: +2 pp

A stronger tail distribution can increase confidence when the normal transfer case already exists.

It cannot:
- rescue a failed hard gate;
- clear the No-Trade Zone by itself;
- override whole-route economics;
- justify a -4;
- turn a one-week ceiling play into a 3–5 GW transfer.

### Regression tests

#### A — large EV gap + extreme tail
Synthetic test:
- High EV player: 7.0 xPts
- Wild-tail player: 6.0 xPts with much higher P10/P15/P20

Because the EV gap is larger than the 0.35 close-call window, the wild-tail player never enters the captain tier.

Expected / actual:
- **High EV remains captain**
- Tail layer cannot rescue Wild Tail

#### B — close EV + stronger tail
Synthetic test:
- Safer: 6.15 xPts
- Explosive: 6.05 xPts
- both inside close tier
- Explosive has materially higher explicit P10/P15/P20

Expected / actual:
- tail activates
- bounded tail bonus can break the genuine close call
- **Explosive becomes captain**

#### C — missing tail data
Synthetic test:
- Higher EV: 6.15
- challenger: 6.05
- one candidate lacks P10/P15/P20

Expected / actual:
- tail layer **OFF**
- no missing-data penalty
- higher EV / robustness wins

### Why this is not “differential captaincy”

Tail probability measures scoring distribution.

Ownership measures rank exposure.

They are different variables.

A high P20 player can be highly owned. A low-owned player can have a weak tail. Tail evidence does not create leverage and ownership does not create points.

### Jackson lesson

GW15 Jackson's 20-point result is exactly why the project wanted this layer: mean xPts alone did not describe his explosive scoring route.

But Task 3 does **not** claim the Machine should have captained Jackson in hindsight. To make that claim we would need frozen, pre-deadline P10/P15/P20 evidence that placed him inside the close-EV tier.

The result itself is not allowed to create the probability retroactively.

### Code integration

Implemented in:
- `fpl/data/machine.json`
- `fpl/data/research.json`
- `fpl/app.js`
- `fpl/index.html`
- `fpl/README.md`
- `fpl/AI_HANDOFF.md`
- season master discovery board

### Status

Task 3 architecture is complete.

The exact tail weights, activation thresholds and ±0.18 cap remain provisional until Task 5 historical regression testing.


### Validation snapshot — 14 Dec 2026

- JavaScript syntax: **PASS**
- machine.json parse: **PASS**
- P10/P15/P20 workspace + transfer UI fields: **PASS**
- large EV gap + extreme tail: **PASS → higher EV remains captain**
- close EV + materially stronger tail: **PASS → tail may break the tie**
- missing close-tier tail evidence: **PASS → tail layer OFF**
- huge transfer tail edge + only +2 next-five mean edge versus HOLDABLE current player: **PASS → NO-TRADE ZONE remains**
- huge transfer tail edge + failed hard acquisition gate: **PASS → REJECT BUY remains**
