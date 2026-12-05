# C409 · Disclosures

## Crutches carried in
C408 Part 2's model (type-blind physics, 600 cells, three types, one channel per type, all relay, crawl 0.5 for 10 steps). **Added**: a general response table (−1, 0, +1 per type and wave type), named tables, 12 random tables, domain-motion and separation readings.

## Places the code could be wrong
- The self arm here uses a different random stream from C408's all arm (sorting 0.78 and 0.70 here, 0.83 and 0.85 there): same model, different draws.
- Domain motion is measured on type centres relative to the tissue's centre; motion within a domain that keeps its centre (rotation in place) would not register.
- Random tables were run on one seed each; outcome kinds were judged by eye.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- **Not on the main line.** C408's minimal model; the response table is the natural candidate for a gene field (per kind, per signal: towards, away, ignore) but is not in the gene format or engine yet.
