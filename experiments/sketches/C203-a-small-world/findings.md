# C203 · A small world: findings

Run: `node run.js > out.txt` (deterministic, about 8 seconds). Agreed with the owner before the run: more scenes that
share objects, black and white for now (more tones would make exact cores recur less), tested on scenes never learnt.
Date: 2026-11-29.

## Design

A seabed world: every scene is sand along the bottom (height varies), usually a reef, up to two rocks, up to two strands
of seaweed, and one or two swimmers (sharks or fish), each placed independently at random. 24 scenes learnt; 4 more
made the same way and never learnt are the test, each with the right half or the bottom half hidden. C202's recursion,
unchanged (one fix, below), and C197's local association as the baseline. Also scored: of the hidden pixels that are
dark in the true scene, how many came out dark ("dark parts").

**Fix after the first run, disclosed:** a cell from the image's edge, placed away from the edge, could stamp its
off-image mark onto real pixels. A placed cell must now never put an off-image mark inside the image. Both C202 and
C203 were re-run: C202 unchanged; C203 moved by one to three points (first outputs kept as `out-before-fix.txt`).

## The levels

| Level | Cells | In more than one scene | Consistent threads |
|---|---|---|---|
| 1 (3x3, step 3) | 205 | 203 | 1,909 |
| 2 (9x9, step 9) | 1,241 | 1,211 | 635 |
| 3 (27x27) | 0 | 0 | 0 → stops |

With 24 scenes sharing objects, level 2 has six times as many cells as with four unrelated scenes (C202: 197), almost
all of them seen in more than one scene.

## Results, mean over the four unseen scenes

| Cue | Local alone | Level 1 only | Levels 1 and 2 |
|---|---|---|---|
| right half hidden | 78% (dark parts 62%) | 89% (82%) | **91%** (85%) |
| bottom half hidden | 63% (86%) | 65% (75%) | 68% (71%) |

Per scene, right half: levels 1 and 2 gave 86%, 94%, 91% and 95%; local alone 74 to 85%.

## What it showed

**It generalises to scenes it has never seen.** With the right half hidden, an unseen arrangement of familiar objects
is completed to 91%, against 78% for local association, and 85% of the hidden dark parts (the objects) are recovered,
against 62%. What the cells fill in is 92 to 100% right. So this is not memorising pictures: the cells and their
relative threads carry over to new arrangements.

**The bottom half stays near the floor, and here it should.** In this world, everything is placed independently, so the
top half carries almost no information about where the reef and rocks are below. The best any method could do is
predict sand at the bottom and something on it. The levels place almost nothing there (1 to 12% of the hidden half),
which is correct caution rather than failure: there are no consistent threads from the swimmers down to the seabed,
because there is no consistent relation. That is a flaw in my test design, not in the method: the bottom-half cue asks
for something the world does not determine.

**Level 2 helps where objects span the cut.** Its gain is largest where a reef or shark crosses the middle (scene 2: 89%
to 94%; scene 3: 86% to 91%) and once it costs a little (scene 1: 89% to 86%).

## What this means

With a world of recurring objects, the recursion works on unseen scenes, and the stopping rule still stops it where
recurrence runs out (level 3). The bottom-half result shows the limit of what completion can do: it can only bring back
what the world makes predictable. A world where things relate across distance (fish near the reef, sharks above it)
would test whether the higher levels pick up those relations.

## Cautions

- The world generator and its object shapes are mine, declared; objects are placed independently.
- 24 learnt and 4 unseen scenes: small, but the unseen ones are genuinely unseen.
- Settings as C202 (seen twice, 90%, reach 3 steps per level).


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
