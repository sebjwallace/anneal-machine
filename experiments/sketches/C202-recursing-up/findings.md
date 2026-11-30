# C202 · Recursing up: findings

Run: `node run.js > out.txt` (deterministic, seconds). Owner's request: recurse C201's core-cells upward, see how many
levels it goes and what each adds, with a sensible way to stop. Design stated to him before the run. Date: 2026-11-29.

## Design

Level 1: C201's 3x3 core-cells (a 3x3 window seen at least twice gets a cell), step 3. Level n+1: a core is the 3x3
arrangement of level-n cells at step s_n (all nine present, inside the image); seen at least twice, it gets a cell;
step 3·s_n. At every level the same threads, reaching only 3 of that level's own steps, consistent if seen at least
twice and 90% one way. **Stopping**, decided before the run: at the first level with no consistent threads, or whose
cells would span more than the image. Completing: active cells at every level from what is visible; the highest level
predicts first; a placed cell must agree with everything known below it and completes downward into its nine cells
(and so to pixels); then each lower level spreads (C201); then C197's local filling.

## The levels

| Level | A cell spans | Step | Threads reach | Cells | In more than one scene | Consistent threads |
|---|---|---|---|---|---|---|
| 1 | 3x3 | 3 | 9 px | 99 | 94 | 964 |
| 2 | 9x9 | 9 | 27 px | 197 | 123 | 114 |
| 3 | 27x27 | 27 | 81 px | 0 | 0 | 0 → stops |

Recursion stopped by itself at level 3: no 27x27 arrangement occurs twice.

## Results (hidden pixels right; in brackets, share of hidden set by the cells, and how many of those were right)

| Cue | Local alone | Level 1 only | Levels 1 and 2 |
|---|---|---|---|
| right half | 77% | 93% (46%, 98%) | **99%** (88%, 100%) |
| bottom half | 68% | 61% (25%, 95%) | 57% (30%, 96%) |
| moved 2, right half | 70% | 83% (42%, 95%) | **93%** (84%, 97%) |
| moved 6, right half | 79% | 79% (36%, 100%) | **96%** (72%, 100%) |

## What it showed

**Level 2 extends reach, and it is what carries the hidden half.** With level 2, only 4 to 10 level-2 cells were placed,
but each completes down into nine level-1 cells, and those spread. The share of the hidden half the cells fill doubles
(46% to 88% on the right half), with nothing wrong in what they fill. Right half: 99%.

**It is relative, so it survives moving the scene.** Moved 2: 93%; moved 6: 96%, the best of any approach so far on a
move (C197's place-holding snapshot: 90% at 2 pixels; local alone 79% at 6). No place is held anywhere: every relation is
between cells at relative offsets.

**The bottom half still fails (57%).** Only one level-2 cell was placed. The visible top half is mostly the shark and
water; the 9x9 arrangements there that contain the shark occur once, so they never became level-2 cells, and the ones
that did (mostly water) have no consistent threads down to the reef, because below water anything can be. The hidden
reef and sand are reached only by what level 1 can do.

**There is a natural stopping point, and the image sets it here.** With four 32x32 scenes, level 3 would need a 27x27
arrangement seen twice, and none is. A larger world, or more scenes, would let it go further.

## What this means

The recursion does what the owner hoped where cells recur: one more level gives long reach out of short threads, and
completes the hidden half from the top down, relative and so tolerant of movement. The limit is recurrence. A cell
forms only for what has been seen at least twice, so the most distinctive parts of a scene, which are what would carry
information across it, are the ones least likely to become cells at higher levels. With four scenes, the shark's
neighbourhood never did.

## Cautions

- Seen twice, 90%, and a reach of 3 steps at every level are my choices, declared.
- Four scenes, one target; the bottom-half failure may change with more scenes, where the shark's surroundings recur.
- Level-n cores are arrangements at fixed steps (a grid of the level below); other arrangements were not tried.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
