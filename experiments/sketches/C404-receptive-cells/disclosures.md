# C404 · Disclosures

## Crutches carried in
C403's (the particle world's physics resumed unchanged, waves on touching neighbours, crawl, hand-placed edge pacemakers). **Added**: signals carried by waves (a firing cell takes the majority signal of the neighbours that set it off), a response table by region (+1, −1, 0), alternating pacemakers.

## Fixes and changes (Part 2)
- B's waves died in Part 1 (design error: a 50-step period with waves taking about 46 steps to cross leaves no room for B). Part 2: A at 0 mod 100, B at 50 mod 100.
- Added in Part 2: one type with a five-times-stronger crawl. Both written into the hypothesis before Part 2 ran.

## Places the code could be wrong
- Part 1's runs were started in two background chains; the two-signal run did not write a log the first time and was rerun on its own (same code, deterministic). Not traced.
- The pacemakers are tissue cells and move with the tissue; under a strong crawl, the right pacemaker's patch was pulled from the tissue (seen by eye, not measured).
- One run per arm, one tissue. Region shifts are along the x axis only.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- As C403: genome-made tissue and its physics; signals, response by region and pacemakers are hand-written layers outside the gene format and engine.
