# C247 · Dynamic sparsity: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's idea after C246: so far sparsity has been
fixed for the substrate's whole life. What happens to activity if the cap on active cells changes over time?

## The change

C246's local cap (at most k free cells on in each 8 × 8 tile, keeping those with the most open gates), but with k
changing during the hold instead of staying fixed. Seven patterns over a 90-sweep hold, k between 1 and 16:

- **fixed** at 2, 4 and 16 (C246's, for comparison);
- **tightening**: k falls from 16 to 1 steadily over the hold;
- **loosening**: k rises from 1 to 16;
- **breathing, fast**: k swings between 16 and 1 and back every 10 sweeps;
- **breathing, slow**: the same, every 30 sweeps;
- **following activity**: one k for all tiles, starting at 4; after each sweep, if more free cells are on across the
  sheet than one memory's worth (48), k drops by 1 (not below 1); if fewer, it rises by 1 (not above 16). A cap that
  responds to what is on, rather than to a clock.

The patterns are set by hand; the "following activity" target (48) is a choice. Declared.

Everything else is C246's: this folder's own copies of the lab code and the sheet; 100 memories of 48 cells; gates
within radius r opening at t = 0.5; temperature 0.25; held cells outside the cap. Three settings from C245 and C246:
**local memories at r = 4** (completion travelled, uncapped it flooded), **local memories at r = 8** (all at once, no
flood), **scattered memories at r = 16** (travelled, no flood).

## Readings (30 trials per setting and pattern)

The corner cue held 90 sweeps. Over the whole hold: the average number of free cells on, the average precision (share
of them belonging to the memory), and the best recall reached at any sweep. At the end: recall of the rest (near half,
far half) and spill. And the trace of free cells on, sweep by sweep, averaged, kept in results.json.

## What might happen (written down so surprises can be seen)

- Tightening could leave the memory standing if it completed while the cap was loose, or wipe it out if the far side
  never got enough of a foothold; loosening could let completion travel later, once the cue's surroundings are settled.
- Breathing may pump: activity spreading while loose, pruned while tight. Whether the memory's cells survive the
  pruning (they have the most open gates where the cue holds them) or the spill does is open.
- Following activity is a loop and might settle, overshoot or oscillate.
