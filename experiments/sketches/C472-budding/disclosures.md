# C472 · Disclosures

## Crutches
**Carried in:**
- C468's growth (room rule, daughter placed outward, parking).
- C469 Part 2's collision test.
- C470's removal.
- C463's charge.

**Added:**
- The capacity of 500 living cells: growth pauses there until cuts make room.
- Part 2's kick of 0.15, chosen from a pilot.

**Removed:** none.

## Possibly faulty or misleading
- **A file mix-up:** the pilot ran before Part 1's outputs were moved, so it overwrote Part 1's grow-only seed 1 files. They were rerun with kick 0.3, and the rerun matched the original log exactly (births 440, firings on its own 444, collisions 53). `out-shape.txt` notes the bad first reading.
- **Choosing the kick:** the pilot used one seed and 30,000 steps.
- **At capacity:** growth stalls at 500 cells (reached by step 10,000 in Part 2), so most of Part 2's run has little growth: only cuts and refills.
- **The collision test** (3 collisions within 8-step windows) was not retuned for weak waves, where cells are driven by several neighbours at once.
- **Pieces** are counted by touching (5 or more cells).
- **The lobe count** is by eye from the stills, not measured.

## Fit with the main line (genome → expression engine → phenotype)
As C468 to C470: growth and removal are emulated by parking cells, because the engine has a fixed number of cells. The charge, cut test and growth are in the sim's hook, with their numbers in the gene (`growth`, `cut`, `kick`).
