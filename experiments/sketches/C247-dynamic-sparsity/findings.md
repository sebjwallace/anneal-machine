# C247 · Dynamic sparsity: findings

Run: `node run.js` (about 20 seconds); `node lab/test-gated.js` first (three tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration, the owner's idea: let the cap on
active cells change over time instead of staying fixed for the substrate's life.

**One check added after the first run (disclosed):** in two settings a cap that opened up over time (loosening, or
following activity) ended with better recall than a cap fixed at its top. The check repeats those comparisons with 150
trials and fresh seeds (`CHECK=1 node run.js`, `out-check.txt`). The difference vanished (below), so it was noise from
30 trials. The main table is the first run, unchanged.

**Accepted crutches:** as C246 (memories placed by hand, gates built by the code, t 0.5, temperature 0.25, the cap as
a rule after each sweep keeping the most open gates, held cells outside it); the patterns and the "following activity"
target (48 cells, one memory's worth) set by hand.

## In short

- **Activity follows the cap, sweep for sweep.** When the cap breathed, the number of cells on rose and fell with it
  (at r = 4, slow breathing: from about 6 to about 49 and back, each cycle). The memory was pruned back towards the cue
  in each tight phase and grew out again in each loose one.
- **Tightening erases what was completed.** With the cap closing from 16 to 1 per tile, the memory came back well while
  the cap was loose (best recall 49% at r = 4, 64% at r = 8) and was gone by the end (near half 10% and 16%, far half
  1% and 2%). Having completed gave it no hold against a closing cap: a bunched memory has about five cells per tile,
  and once the cap is below that, its cells are cut like any others.
- **Loosening ended about where a loose fixed cap does.** An apparent advantage of opening up slowly was noise (the
  check: 49% · 31% against 48% · 32%; 56% · 50% against 60% · 54%).
- **A cap that follows activity found a level by itself.** Where the sheet tends to flood (local memories, r = 4), the
  cap opened, overshot to about 14 per tile, then settled around 11, holding activity near its target (about 45 cells
  on against 48) for the rest of the hold, with no swinging. It halved the spill of a fixed loose cap (0.73 against 1.39
  memory-sizes) and recalled somewhat less (48% · 23% against 62% · 35%). Where nothing floods, activity never reached
  the target and the cap simply opened to the top, behaving like a fixed loose cap.

## Results (30 trials per setting and pattern)

Active: free cells on, averaged over the hold. Precision: the share of them in the memory, averaged. Best: highest
recall of the rest at any sweep. End: recall near half · far half, and spill (memory-sizes).

**Local memories, r = 4** (uncapped, this floods)

| Pattern | active | precision | best | end | spill |
|---|---|---|---|---|---|
| fixed 2 | 9 | 39% | 16% | 18% · 1% | 0.11 |
| fixed 4 | 15 | 32% | 23% | 27% · 4% | 0.22 |
| fixed 16 | 68 | 23% | 58% | 62% · 35% | 1.39 |
| tightening 16 → 1 | 33 | 29% | 49% | **10% · 1%** | 0.07 |
| loosening 1 → 16 | 35 | 24% | 42% | 51% · 20% | 1.29 |
| breathing, fast | 22 | 28% | 40% | 37% · 14% | 0.41 |
| breathing, slow | 27 | 33% | 47% | 45% · 14% | 0.73 |
| following activity | 42 | 24% | 47% | 48% · 23% | 0.73 |

**Local memories, r = 8** (no flood)

| Pattern | active | best | end | spill |
|---|---|---|---|---|
| fixed 2 / 4 / 16 | 4 / 11 / 18 | 19% / 38% / 64% | 22% · 3% / 47% · 25% / 67% · 56% | 0 |
| tightening | 15 | **64%** | **16% · 2%** | 0 |
| loosening | 12 | 51% | 51% · 45% | 0.06 |
| breathing, fast / slow | 12 / 13 | 61% / 57% | 56% · 41% / 57% · 54% | 0 |
| following activity | 21 | 74% | 74% · 69% | 0.02 |

(Precision 99 to 100% throughout. Following activity's higher numbers here were not borne out by the check.)

**Scattered memories, r = 16**: every pattern within the same range (end 38 to 61% near, 23 to 42% far; precision 68
to 83%; spill 0.03 to 0.05), because a scattered memory has under one cell per tile and the cap rarely binds. The
loosening row's higher numbers (61% · 42%) were not borne out by the check.

## Breathing

Averaged over trials, slow breathing at r = 4 traced the cap: about 6 cells on at the tightest, about 49 at the
loosest, three times over the hold. Each tight phase cut the memory back to what sits closest to the held cue (those
cells have the most open gates); each loose phase let it travel out again. Fast breathing did the same in shorter
swings and never let it travel far (37% · 14% at the end). Breathing cut spill relative to a loose fixed cap (0.41 and
0.73 against 1.39) for some loss of recall, the same trade C246 found, taken a little at a time.

## A cap that follows activity

The loop (tighten when more than one memory's worth is on, loosen when less) settled without swinging in the one
setting where it had anything to do. Averaged k by sweep at r = 4: 4, 10, 14.3, 12.8, 11.7, 11.3, then about 11 to the
end; activity: 8, 25, 41, 45, then 44 to 46 throughout. It held the sheet at a level of its own choosing, between the
flood and the floor, without being told the level per tile.

## What it means (observations for the table)

- **Dynamic sparsity mostly moves activity along the same trade as fixed sparsity** (how much is on against how far
  completion reaches), at a pace set by the schedule.
- **A memory has no hold against a closing cap.** Completion doesn't protect what it brought back; a tightening cap
  prunes it to the cue. Nothing here makes a completed memory sticky against the cap.
- **Breathing pumps**: memory activity grows out from the cue and is pruned back, cycle after cycle.
- **A cap driven by activity finds a stable level by itself** where the substrate would otherwise flood, and does
  nothing where it wouldn't.

## What was given by hand (how much to trust it)

The schedules and their ranges (1 to 16), the follow rule and its target, the cap as a rule ranking by open gates,
tiles of 8 × 8, the 90-sweep hold, held cells outside the cap. 30 trials in the main table; the check showed
differences of about 10 points between patterns can be noise at that size.

## Noted, not pursued

A cap that follows something other than total activity (per tile, or strain if competition were added); whether a
completed memory could hold its place if its cells ranked by something else; breathing with the cue let go.
