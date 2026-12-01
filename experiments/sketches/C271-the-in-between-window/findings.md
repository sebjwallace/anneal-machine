# C271 · The in-between window: findings

Run: `REACH=4 node run.js` (about 2.5 minutes) and `REACH=8 node run.js` (about 6 minutes); `node make-viewer.js`;
`node lab/test-gated.js` first (seven tests). Deterministic. Design in hypothesis.md, written before any code was run,
including the map's steps, what would count as "something emerging", and the viewer's three recordings. Date:
2026-12-01. Backlog B-18. **Nothing in the runs was changed after them.**

**Disclosed after the runs:** one extra viewer recording (reach 8, rivalry 0.15), because the planned recordings were all
at reach 4, where the cleanest behaviour turned out not to be. It reruns that one strength with recording on
(`EXTRA_VIEW=1 REACH=8 node run.js`, `out-extra-view.txt`); its readings match the main run exactly. The viewer is
published: https://claude.ai/artifact/4Nr2WjhJ8XcVMqJkAcQ12t

**Accepted crutches:** each cell's starting gate (neighbours within 2, t 0.25), the same everywhere; temperature 0.3;
the route (rivalry growing from nothing over 150 sweeps, through a flood: C270 found starting at full rivalry wipes the
sheet); the bonding rule (C270's); the test (a held third, 60 sweeps, learning off); 3 runs per step. The balance was
found by mapping evenly spaced strengths chosen beforehand; every step is reported.

## In short

**In the window between flood and darkness, a blank sheet lays out its own evenly spaced spots, and bonding turns each
spot into an assembly that behaves like a memory. Nobody placed them. How wide the window is, and how clean the
assemblies are, depends on how far rivalry reaches: far, and the window is wide and the assemblies neat; near, and the
window is a sliver and the assemblies are uneven and compete.**

- **Every "something emerging" mark set beforehand was met**, inside the window: activity holding steady between none
  and all, organised into patches, with a repeating spacing, assemblies growing from bonding, and assemblies completing
  from a third.
- **Reach 8: a wide window.** Activity held steady at rivalry 0.05 to 0.25 (5 of the 9 steps, every run). From 0.1 to
  0.25 it formed about 19 to 23 spots of 10 to 25 cells, with the same repeating spacing in every run (about 13 cells
  apart). Bonding grew 17 to 24 assemblies per run, all of similar size (16 to 40 cells), roughly one per spot.
  **Cued by a third, they completed fully (100%) in every test**, and at 0.1 to 0.15 almost nothing spilled outside
  them (0.01 of their size). **Neighbours cued together both completed every time**: they sit side by side without
  competing.
- **Reach 4: a sliver.** Activity held steady only at 0.2 and 0.25 (2 of 9 steps). At 0.2, bonding bound almost
  everything on into one giant assembly (about 1,700 cells). At 0.25, spots formed (about 31, spaced about 9 to 11
  apart), but bonding grew uneven assemblies (39 to 511 cells): completion 56%, spill 0.65 of their size, and
  neighbours **competed** (cued together, only one completed in 40% of pairs, both in none).
- **Either side of the window, the two dead ends**, as before: at low rivalry a flood (reach 4 up to 0.15: fully on,
  nothing bonds); at high rivalry darkness (0.35 and up, both reaches: activity gone by sweep 450). Just above the window
  (0.3), activity was shrinking rather than steady, and left a few small assemblies.
- **Farther rivalry, wider spacing.** Spots sat about 9 to 11 cells apart with reach 4 and about 13 with reach 8, the
  classic sign of this kind of pattern (the spacing follows the suppression's reach). The measure is coarse (it can only
  give 64 divided by a whole number), so this is a direction, not a measurement.

## Results (3 runs per step)

**Reach 8**

| rivalry | steady | at end of hold: on · spots of (cells) · spacing | assemblies per run · sizes | completion · spill | pairs: both complete · one only |
|---|---|---|---|---|---|
| 0.05 | 3 of 3 | 1306 · 9 of 152 · 12.8 | 11, 9, 6 · 93 to 762 | 98% · 0.42 | 100% · 0% |
| **0.1** | 3 of 3 | 507 · 20 of 25 · 12.8 | 17, 20, 23 · 35 to 40 | **100% · 0.01** | **100% · 0%** |
| **0.15** | 3 of 3 | 405 · 23 of 17 · 12.8 | 24, 23, 23 · 24 to 28 | **100% · 0.01** | **100% · 0%** |
| **0.2** | 3 of 3 | 307 · 23 of 13 · 12.8 | 24, 22, 23 · 20 to 23 | **100% · 0.09** | **100% · 0%** |
| 0.25 | 3 of 3 | 195 · 19 of 11 · 10.7 to 12.8 | 21, 17, 18 · 16 to 19 | 100% · 0.85 | 100% · 0% |
| 0.3 | 0 of 3 | 46 · 5 of 10 · – | 7, 4, 3 · 12 to 16 | 100% · 0.76 | – |
| 0.35 to 0.45 | 0 of 3 | dark | none | – | – |

**Reach 4**

| rivalry | steady | at end of hold: on · spots of (cells) · spacing | assemblies per run · sizes | completion · spill | pairs: both · one only |
|---|---|---|---|---|---|
| 0.05 to 0.15 | 0 of 3 | flood (4096) | none | – | – |
| 0.2 | 3 of 3 | 737 · 17 of 45 · 9.1 to 21.3 | 1, 1, 1 · about 1,700 | 59% · 0.01 | – |
| 0.25 | 3 of 3 | 327 · 31 of 10 · 9.1 | 9, 13, 9 · 39 to 511 | 56% · 0.65 | 0% · 40% |
| 0.3 | 0 of 3 | 82 · 9 of 9 · – | 3, 8, 12 · 12 to 37 | 93% · 0.87 | 89% · 0% |
| 0.35 to 0.45 | 0 of 3 | dark | none | – | – |

Spacing is in cells (64 divided by the strongest repeat). Spill is cells on outside the assembly, as a share of its
size. Bonding made spots swell: cells on rose by about a third to a half from the end of the hold to the end of bonding,
and about half to two thirds of what was on stayed in place through bonding. Every run, per step, in out-R4.txt and
out-R8.txt.

## The viewer

Four recordings: reach 4 at rivalry 0.15 (flood), 0.25 (the sliver) and 0.35 (darkness), chosen beforehand, and
reach 8 at 0.15 (added after, disclosed). Each plays the whole run: rivalry growing, held, then bonding, with cells
coloured by the assembly they ended in. At reach 8 you can watch the flood break into spots that settle into an even
spacing, then each spot take its own colour. The page has a walkthrough.

## Reading it

**This is the classic recipe for spots, working on our substrate.** Local encouragement makes activity clump; rivalry
from farther away keeps clumps apart. Too little rivalry, and clumps merge into a flood; too much, and none survive.
Between, clumps hold each other at a distance, so they space themselves out evenly. Nothing tells them where to go.

**Bonding turns the pattern into lasting structure.** Cells on together in a spot bond, so each spot becomes an
assembly. Because the spots are similar in size and evenly spread, so are the assemblies. In the embryo analogy, the
pattern of signals came first, and the tissue it left behind followed.

**And the structure behaves like memory.** At reach 8 in the middle of the window, a third of an assembly brought back
the whole of it, nothing else came with it, and neighbours could be recalled side by side. A substrate with nothing
placed in it laid out a set of separate, recallable assemblies of its own, before it had seen anything.

**Why reach matters.** With rivalry reaching only a little farther than encouragement (4 against 2), the band of
strengths where clumps hold apart is narrow, and clumps sit close enough to touch: bonding joins neighbours into uneven
assemblies, which then fight. With rivalry reaching well beyond (8 against 2), there's plenty of room between spots, so
each bonds alone.

**At the top of the window, spill rises.** At reach 8 and rivalry 0.25, completion was still 100%, but cueing one
assembly lit others nearly its own size (spill 0.85). Near the dark edge, activity is fragile, and a cue seems to tip
neighbours on. Not looked at further.

## What it means (observations for the table)

- **Between flood and darkness, a blank sheet with local encouragement and farther-reaching rivalry forms evenly spaced
  spots on its own, and bonding turns them into separate assemblies that complete from a part and sit side by side.**
- **The window's width depends on rivalry's reach**: wide (most strengths tried) with reach 8, a sliver with reach 4.
  The finding isn't confined to one tuned setting at reach 8; at reach 4 it nearly is.
- **Short reach gives uneven, competing assemblies**; long reach gives even, independent ones.
- **The spacing grows with rivalry's reach**, as in the physics.
- **For associative memory:** a substrate can lay out its own assemblies before any experience, with their size and
  spacing set by its own balance of encouragement and rivalry. Whether those ready-made assemblies are useful when a world
  arrives is the obvious next question.

## What was given by hand (how much to trust it)

The starting gates (uniform, reach 2, t 0.25), temperature 0.3, the route through a flood, the bonding rule, held cues in
the test, two reaches, three runs per step, a coarse spacing measure. The window was found by mapping; at reach 8 it is
wide, which makes it a sturdier finding than a single tuned setting would be.

## Noted, not pursued (added to the backlog)

What the grown assemblies do when a world arrives (B-19): are they used, reshaped or ignored by real input? Whether the
grown assemblies hold their pattern with rivalry turned down or off after bonding (do the bonds alone keep them apart?);
the ratio of rivalry's reach to encouragement's, swept more finely, and temperature; the rising spill near the dark edge;
the drift of spots during the hold (about a third to a half of what was on moved through bonding).
