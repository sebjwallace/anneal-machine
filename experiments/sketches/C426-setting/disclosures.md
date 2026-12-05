# C426 · Disclosures

## Crutches
- **Carried in**: birth and parking through the hook (C418, C421); pulses from escape timers (C420, C421).
- **Added**: the set state, written to the engine's state array `u` (0 fluid, 1 set) by the hook; the bond as the gene's blend `AA` relationship (the engine's own section, C364), Part 1 `genes/setting.json`, Part 2 `genes/setting-bond2.json`; the rule "set after N waves since birth"; set cells do not divide.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The movement reading in the set arms has no fluid cells to compare with**: with setting after 12 waves (about 420 steps) and checks 500 steps apart, any cell alive at two checks had already set. Part 2 compares set cells with the control's cells in the same windows instead; the control and set arms have different tissues by then, so the comparison is rough.
- **The outline reading** (rim cells per √cells) fluctuates by 0.1 to 0.3 between checks; the end value alone is noisy.
- **The engine's blend weights** use u_i·u_j, so a set cell (u = 1) next to a fluid cell (u = 0) gets nothing extra; any cell left with u between 0 and 1 would get a partial bond. The hook sets u to exactly 0 or 1 every step.
- **Part 1's jitter** may be partly numerical (a strong, steep force with the engine's time step) rather than physical; not separated.
- In the Part 2 set-after-6 picture the cells look widely spaced because the view is fitted to a small colony (about 300 cells).

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (one kind, type-blind cohesion). Setting uses the engine's **existing** state array and blend section, unchanged: a set cell is a state, and its bond is a relationship in the gene. Only the trigger (after N waves) and birth run in the hook, as in earlier experiments. Fits the main line closely; this is the most engine-native mechanism so far.
