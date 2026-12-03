# C326 · Heat as strain: findings

Run: `CUT=0 node run.js` and `CUT=1 node run.js` (about 30 seconds in all; deterministic; frames to `/tmp/c326-frames`), then `python3 render.py`. Design in hypothesis.md, written before
the run code. Date: 2026-12-03. Backlog B-75. **Where it sits: exploratory.** The run was repeated once after a picture fault was fixed (disclosed); the numbers were identical.

## In short

**Reading heat as strain brought selection in.** Deaths rose from about 1% of births (C325, heat as speed) to 10% to 51%, many of them young: children placed where they didn't fit. With
the more cohesive table (bias 0.3) the outcome depended on the table. In one seed, a body grew to about 200 to 250 particles with an **irregular, lobed outline** and then held its size
(growth in the last 500 steps 9% to 10%). Cut in half, it regrew only partly (to 0.76 to 0.82 of its size), and into a different shape. In the other two seeds, the starting clump packed
itself so tightly that it was hot from the start, and it burned down to a handful (5 to 38 particles) that hardly grew. With the less cohesive table (bias 0) the colony still grew without
limit (13% to 37% per 500 steps), now with real turnover. The hot threshold mattered less than the table: H 1.5 killed more than H 3, but the same seeds levelled off or collapsed at both.

## Numbers (uncut; seeds 1 · 2 · 3)

| H, bias | end population | deaths ÷ births | young deaths (under 300 steps) | growth in last 500 steps | edge births |
|---|---|---|---|---|---|
| 1.5, 0 | 1,013 · 273 · 520 | 25% · 41% · 42% | 35–47% | 16–37% | 60–65% |
| 3, 0 | 1,156 · 255 · 747 | 11% · 21% · 20% | 33–81% | 13–29% | 65–71% |
| 1.5, 0.3 | **207** · 8 · 25 | 51% · (58 deaths, 6 births) · (62, 27) | 39–98% | **9.5%** · 0 · 0 | 52–67% |
| 3, 0.3 | **246** · 10 · 38 | 29% · (57, 7) · (59, 37) | 62–100% | **9.3%** · 0 · 6% | 48–71% |

Cut at step 2,500: bias 0.3 seed 1: 169 → 83 → 128 (H 1.5) and 184 → 101 → 150 (H 3): recovery 0.76 and 0.82. Bias 0 seeds kept growing past their pre-cut size (0.94 to 1.71). Full:
`out-uncut.txt`, `out-cut.txt`.

## Against the predictions

- **Turnover (deaths at least 10% of births in 9 of 12 uncut runs)**: held, 12 of 12.
- **Self-limiting (last-500 growth under 10% in half the H 1.5 runs)**: held in 3 of 6 at H 1.5 (bias 0.3, all three seeds), but two of those three are collapses, not bodies that grew
  and stopped; only seed 1 is the intended case.
- **Most deaths young**: held in 5 of 12 uncut runs (over 50%); in most bias-0 runs a third to a half.
- **Regrowth towards a size** (where uncut levels off, cut ends within 0.8 to 1.25 of pre-cut): 1 of 2 (0.82 at H 3; 0.76 at H 1.5); and the regrown shape differs from the original.

## What the pictures show

`strips-seed1.png` (seed 1: bias 0.3 at H 1.5 and 3, cut and uncut; bias 0 at both; steps 500 to 4,000) and `film-H1.5-b0.3-s1-cut.gif` (chosen before the run). Colour is kind; warm
particles are drawn paler. Bias 0.3 seed 1: a loose body of small clumps and single particles with a ragged, branching outline that stops spreading; after the cut, the remaining half
extends into a new elongated lobe rather than restoring the old outline. Bias 0: an ever-widening field, a near-regular spacing of single particles with small clumps between.

## What it means

Strain is the right heat: it sees the squeeze that speed missed, and with it the owner's rule selects, killing children born where they don't fit and particles packed too tightly.
The size a body reaches is now set by the table (how hard the kinds pull together, and so how soon the inside becomes strained), and the first irregular, self-limiting body appeared:
grown, not drawn. But the table can also make a body that is strained from the start and burns itself out, and a loose table never stops. Regrowth after a cut makes a body of the
right kind but not the same shape: there is no memory of the old outline, only the rule.
