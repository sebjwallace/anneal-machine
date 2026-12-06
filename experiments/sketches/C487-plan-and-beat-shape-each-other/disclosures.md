# C487 · Disclosures

## Crutches carried in
Everything in C486's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end;
- kind from the delay with hand-set thresholds;
- short-range stickiness instead of checkpoint 19's smooth forces.

## Crutches added
- **Pace by kind** (core 1.1; rim 0 in Part 1, 1 in Part 2) and **conduction by kind** (rim 0.5 in one arm). These are hand-set numbers, chosen before the runs, not tuned.

## Possibly faulty code or measures
- **Firmness saturated.** It compares territory centres at the end with those 20,000 steps before, but growth had finished well before then and units stand still. A firmness measure taken during growth would be needed to compare arms.
- **Growth per unit** credits each birth to the end territory of the dividing cell. This relies on the frame order matching cell numbers at the full 600 cells, which holds once every parked cell has been born.
- **out-all.txt for Part 2** joins Part 1's plan-only runs (unchanged in Part 2) with Part 2's runs.
- The denser bodies with a weak rim (contacts 9 to 12) may partly reflect more core cells, whose strong stickiness packs them.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: pace and conduction per kind are per-kind genome numbers.
- It does not fit fully: as C486, the beat and growth run in the engine's hook.
