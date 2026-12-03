# C300 · Shared normals: findings

Run: `node lab/test-gated.js` (9 tests) first; then `COND=dead|partial|total W=0|0.5|1 node run.js` (9 runs, about 1.5 minutes
each). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-50. **Where it sits:
exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**Sharing normals with the neighbourhood kept the sheet alive, and the degree of sharing decided how far life reached. A
quarter planted dead (switched off, targets 0) beside a living sheet stayed dead when each cell's normal came only from its own
history (849 of its 1,024 cells sealed at the end). Half-shared, it revived from its border but only partway: the four rings
nearest the living part came back, the four deeper rings stayed silent, and the border between them held for the last 20,000
sweeps (175 cells sealed, all in the deep part). Wholly shared, the whole quarter revived (none sealed). The living part was
never dragged down (its activity stayed near its usual level, mostly 0.03 to 0.04). Sharing also stopped the patchwork deaths elsewhere: under
partial-death settings, 493 cells sealed with own history and none with any sharing; under the fast drift, 3,195 sealed with own
history, 486 half-shared, none wholly shared, where the wholly shared sheet ran at nearly three times the usual activity (0.086).**

The planted dead quarter (speed 0.05, drift 0.0003), activity by ring at the end (ring 1 borders the living part, ring 8 is the
corner; mean of the last 3,000 sweeps):

| sharing w | rings 1 to 8 | quarter's activity / target at the end | sealed in the quarter | living part's activity |
|---|---|---|---|---|
| 0 (own history) | 0.000 0.000 0.000 0.006 0.000 0.000 0.000 0.000 | 0.0008 / 0.0015 | **849** of 1,024 | 0.033 |
| 0.5 | **0.032 0.018 0.006 0.006** 0.000 0.000 0.000 0.000 | 0.013 / 0.012 | 175 | 0.036 |
| 1 (wholly shared) | 0.023 0.016 0.024 0.024 0.024 0.000 0.000 0.000 (rings 6 to 8 active in earlier windows) | 0.019 / 0.019 | **0** | 0.037 |

At w = 0.5, rings 5 to 8 read 0.000 in every 3,000-sweep report from 9,000 sweeps on; rings 1 to 4 were active in most reports from then on (all eight rings were silent at 6,000, after the early firing died out). At
w = 1, every ring was active in some report after 6,000 sweeps.

Partial and total death (C299's settings; this run's settle was longer, so the sheet had woken before drift began):

| condition | sharing | sealed at the end (of 4,096) | activity, last 5,000 sweeps | quarters' correlation |
|---|---|---|---|---|
| partial (speed 0.1, drift 0.0003) | 0 | 493 | 0.021 | 0.05 |
| | 0.5 | **0** | 0.025 | 0.16 |
| | 1 | **0** | 0.027 | 0.31 |
| total (speed 0.05, drift 0.003) | 0 | **3,195** | 0.025 | 0.10 |
| | 0.5 | 486 | 0.013 | 0.25 |
| | 1 | **0** | **0.086** | 0.16 |

- **Own history: dead stays dead.** The planted quarter's targets stayed near zero and its cells mostly silent; early firing from
  its leftover offsets (see disclosures) died out. In the total-death condition three-quarters of the sheet sealed; the rest lived.
- **Half shared: a front that stops.** The border rings had revived by 9,000 sweeps; the front reached ring 3 or
  4 and went no further. A stable living/dead border formed inside the quarter, about four modules (16 cells) from the living part.
- **Wholly shared: everything revives**, including the corner, which has no living neighbours within reach and must be revived
  through the rings between.
- **The living were never dragged down**: beside the planted quarter, the rest's activity and targets stayed at their usual levels
  (activity 0.022 to 0.049, mostly 0.031 to 0.037; targets 0.029 to 0.042) in every report of all three sharing runs.
- **Fast drift, wholly shared: a livelier sheet.** With w = 1 and drift 0.003 the sheet ran at 0.086, about three times the other
  runs, with no sealing.

## Reading it

**Why a stalled front.** At w = 0.5 a cell's normal is half its own and half its neighbourhood's. A dead cell at the border of the
living part is pulled up by its neighbourhood, revives, and then pulls up the next ring through its own activity. But each ring
inward has fewer living cells in its neighbourhood and its own half still says "silent", so the pull weakens with each step.
Somewhere around ring 4 the pull from outside, halved, is no longer enough for the offsets to reach the firing point before the
regulator settles: the front stops, and the border is stable. At w = 1 there is no "own silence" half to resist, and the front
goes all the way. This is the race of C299 again, now in space: how far life reaches depends on how much of each cell's normal
comes from others.

**Why the living aren't dragged down.** The pull is symmetric in principle (the living border's targets do drift down a little),
but a living cell's own activity keeps its offsets moving and it keeps firing; it doesn't need a high target to stay active, only
a non-zero one. A dead cell needs a positive target to start at all. So sharing helps the dead much more than it harms the living.

**Why the wholly shared fast sheet runs hot.** With w = 1 a cell's target is entirely its neighbourhood's level, and with fast
drift the targets follow activity closely; any burst raises the whole neighbourhood's expectation at once, and the regulator then
lets more activity stand. I'd read it as a weaker anchor: nothing holds the level down except tiring and inhibition. (Untested.)

## What it means (observations for the table)

- **Shared normals keep a substrate alive**: when part of each cell's sense of normal comes from its neighbourhood, a cell can't
  seal unless its neighbourhood is silent too; the patchwork deaths of C299 vanished with any sharing.
- **Revival travels as a front, and how far it goes depends on how much is shared**: own history, none; half shared, a front that
  stops at a stable border about four modules in; wholly shared, the whole region.
- **The dead don't drag the living down**: a living region doesn't need high expectations to keep going; a dead one needs some.
- **Wholly shared normals, with fast drift, lose their anchor upwards**: the sheet ran three times livelier.

## Noted, not pursued

Mapping w finely (where between 0.5 and 1 does the front reach the corner?); the border's position against drift and speed; a
dead region in the middle (surrounded) rather than in a corner; sharing by wiring rather than by distance; whether the stable
border moves if something is shown on either side of it; set points on a learning substrate (B-52); more seeds.
