# C435 · Fibers: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner: keep the particle world and **add** fibers (renamed from bonds) as a further mechanism, like pulses were; explore density (the share of touching cells joined by a fiber) within one class and between two classes: the spectrum from sparse to dense. **Where it sits: exploratory, on the main line** (the engine's fiber section). Small: 400 cells, seconds per run.

## Engine
The engine's bond section (C429) is now called `fibers` (`bonds` still accepted). New optional `density[a][b]`: the share of touching pairs of kinds a and b that are allowed a fiber (fixed per pair, by a hash of the two cell numbers, so the same pairs every time). Fibers form between touching cells (formRate 0.05, within 0.045, at most 6 per cell), hold the distance they formed at (stiffness 30) and never break. Genes without fibers, and C429's bond genes, give identical results before and after the change (checked).

## Design
- Two kinds with **identical** type-blind cohesion (the particle world's general attraction and local push), 400 cells mixed at random in a disc; the kinds differ only in fiber density.
- **One class** (density the same for every pair): **0%**, **25%**, **50%**, **100%**.
- **Two classes** (orange, blue): **same-kind only** (orange–orange 100%, blue–blue 100%, across 0%); **dense and sparse** (orange–orange 100%, blue–blue 25%, across 0%); **half everywhere** (50% for every pair); **across only** (across 100%, within 0%).
- **Test**: settle 600 steps (fibers form), then pull the left and right quarters apart (0.03 each, strong enough to tear the unfibered tissue in C429's calibration) for 800 steps, then release for 1,500. Seeds 1 and 2.

## Readings
- Pieces (at least 10 cells) at the end of the pull and at the end; aspect (width over height) before, pulled, released; kept (0 springs back, 1 keeps the pulled shape); for two classes, each piece's share of its majority kind.

## Expectations (loose, exploratory)
- One class: more fibers, fewer pieces and more spring back; 0% tears and keeps the torn shape (as C429); somewhere between 25% and 50% the body stops tearing.
- Two classes: tears run through the kind with fewer fibers, or along the boundary between kinds where there are none: same-kind only splits into orange and blue clumps; across only holds as one mixed body.
