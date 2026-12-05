# C430 · Disclosures

## Crutches
- **Carried in**: C429's bond genes and the engine's bonds section.
- **Added**: a test load (outside forces on the end sixths: up and inwards); not part of any gene. The engine's `external` hook now also receives the bond map (read only, for drawing bonds in the video); genes without bonds unchanged (identical positions on a test gene).
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The load was changed between Parts 1 and 2** (strip shape, force, duration), the one fix, after seeing Part 1's video; the same load is applied to every gene within a part.
- **The "ends apart" reading** follows only the pushed cells, so it reads as "folded" for the torn strips too; tearing is judged by pieces and by eye.
- **The strip is started by placing cells at random in a rectangle** and letting them settle 400 steps, so its edges are uneven.
- **Outside force at the ends is the harshest way to bend**: tissues in development usually fold from inside. This test says how the materials respond to being pulled into a bend, not how they would fold themselves.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene with the engine's bonds section (C429); the bending load is outside the genome, as a test, not a mechanism. Fits the main line as a material test.
