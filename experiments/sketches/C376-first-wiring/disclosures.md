# C376 · Disclosures

## Crutches carried in
- C375's tissues, fixed (threads do not move cells); units as core clusters of at least 3 cells, which includes a few small spots near the edge.
- Signal by straight-line distance, not spread through the tissue cell by cell; tips may cross any tissue, including other units' middle and rim, but not leave the tissue.
- Tip rules by hand: 3 tips 120° apart, step 0.5 sp, turning 0.3 towards the gradient, ±10° noise, repulsion from home by its own gradient, turn 30° when blocked; iteration limit 600 steps.

## Places the code could be wrong
- Crossings are counted for segment pairs within 4 steps of each other, between threads from different units; a thread pair counts once however often it crosses. The "nearby" count (pairs with any segments within 3 sp) is a rough denominator.
- The in-degree reading was added after looking at the pictures; it is reported separately for that reason.
- Units near the edge have tips that can only head inwards; they bias where arrivals go.
