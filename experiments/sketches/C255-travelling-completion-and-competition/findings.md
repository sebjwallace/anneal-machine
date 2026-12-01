# C255 · Travelling completion and competition: findings

Run: `node run.js` (about half a minute); `CHECK=1 node run.js` adds the check; `node lab/test-gated.js` first (six
tests). Deterministic. Design in hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration, the
owner's: travelling completion meets competition run as dynamics (local inhibition between cells that don't belong
together).

**One check added after the first run (disclosed):** in Part B the first memory of each pair held more than the second
in every row. The rows reuse the same 20 pairs, so the check ran 100 fresh pairs at r = 6, β = 1, as listed and with
roles swapped: 20% and 19%, then 19% and 19%. The asymmetry belonged to those 20 pairs, not to the dynamics. The main
table is unchanged by the check.

**Accepted crutches:** memories placed by hand; corners held by the code; gates, t, temperature, β and the inhibition's
reach (the same r as the gates) set by hand; "partner" defined from the gates built by the code.

## In short

- **One front, r = 6: inhibition removed the leak and kept the front.** Spill fell from 4.5 memory-sizes to 0, while
  recall stayed the same (near 59 to 64%, far 47 to 52%, against 60% and 47% with no inhibition); the front arrived a
  little later (nine tenths in 8 to 10 sweeps instead of 6.5). Unlike the cap (C246), which traded reach for precision,
  competition that knows which cells belong together cut what didn't belong and left what did.
- **One front, r = 4: inhibition stopped the flood but halved the front.** Spill fell from 13.9 to under 0.1, and recall
  fell from 86% · 76% to about 46% · 24%. With the small gates of r = 4, the memory's own front needed help from cells
  of other memories that inhibition now held off.
- **Two fronts meeting: they stopped short of each other.** Two overlapping memories cued from opposite corners, which
  both filled in completely with no inhibition (and mixed in the stretch between them), mostly didn't reach each other
  once inhibition was on: 78 to 86% of the stretch between them stayed empty, and each memory's facing half came back
  only 10 to 28%. **A gap, a no-man's land, formed between the fronts.** At r = 4 the strained cells sat nearer the
  midpoint than the active cells did (6.3 to 6.7 against 7.4 to 8.3): strain marked the line between them.
- **How strong the inhibition was hardly mattered**: β = 0.5, 1 and 2 gave nearly the same numbers in every row. Any
  inhibition at all switched the behaviour.

## Results (20 trials per row)

**Part A · one memory, corner third held**

| r | β | recall near · far | sweeps to 9⁄10 | spill | strained cells |
|---|---|---|---|---|---|
| 4 | 0 | 86% · 76% | 20.3 | **13.9** | 0 |
| 4 | 0.5 to 2 | 45 to 49% · 23 to 25% | 17 to 23 | **0.07 to 0.09** | 4.6 to 5.4 |
| 6 | 0 | 60% · 47% | 6.5 | **4.5** | 0 |
| 6 | 0.5 to 2 | 59 to 64% · 47 to 52% | 7.8 to 9.5 | **0.00** | 1.1 |

**Part B · two overlapping memories, cued from their far corners**

| r | β | facing half back: first · second | stretch between: first · second · empty | strain: cells · distance from midpoint (strained vs all on) |
|---|---|---|---|---|
| 4 | 0 | 90% · 91% | 45% · 46% · **9%** | 0 · – vs 18.1 |
| 4 | 0.5 to 2 | 25 to 28% · 12 to 17% | 14 to 15% · 6 to 9% · **78 to 79%** | 11 to 12 · **6.3 to 6.7 vs 7.4 to 8.3** |
| 6 | 0 | 46% · 50% | 22% · 25% · 53% | 0 · – vs 14.1 |
| 6 | 0.5 to 2 | 18 to 27% · 10 to 15% | 10 to 14% · 4 to 6% · **80 to 86%** | 1.6 to 2.6 · 5.1 to 5.8 vs 5.3 to 5.6 |

(The first/second difference is the sample of pairs; see the check above.)

## Reading it

**Competition that knows what belongs together.** The inhibition here spares a cell's partners, the cells it shares a
memory with. So a memory's own front isn't held back by itself; only other memories' cells are. At r = 6, where a
memory's gates are large enough to carry its own front, that left the front intact and removed everything else: the
clean version of travelling completion. The cap of C246 ranked cells by how open their gates were, which in a flood
didn't separate the memory from the rest, and so cut both.

**At r = 4 the front had been riding on its neighbours.** With small gates, part of the front's progress came from
other memories' cells switching on nearby (the flood) and lending support through shared cells. Holding those off
stopped the flood and also took away that help, and the front stalled about halfway.

**Two fronts stop before they meet.** As each front approaches the other memory, the other memory's active cells
inhibit it, and its own active cells inhibit the other. Each front is held off by the one coming towards it, and the
stretch between them stays empty. With strain: cells that their own memory calls but that the other memory's activity
refuses, gathered towards the line between them (clearly at r = 4; at r = 6 the fronts barely got close, and strained
cells and active cells sat at similar distances).

## What it means (observations for the table)

- **Local inhibition between non-partners is a different competition from a cap**: it sorts by belonging, not by
  strength, and at a suitable radius it keeps travelling completion clean without shortening it.
- **Two fronts meeting under competition stop apart**, leaving an empty boundary, with strain along it (at r = 4).
  Neither invades the other; neither wins.
- **Its strength hardly matters** once it is present, across β = 0.5 to 2.

## What was given by hand (how much to trust it)

The inhibition's reach (tied to the gate radius), β, partners defined from built gates, 60 sweeps, 20 trials (the check
showed pair-to-pair variation is large); memories placed by hand.

## Noted, not pursued

Inhibition reaching further or less far than the gates; fronts meeting with tiring (do they take turns across the
boundary?); fronts of different strengths (one cued with more); whether the empty boundary moves if one cue is let go.
