# C266 · Rhythms side by side: design and what might happen

Written before any code was run. Date: 2026-12-01. The owner's choice after C265, which found a memory's rhythm set
by its own size, compactness and cue, and not by quiet neighbours. This asks what happens when neighbours are active
too. Related earlier work: C250 (on a smaller, older setup) found memories sharing cells blinked in step, rivals took
turns, and unlinked memories kept a steady offset. This repeats that question on C265's setup and adds memories with
**different** own rhythms. No rhythm is assigned; nothing pushes from outside.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet, set up as C265: 64 × 64 wrapping, 100 background
memories of 48 (patch 8), gates within r = 8 (t 0.5), temperature 0.25, tiring 0.25 (recovery 0.95) on every free cell.
Two test memories, A and B, placed by hand at a chosen distance and added to the sheet; each has half its cells held
(from a corner: the half farther from the other memory, so the cues don't sit in the overlap). 1,200 sweeps, the first
200 not read. 8 trials.

**Where they sit (centres):**

- **far**: 32 apart (no contact);
- **near**: 10 apart, sharing no cells (B's cells chosen from its patch outside A's), within reach of each other;
- **overlapping**: 6 apart, cells chosen freely, so they share some by chance.

**What they are:**

- **alike**: both 48 cells (own rhythms about 65 in C265);
- **different**: A 48, B 96 (about 65 and 95 in C265).

**Rivalry:** off (C265: no inhibition), or on (inhibition between non-partners within 4, β 1, as C255 onwards).

Each pair is run three ways on the same sheet: A cued alone, B cued alone, both cued.

## Readings

- each one's **period** alone and together (as C264 and C265; per trial, the median reported);
- **pulled together**: periods within 10% of each other together, against alone;
- **how they line up**: the correlation of their activity at no lag (+1 in step, −1 taking turns), and the best match at
  any lag within half a period with its lag;
- **on at once**: share of sweeps with both at least half on;
- each one's share on.

## What might happen

Far apart, nothing between them: each keeps its own rhythm, alike or different, unrelated. Near without rivalry: also
nothing, since no gate crosses between them and no inhibition. With rivalry, near or overlapping: taking turns, as C250,
and the two different rhythms might lock into one shared alternation (the slower one's or somewhere between). Overlapping
without rivalry: in step, and different rhythms pulled to one, through the shared cells (the bigger memory probably sets
the pace). It's also possible that inhibition at this radius simply darkens both.
