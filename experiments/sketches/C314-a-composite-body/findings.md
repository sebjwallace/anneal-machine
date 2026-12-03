# C314 · A composite body: findings

Run: `node run.js` (about 2 minutes). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-67 (the
owner's detour). **Where it sits: exploratory. Nothing was changed after the run, and no checks were added (one unused picture line was removed
before the run).**

## In short

**Stacked on one larger sheet, the mechanisms gave a body with structure at three levels you can see at a glance, reproducible at the top and
looser at the bottom. The plan (nine regions, a head, trunk and tail) agreed between seeds on 98.6% of cells. The trunk was cut into 22 segments
in every seed, 89% the same. Spots took a different texture in each band: small and dense in the head, larger and sparser in the tail, and in the
trunk lined up in columns along the segments. The spots themselves were only partly the same between seeds (correlation 0.12 in the head, 0.31 in
the trunk, 0.46 in the tail; about half to two thirds of spots in the same place). The orientation field took the plan's region geometry (a plaid
across the nine regions, 17 to 32 defects) but hardly noticed the segments (likeness in the trunk 0.30).**

| level | reproducibility between seeds |
|---|---|
| plan (9 regions) | **98.6%** of cells the same |
| segments (trunk) | **22 in every seed**; 89.0% of trunk cells the same |
| spots, head (γ 3) | correlation 0.12; 65.1% in the same place |
| spots, trunk (γ 2) | correlation 0.31; 55.5% in the same place |
| spots, tail (γ 1) | correlation 0.46; 48.0% in the same place |
| orientation | likeness 0.43 (trunk 0.30); defects 32, 25, 17, 25, 32 |

Spots per seed 201 to 212; seed 1: 118 in the head, 56 in the trunk, 38 in the tail.

Pictures: `level-plan.png`, `level-spots.png`, `level-orientation.png`, `level-all.png` (seed 1, level by level and all together, with short white strokes
for direction), `composite-seeds.png` (all five seeds, every level).

- **Three textures, one plan.** The bands differ in kind at a glance: fine dots, segmented columns, coarse dots. The region boundaries are visible in all of
  them, and the plan is the same every time.
- **Segments shape the trunk's spots.** Spots in the trunk sit in columns, one or two per segment, following the segment organisers.
- **Spots are less reproducible here than in C307.** The regions are larger (about 43 cells against 21), so cores are far from their organisers and hold
  several spots that noise places; the head's small spots, many per core, are the least fixed (0.12), the tail's few large ones the most (0.46).
- **The orientation field missed the segments.** Segment boundaries are 6 cells apart and their chemical E (decay length 3) overlaps across the whole trunk,
  so its slope, and the cue it gives, is weak against the region organisers' slopes: the field follows the regions only.

## Reading it

**Levels that compose, and how much each fixes.** Each level is laid on the one above and anchored where the one above gives it something to hold: regions
from fixed sources (very reproducible), segments from clocks started together (reproducible), spots from organisers (reproducible only where the organisers
are dense relative to the spots). The body is the same in plan and segmentation and varies in the finest detail, which is how real bodies vary too (the same
number of vertebrae; not the same pattern of skin spots). Whether the fine detail should be fixed is a choice of how dense the organisers are relative to the
repeats.

**Interference between levels.** The orientation field read the sum of all the organisers' chemicals, and the coarse, strong one (regions) drowned the fine,
weak one (segments). Levels can mask each other when they share a channel.

## What it means (observations for the table)

- **The mechanisms compose into a body with structure at several scales**: a plan, segments in one band, textures by band, a direction field.
- **Reproducibility falls level by level, set by how dense each level's anchors are**: plan 98.6%, segments 89%, spots partly.
- **Levels that share a signal can mask each other**: the orientation field followed the regions and missed the segments.

## Noted, not pursued

A cascade inside the head and tail (sub-regions to anchor their spots); orientation cued by segments separately (its own channel); the trunk growing (C311) rather
than a hand-made front; special cells (B-62) as a further level; folding (B-64) driven by the textures; more seeds.
