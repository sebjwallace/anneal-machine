# C313 · Orientation fields: findings

Run: `node run.js` (about 80 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-63.
**Where it sits: exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**Directions on the sheet did three different things depending on their cue. Aligning only with neighbours, they settled into a few large
swirls around a handful of defects (4 to 10 left at the end), different every seed. Given one uniform cue, they all pointed the same way,
perfectly, with no defects. Given cues from the cascade's organisers (pointing away from region boundaries), they took on the cascade's
geometry: broad bands of direction following the boundaries, a plaid or tartan look, the same in each seed (likeness between seeds 0.75), with
the defects gathered at the places where boundaries cross, about half of them in the same places across seeds (47.9%). The cores didn't hold
defects, as I'd predicted; their weak cues let neighbours align them smoothly. With a weaker organiser cue the geometry mostly washed out
(likeness 0.23).**

| arm | defects at the end (per seed) | +1 / −1 | order | likeness between seeds | defects in the same place |
|---|---|---|---|---|---|
| alignment only | 4, 4, 10, 5, 5 | balanced | 0.36 | −0.10 | 4.5% |
| uniform cue (G 0.2) | 0 in every seed | – | **1.00** | **0.99** | – |
| **organiser cues (G 0.2)** | 8, 14, 4, 15, 6 | 5/3, 7/7, 2/2, 8/7, 3/3 | 0.13 | **0.75** | **47.9%** |
| organiser cues, weaker (G 0.05) | 3, 9, 6, 7, 7 | balanced | 0.33 | 0.23 | 3.7% |

(Order: the length of the mean arrow, 1 when all cells point one way. Likeness: the mean of cos(θ − θ′) over cells between two seeds' fields.
Defects over time, seed 1, alignment only: 17, 11, 11, 9, 9, 7, 7, 4, 4, 4 every 500 steps.)

Pictures: `arms.png` (one seed per arm, in the order of the table; direction as colour round the wheel; +1 defects black, −1 white),
`organisers-seeds.png` (organiser cues, five seeds), `cue.png` (the organisers' cue directions themselves, seed 1).

- **Alignment alone coarsens**: defects pair up and annihilate, leaving a few large swirls placed by chance.
- **A global cue removes the need for defects**: every cell points the same way.
- **Local cues from boundaries impose the cascade's geometry**: the field follows the regions, with sharp changes of direction along the boundaries
  (where the cue flips) and smooth fields inside regions. Defects collect where boundaries cross, both kinds, in pairs.
- **No defects at the cores' centres.** The cue there is weak (the organisers' slope is shallow in a core), so alignment smooths the core into one
  direction rather than a whorl.
- **Strength matters**: at a quarter of the cue strength, alignment wins and the field drifts towards free swirls.

## Reading it

**Three regimes of the same rule.** Alignment wants all directions equal; a cue wants each to point a particular way. With no cue the field is ordered
locally and arbitrary globally (where the swirls sit is chance). With one cue it is ordered globally and trivial. With cues that differ from place to
place, set by the cascade, the field becomes a compromise between the two: smooth where the cues agree, folding sharply where they flip, and defects
forced where several flips meet, at the crossings. That's the closest thing yet to the owner's "balance of regular and irregular": the large-scale
layout set by the plan, the fine detail (which crossing gets which defect pair) left partly to chance.

**Why defects sit at crossings.** At a crossing the cues point away in four directions, more turning than smooth alignment can absorb; a defect pair
absorbs it. Where exactly the pair sits around the crossing, and whether a crossing gets one at all, varies, hence about half in the same place.

## What it means (observations for the table)

- **Neighbour alignment alone gives a few large swirls placed by chance; a global cue aligns everything.**
- **Cues from the cascade's organisers give an orientation field with the cascade's geometry**, the same between seeds (0.75), with defects gathered at
  boundary crossings (half in the same places).
- **Weak local cues lose to alignment**: the geometry fades.

## Noted, not pursued

Nematic orientation (lines rather than arrows, half-turn defects, as in some tissues); a cue pointing along boundaries rather than away from them; the clocks'
segments as cues (a segmented, combed field); orientation on a growing sheet; defects as organisers for further pattern.
