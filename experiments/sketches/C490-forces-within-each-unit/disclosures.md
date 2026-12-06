# C490 · Disclosures

## Crutches carried in
Everything in C489's commit arm:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end;
- kind from the delay with commitment after 8 readings;
- C486's strong stickiness.

## Crutches added
- **Same unit = same wave source** at that step. At seams, where two units' waves meet, a cell can switch which unit pulls it.
- **Pulls within units** use C489's reaches and a positive-only table, at strength 0.05, acting only beyond contact (0.05). All hand-set before the run.
- **The rim push between units** (−0.1, hard-edged, 0.035 to 0.1): hand-set before the run.

## Possibly faulty code or measures
- **Solidity** for split bodies counts the gaps between pieces against the hull of all pieces, so it reads low for a scattered colony. The pieces count is the better reading there.
- **Purity** of pieces uses the wave source at the last frame.
- **The within arm's contacts rose to 9 to 10.5** although pulls stop at contact. Pulls from cells further away still press nearer cells together through chains.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: per-kind pulls and a per-kind push between units are genome numbers; "same unit" is a signal each cell receives (its last wave's source).
- It does not fit fully: forces that depend on a shared wave source are computed in the hook, not the engine. The engine would need pair forces conditioned on a shared cell state.
