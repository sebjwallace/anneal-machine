# C469 · Disclosures

## Crutches
**Carried in:**
- C463's charge and kick 0.3.
- C462 cohesion 0.25.
- C466's type change through the engine's kind array.

**Added:**
- The collision test: a window of 8 steps, a cancel threshold of 0.3, and 3 collisions before letting go.
- Letting go after 3 firings on the heartbeat.
- Letting go means leaving the charge network as well as losing attraction. That is a choice: cells that let go don't relay across a gap.
- The random arm's count is taken from the collision arm's run.

**Removed:** none.

## Possibly faulty or misleading
- **Part 1** counted kicks that landed on resting cells, so collisions were everywhere and the collision arm dissolved the body. The fix is one change: test at firing, on the kicks that landed. Part 1's outputs are in `part1/`.
- **Thresholds** (0.3, 3 collisions, 3 firings, an 8-step window) were set without a pilot. Other values would cut more or less.
- **The seam measure** finds the best straight line through the starting centre among 72 directions. The seam is a half-line (from the centre to the rim), so a full line understates how concentrated it is.
- **The packed starting lattice** may cause the seam; that is untested.
- **Debris:** cells that let go are pushed around but attract nothing, so they can stay wedged among the sticky cells, which might keep a cut from opening fully.
- **Pieces** are counted by touching among sticky cells (10 cells or more). Two halves pressed together without touching count as two.
- **Seeds:** three per arm. The strip cut appeared in one seed only.

## Fit with the main line (genome → expression engine → phenotype)
- Letting go is a type change the engine reads: type 1 has no pair terms in the gene.
- The tests deciding when to let go, and the charge, live in the sim's hook, with their numbers in the gene (`letGo`, `charge`).
