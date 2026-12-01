# C266 · Rhythms side by side: findings

Run: `node run.js` (about 5.5 minutes); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. **Nothing was changed after the run, and no checks
were added.**

**Accepted crutches:** the two test memories placed by hand at set distances; half of each held; tiring the same for
every cell; one radius; inhibition's reach and strength; 8 trials per row (medians of periods move by about 10 sweeps
between rows that should match, e.g. "far" rows, so smaller differences are noise).

## In short

**Active neighbours do change a memory's rhythm, and how depends on how they're related. Far apart: nothing. Sharing
cells: they blink in step at one shared rhythm. Close-by rivals: they take turns, and a smaller, faster memory gives up
its beat to a bigger, slower rival's. And one surprise: close but unlinked memories, with no gate and no inhibition
between them, were still loosely pulled together.**

- **Far apart, independent.** Every far pair kept its own rhythm with no relation (in step −0.06 to 0.03, almost never
  pulled together), alike or different, rivalry or not. This is the control.
- **Sharing cells: in step, at one rhythm.** Overlapping pairs without rivalry blinked together (in step 0.95, best at
  no lag) and their periods met in every trial or nearly (7 and 8 of 8). Two different memories (own rhythms about 95
  and 124 in that placement) met **between** them, at 105.5. The bigger one didn't simply set the pace, as I'd guessed;
  they compromised.
- **Rivals take turns.** Near pairs with rivalry alternated: on together in only 1 to 3% of sweeps, in step −0.42 (alike)
  and −0.72 (different), best match at a lag of about half a cycle. That's C250's taking turns, here on the larger setup.
- **In a rivalry, the bigger memory set the beat.** With different sizes, the smaller memory's rhythm slowed from 88.5 to
  109.5 to match the bigger one's (108.5, unchanged), in 6 of 8 trials. So rivals lock into one alternation, at the
  slower, steadier memory's pace.
- **Overlapping rivals ran faster than either alone.** With rivalry on, overlapping pairs sped up: alike from about 85
  to 60 to 65; different from 94.5 and 124 to 81 together, both of them. The different pair stayed in step (0.82); the
  alike pair only loosely (0.28, best at a lag of about 8).
- **The surprise: coupling with no link.** Near pairs sharing no cells, with no rivalry, have no gate between them and
  nothing inhibiting. Yet they were pulled to similar rhythms (5 of 8 against 0 or 1 alone), loosely in step (0.28 to
  0.30, best match 0.39 to 0.41 at a lag of about 10), and the smaller of the different pair was on more with the bigger
  one active (37% to 52%). Something carries between them. The likeliest route is the background memories, which share
  cells with both and get partly lit, but this run didn't check it.

## Results (8 trials; periods are medians, alone → together)

| rivalry | pair | where | shared cells | A's period | B's period | pulled together (alone → together) | in step | best match (lag) | both on |
|---|---|---|---|---|---|---|---|---|---|
| off | alike | far | 0 | 56.5 → 69 | 62 → 62 | 0 → 0 | −0.02 | 0.15 (27) | 21% |
| off | alike | near | 0 | 85 → 105.5 | 72 → 88 | 1 → **5** | **0.30** | 0.41 (9.5) | 21% |
| off | alike | overlapping | 6.4 | 85 → 82.5 | 85.5 → 77.5 | 1 → **7** | **0.95** | 0.97 (0) | 48% |
| off | different | far | 0 | 56.5 → 58 | 112.5 → 111.5 | 0 → 1 | 0.03 | 0.14 (18) | 31% |
| off | different | near | 0 | 88.5 → 93 | 108 → 107 | 0 → **5** | **0.28** | 0.39 (9.5) | 38% |
| off | different | overlapping | 12.5 | 94.5 → **105.5** | 124 → **105.5** | 1 → **8** | **0.95** | 0.95 (0) | 59% |
| on | alike | far | 0 | 56.5 → 68.5 | 62 → 62 | 1 → 1 | −0.03 | 0.12 (26) | 21% |
| on | alike | near | 0 | 86 → 88.5 | 72 → 75 | 1 → 5 | **−0.42** | 0.54 (36) | **3%** |
| on | alike | overlapping | 6.4 | 84.5 → **65.5** | 85.5 → **59.5** | 1 → 6 | 0.28 | 0.69 (8.5) | 9% |
| on | different | far | 0 | 56.5 → 58 | 108.5 → 112 | 0 → 0 | −0.06 | 0.09 (30.5) | 28% |
| on | different | near | 0 | 88.5 → **109.5** | 109.5 → 108.5 | 0 → **6** | **−0.72** | 0.53 (46) | **1%** |
| on | different | overlapping | 12.5 | 94.5 → **81** | 124 → **81** | 1 → **8** | **0.82** | 0.85 (0) | 39% |

Share on, alone → together, for each memory, in out.txt. "In step" is the correlation of the two memories' activity at no
lag (+1 together, −1 taking turns); "best match" the highest correlation at any lag within half a cycle.

## Reading it

**Three relationships, three behaviours.** Memories that share cells can't help lighting each other, so they blink as
one, and the shared rhythm sits between their own. Memories that are rivals can't be on together, so when one tires and
drops, the other is released and lights; they alternate. Memories far apart don't feel each other at all. This matches
C250 on the older setup.

**Why the bigger rival sets the beat:** in an alternation, each memory's turn ends when it tires out. The bigger memory
holds itself up longer (C265), so its turn lasts longer, and the smaller one can only light when the bigger has dropped.
The smaller's free-running beat is overruled by when it's allowed on. This is a reading, consistent with C265.

**Why overlapping rivals speed up:** they're partners where they share cells and rivals everywhere else, so each one
both helps and suppresses the other. A plausible reading: help lights them together, then their rival cells push against
each other and both drop sooner than either would alone. Not separated out here.

**The unlinked coupling matters most of all, if it holds.** It means a memory's rhythm can be felt by its neighbours
even with nothing direct between them, carried through the substrate's other memories. On a sheet full of active
memories, that would make rhythms a property of whole neighbourhoods, not single memories.

## What it means (observations for the table)

- **Far apart, memories keep their own rhythms.**
- **Sharing cells, they blink in step at a compromise rhythm.**
- **As rivals, they take turns, locked at the bigger (slower, steadier) memory's pace.**
- **Overlapping rivals blink faster together than either alone.**
- **Close memories with no direct link still pulled loosely together**, probably through the background memories that
  share cells with both. Unchecked.

## What was given by hand (how much to trust it)

Placement at three set distances, the cue (half, the far side), the two sizes, inhibition at reach 4 and β 1, one
radius, uniform tiring, 8 trials (medians move by about 10 between rows that should match, so small shifts are noise).

## Noted, not pursued

The unlinked coupling: remove the background memories (or the ones touching both) to see whether it disappears; three or
more memories in a row or ring (does a rhythm travel, or do patterns form across many?); a sheet with many memories
active at once, to see whether neighbourhoods settle into shared rhythms; whether the alternation between rivals can be
taken over by an outside push (C264) at a rhythm of the push's choosing.
