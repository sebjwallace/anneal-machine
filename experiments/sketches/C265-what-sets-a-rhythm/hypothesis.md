# C265 · What sets a memory's rhythm: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration the owner chose after C264 (a tiring memory resonates
with a rhythmic push near its own rhythm). The owner wondered about memories being picked out across the whole
substrate by rhythm, and asked explicitly that this not be chased. This experiment doesn't test that. It asks a plainer
question underneath it: tiring is the same for every cell, so **does anything about a memory's own structure, or its
surroundings, change the rhythm it blinks at?** No rhythm is assigned to any memory.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet, set up as C264's check: 64 × 64 wrapping, local
memories, gates within r = 8 (t 0.5), temperature 0.25, no inhibition, tiring 0.25 on every free cell (recovery 0.95).
One memory cued from a corner, no push. 1,200 sweeps, the first 200 not read.

**Part 1: one thing changed at a time**, from a base (a test memory of 48 cells in a patch of radius 8, half of it cued,
among 100 other memories). The test memory is added to the sheet on top of the others.

- **size**: 24, 48, 96 cells (patch 8);
- **spread**: patch radius 5, 8, 12 (48 cells; compact to spread out);
- **cue**: a third, half, two thirds held;
- **crowding**: 30, 100, 300 other memories.

8 trials each (a fresh sheet per trial; the same sheets across a group's settings where only the test memory changes).

**Part 2: differences that are already there.** On base sheets (100 memories of 48, patch 8), 32 of the sheet's own
memories in turn, each cued by half: each one's rhythm against **how much it overlaps others** (how many other memories
share at least one of its cells, and the share of its cells that are in other memories too).

## Readings

The period (autocorrelation peak of the share of the memory's free cells on, as C264), reported as the median and the
middle half of trials (C264 showed occasional trials far slower, so a mean would mislead); rhythm strength (the peak
height); share on. Part 2: periods split into thirds by overlap, and the correlation of period with overlap.

## What might happen

My guess: the cue matters most. A bigger cue relights the memory sooner after it tires, so a faster beat, or keeps it
on so the beat weakens. Size might do little (each cell tires the same, and the memory moves as one); spread could matter
because a spread-out memory's cells reach fewer fellows within r, so it may relight more slowly. Overlap: memories sharing
cells with others might be held up by them (slower, or no blink) or pulled into others' beats. If all of these come out
the same, then on this substrate every memory rings alike, and a rhythm could only pick between memories if something
else made them differ.
