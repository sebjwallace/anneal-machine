# B-26 · What the circulating sheet does

Status: **parked**. Parked by: C277.

## The question

C277's sheet of memories, with rivalry and fast self-balancing, keeps memories lit and handing over with no cue. What
decides which memory lights next (neighbours of the lit ones, memories sharing cells, a travel across the sheet)? Can a
brief cue steer it, and does it return to wandering? What happens to learning (forming) on a sheet that circulates by
itself? And where, across the regulator's own speed and target, is the edge between dark and circulating?

## What's known

C277: rivalry 0.5 and 1, target 0.2, speed 0.05: circulating in 18 of 18 runs at tiring 0, 0.02, 0.1 (6 to 37 memories lit
at the end; 52 to 123 switching on in the last 1,000 sweeps; 50 to 88 different memories lit). Target 0.1, speed 0.01:
dark everywhere. Rivalry 0: whole-sheet swings. A viewer shows groups lighting in one region, fading, others lighting
elsewhere.

## A starting design (a sketch, not binding)

One thread at a time. Order: record which memories are lit every few sweeps and measure whether the next to light shares
cells with, or sits near, the ones lit now, against chance. Steering: a brief flash of one memory partway through; how long
it stays, and whether its neighbours follow. Regulator: map speed (0.01 to 0.1) and target (0.05 to 0.3).

## Builds on

C277's lab (with the per-cell offset), `run.js`, `make-viewer.js`.

## Watch out for

Map, don't tune. Don't build towards any particular order; describe what's there.
