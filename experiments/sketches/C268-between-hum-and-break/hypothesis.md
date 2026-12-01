# C268 · Between hum and break: design and what might happen

Written before any code was run. Date: 2026-12-01. The owner's choice after C267, which found that with many memories
active, no rivalry gave one shared rhythm over large regions, and full rivalry (β 1) broke rhythms apart. Only the two
ends were tried. This fills in between, and records the sheet so it can be watched.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet, set up as C267 Part 2: 64 × 64 wrapping, 100
memories of 48 (patch 8), gates within r = 8 (t 0.5), temperature 0.25, tiring 0.25 (recovery 0.95) on every free cell;
40 memories chosen at random, each half cued (from a random corner). 1,200 sweeps, the first 200 not read. 6 sheets (the
same sheets, cues and random draws at every strength).

**Rivalry strength** (inhibition between non-partners within 4): β = 0, 0.1, 0.2, 0.35, 0.5, 0.75, 1.

## Readings (per strength, over the 40 active memories)

- **periods** (median and middle half) and share on;
- **regions**: groups joined at in step 0.5 or more (C267): the largest, the number of groups of 3 or more, the number
  left alone;
- **in step by distance**: sharing cells and close (centres under 8), sharing at 8 to 16, not sharing at 8 to 16, and
  far (24+);
- **taking turns**: the share of close pairs (under 16) whose in-step reading is −0.3 or below;
- **patchwork**: among groups of 3 or more, the spread of their own rhythms (each group's median period): do different
  regions keep different rhythms? Reported as the lowest and highest group rhythm.

## The viewer

For one sheet, at β 0, 0.35 and 1 (chosen before running), 300 sweeps after the first 200 are recorded: which cells are
on, each sweep. Each active memory's cells are coloured by the region it ended up in at that strength (memories alone
in grey), so in-step regions show as patches of one colour flashing together. A page with a walkthrough plays it.

## What might happen

As rivalry rises from nothing, I'd expect the big single region to break into several smaller ones before everything
falls apart. Whether those regions keep their own different rhythms (a true patchwork) or just stop being in step, I
don't know. Taking turns might appear at middle strengths between neighbouring regions, since two rivals alternated
cleanly in C266 and the trouble at β 1 seemed to be having several at once. It's also possible the change is sudden
rather than gradual: one region until some strength, then disorder.
