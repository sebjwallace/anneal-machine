# C275 · A substrate that keeps its balance: design and what might happen

Written before any code was run. Date: 2026-12-01. Backlog frontier F-01, the owner's choice after the big-picture
review: across the arc, interesting behaviour lived only in narrow bands of settings, with a dead state either side, and
nothing in the substrate held itself there. Brains keep themselves in a working range partly through each cell adjusting
its own excitability to its recent activity. **Can lots of cells, each only looking after itself, keep the whole sheet
out of flood and out of darkness, across a wide range of settings, and bring it back when pushed out?** No outcome is
aimed at, and the regulation's own settings are mapped, so that a regulator needing its own tuning is seen as that.

## The test bed

C271's blank sheet at the short reach, where the band was a sliver: 64 × 64 wrapping, no memories, every cell's starting
gate of its neighbours within 2 (t 0.25), rivalry from non-partners within 4, temperature 0.3, no tiring, no learning.
C271 found steady spots only at rivalry 0.2 and 0.25, and only when rivalry was grown slowly from nothing; C270 found that
starting at full rivalry from a 20% random start wipes the sheet. **Here every run starts at full rivalry from a 20%
random start, with no slow approach**: the harder test.

## The change

This folder's own lab copy gives each cell an **offset** subtracted from its drive (raised: harder to light; lowered:
easier). With self-balancing on, each cell keeps a running average of how often it has been on (a = a + 0.01 × (on − a)
each sweep), and after every sweep moves its offset by speed × (a − target): busier than its target, a little harder to
light; quieter, a little easier. Offsets are kept within ±10 (a safety bound, not expected to bind; reported if it does).
Each cell sees only itself: nothing knows the sheet's total.

## The map (chosen beforehand)

- **rivalry**: 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45 (C271's map);
- **self-balancing**: off; or on with **target** 0.05, 0.1 or 0.2 (the share of time a cell aims to be on) and **speed**
  0.01 or 0.05;
- 2 sheets each (run as four commands, by target, to keep each under ten minutes).

## Each run

Sweeps 1–1,500: settle. At 1,500, **wipe**: every cell switched off. Sweeps 1,501–2,000: does it come back? At 2,000,
**flood**: every cell switched on. Sweeps 2,001–2,500: does it come back down?

## Readings

Share of cells on, averaged over sweeps 1,201–1,500 (settled), 1,801–2,000 (after the wipe) and 2,301–2,500 (after the
flood); how steady (the spread of cells on over 1,201–1,500); patches and spacing at 1,500 (as C271); and the cells'
offsets at 1,500: their spread, and whether they split into groups (the share above and below the middle by more than
one).

**What counts as "something emerging" (set beforehand, in general terms):** the sheet held between none and all (2% to
80% on) and steady, across many rivalry strengths rather than one or two; coming back to roughly where it was after the
wipe and after the flood; patches or a pattern; cells becoming different from each other through their offsets.

## A viewer

The sheet over the whole run (every 10 sweeps) for rivalry 0.1 and 0.35, self-balancing off and on (target 0.1, speed
0.01), with each cell's offset at the end. Chosen beforehand.

## What might happen

Off: flood at low rivalry, darkness at high, maybe nothing in between from this start (C270). On: cells in the dark lower
their offsets until they relight, and cells in a flood raise theirs until they quiet, so I'd expect the sheet to hold
near its target over most of the map, and to recover from both pushes. What I don't know: whether it settles into steady
patches or keeps churning (regulation chasing its own tail, which in physics often gives slow waves or oscillation), and
whether the target simply becomes the new knob that sets everything. Offsets might split cells into kinds (touchy cells
inside quiet areas, sluggish ones in busy areas), but nothing pushes them to.
