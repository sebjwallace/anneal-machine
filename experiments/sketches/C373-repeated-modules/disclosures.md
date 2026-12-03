# C373 · Disclosures

## Crutches carried in
Cell clock for growth; body cohesion share-out (100 / N); lateral inhibition parameters g 3 and L 6 sp from a pilot; role distances (1.5 and 2.6 sp) set by hand (French-flag thresholds); commit at a set step.

## Parts
- Part 2: spacing measured 400 steps after the last division (Part 1 measured in the same step, while the tissue was in flux).
- Part 3: a centre sends a full signal (Parts 1 and 2 scaled it by u).
Both are fixes to the design's own measurements, not to the result. Neither touched the real failure (centres on the edge), which was found only by looking at Part 3's picture.

## Places the code could be wrong
- The pilot (`pilot-spacing.js`) was judged by numbers only. That was the error that let the edge effect through to the experiment.
- A first Part 3 edit put a `//` comment over the rest of a line (syntax error, caught by the check, fixed before running).
