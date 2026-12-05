# C443 · Disclosures

## Crutches
- **Engine**: `fibers.layout = { count, spread, reach }` lays out each cell's fibers before the first step (nearest, then random between touching distance and reach); Part 2 caps every cell at `count` fibers. Genes without a layout are unchanged (checked on a test gene without fibers and on C429's bond gene, after both edits).
- **Added**: formRate 0 in the layout arms (the layout is the whole fiber set), unlike the reference arm (fibers forming on contact throughout).
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **Part 1's layout let cells exceed `count`** (the more spread, the more fibers in total); found after the runs and fixed as Part 2's one fix. Part 1's numbers are reported but not used for conclusions.
- **A slip while making the fix** (a comment placed mid-line cut off code) stopped every Part 2 run from starting; fixed and rerun with no other change.
- **The cap is applied in cell order**, so early cells fill their far fibers first and late cells may get fewer far fibers than the spread asks; the totals (1,128 to 1,163 in the rings) show the number stays close to equal.
- **Far fibers may cross between layers** (no layer restriction), which mixes layers at their boundary; this is part of what was measured, not separated.
- **One run per arm** (the layout uses random choices from a fixed generator; a second seed was not run).
- The "wave along the strip" is by eye; the total-turn reading does not separate end hooks from an even bend.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: the layout is a gene section the engine reads (count, spread, reach), alongside density and stiffness; catalogue genes as in C439 to C442.
