# C476 · Disclosures

## Crutches
**Carried in:** C463's charge and C462 cohesion.

**Added:**
- A fixed spread in gain per cell (2%, swept in Part 2).
- Source tracking: each firing takes the source of the last cell that kicked it.
- Part 2's flat leak (0.012 × charge, the same for every cell) in place of the drain through touching cells.

**Removed:** none.

## Possibly faulty or misleading
- **A coding slip:** a comment added for Part 2 swallowed the rest of a line, so the sim failed to run. It was caught at once (syntax error) and fixed before any Part 2 result.
- **Source tracking** takes the last kicker's source. A cell kicked by two waves in the same few steps is given to the later one. Seams may be a cell off.
- **The domain** is the most frequent source in a window. Short-lived changes inside a window are hidden.
- **Same seed, same layout:** within a seed the gain spread scales the same random numbers, so the heartbeats sit in the same places across spreads. The domain counts aren't independent samples of the spread.
- **The kick result:** the kick had no effect in Part 2. This is a result of the flat leak (every cell is near firing when a wave reaches it), not a bug. The runs at different kicks are identical.
- **Domain counts in the sheet titles** include domains under 10 cells; the logs count only domains of 10 or more.
- **Lattice:** the tissue starts as a packed lattice, so domain borders tend to run along its 60° lines.
- **Seeds:** two per setting.

## Fit with the main line (genome → expression engine → phenotype)
The charge, leak and source tracking are in the sim's hook, with their numbers in the gene (`charge`, `domains`). The flat leak replaces C463's drain rule; a gene could choose between them.
