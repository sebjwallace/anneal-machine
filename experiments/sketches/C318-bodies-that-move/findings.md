# C318 · Bodies that move: findings

Run: `R=1 node run.js`, `R=2 node run.js` (Part 1, about 1.5 and 2.5 minutes), then `python3 bodies.py`; Part 2: `R=2 LAMBDAS=3,4 TAG=-ext node run.js`, then
`PART=2 python3 bodies.py`. Deterministic; frames to `/tmp/c318-frames`. Design in hypothesis.md, written before the run code; Part 2 added after Part 1 was read,
before it ran (disclosed). Date: 2026-12-02. Backlog B-69. **Where it sits: exploratory.**

## In short

**Cooperation inside a body did hold bodies together, but too much of it froze them, and the bodies that moved were ragged.** Giving every kind a strong liking
for its own kind turned C317's speckle into compact bodies at every setting. At the stronger cohesion they never moved, whatever the pull between kinds (up to
twice the cohesion): the outcome I'd named as counting against the idea. Bodies moved only when **the lopsided pull outweighed the cohesion holding them**, by
about two to four times. There, a fifth to a half of the tracked bodies travelled 6 cells or more in 100 sweeps, mostly in a fairly straight line: crescents
hugging other bodies, ringed blobs (one kind inside, another wrapped round it) drifting, merging and splitting. Pushed further, they shed cells and dissolved
into churn. So the regime is set by **the ratio of competition between bodies to cooperation within them**: frozen below, moving bodies in a band, churn above, and
the band moves to stronger pulls as cohesion grows. A wider range of feeling (5 × 5 against 3 × 3) moved more bodies at every setting. Following stayed exactly
as the preferences say (114 of 114 clear pairs).

## Share of tracked bodies moving (%, seeds 1 to 4)

A tracked body: a cluster of one kind (at least 12 cells) followed for 100 sweeps. Moving: centroid moved 6 cells or more net. The λ 0 arms give the floor
from tracking artefacts (a body merging or splitting can shift its centroid).

| range, cohesion | λ 0 | λ 0.5 | λ 1 | λ 2 | λ 3 (Part 2) | λ 4 (Part 2) |
|---|---|---|---|---|---|---|
| r 1, c 1 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 3 12 2 1 | – | – |
| r 1, c 2 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | – | – |
| r 2, c 1 | 0 0 2 1 | 1 0 3 1 | 1 2 2 1 | 9 19 5 7 | 20 50 13 20 | 29 62 19 36 |
| r 2, c 2 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 0 1 0 0 | 1 2 0 1 | 5 18 1 2 |

Persistence (lag 100) at range 2, seeds 1 to 4: c 1 from 0.98–1.00 at λ 0 to 0.89, 0.77, 0.96, 0.93 at λ 2, 0.56, 0.31, 0.80, 0.69 at λ 3, 0.45, **0.04**, 0.63, 0.48
at λ 4; c 2 above 0.97 up to λ 3, then 0.92, 0.75, 0.99, 0.97 at λ 4. Median directedness of moving bodies 0.67 to 0.98 (straighter at small λ, where few move).
Bodies tracked fall from about 1,800 to 90–690 at c 1, λ 4: bodies dissolving. Full tables: `out-r1.txt`, `out-r2.txt`, `out-r2-ext.txt`, `out-bodies.txt`,
`out-bodies-ext.txt`.

## Against the predictions

- **λ 0: share moving under 5%**: held (0 to 2%). But the bodies were **not** compact and coarsening: median 14 to 22 cells, frozen as small droplets; at T 0.2
  strong cohesion stalls coarsening.
- **c 2, r 2, λ 1: share moving above 30%**: **failed** (0%). Cohesion 2 froze every body up to λ 2: the counter-case named in the hypothesis.
- **c 1, λ 2: few tracked bodies (churn)**: **failed the other way**: λ 2 at c 1 was where moving bodies first appeared; churn came only at λ 4.
- **r 2 moves more than r 1**: held at c 1, λ 2 in every seed (9 vs 3, 19 vs 12, 5 vs 2, 7 vs 1).
- **Following sign-correct**: held, 68 of 68 (Part 1) and 46 of 46 (Part 2).
- **Three regimes in order in at least two seeds**: in Part 1, no; with Part 2, at c 1, range 2: frozen (λ ≤ 1), moving bodies (λ 2 to 3), churn (λ 4, persistence
  under 0.5 and tracked bodies down by half or more) in seeds 1, 2 and 4.
- **Part 2, c 1, λ 3 and 4: churn in 3 of 4**: held at λ 4 (seeds 1, 2, 4), not at λ 3 (1 of 4), where bodies were still mostly whole and moving.
- **Part 2, c 2, λ 4: share moving above 5% in 3 of 4**: **failed narrowly** (2 of 4: 5% and 18%). The moving band at c 2 starts around λ 4 and continues
  beyond the dial.

## What the pictures show

`final-r1.png`, `final-r2.png` (Part 1), `final-r2-ext.png` (Part 2): every run at sweep 3,000. `film-r2-c2-seed1.gif` (chosen before the run: frozen at every λ);
`film-r2-c1-seed2.gif` (chosen after Part 1, disclosed: λ 1 to 4 side by side).

- With cohesion, every mutual world becomes a dense field of small bodies, often **made of several kinds**: a core of one kind capped or ringed by another (seeds 3
  and 4), the arrangement fixed by the mutual part of the preferences.
- At c 1, range 2, λ 2 to 3: **crescents** of one kind wrapped round bodies of another, ringed blobs, and streams; they drift, merge, split and re-form. The film
  shows them alive, but ragged, shedding single cells.
- At λ 4: the bodies dissolve into a spray of cells with fleeting rings.

## What it means

The cooperation note's step 1 is half-confirmed. Cooperation within a body (cohesion) is what turns C317's churn into bodies, and competition between kinds
(the lopsided pull) is what moves them, but only in a band where the pull outweighs the hold by a factor of about two to four. Below it, cooperation wins and
the sheet freezes into small droplets; above it, competition wins and bodies come apart. Moving bodies on this sheet are ragged: they deform, shed cells and
swap members as they go, rather than crawling as units.
