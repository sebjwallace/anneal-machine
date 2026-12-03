# C325 · Heat and burnout: findings

Run: `CUT=0 node run.js` and `CUT=1 node run.js` (about a minute and half a minute; deterministic; frames to `/tmp/c325-frames`), then `python3 render.py`. Design in hypothesis.md,
written before the run code. Date: 2026-12-03. Backlog B-75. **Where it sits: exploratory.** Nothing was changed after the run.

## In short

**The local rule grew a colony, but it never limited itself, and almost nothing burned out.** From 60 particles, cool particles spawned gently and the population grew steadily, about
30% every 500 steps, to 600 to 930 by step 4,000, with no sign of levelling off. Deaths were under 1.5% of births. The structure is a spreading colony of small multi-kind clumps
spaced through a looser field, growing outward with births somewhat favouring the edge. Cut in half, it carries on growing and rounds itself out again; by step 4,000 every cut colony
was larger than before the cut (recovery 1.03 to 1.58), but that is continued growth, not repair towards a target. The reason nothing dies is visible in the design: heat here is speed,
and in open space a newcomer always finds room, settles within a few hundred steps and reads cool. A particle that is squeezed but held still also reads cool. Speed sees motion,
not strain.

## Numbers (step 4,000; seeds 1 · 2 · 3)

| bias | population at 500 / 1,500 / 2,500 / 4,000 (uncut, seed 1) | end, uncut | births / deaths (uncut) | edge births | growth in last 500 steps |
|---|---|---|---|---|---|
| 0 | 72 / 165 / 323 / 768 | 768 · 932 · 785 | 715/7 · 878/6 · 734/9 | 39–41% | 30–32% |
| 0.3 | 75 / 150 / 293 / 673 | 673 · 600 · 642 | 618/5 · 541/1 · 587/5 | 47–53% | 30–31% |

Cut at step 2,500 (half removed): bias 0: 323 → 110 → 364, 371 → 203 → 523, 336 → 135 → 346; bias 0.3: 293 → 182 → 464, 257 → 96 → 289, 276 → 119 → 315. The cap (1,500) was never
reached. Edge births: share from the outer third of particles (a third would be no preference). Full: `out-uncut.txt`, `out-cut.txt`.

## Against the predictions

- **Self-limiting (growth in the last 500 steps under 10% in 4 of 6)**: **failed**: 30% to 32% in all 6.
- **Turnover (deaths at least 5% of births)**: **failed**: 0.2% to 1.3%.
- **Growth at the edge (over half of births from the outer third)**: **failed narrowly at bias 0.3** (47% to 53%: enriched over a third, half in one seed) and at bias 0 (39% to 41%).
- **Regrowth to 80% after the cut in 4 of 6**: held in 6 of 6, but by continued growth, not by repair.
- **Bias 0.3 one body, bias 0 scattered clumps**: not clearly: both grew as colonies of small clumps in a looser field; bias 0.3 a little more compact.

## What the pictures show

`strips-seed1.png` (seed 1, each bias, cut and uncut, at steps 500, 1,500, 2,500, just after the cut, 3,200 and 4,000); films `film-b0-s1.gif`, `film-b0.3-s1-cut.gif` (chosen before the run as
seed 1). A central multi-kind clump appears first, then a widening field of small clumps and single particles spaced at about the preferred distance; after the cut, the half-colony grows
back towards a rounder outline while continuing to expand.

## What it means

The owner's mechanism works as a grower: births where things are calm make a colony that spreads and regrows. What's missing is the other half, the selection. With heat read as speed,
and with open space all round, nothing stays unsettled long enough to die, so there is nothing for a misfit to be. Two changes follow directly from his own words: heat as **strain**
(the push and pull a particle is holding, even if still), so crowded or badly placed particles read hot; and some **limit**, crowding, a shared resource or the space itself, so growth
has to stop somewhere and the edge between fitting and not fitting becomes real.
