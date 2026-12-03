# C290 · A gradient across the sheet: findings

Run: `node lab/test-gated.js` first; then `WIRING=p1 node run.js` and `WIRING=p03 node run.js` (about 2 minutes each).
Deterministic. Design in hypothesis.md, written before the code, including the gradient, the uniform controls, the
arithmetic and the readings. Date: 2026-12-02. Backlog B-31. **Where it sits: exploratory. Nothing was changed after the
run, and no checks were added.**

## In short

**The gradient held. With each cell steering itself towards its own target, every strip of the sheet settled close to the
level its target set, side by side with very different neighbours, joined by the same bundles: the middle lively, the
edges quiet, and everything between in order. The lively middle didn't drive the quiet edges up, and the quiet edges
didn't have to defend themselves; very little activity travelled between strips. What did change was how regions moved
together: on uniform sheets, quiet ones moved as one (whole-sheet events) while lively ones broke into independent parts;
with the gradient, and especially with sparse bundles, the strips became nearly independent of each other.**

**Share of cells on, by strip, against the strip's target** (strips 0 to 7 across the sheet, last 3,000 sweeps):

| | strip 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| target (mean over the strip) | 0.020 | 0.042 | 0.065 | 0.087 | 0.090 | 0.068 | 0.045 | 0.023 |
| all bundles (p 1) | 0.014 | 0.052 | 0.071 | 0.083 | 0.088 | 0.072 | 0.049 | 0.018 |
| p 0.3 | 0.022 | 0.031 | 0.053 | 0.090 | 0.093 | 0.072 | 0.032 | 0.042 |

- **Each region kept its own level.** With all bundles, every strip came within about 0.01 of its target; with p 0.3, six
  of eight did, and two missed by about 0.013 to 0.019 (strip 6 low, strip 7 high). Module onsets followed the same shape
  (p 1: 7, 29, 45, 43, 49, 41, 27, 10 across the strips). The uniform controls likewise held their targets (shares 0.03 to
  0.1 within about 0.01, except 0.01, which stayed almost dark).
- **Little traffic between regions.** Onsets in a bundle's target within 5 sweeps of its sender's onset, over the last
  3,000 sweeps: about 100 in all with all bundles, mostly within a strip or to a neighbour, and under 40 with p 0.3. No
  one-way flow from lively to quiet.
- **Quiet moves together; lively breaks apart.** On uniform sheets with all bundles, neighbouring strips' activity was
  strongly correlated at targets 0.03 and 0.055 (mostly 0.7 to 0.9), middle with edges 0.86 to 0.94 at 0.01 to
  0.055 (at 0.01 the sheet was nearly dark, so its strip-to-strip figures are mostly noise) and much less at 0.08
  to 0.1 (middle with edges 0.57 to 0.62, some neighbouring strips near 0). With p 0.3 the same fall came sooner: strong at
  0.03 (0.94), weak from 0.055 on (0.48 to 0.54).
- **The gradient decoupled the regions.** With the gradient, the middle's activity correlated with the edges' at 0.66 (all
  bundles) and 0.08 (p 0.3), against 0.86 to 0.94 for the quiet uniform sheets. Strips 3 and 4, both lively and side by
  side, correlated at only 0.05 with all bundles: they sit in different halves of the wiring's hierarchy (the 32-column
  blocks), so how the regions moved together followed the wiring's structure, not the targets.
- **No borders of their own.** Strips between lively and quiet behaved like their own targets, not like either neighbour;
  nothing distinctive formed where regions met.

## Reading it

**Why the gradient holds.** Each cell regulates only itself, towards its own target. A cell lit too often from outside
raises its threshold; one left too quiet lowers it. So every region finds its own level whatever its neighbours do, and
because the relay between regions is limited (rivalry, thresholds, and in the sparse wiring few routes), outside activity
is a small push that the regulator absorbs. Laying out the target is enough to lay out the regions' temperaments, and
they stay put.

**Why quiet sheets move as one.** On a quiet sheet, activity is rare, and when something lights, its bundles carry it to
other regions whose cells, having drifted to low thresholds, are ready: one event becomes a sheet-wide event, and the
regions rise and fall together. On a lively sheet, every region is busy with its own activity, cells everywhere carry
higher thresholds, and an event elsewhere is one push among many. The gradient mixes these: quiet edges, busy middle, and
in between the regions follow their own rhythms.

**What wasn't seen.** The hypothesis expected the lively middle to drive the quiet edges and the edges to defend
themselves with high offsets. Neither happened: offsets at the end were similar across strips (about 3 to 5), and traffic
was too small to drive anything.

## What it means (observations for the table)

- **Per-cell self-balancing makes regions autonomous**: a gradient of targets lays out a gradient of activity that holds,
  region by region, with every temperament side by side.
- **Quiet substrates move in unison; lively ones break into independent parts**, and a gradient decouples regions further.
- **How regions move together follows the wiring's hierarchy**, not their targets.
- **No borders form** between regions of different targets on this substrate, and activity barely travels between them.

## Noted, not pursued

A gradient on a substrate that has learned (do lively regions recall and quiet ones store cleanly, as C286 suggested?);
a gradient of something other than the target (reach, rivalry, bundle presence); a sharper step between regions; cues
landing in one region and what reaches the others; longer runs for slow drifts; a uniform control at every strip's own
target, for a cleaner comparison.
