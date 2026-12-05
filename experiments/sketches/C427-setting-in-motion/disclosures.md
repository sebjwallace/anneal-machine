# C427 · Disclosures

## Crutches
- **Carried in**: birth and parking through the hook (C418, C421); escape timers (C420, C421); crawl towards each wave's source (C421); the set state and narrow blend bond (C426 Part 2).
- **Added**: set cells **stop crawling** (as well as bonding and not dividing). This is part of what "set" means here, not a separate fix, but it means the effect mixes two things: the bond and the end of crawling. They were not separated.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **No fluid cells to compare with in the set-after-12 arm**: setting after 12 waves takes about 420 steps, less than the 500 steps between checks, so no cell stayed fluid across a window (the same flaw as C426, seen too late to change the design). For that arm the comparison is with the control's cells in the same window, which is rougher. The set-after-24 arm (about 840 steps) has fluid cells and is the cleaner comparison.
- **The control is not C421's run**: the same mechanics under this code and these seeds, so it is comparable in kind, not identical.
- **Outline reading** (rim cells per √cells) fluctuates by 0.1 to 0.3 between checks; end values are noisy.
- The "grain" and "held lobes" readings are by eye only.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (one kind, type-blind cohesion). Setting uses the engine's existing state array and blend section; the crawl, birth and the trigger (after N waves) run through the hook from the gene's signal section, as before. Fits the main line.
