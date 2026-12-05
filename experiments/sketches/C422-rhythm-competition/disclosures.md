# C422 · Disclosures

## Crutches
- **Carried in**: the signal layer (relay, rest, escape timers, crawl) through the engine's `external` hook (C420), now written as a gene "signal" section (`genes/two-bodies.json`: escape periods per kind, rest per kind, respond, crawl). The engine does not read that section; `sim.js` does.
- **Added**: the two-disc start (`init`), not grown. **Removed**: birth and parking (C421).

## Code that could be faulty or could have skewed the result
- **Centre distance mixes two motions**: both bodies moved (slow body about 0.9 towards the fast one; fast body pushed back about 0.2, both in seed 1 and 2 by kind centres). The reading is right as a distance; the findings report both motions.
- **Own-firing counts are high** (about 1,300 to 1,600 per 500 steps by the fast kind): with periods of 30 to 35 and a rest of 8, many fast cells run out between waves and fire on their own, so the fast body has many short-lived sources rather than one pacemaker. The verdict needs only which kind fires on its own, which is clean (the slow kind went to zero).
- **Equal arm, seed 1, broke into small pieces**: with many competing sources inside a body, attending cells crawl in changing directions and the body tears at its thin parts. That is a property of fast periods with attending, not of competition; it may also weaken the "stays apart" verdict slightly.
- Kinds are identical in cohesion (no forces by kind), so the sharp boundary and lack of mixing come only from the crawl lining the cells up and cohesion's local push. A different crawl strength could mix them.
- The mixing reading is the average share of a cell's touching neighbours of the other kind; a straight interface between two equal bodies gives about 0.03 to 0.05.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (two kinds with identical type-blind cohesion: general attraction, local push). Pulses and crawl go through the engine's `external` hook, from a "signal" section kept in the gene file: the only difference between the kinds is a gene value (escape period). No toy geometry. Fits the main line; the signal section is not yet read by the engine itself.
