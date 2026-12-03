# C383 · Disclosures

## Crutches carried in
C382's (frozen composite tissue, units, given angles, highway rules, the best-scout rule from C382 Part 2, trace on cells within 1.5 sp), with scouts identical to connections. **Added**: a sensing limit; two signal losses (0.002 long, 0.05 short).

## Part 2
- The sensing limit lowered from 0.001 to 1e-9, chosen between the two reaches' levels near the sources (measured after Part 1 failed). This is a setting fixed after seeing a result.
- A code fix: in Part 1 and the first Part 2 run, a comment written on the same line as code (`// identical to connections cost += ...`) disabled counting the scouts' steps and saving their records. The connections were unaffected (rerun: identical); scouts' cost and steps per success are from the fixed rerun.

## Places the code could be wrong
- "Reached opposite" counts landings within 45° of opposite; the best available target may itself be further than 45° from opposite for some units, which caps both arms.
- Bundling compares points at equal fractions of path length (rough).
- The short reach still guides once tips leave home (the levels rise above the limit a little way out); it is a weak contrast, not a cut-off.
