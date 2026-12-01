# C248 · Flood and resettle: findings

Run: `node run.js` (about 15 seconds); `node lab/test-gated.js` first (three tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. A quick exploration of the owner's hunch, held
loosely: cue a memory, let it sustain itself, raise density until it floods, lower it again, and see whether it settles
somewhere else. **Nothing was changed after the run.**

**Accepted crutches:** as C247 (memories placed by hand, gates built by the code, t 0.5, temperature 0.25, the local
cap as a rule keeping the most open gates); the phase lengths; a memory "leads" when it has the largest share of its
cells on, at least a quarter. Unlike C246 and C247, the cue is let go: everything after the first 20 sweeps is the
substrate's own.

## In short

**Where the sheet floods, the hunch held: it settled somewhere else.** At r = 4, after the flood and the return of the
cap, what was on overlapped what had been on before by only 23 to 28%, against 53 to 66% in the control (the same
sweeps with no flood). The leading memory changed in 14 and 22 of 30 trials (control: 5 and 6), most often to a
different memory (16 and 23 of 30, against 10 and 14). And the resettled state was **larger** than before: 47 cells on
against 29, and 189 against 63.

**Where the flood is small, it mostly came back.** At r = 6 the uncapped sheet only spread a little (48 and 78 cells),
and the state after resettling overlapped the state before by 85 to 88% (control 90 to 96%).

**Where there is no flood, nothing changed.** At r = 8 removing the cap added almost nothing (18 to 30 cells on, about
the memory itself), and the state came back to where it was (98% overlap; 0 or 1 changes in 30).

**At the tightest cap (4 per tile) the memory didn't survive being let go** in any setting, so there was nothing to
resettle.

## Results (30 trials; the same trials with and without the flood)

| r | k | run | before: cued memory · cells on | flood: cells on | after: cued memory · cells on | lead after: cued / other / none | overlap before → after | lead changed |
|---|---|---|---|---|---|---|---|---|
| 4 | 8 | flood | 21% · 29 | 224 | 16% · 47 | 7 / 16 / 7 | **28%** | **14** |
| 4 | 8 | control | 23% · 27 | – | 22% · 25 | 10 / 10 / 10 | 53% | 5 |
| 4 | 16 | flood | 49% · 63 | 391 | 40% · 189 | 6 / 23 / 1 | **23%** | **22** |
| 4 | 16 | control | 45% · 67 | – | 47% · 75 | 15 / 14 / 1 | 66% | 6 |
| 6 | 8 | flood | 37% · 18 | 48 | 30% · 15 | 12 / 1 / 17 | 88% | 3 |
| 6 | 16 | flood | 48% · 27 | 78 | 42% · 46 | 14 / 4 / 12 | 85% | 4 |
| 6 | 16 | control | 51% · 33 | – | 51% · 33 | 19 / 3 / 8 | 96% | 1 |
| 8 | 16 | flood | 50% · 26 | 30 | 50% · 27 | 15 / 1 / 14 | 98% | 1 |

All rows, including k = 4 and the other controls, in `out.txt`.

## Why it settled elsewhere, as far as these runs show

The flood spread from the sustained memory into its neighbours and beyond. When the cap came back, each tile kept its
most open gates, and in tiles the flood had reached, those were often a neighbour's cells, not the original memory's.
Tiles the memory had never reached kept whatever the flood left there, up to the cap, because a local cap only trims
tiles that are over it: so the state after was spread wider and held more cells than the state before. The original
memory was one survivor among several, and often not the leading one.

The control shows the sustained state at r = 4 was already restless (about half its cells changed over the same time,
and the lead changed in 5 or 6 of 30), so the flood amplified a drift that was there, rather than creating movement
from stillness.

## What it means (observations for the table)

- **A flood and a return to the same sparsity is not a round trip** where the substrate floods: it leaves the
  substrate in a different, wider state, often led by a different memory. Where floods are small or absent, the round
  trip returns.
- **A local cap keeps what a flood spread**: it trims crowded tiles, but leaves activity in every tile the flood reached
  that is under its limit.
- With the cue let go, a memory sustains itself only with enough room (8 or more per tile here).

## What was given by hand (how much to trust it)

As C247; phase lengths (cue 20, sustain 30, flood 20, resettle 40); the "lead" rule; one memory layout (local) and three
radii; 30 trials per row.

## Noted, not pursued

Whether the new state is stable (a longer resettle); repeated flood-and-resettle cycles; floods of different lengths;
a global cap instead of a local one (it would trim the total, not tile by tile).
