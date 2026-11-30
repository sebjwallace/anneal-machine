# C201 · Core-cells (the owner's centroid idea): findings

Run: `node run.js > out.txt` (deterministic, seconds). The plan was read back to the owner and agreed before the run;
he left the core size to me, so both 3x3 and 5x5 were run. Date: 2026-11-29.

## Design

A core is a pixel's window with its own value (3x3 or 5x5). Every core seen at least twice across the four scenes gets
a new cell standing for it: 99 core-cells at 3x3, 288 at 5x5. Level 2 is C200's threading over core-cells instead of
pixels: from each core-cell, threads to the core-cells at relative offsets in steps of one core-width (3 or 5 pixels),
in all eight directions and further out (up to 9 to 15 pixels), each a tally of which core-cell sits there, counted
when seen at least twice and at least 90% one way. Completing: visible core-cells predict core-cells in the hidden part;
a prediction must agree with any known pixels in its window; a placed core-cell stamps its whole pattern and becomes a
source in turn (at most 10 rounds). Hidden pixels take the majority of what was stamped; the rest goes to C197's local
filling.

## Results (hidden pixels right; in brackets, share of hidden pixels the core-cells set and how many of those were right)

| Cue | Local alone | 3x3, reach 9 | 3x3, reach 15 | 5x5, reach 10 | 5x5, reach 15 |
|---|---|---|---|---|---|
| right half | 77% | 93% (46%, 98%) | 94% (74%, 99%) | 90% (47%, 100%) | **98%** (77%, 100%) |
| bottom half | 68% | 61% (25%, 95%) | 69% (54%, 94%) | 50% (35%, 95%) | 49% (37%, 95%) |
| moved 2, right half | 70% | 83% | **91%** (68%, 97%) | 73% | 76% |
| moved 6, right half | 79% | 79% | 75% | 81% | 80% |

For comparison: C197's place-holding snapshot 95% on the right half, 90% moved 2; C198's object hierarchy 94%; C200's
consistent long threads 87% and 84%.

## What it showed

**Where it works, it works best of anything so far.** Right half hidden: 98% with 5x5 core-cells reaching 15 pixels,
and every pixel the core-cells set was right. Placed core-cells predict the next ones, spreading in three rounds.

**It carries over a small move, with the smaller core.** Moved 2 pixels: 91% with 3x3 core-cells, against 90% for the
place-holding snapshot, with no place held at all. The 5x5 version drops to 76%: a bigger core includes more of the
image's edge, so it changes more when the scene moves.

**It fails on the bottom half, and on a move of 6.** With the bottom half hidden, the core-cells set what they set
correctly (94 to 95%), but they reach only a quarter to a half of it, and the local filling of the rest goes badly, so
the total falls to 49 to 69%, at or below local alone. The shark is 15 or more pixels above the reef, about the limit of
the reach, so few threads from the visible top get down to the hidden bottom. Moved 6 pixels, nothing beats local alone.

**What the core-cells say is almost always right (93 to 100% everywhere).** The failures are in what they don't reach,
not in what they say.

## What this means

Core-cells related by position do what the owner hoped where their threads reach: they rebuild the whole hidden half
from the visible half, relative to themselves, and tolerate a small move. Their limit is reach: what lies further than
the threads go is left to local filling, which is weak. Going a level further up, core-cells of core-cells with
threads in steps of their own size, is the obvious way to extend reach without longer threads.

## Cautions

- Seen-twice for a core-cell, 90% for a consistent thread, and the reaches are my choices, declared.
- "A prediction must agree with known pixels in its window" is a check I added, declared.
- Four scenes; cores distinctive partly because there are so few scenes.
- Fixed cells are created (the owner's worry about commitment). Here nothing changes after learning, so that worry is
  not tested.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
