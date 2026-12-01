# C254 · Content and phase: findings

Run: `node run.js` (under a minute); `node lab/test-gated.js` first (five tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration of the owner's idea: change what is
cued and see whether memories move between points in a background rhythm. **Nothing was changed after the run** (one
unused line was removed from the code afterwards; the output was re-run and is identical).

**Accepted crutches:** as C253 (memories placed by hand, corners held by the code, the rhythm, tiring and temperature by
hand); the changes made by the code at sweep 800; the "locked" threshold from C253.

## In short

- **Changing what part of a memory is cued moved it to a new point in the cycle.** When D's held corner was swapped for
  a different corner of the same memory, D's point moved by 0.134 of a cycle, more than five times the drift of an
  unchanged memory (0.025).
- **A memory that shares cells, arriving, pulled its neighbour to a shared point.** Adding a memory overlapping A moved
  A by 0.129, and afterwards the two sat 0.056 apart: together.
- **Everything else stayed put.** Swapping, adding or removing a memory that shares nothing left the other memories
  where they were (moves of 0.024 to 0.045, the same as the control's 0.040).
- **A newcomer took a point of its own, not the vacated one.** After a swap, the new memory sat 0.147 of a cycle from
  where the one it replaced had been, about the usual gap between memories.

So, with these ingredients, a memory's point in the rhythm is set by **its own content** (which of its cells are held)
and by **what it shares cells with**, not by the other memories on at the same time. There are no slots being shared
out: memories that don't touch don't make room for each other.

## Results (16 trials per condition)

| Change at sweep 800 | unchanged memories move | the changed memory | spread after: gap · pairs > 0.1 apart |
|---|---|---|---|
| control (none) | 0.040 | D, unchanged: 0.025 | 0.139 · 61% |
| swap D for a new memory E | 0.040 | E's point after vs D's before: 0.147 | 0.170 · 63% |
| add a fifth memory | 0.038 | – | 0.140 · 60% |
| remove D | 0.032 | – | 0.130 · 53% |
| re-cue D from a different corner | 0.024 | **D moves 0.134** | 0.136 · 55% |
| add a memory sharing cells with A | 0.045 | **A moves 0.129; ends 0.056 from the newcomer** | 0.126 · 50% |

Moves are distances in the cycle (0 to 0.5), read only for memories locked to the rhythm before and after (about 40
of 48 unchanged memories per condition; 26 of 32 in the last row, which reads B and C only).

## Reading it

**A memory's point in the cycle comes from the memory itself.** In C253, tiring gave each memory its own cycle, and a
gentle rhythm nudged where it sat. Which cells are held decides how strongly each free cell is supported, and so how
quickly the memory tires and recovers, and so where in the rhythm it comes on. Hold a different corner and those
supports change, and the memory settles somewhere else. Content moves phase.

**Sharing cells merges points.** As C250 and C253 found, memories that share cells pull each other into step. A
newcomer overlapping A didn't find its own point; A moved to meet it, and they ended up together.

**Memories that share nothing are indifferent to each other.** Nothing in this setup makes memories compete for a point
in the cycle (no cap, no exclusion). A newcomer doesn't fill a gap left by one that went; it takes whatever point its own
content gives it, and the others don't shift to make room.

## What it means (observations for the table)

- **Content can move a memory between phases**: changing which part of it is cued, or bringing in a memory that shares
  its cells, moved it to a new point in the rhythm; changes elsewhere didn't.
- **Phases here are not slots**: memories don't arrange themselves around each other; each sits where its own content
  puts it. Whether competition (a cap, or exclusion) would turn points into slots that memories share out is open.

## What was given by hand (how much to trust it)

As C253; the changes and their timing; 200 sweeps allowed to settle; locking threshold 0.3; 16 trials per condition. A
move of about 0.13 is about a quarter of the largest possible move, so moves of this size are clear but not large.

## Noted, not pursued

Competition for points (a cap with the rhythm): would memories then share out the cycle; a stronger content change (a
different memory sharing some cells, more or less); repeated changes, to see whether a memory returns to its old point
when its old cue returns.
