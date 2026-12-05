# C429 · Disclosures

## Crutches
- **Engine extension (agreed with the owner)**: an optional `bonds` section in `gene-catalogue/engine.js` (per-pair bonds as a map from pair to rest length, formed in the pair loop with chance formRate, spring force along the bond, broken past breakStrain). It uses the engine's random generator only when the section is present. Checked: a gene without the section gives identical positions before and after (`/tmp` check on C426's gene, 300 cells, 400 steps).
- **Carried in (Part 2)**: C427's growing, crawling colony (birth and parking through the hook, escape timers, crawl towards wave sources).
- **Added**: the pull (an outside force on the left and right quarters during the pull phase) in Part 1, a test load, not part of any gene.
- **Removed**: setting (C426, C427) is not used here.

## Code that could be faulty or could have skewed the result
- **The pull was calibrated on the liquid arm (seed 1) before the main runs**, at 0.01, 0.02 and 0.03; those calibration runs already showed the liquid keeping its stretch (kept above 1), after the predictions were written and before the other arms ran (`calib/liquid-calibration.txt`).
- **Bonds keep forming during the pull** (up to 6 per cell), so new bonds can form at stretched distances and lock the stretch in; this may be why never-breaking bonds sprang back only about 20%. Not separated.
- **Spring-back may be slow rather than absent**: the engine is strongly damped; 2,000 release steps may not be enough for a slow recovery. Not tested with longer releases.
- **Elastic in Part 2 grew less** (2,614 and 2,568 cells): bonded cells hold neighbours closer, so fewer have room to divide; the forms are compared at different sizes.
- **Movement per 500 steps** includes growth-driven motion; plastic moved more early on (0.088) for reasons not examined.
- **Neighbours kept per window** in Part 2 counts touching pairs among living cells; newborn cells are not in the earlier window.

## Fit with the main line (genome → expression engine → phenotype)
- Bonds are a new gene section read by the engine itself (not through the hook): a deliberate extension of the expression engine, agreed with the owner as a new category (per-pair state), kept to five values (stiffness, breakStrain, formRate, formWithin, maxPerCell). The tissue otherwise is a catalogue gene (one kind, type-blind cohesion). Part 2's driving (crawl, birth) runs through the hook as in C421 to C428. Fits the main line, with the engine extension logged in B-92.
