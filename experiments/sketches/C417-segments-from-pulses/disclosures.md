# C417 · Disclosures

## Crutches carried in
C416's route and tissue (one kind, type-blind cohesion, engine-expressed, one shared pulse channel, half-line spiral start, central pacemaker). **Added**: a blend section in the gene (push between different states), state set by wave timing through the signal layer, and one engine change: the per-step hook also receives the state array.

## Fixes (Part 2)
- World radius 2.0 instead of 1.05, so groups have room to separate; the tissue started in the original disc through the engine's `init` option (a first try without it scattered the cells over the whole world and was discarded). Written into the hypothesis before the reported runs.

## Places the code could be wrong
- In the target arm, many cells end with states between 0 and 1 (greyish): their timing moves back and forth across the half-cycle boundary.
- The spiral's period is the running median of firing intervals; the reference time is step 0.
- One random-arm run; two seeds for the others.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: gene in the catalogue's format with a blend section (an existing engine feature), expressed by the engine. The signal layer (state from wave timing) is the proposed extension (C413), now also writing the engine's state.
