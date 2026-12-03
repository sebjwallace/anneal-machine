# C294 · Local learning: findings

Run: `node lab/test-gated.js` (9 tests, including the new gate removal) and `node lab/test-wiring.js` first; then `RUN=`
`wipe-pairs`, `nowipe-pairs`, `wipe-none`, `nowipe-none` `node run.js` (about 3 minutes each). Deterministic. Design in
hypothesis.md, written before the run code, including the local rules and the arithmetic. Date: 2026-12-02. Technical item
T-01. **Where it sits: in between. Nothing was changed after the run, and no checks were added.**

## In short

**The pair learning of C285 and C286 holds without the module-level crutches. With growth and pruning done by each cell
and each of its own gates, from what they can see, and the sheet still wiped between episodes, the substrate learned the
world's pairs as well as before: 2,018 gates linking partners against 11 in the control world (about 180 times), 642 to
unrelated things, and one thing lit its partner at 19.5% against 0.0% for anything else (C286 at the same point: 15.6% and
0.2%). Removing the wipe was a different matter. With episodes running on into each other, partner routes were still
heavily enriched over the control (545 against 19), but routes to unrelated things outnumbered them (1,177) and recall
failed (0.8%). The wipe was doing real work; it stays, as a disclosed crutch, and becomes the next thing to understand.**

| run | gates: partner / same thing / other | control's partner gates | recall: partner / others | modules lit per episode | mean offset |
|---|---|---|---|---|---|
| wiped, pairs | **2,018** / 1,983 / 642 | 11 | **19.5% / 0.0%** (partner in 22 of 64) | 10.1 | 2.74 |
| no wipe, pairs | 545 / 862 / **1,177** | 19 | 0.8% / 0.0% (2 of 64) | 12.8 | 4.37 |
| wiped, no pairs | 11 / 2,386 / 1,307 | – | 0.0% / 0.4% | | |
| no wipe, no pairs | 19 / 842 / 1,603 | – | 0.0% / 0.0% | | |

- **Local rules learn.** Each cell grows its own bundle gates while it is on, from a source cell that is on with its own
  block gate open; each gate removes itself (by chance) when it opens and its cell doesn't follow. No module-level reading
  is used by learning. With the wipe, partner routes grew steadily (1,111 gates at 200 episodes, 2,018 at 1,200) while
  unrelated ones fell (976 to 642).
- **Routes become graded.** A module's cells listen to a given source unevenly: with the wipe, 1,742 module–source pairs
  had any gates, on average 2.7 of a module's 16 cells; 388 pairs had 4 or more cells, 101 had 8 or more. Recall works
  through those well-supported pairs.
- **Without the wipe, structure learns but recall fails.** Partner gates were still 29 times the control's, but thinner
  (module–source pairs averaged 1.6 cells; only 11 reached 8 cells), unrelated gates were twice as many as partner ones,
  and offsets sat higher (4.4 against 2.7), braking relay.

## Reading it

**Why local rules match the module-level ones.** The module-level rules were an approximation of what each cell's gates
now do for themselves: a bundle whose source module is active and whose receiving cells don't follow is removed; cells
that are on link to modules that are active. Done per cell, the same pressures act, only graded: routes are as strong as
the number of a module's cells that grew them. The learning result was the substrate's, not the crutch's.

**What the wipe was doing.** Shown things latch on and stay lit until self-balancing raises their thresholds. Without the
wipe, last episode's things are still on when the next pair is shown, so cells of unrelated things are on together and grow
gates to each other: carry-over looks exactly like co-occurrence to a rule that learns "on together". And the regulator,
facing more leftover activity, raises thresholds (4.4), which thins relay and recall. The wipe gave every episode a clean
start, so only what the world showed together was on together. Brains don't wipe themselves between moments; something
there must separate one moment from the next.

## What it means (observations for the table)

- **Co-occurrence learning holds with local rules**: per-cell growth and per-gate pruning learned pairs as well as the
  module-level rules (partner routes about 180 times the control; recall 19.5% against 0.0%). The module-level crutches
  (C283 to C288) were not what produced the result.
- **Local routes are graded**: how strongly a module listens to a source is how many of its cells do.
- **The wipe between episodes carries real weight**: without it, leftover activity reads as co-occurrence, unrelated routes
  outgrow partner ones, and recall fails, though partners stay enriched over chance.

## Noted, not pursued

Order learning (C289's succession rule) made local; something in the substrate that separates moments in place of the
wipe (a reset after each showing, faster tiring of what was just shown, a modulating signal at each new input, or the
succession rule's timing); the search for a partner (still the code's); more seeds.
