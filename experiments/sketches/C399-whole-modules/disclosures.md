# C399 · Disclosures

## Crutches carried in
C398's (minimal strand model, kinematic tail, front, clock and coupling, roles from frozen halves). **Added**: segment identity (count of complete ticks, or a second clock at twice the period), frozen with the clock; adhesion by identity and role (push between segments, 0.4 / 0.3 / 0.2 inside).

## Fixes (one, Part 2)
- Push weakened from −0.3 to −0.1 after Part 1 showed half the borders leaving their cores at period 600. Written into the hypothesis before Part 2 ran.

## Places the code could be wrong
- The count identity uses the clock's unwrapped phase, so it flips exactly at the clock's wrap; this is cleaner than a biological counter would be.
- "Whole module" counts pieces with exactly one core patch and at least 3 border cells; a core and border side by side as a block still counts (by eye they are not wrapped; the wrap offset reports this).
- The renderer draws cells in index order, so border cells can cover core cells in the pictures; cores look smaller than they are.
- One run (period 300, count, seed 1, push −0.3) was rerun with frames for the video; its Part 2 result file was restored afterwards.
