# B-01 · Between latch and dark

Status: **done** (C269 Part 3: a lone memory is a timer and never relights; forty overlapping memories at tiring 0.02 kept activity alive with relighting in 4 of 9 long runs; see B-20). Parked by: C269.

## The question

Once a cue lets go, is there anything between a memory staying on forever and going dark for good? Can activity keep itself going without a held input?

## What's known

C269 flashed cues and let go. Untired, a lit memory stayed on indefinitely (a latch); with tiring 0.25 (recovery 0.95) it lasted one round and went dark, with zero relightings in 72 trials. Forty memories flashed together tired together and went dark together by 50 sweeps. Only one tiring rate, one recovery and one temperature were tried, so a middle may simply have been stepped over.

## A starting design (a sketch, not binding)

Flash one memory (and then forty), release, run long (1,000+ sweeps). Sweep tiring rate (for example 0.02 to 0.25) against recovery (0.9 to 0.99), and temperature (0.25 to 0.5). Also try: tiring that saturates (a cap on how tired a cell gets); memories flashed at different times so their tiredness is out of step and rested ones might be relit by tired neighbours. Read how long activity lasts, relightings, whether it stays in the flashed memory or moves, and what share of runs end on, dark, or still changing.

## Builds on

Copy the lab and sheet from C269 (C265 to C268's sheet: 100 memories of 48, patch 8, gates r 8, t 0.5). into the new experiment's own folder.

## Watch out for

Don't aim for self-sustained rhythm; it's a question, not a target. Long runs need a fixed sweep count (iteration limit).
