# C281 · Part 2 · Near and far on gates of their own: design and what might happen

Written before any code for this part was run. Date: 2026-12-02. Added in place after Part 1 and the owner's challenge
the same morning: the structure of cells and gates was always free to change, and Part 1 had changed it in the wrong
direction. **Part 1 is unchanged** (`hypothesis.md`, `run.js`, `out-N/O/F.txt`, `results-N/O/F.json`, `check.js`).

**Where it sits: exploratory.** The question is still B-35's (can the arrangement of the wiring alone widen the band?),
asked on a cell structure where activity can actually cross between modules. No band width is sought.

## What went wrong in Part 1, and the change

Part 1 gave each cell **one gate pooling all 23 inputs**, needing half of them. Earlier sheets gave a cell one gate per
memory and lit it on its **most open gate**, so a small group of partners could light it while the rest of its inputs
stayed quiet. Pooling made every link a vote against the threshold: the 8 links between modules were always outvoted
by the 15 inside the cell's own block, and a poke of 8 could never reach 11.5 of 23. That arithmetic could have been
done before the run, and wasn't. Nothing spread, whatever the arrangement.

**The change, the only one:** each cell's inputs land on **two gates, by length**. A **near gate** holds the inputs
within 4.5 cells (just over the farthest two cells of one 4 × 4 block can be, √18 ≈ 4.24); a **far gate** holds the
rest. Each gate opens at t = 0.5 of its own members, and the cell is driven by its most open gate (the lab's rule,
unchanged). Because arms O and F keep every link's length, **each cell's two gates are exactly the same sizes in all
three arms**; only where the links point differs. This is the "two places to land on a cell" idea of B-36 in its plainest
form, used here as the substrate for B-35's question.

Sizes, described from the wiring before this was written (arm N, wiring 0; the same in O and F): the near gate holds 15
to 20 inputs (mostly 16 to 18: the 15 of the cell's own block plus about 2 from neighbouring blocks); the far gate holds
the other 3 to 8.

## The arithmetic, done beforehand this time

- **At rest** the near gate's margin is about −8.5 and the far gate's about −3, so the far gate sets how often noise lights
  a cell: about 1 / (1 + e^(3 / T)) per sweep, i.e. well under one cell per sweep across the sheet at 0.3, about 2 at 0.4,
  10 at 0.5, 50 at 0.7 and 200 at 1.0.
- **A poke of 8** gives a cell of the same block about 8 of its 17 near inputs: margin about −0.5, so a block can now be
  set alight by a poke, with a chance per sweep that rises with temperature.
- **A fully lit block holds**: its cells see about 15 of 17 near inputs on (margin about +6.5, less rivalry).
- **Crossing between modules**: a cell in a neighbouring block sees a lit block through about 2 near links (near gate
  hopeless) and through its far gate, which with 3 to 8 members needs only 2 to 4 of them on. Cells with small far gates
  are the likely relays. In arm N the far links climb the levels (4 to the rest of the 8 × 8 block, then 2, 1, 1); in arms
  O and F they point anywhere at the same lengths.

So the interesting stretch should lie roughly between 0.2 and 1.0, and Part 1's steps (0.2 to 3.0) would put only four
steps there. **Temperature for this part (chosen here): 0.1 to 1.5 in steps of 0.1**, 15 steps, every step reported for
every arm.

## Everything else as Part 1

The three arms and their wirings (the same seeds, so the same links), 23 inputs per cell, t 0.5, inhibition between
non-partners within 4 at β 1 (partners: cells in either of its gates, or whose gates hold it), the poke and anchors, the
200-sweep limit, the 3-in-a-row counting rule, the unpoked control, 2 wirings × 24 pokes, the readings (sizes in doubling
bins, fizzled, mean, largest, a quarter, limit, length, on at the end, blocks touched, smallest level holding it), and
**the band's definition**: the poke matters (poke mean ≥ 2 × control mean, control under 1,024) and a broad spread (6 or
more doubling bins, no gap); a difference between arms counts only at two steps or more.

## What counts as "something emerging" (set beforehand, in general terms)

As Part 1: one arm's band two or more steps wider or narrower than another's; avalanches staying inside modules at some
temperatures and crossing at others, level by level, in arm N; lasting activity where the control is quiet, in one arm
and not another; anything else organised, described as seen.

## What was given by hand (crutches, named)

Part 1's, plus the split into two gates and its length, 4.5; the new temperature steps.

## What might happen

Now that a poke can light a block and a far gate can be opened by a few cells, I expect activity to spread in every arm
somewhere in the range. Arm F's near links don't cluster, so a poke of 8 gives each nearby cell only a few of its near
inputs: it may need more warmth to ignite at all, and then spread as a smooth front. Arms N and O should light blocks
easily and hold them; whether lit blocks pass activity on depends on the far gates. In arm N far links stay mostly inside
the 8 × 8 and 16 × 16 blocks, so activity may fill a level and then stall before the next, which is the shape a widened
band would have. In arm O the same far links point anywhere, so activity may jump across the sheet and either flood
sooner or stay scattered. My loose guess: a band in every arm, and wider in N than in O, at roughly even odds. Just as
likely, all three ignite at about the same temperature, because the far gates (identical in size in every arm) decide
crossing rather than where the links point.
