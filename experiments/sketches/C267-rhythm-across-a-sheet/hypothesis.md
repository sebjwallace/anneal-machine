# C267 · Rhythm across a sheet: design and what might happen

Written before any code was run. Date: 2026-12-01. The owner's choice after C266, which found (among other things) that
two close memories with no shared cells and no rivalry still pulled loosely towards one rhythm, perhaps through the
sheet's other memories. Two parts: where that pull comes from, and what happens with many memories active at once.

## Setup common to both

No new mechanism. This folder's own copies of the lab and the sheet, set up as C266: 64 × 64 wrapping, background
memories of 48 (patch 8), gates within r = 8 (t 0.5), temperature 0.25, tiring 0.25 (recovery 0.95) on every free cell;
rivalry (inhibition between non-partners within 4, β 1) where said. 1,200 sweeps, the first 200 not read. Periods,
in-step and best-match readings as C266.

## Part 1 · Where the unlinked pull comes from

C266's near pairs (centres 10 apart, no shared cells, rivalry off; alike 48 and 48, and different 48 and 96), each run
alone and together, with the background changed:

- **full**: all 100 background memories (C266);
- **without bridges**: background memories that share cells with both A and B removed;
- **only bridges**: only those;
- **none**: no background memories.

12 trials (the effect in C266 was small). If the pull goes when the bridges go and stays with only bridges, the bridges
carry it. If it stays with no background at all, something else does (for example, A's gates holding cells of B's patch
that aren't B's: not possible here, since gates hold only a memory's own cells, so I'd expect it to vanish).

## Part 2 · Many memories active at once

100 memories of 48; 40 of them chosen at random and each half cued (from a random corner). Each of the 40 is also run
alone (only it cued) for its own rhythm. Rivalry off and on. 4 trials (sheets).

Readings:

- the spread of the 40 memories' periods alone against together (middle half): do they converge to a common rhythm, or
  stay spread?
- for every pair of the 40, in step and best match against how far apart their centres are (0–8, 8–16, 16–24, 24+) and
  whether they share cells: is there a reach over which rhythms are shared?
- **regions**: memories joined when their in-step reading is 0.5 or more; the number and sizes of the groups. A few
  large groups would be regional rhythms; all single would be no regions.
- **travelling**: among pairs that match best at a lag, whether the lag grows with distance (a wave crossing the sheet).

## What might happen

Part 1: the pull goes with the bridges. Part 2, rivalry off: memories that share cells chain up into groups blinking in
step, so a few regions, the sheet's period spread narrowing. With rivalry: neighbours take turns, so in-step readings
near zero or negative, chequerboard-like alternation in places, and regions small. Travelling waves: I don't expect them
(nothing has a direction), but chained in-step groups with small lags between neighbours could look like one.
