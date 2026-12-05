# C406 · Disclosures

## Crutches carried in
C405's channels (settled tissue 2 fixed, touching neighbours, 7 module centres on their periods and phases, rebuilt with C405's seed). **Added**: delays measured from waves (median over beats), targets named by the median delays of their cells, greedy tips moving cell to cell with a 200-step limit; random choice of the 3 sources.

## Places the code could be wrong
- The tips read every neighbour's delays directly (as if sensing the pulses there); they do not wait for beats. The delays are steady, so this is a shortcut in time, not in information.
- Delays equal graph distances here because waves move one cell per step through touching cells; with waves of varying speed they would differ.
- Starts are a random centre cell of each module; one draw per pair. One tissue.
- Success means reaching any cell of the target unit; a module target includes its wall.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- Genome-made tissue; sources are the genome's units. Delays, target naming and tip steering are hand-written, outside the gene format and engine (a target as a list of delays could become a gene field).
