# B-91 · Gene catalogue: tests, catalogue, search, pattern library (thread: organic form)

Kind: **tool** (experimental). Status: **parked** (B-92). Raised by: the owner (3 December 2026). Where it sits: **objective**. Lives in `gene-catalogue/` at the top of the project, not in `experiments/`.

A programmable genome needs tests: a standard battery observes each gene's phenotype and measures it (settling, type, repeatability, composability, descriptors); the measurements make a catalogue; the catalogue is a search
tool (and, with generated candidates, selection); composition outcomes go into a pattern library. See `gene-catalogue/README.md`.

## Progress
- **3 December 2026**: v0: gene format, one engine (checked against C351 and C357), battery v0 (three starts in a box, one in a disc), 13 single-level genes catalogued with thumbnails. Scores barely discriminate (0.88 to
  0.99): the next battery must be harder.
- **3 December 2026**: small search (40 generated genes, two families) and first compositions with search-found genes: fit 0.68 to 0.93. Genes take their region's shape, but a region of 100 holds one motif, and weakly bound kinds are expelled to the rim. Engine refactor bug found and fixed; catalogue rerun. See `gene-catalogue/README.md`.
- **3 December 2026**: C368, one continuous development (no freezing): cells divide in place and switch to their region's texture. Textures show as tissue patterns; the levels are coupled (w 1 keeps the body plan, w 3 breaks the core into a mosaic). Next: w 2, a weaker sorter in the core, a signal-triggered switch.
- **3 December 2026**: C369: where a gene goes matters more than its strength. Rings in the core keep it whole as a honeycomb of compartments; spots in the core break it at any strength. Body plan and textures show together with the swap.
