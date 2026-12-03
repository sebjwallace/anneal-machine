# C321 · Drifting pulls: findings

Run: `ARMS=mutual node run.js` and `ARMS=lopsided node run.js` (about 3.5 and 8 minutes, deterministic; frames to `/tmp/c321-frames`), then `python3 render.py`. The live page
"Particle groups" now has a Drift slider (`index.html`, republished). Design in hypothesis.md, written before the run code. Date: 2026-12-03. Backlog B-70.
**Where it sits: a tangent.** Nothing was changed after the run.

## In short

**Drift wakes the mutual world and carries every world through eras.** A mutual table that froze when fixed (late speed 0.3% of peak) keeps moving once its pulls
wander, even though at every moment it still has a shared energy: the energy keeps changing under it (late speed 5% to 8% of peak at the slowest drift, 35% to 53% at the
fastest). The structures form, hold for a while, and re-form as relationships shift: segmented creatures, rings and capped bodies that come and go. Lopsided worlds, already
moving, pass through distinct eras under slow drift: in one seed, a void edged by a band, then a scattered gas, then green arcs like membranes, then compact bodies. Variety
(how different a world's states are from one another over time) rose with drift in both kinds. My prediction of a sweet spot in drift rate did not hold clearly, and my
prediction that fast drift would blur structure was wrong: at the fastest drift the particles still clustered as much as ever.

## Numbers (late window, steps 2,500 to 5,000; seeds 1 · 2)

| table | drift σ | late speed / peak | share in clusters | clusters | largest | variety | table moved |
|---|---|---|---|---|---|---|---|
| mutual | 0 | 0.004 · 0.003 | 0.87 · 0.82 | 16 · 26 | 107 · 76 | 0.29 · 0.20 | 0 |
| mutual | 0.008 | 0.080 · 0.047 | 0.79 · 0.81 | 21 · 30 | 96 · 68 | 0.31 · 0.85 | 0.35 · 0.33 |
| mutual | 0.024 | 0.213 · 0.135 | 0.79 · 0.92 | 28 · 27 | 71 · 85 | 1.98 · 1.10 | 0.61 · 0.73 |
| mutual | 0.064 | 0.525 · 0.350 | 0.87 · 0.85 | 28 · 24 | 81 · 95 | 0.97 · 1.81 | 0.59 · 0.68 |
| lopsided | 0 | 0.396 · 0.057 | 0.74 · 0.78 | 9 · 3 | 527 · 428 | 1.01 · 0.47 | 0 |
| lopsided | 0.008 | 0.135 · 0.099 | 0.77 · 0.84 | 14 · 3 | 264 · 482 | 1.36 · 0.81 | 0.37 · 0.30 |
| lopsided | 0.024 | 0.095 · 0.155 | 0.87 · 0.90 | 20 · 12 | 266 · 325 | 1.69 · 1.34 | 0.60 · 0.54 |
| lopsided | 0.064 | 0.418 · 0.165 | 0.88 · 0.89 | 17 · 18 | 282 · 197 | 1.72 · 1.27 | 0.57 · 0.59 |

Variety: mean distance between the standardised signatures (share clustered, log cluster count, log largest, log speed) of a run's late 250-step windows. Table moved: mean
change of an entry from start to end (a reflected walk saturates near 0.6 to 0.7). Full tables: `out-mutual.txt`, `out-lopsided.txt`, `out-variety.txt`.

## Against the predictions

- **Mutual with any drift doesn't settle (late speed above 5% of peak)**: held in 5 of 6 (seed 2 at σ 0.008: 4.7%, just under).
- **Mutual variety rises with σ up to 0.024**: held in both seeds (0.29 → 0.31 → 1.98; 0.20 → 0.85 → 1.10).
- **Lopsided variety at 0.008 and 0.024 above static**: held in both seeds.
- **Fast drift blurs structure (share clustered below static)**: **failed**: share clustered at σ 0.064 was as high as static or higher in all four runs. Particles regroup fast
  enough to track even a table that reshuffles within a few hundred steps; clusters became smaller and more numerous in the lopsided worlds instead.
- **Most variety at an intermediate drift, not the extremes**: **not clear**: the peak sits at 0.024 in 1 of 4 runs and at 0.064 in 2 (one near-tie). Two seeds and four rates
  can't place a sweet spot.

## What the pictures show

`film-mutual-seed1.gif`, `film-lopsided-seed1.gif` (the four drift rates side by side, chosen before the run); `strip-mutual-s1-slow.png`, `strip-lopsided-s1-slow.png` (σ 0.008 at
steps 1,000 to 5,000).

- **Mutual, slow drift**: the frozen creatures of C319 (segmented bodies, ringed cells, capped crescents) stay, but they slowly change: a crescent becomes a ring, a chain
  breaks into two, new kinds of body appear late that weren't there early.
- **Lopsided, slow drift**: eras. The same world is a different place at each thousand steps.
- **Fast drift**: busy, many small transient bodies; less recognisable.

## What it means

Drift is a second way past settling, different from lopsidedness. A lopsided table has no shared downhill; a drifting mutual table has one at every moment, but the downhill
moves, so the world is always catching up with it. That is the owner's set-points idea in another form: the parts are always heading for their current basin, while the basins
themselves shift. And it is what the owner remembered as adding dynamics: relationships that change slowly give a world that passes through eras rather than repeating one
repertoire.
