# C477 · Outlined units: hypothesis

Date: 2026-12-05. Backlog B-127. The owner asked for this run, to see where it lands before we discuss what comes next.

## The question
C476 found that a broad tissue in which every cell can beat tiles itself into stable units: a heartbeat and the patch its waves reach first, with borders where waves meet. But the units exist only in timing; nothing in the body's form shows them.

**The test** (agreed with the owner): make the borders physically different from the centres, and see whether a visibly modular body appears, a honeycomb of compartments. If not quickly, call it diminishing returns.

## The mechanism
- **C476 Part 2's tissue:** a disc of 600, one class to start, C462 cohesion, C463's charge with a flat leak (0.012), gain 0.013 with a per-cell spread, kick 0.12.
- **Finding the borders locally:** a cell knows nothing of domains, but at a border it is driven to fire from opposite sides, by two waves meeting (C469 Part 2's test: at firing, the kicks that drove it over the last 8 steps cancel).
- **Becoming a border cell:** each cell keeps a slow average of how often its firings are driven from opposite sides (memory about 1,500 steps). Above 0.3 it becomes **type 1**, a border cell; below 0.15 it goes back to type 0.
- **The rhythm is unchanged by type:** both types leak, gain and kick alike, so the tiling stays.
- Domains are still tracked (as in C476) to check that the border cells really lie on the domain seams.

**Arms (what type 1 does):**
- **mark:** nothing; forces unchanged. Shows whether the border cells outline the units (a pattern of types only).
- **loosen:** type 1 sticks weakly (0.1 to anything, against 0.25).
- **let go:** type 1 attracts nothing (C469's letting go).
- **tighten:** type 1 sticks to type 1 strongly (0.5); to type 0 as usual (0.25).

Gain spread 1% and 2%, 20,000 steps, two seeds.

**Measures:**
- the share of type-1 cells that sit on a domain seam;
- pieces (by touching, 10 or more cells) and their sizes;
- whether the outline is visible: from the stills.

## Expectations
- **mark:** type-1 cells form a network of lines along the domain seams: a honeycomb drawn in types, with the form unchanged.
- **let go:** the tissue falls apart along the seams into pieces about the size of the units (20 to 50 cells): **modules as separate bodies**, similar in size.
- **loosen:** grooves along the seams; the units bulge slightly; perhaps partly separated.
- **tighten:** the seams pull in like a quilt, and the units bulge between them: a quilted surface (in 2D, cells packed denser along the lines).

## Doubts
- With the flat leak, waves cross a unit in a few steps and cells sit close to firing, so two waves may meet over a band rather than a line. The border then becomes a thick band, or scattered points (as in C472), not a clean outline.
- Once cells change type and forces change, the tissue moves. Neighbours change, the tiling may shift, and the outline may smear.

## Part 2 (written after a first pilot run, before any arm ran)
**What the first run showed** (mark, spread 2%, seed 1; kept in `part1/`): only 10 to 16 cells became border cells. All of them sit on domain seams, but they are points, not outlines. The share of firings driven from opposite sides is all or nothing: 15 cells at nearly 1, the other 585 at 0. That's the first doubt.

**Why:** with the flat leak, cells sit close to firing, so the first wave to arrive fires them on its own, before the other wave lands. Only at the exact points where two waves arrive together is a cell driven from both sides. A border cell is usually driven by one wave, not two.

**The one change: a different local signal for "border".** At a border, a cell is among the last its wave reaches. When it fires, nearly all its neighbours have already fired (they are resting): the ones behind it from its own wave, and the ones across the border from the other wave. Inside a unit, the neighbours ahead of the wave haven't fired yet.

A firing now counts as a border firing when **at least 85% of the cell's touching cells are resting** when it fires. This is C468's and C470's "where the wave ends", made local. Everything else is unchanged: the slow average, the thresholds (0.3 up, 0.15 down), and the arms.

The rim of the disc will also count as border, since waves end there too. The whole tissue is then outlined as well as its units.

**Expectation:** border cells form lines along the domain seams, plus the rim: the honeycomb of the hypothesis. The arms then as before.

**A detail settled in the Part 2 check, before any arm ran:**
- "Resting" includes cells that fire in the same step, and the check is made after every firing in that step is set.
- Counting only cells that fired in earlier steps, and checking in list order, gave a single border cell: the two waves meeting at a border fire their cells in the same step.

**With the fix,** the check run (mark, spread 2%, seed 1) gave 110 border cells, 94% of them on or next to a domain seam. The share is all or nothing: 110 cells near 0.8 and 490 at 0. This is in `pilot-share.txt`.
