# C485 · Disclosures

## Crutches carried in
Everything in C483's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- growth at the region's last wave end, the end of the last wave that passed through the firing cell.

Paces even (C484's pace factor kept at 1).

## Crutches added
- **An axis per cell,** founders all at 0 and daughters inheriting it ±0.05 rad. Founders aligned by hand stand for a first axis the body would need to make itself.
- **Fading by a budget:** each kick costs cos²φ/H_along + sin²φ/H_across of the wave's budget, with φ measured against the sender's axis. Within one step a cell keeps the kick offering the most budget. This replaces C483's relay count; at equal H the two agree.

## Possibly faulty code or measures
- **An inline comment swallowed a line** when the budget rule was first written (the same slip as C476, C454 and C443). The run failed to parse and was fixed before any results.
- **The sd ratio of territory centres** with only 3 territories is a rough reading. The extents and the pictures carry the finding.
- **The axis drifts** (sd 0.10 to 0.20 rad at the end), so "along x" is approximate. The polar strands lean 20 to 25°.
- In nofade seed 1, territories flickered between 1 and 7 over the last frames, so its count is unsettled.

## Part 2
- **Growth at a random local wave end** replaces the last-reached cell. A local end is a cell of the region's last wave with no touching cell of the same wave firing after it. Firing times are each cell's latest firing, so a cell that has already fired again in a newer wave by the time growth is chosen can be misjudged. This is rare in a 175-step cycle, but possible near the pacemaker.
- **The stall** in even8 seed 1 comes from the rule having no fallback when no local end has room. That run's form is not comparable.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: an inherited direction and two fading reaches are per-kind numbers.
- It does not fit fully: the beat, fading and growth run in the engine's external hook, growth uses parked cells, and the founders' axis is set by hand.
