# C484 · Disclosures

## Crutches carried in
Everything in C483's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end.

## Crutches added
- **A pace factor per cell**, inherited with ±1% noise. This makes pace a lineage trait; an alternative would be a trait set by position.
- **Founder numbers** tracked for lineage (measurement only).

## Possibly faulty code or measures
- **The "holding pacemakers" count is misleading here.** In the no-fade arms it reported 8 holders, but the territory map shows one territory owning all 600 cells. Cells at the far ends of the strand can fire on their own between waves now and then, which the count picks up. The findings use **territories** (a pacemaker source owning at least 10 cells, over the last 10 frames) instead (`out-territories.txt`). C483's counts should be read with this in mind. C483's sheets agree with its counts, but they were not checked this way.
- The share from the fastest third of founders is arbitrary in the even arm, since founders' paces barely differ there.
- Growth stopped in the H 4 arm, so its form and counts are not comparable with the others.

## Fit with the main line (genome → expression engine → phenotype)
- It fits as C483: per-cell, inherited, per-kind numbers. A heritable pace is like a cell state passed at division.
- It does not fit fully: the beat and growth run in the engine's external hook, and growth uses parked cells.
