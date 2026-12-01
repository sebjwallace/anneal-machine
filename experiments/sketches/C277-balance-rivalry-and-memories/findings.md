# C277 · Balance, rivalry and memories: findings

Run: `ARM=off node run.js`, `ARM=slow node run.js`, `ARM=fast node run.js` (about 3 to 4 minutes each); `node
lab/test-gated.js` first (eight tests). Deterministic. Design in hypothesis.md, written before any code was run,
including the map and the run labels (fixed in advance from C276's disclosed relabelling). Date: 2026-12-01. Frontier
F-01, backlog B-25. **Nothing in the runs was changed after them.**

**Disclosed after the runs:** one recording for a viewer (`EXTRA_VIEW=1 ARM=fast node run.js`, `out-extra-view.txt`):
rivalry 0.5, tiring 0.02, sheet 0 of the fast self-balancing setting, rerun with the last 1,500 sweeps recorded. Its
readings match the main run exactly. The viewer is published: https://claude.ai/artifact/Kr7gUuBdDb1me6EvzahZVS

**Accepted crutches:** C269 Part 3's sheet and staggered flashes; C275's self-balancing unchanged; rivalry's reach (4);
temperature 0.35; the map's steps; the run labels and their thresholds; 3 sheets.

## In short

**With rivalry added, self-balancing found the band on memories. At moderate and strong rivalry, with the faster
self-balancing, the sheet kept itself going with no cue in all 18 runs, at every tiring setting including none:
a partial, changing set of memories lit at any time, memories dropping out and others lighting, the sheet visiting most of
its repertoire over time, and never swinging as a whole. By hand, the same sheet circulated only at one tiring setting, in
4 of 9 runs. Rivalry was the missing ingredient, as C275 and C276 suggested. But on memories, unlike the blank sheet, the
regulator's own settings mattered: the slower setting went dark everywhere.**

- **Without self-balancing:** rivalry trimmed the latch at tiring 0 (rivalry 0.25: 90 to 96 memories lit; 0.5: 85 to 94;
  1: 50 to 68) into a nearly fixed partial set (at most 5 memories switching on in the last 1,000 sweeps, so labelled
  "circulating" or "still" but close to static). With any tiring, rivalry or not, the sheet went dark, except C269's 2
  circulating runs at rivalry 0 and tiring 0.02.
- **Self-balancing, fast (target 0.2, speed 0.05):**
  - rivalry 0 (C276's case): **swinging** in all 9 runs (about 100 memories switching on or off together);
  - rivalry 0.25: circulating in 6 of 9 (with large surges: up to 94 switching on in the last 1,000 sweeps), dark in 2,
    swinging in 1 (at tiring 0.1);
  - **rivalry 0.5 and 1: circulating in all 18 runs**, at tiring 0, 0.02 and 0.1 alike: 6 to 37 memories lit at the end,
    52 to 123 switching on and 55 to 100 switching off in the last 1,000 sweeps, 50 to 88 different memories lit in that
    time.
- **Self-balancing, slow (target 0.1, speed 0.01): dark in all 36 runs.** The sheet lit at the start (25 to 100 memories)
  and dropped to nothing by 1,000 sweeps after release; nothing relit within 3,000.
- **Not a swing.** At rivalry 0.5 and 1 with the fast setting, no run had 90 or more memories switching together between
  checks; the number lit wandered (sheet 0, rivalry 0.5, tiring 0.02, every 500 sweeps: 25, 20, 69, 15, 20, 35).

## Results (3 sheets; per sheet, label; switching in the last 1,000 sweeps and different memories lit in that time in out-*.txt)

| rivalry | tiring | off | slow (0.1, 0.01) | fast (0.2, 0.05) |
|---|---|---|---|---|
| 0 | 0 | latched ×3 | dark ×3 | swinging ×3 |
| 0 | 0.02 | circulating, dark, circulating | dark ×3 | swinging ×3 |
| 0 | 0.1 | dark ×3 | dark ×3 | swinging ×3 |
| 0.25 | 0 | latched ×3 (90 to 96 lit) | dark ×3 | circulating ×3 (17, 70, 28 lit) |
| 0.25 | 0.02 | dark ×3 | dark ×3 | circulating ×3 (9, 43, 4) |
| 0.25 | 0.1 | dark ×3 | dark ×3 | dark, dark, swinging |
| 0.5 | 0 | nearly fixed (82 to 94 lit) | dark ×3 | **circulating ×3** (22, 30, 11) |
| 0.5 | 0.02 | dark ×3 | dark ×3 | **circulating ×3** (35, 17, 33) |
| 0.5 | 0.1 | dark ×3 | dark ×3 | **circulating ×3** (29, 23, 27) |
| 1 | 0 | nearly fixed (50 to 68 lit) | dark ×3 | **circulating ×3** (19, 30, 22) |
| 1 | 0.02 | dark ×3 | dark ×3 | **circulating ×3** (18, 30, 37) |
| 1 | 0.1 | dark ×3 | dark ×3 | **circulating ×3** (18, 6, 11) |

(Numbers in brackets: memories lit at the end.)

## The viewer

The last 1,500 sweeps of one run (rivalry 0.5, tiring 0.02, fast self-balancing). Each lit memory shows in its own colour;
a strip traces how many are lit; a counter shows how many different memories have been lit so far. Groups of memories
light in one part of the sheet, fade, and others light elsewhere; the count wanders without ever reaching all or none.

## Reading it

**Rivalry let the cells differ; self-balancing then held the sheet in between.** Without rivalry, overlapping memories
light each other until everything is on, every cell is equally busy, and regulation moves them all together (C276). With
rivalry, memories that don't belong together hold each other down, so at any moment some regions are busy and others quiet.
Busy cells make themselves harder to light; quiet cells, easier. So the currently lit memories gradually lose their grip,
and quieter rivals nearby take over. The sheet hands activity around between memories indefinitely, with no input.

**Tiring stopped mattering.** By hand, circulation needed exactly the right tiring (0.02); here it happened with no tiring
at all and with five times more. Self-balancing does the job tiring did (making busy cells give way), but adjusts to what
each cell has actually been doing, so the band doesn't depend on getting the tiring right.

**But the regulator mattered here.** On the blank sheet (C275), every target and speed worked across the same range. Here,
the slow setting let the sheet go dark and never caught it within the run: after the initial lighting, cells raised their
offsets, and the sheet died before quiet cells could lower theirs enough. The fast setting caught it. So on memories,
"self-balancing" is not one thing that simply works; how quickly it responds decides whether the sheet survives its first
drop. That's a crutch to name: the working setting was one of two tried.

**For associative memory:** this is the first sheet in the arc that keeps a changing set of memories alive by itself, and
visits most of what it holds over time, a few at a time, with no input. It's reminiscent of a brain's spontaneous replay and
of thoughts drifting from one thing to another, though nothing here says which memory follows which, or why.

## What it means (observations for the table)

- **With rivalry and self-balancing together, a sheet of memories keeps itself going with no cue**: a partial, changing
  set of memories lit, handing over to neighbours, visiting most of the repertoire over time, never swinging as a whole.
- **It held across every tiring setting tried** at moderate and strong rivalry, where by hand it needed one tiring setting
  and survived half the time.
- **Without rivalry it swings; with too little it surges**; rivalry is what lets self-balancing settle rather than swing.
- **The regulator's speed mattered on memories**: the slower setting let the sheet go dark everywhere.

## What was given by hand (how much to trust it)

The sheet, flashes and temperature (one), rivalry's reach, two regulator settings (one worked), 3,000 sweeps, 3 sheets, the
labels' thresholds. The circulation's band is wide in rivalry and tiring for the fast regulator; how wide it is in the
regulator's own settings is only known at two points.

## Noted, not pursued

The regulator's speed and target mapped properly on memories (where's the edge between dark and circulating?); what
decides which memory lights next (neighbours of the current ones? memories sharing cells? a travel across the sheet?);
whether circulation can be steered by a brief cue and then returns to wandering; what happens to learning (forming) on a
sheet that circulates by itself; the avalanche edge (C262) under the same regulation.
