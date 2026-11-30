# C200 · Long threads from cores: findings

Run: `node run.js` (all threads vote, by log odds) and `CONSISTENT=1 node run.js` (only threads seen at least 3 times
and at least 90% one way vote, one vote each). Deterministic. Owner's idea: instead of super-assemblies, keep the cores'
fraying threads going further out, sparser and less certain with distance, so long-range consistency does the work of
super-assemblies. Date: 2026-11-29.

## Design

C197's four scenes. A core is a pixel with its 5x5 window (C197's local field: two pixels either way). From every core,
threads reach every pixel within the reach, each a tally of dark and light at that relative offset whenever that core
occurs, in any scene, anywhere: relative, not placed. To complete, every visible pixel whose window is fully visible looks
up its core's threads; each hidden pixel gathers the votes reaching it; clear votes set it; the rest goes to C197's local
filling. Reach 2 is local association alone. My adjustment, stated before the run: threads must grow from a core, since a
thread from a single pixel value means nothing in a black and white image.

## Results (hidden pixels right; in brackets, share of hidden pixels the threads set, and how many of those were right)

| Cue | Local alone | Reach 4 | Reach 8 | Reach 16 |
|---|---|---|---|---|
| all threads vote: right half | 77% | 83% (12%, 95%) | 86% (38%, 80%) | 77% (87%, 77%) |
| bottom half | 68% | 67% | 56% | 56% (86%, 64%) |
| moved 2, right half | 70% | 70% | 80% | 73% |
| moved 6, right half | 79% | 78% | 63% | 74% |
| **only consistent threads: right half** | 77% | 79% (9%, 98%) | **88%** (32%, 93%) | **87%** (77%, 93%) |
| bottom half | 68% | 71% | 66% (26%, 98%) | **76%** (54%, 88%) |
| moved 2, right half | 70% | 53% | 68% | **84%** (77%, 90%) |
| moved 6, right half | 79% | 73% | 79% | 75% (76%, 87%) |

For comparison (C197, C198): the place-holding snapshot 95% on the right half, 90% moved 2; the object hierarchy 94%.

## What it showed

**Letting every thread vote doesn't work.** The many inconsistent threads, mostly from water cores that occur
everywhere, outvote the few consistent ones. Further reach makes it worse.

**Only consistent threads: what they say is mostly right, and long reach helps.** Restricted to threads that are at
least 90% one way, what the threads fill in is 87 to 98% right at every reach, and at reach 16 they fill in about three
quarters of the hidden half. The owner's "less certain the further out" shows directly: the longer the reach, the larger
the share they set, and the lower its accuracy (98%, 93%, 88 to 93%).

**Relative threads carry over when the scene moves, partly.** Moved 2 pixels, reach 16 gets 84%, against local alone's
70%, without any place being held. Moved 6, it falls back to 75%, below local alone's 79%: the threads still say the
right things about most of what they set (87%), but the scene's edge now cuts off part of it, and the local filling
does worse around what they leave.

**Not yet at the super-assemblies' level.** 76 to 88%, against 94 to 95% for the place-holding snapshot and the object
hierarchy. And the holes the threads leave are where the errors are: the local filling that finishes the job is the
weak part.

## What this means

The idea holds up in part. Consistent long threads from distinctive cores do reach across a scene and say the right
things, with no super-assemblies and no place held. What is missing is completion between them: here each thread votes
once from what is visible, and nothing propagates. Letting the pixels the threads set become cores in turn, so threads
grow from threads, is the natural next step.

## Cautions

- 90% and at least 3 occurrences for "consistent" are my choices, declared, made after the first run showed all-vote
  failing. That is a change after seeing results, disclosed here, and both runs are kept.
- Four scenes; distinctive cores are distinctive partly because there are so few scenes.
- Scenes moved off the edge lose content; the yardstick counts that against every arm alike.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
