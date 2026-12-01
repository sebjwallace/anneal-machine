# B-18 · The in-between window

Status: **done** (C271: a wide window at reach 8 with evenly spaced spots that bond into separate, recallable assemblies; a sliver at reach 4). Parked by: C270.

## The question

On a blank sheet (no memories) where each cell encourages its near neighbours and rivals farther ones, at what balance
do on and off coexist, what shape does that activity take (spots, stripes, scattered), and if bonding happens there, do
the grown assemblies behave like memories (complete from a part, compete or share with neighbours)?

## What's known

C270: at a fixed balance (rivalry β 0.5, threshold 0.25, temperature 0.3), the sheet ended all on (no rivalry) or all
dark (rivalry or tiring), with no assemblies grown. With rivalry growing from 0 to 0.5 over 300 sweeps, a diagnostic
found a long stretch where a few hundred cells stayed on alongside darkness (rivalry roughly 0.15 to 0.4), before it died
out. Its shape wasn't measured, and bonding only started after it had gone.

## A starting design (a sketch, not binding)

C270's sheet with rivalry held steady at several values in and around the window (for example 0.1, 0.15, 0.2, 0.3,
0.4), started from the flood, as in C270's check; read cells on over time, patches and their spacing, and whether the
activity holds steady; build a viewer. Then bond (C270's rule) at the values where activity holds, and run C270's memory
test on what grows. Present it as a map of where on and off coexist, not a search for spots.

## Builds on

Copy the lab, `sheet.js` and `run.js` from C270 (and `diag-ramp.js` for the trace) into the new experiment's own folder.

## Watch out for

Keep it exploratory: the aim is to see what lives in the window, not to tune until spots appear. The memory test is what
keeps it inside associative memory.
