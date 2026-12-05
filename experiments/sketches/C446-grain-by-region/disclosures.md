# C446 · Disclosures

## Crutches
- **Engine**: `fibers.layout.axisBy[kind]` (the axis by the cell's kind). Genes without it are unchanged (checked).
- **Added**: regions are kinds placed by position (halves, thirds, sixths along x) as an initial condition; the two kinds have identical forces (C436's expanding class) and differ only in grain.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The grain pattern is placed by hand** (by x position); a genome would need something in the tissue to set it.
- **Bars outgrow their video panels**; the readings are from the positions, not the picture.
- **One run per arm** (random far partners; about ±20° variation seen in C444 for curls).
- Widths and heights are twice the standard deviation of positions, a rough size reading.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: grain by kind is a gene value in the engine's fiber layout. The regions are kinds placed as an initial condition, not grown or drawn by pulses yet.
