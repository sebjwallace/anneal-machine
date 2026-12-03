# C389 · Disclosures

## Crutches carried in
C388's connectome (copied unchanged) and cell model at threshold 1 with delayed fibres. **Added**: inhibitory cells (20% of non-centre cells by a fixed random draw, or all wall cells) sending −g to their local neighbours for 3 steps; they send no fibres.

## Part 2
g 4 and 8 added after Part 1 (g 1 and 2) showed little effect. Reported together; neither part was contained.

## Places the code could be wrong
- Inhibitory cells are themselves excited by their neighbours and fire with the wave; their inhibition lands one step later. This timing is the model's choice, not a measured one.
- The sprinkled draw consumes one random number per cell in order; changing the order of cells would change which cells inhibit.
