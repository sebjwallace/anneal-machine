# C420 · Disclosures

## Crutches carried in
C417's random-state arm (fixed random states, blend push), engine route with the state passed to the hook, world radius 2.0, start at radius 1.05; C416's crawl. **Added**: escape timers (each cell's own period 80 to 120; fires on its own if no wave for that long), attending or ignoring per cell.

## Places the code could be wrong
- All timers start at zero, so the first few hundred steps have many cells firing on their own at once (234 to 256 in the first window); "pacemaker cells" per window counts every self-firing cell, several per piece.
- Pieces with a pacemaker are counted for pieces of at least 20 cells; one piece in all-attend s1 had none at the last check (5 pieces, 4 with a pacemaker).
- What splits the tissue is the random-state push (as C417), not the pulses.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line as C417: gene with the engine's blend section, expressed by the engine. The signal layer (proposed gene section) adds escape timers and attending; both are per-cell numbers a gene could carry.
