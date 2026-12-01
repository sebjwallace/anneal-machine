# C252 · Memories that form themselves: findings

Run: `node run.js` (about 10 seconds, the check included); `node lab/test-gated.js` first (four tests). Deterministic.
Design in hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration: the sheet starts with no
gates and forms its own from a stream of experiences.

**One check added after the first run (disclosed):** cueing one feature lit about half of the features it was never
usually paired with, more than its usual partners. The check sorts every other feature by how close it sits on the sheet
and whether it was a usual partner (r = 4, no cap, after 300 experiences). The main table is unchanged by it.

**Accepted crutches:** the world (features, pairs, partial showings) made by the code; the forming rule (bind what is
on, not when already 80% explained) set by hand; t, temperature, cap, tiring rate by hand.

## In short

- **Small neighbourhoods learned features that complete from part of themselves; large ones didn't.** At r = 4, after
  300 experiences, 30% of a feature brought back 96% of the rest (89% with a cap). At r = 8, only 38 to 51%. A large
  gate forms from one 60% sample of a large area, and a 30% cue is far below half of it (C245's floor, now arising from
  learning).
- **Learning stopped itself.** At r = 8 the sheet had 238 gates after 50 experiences and 241 after 300: once what is
  shown is completed during the showing, every cell counts as explained and nothing new forms. At r = 4 forming slowed
  but went on (258, 384, 454 gates).
- **What got associated followed where features were, not how often they were seen together.** Cueing one feature at
  r = 4 lit 63 to 84% of features overlapping or within a gate's reach of it, never usual partners in this world, and,
  through them, about a third to a half of features further away. Usual partners, all further than r apart here, came
  on less than features that were never partners (35% against 49%). Seen together hundreds of times at a distance, two
  features left no trace of it.
- **Nothing formed beyond what was shown.** Every cell with a gate was a feature cell (240 of 240). With gates, a cell
  that has none can never come on, so nothing outside the shown features could ever be on to be bound. That is a
  property of the gate rule, not a finding about learning.
- **With tiring, features learned this way barely blinked** (10 to 17% on from a 30% cue), and pairs, usual or not,
  showed no relation in time (correlation near 0, best matches 0.15 to 0.38).

## Results

| r | cap | after | gates | gate size | feature from 30%: rest · usual partners · others | pair with tiring: usual · unpaired (corr) |
|---|---|---|---|---|---|---|
| 4 | none | 50 | 258 | 5.4 | 87% · 4% · 4% | 0.02 · −0.01 |
| 4 | none | 300 | 454 | 4.8 | **96%** · 33% · **51%** | −0.01 · 0.05 |
| 4 | 8 per tile | 300 | 466 | 5.0 | 89% · 49% · 44% | −0.03 · 0.03 |
| 8 | none | 50 | 238 | 12.4 | 38% · 0% · 0% | −0.03 · 0.01 |
| 8 | none | 300 | **241** | 12.5 | **42%** · 0% · 0% | −0.00 · −0.05 |
| 8 | 8 per tile | 300 | 278 | 12.2 | 51% · 0% · 0% | 0.03 · −0.01 |

All snapshots (50, 150, 300) in `out.txt`. Cells with gates: 230 to 240 in every row, all inside features.

**The check** (r = 4, no cap, after 300; each feature cued five times):

| Other feature | usual partners | not partners |
|---|---|---|
| overlapping or touching (nearest cells under 1.5 apart) | (none in this world) | 63% (2 pairs) |
| within a gate's reach (1.5 to 4) | (none) | 84% (4 pairs) |
| further than 4 | 35% (36 pairs) | 49% (90 pairs) |

Features within reach were lit most; features further away were lit through chains of near ones (they can't be reached
directly); and being a usual partner made no positive difference.

## Reading it

**Forming is local, so association is local.** A gate holds only cells within r of its owner, so two features further
apart than r can never be bound directly, however often they appear together. What does get bound is whatever happens
to be near: features that overlap or sit close share gates, and completion then runs along chains of neighbours. On
this sheet, the map of what is associated with what is a map of where things are.

**Learning and completing compete.** The rule forms nothing for a cell already explained, and the showing is held long
enough for the substrate to complete it. Once a feature completes during its showing, it stops being learned. With
large gates, completion from the first sample was enough to make later showings "explained" almost at once, so the
substrate stopped after one look at each feature, and what it kept was one sample, which then needed more than a 30%
cue. With small gates, completion from a sample was patchier, so more was formed, from more samples, and the feature
came to complete from less.

## What it means (observations for the table)

- **A substrate that forms its own memories on a sheet** learns features that complete from part of themselves when its
  neighbourhoods are small, and stops learning almost at once when they are large, because it completes before it
  forms.
- **Association by co-occurrence needs reach**: on a sheet, things seen together are bound only if they are within a
  gate's reach. Distance decides, frequency doesn't.
- **Gates confine structure to what is shown**: a gate-less cell can never come on, so nothing new can grow outward.

## What was given by hand (how much to trust it)

The world (twelve features at random places, eighteen usual pairs, 60% showings), the forming rule and its 80%
threshold, the 15-sweep showing, radius, cap, tiring. One world only, so how many features happened to sit near each
other is a property of this world's random layout.

## Noted, not pursued

Usual pairs placed within reach of each other (to see whether co-occurrence then shows); a forming rule without the
"explained" exception, or forming before completion; cells with a baseline way to come on (so structure could grow
beyond what is shown); longer streams.
