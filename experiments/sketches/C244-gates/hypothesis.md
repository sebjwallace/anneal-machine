# C244 · Gates: design and expectations

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner: change the substrate's
structure and watch what happens. No result is being sought.

## The change

In C238 to C243 a cell listened to everything around it at once: its support was the number of its bonded partners that
were on, **pooled** across every memory it belongs to. This experiment gives cells **gates** instead (the owner's word:
a gate is a set of cells on a cell, with a threshold; the core's old name was segment, DEF-13). A cell has one gate per
memory it belongs to, holding that memory's other cells. A gate **opens** when at least a fraction t of its members are
on, and a cell's drive is set by its **most open gate**, not by a total. Evidence is counted per memory, never pooled,
as the system contract's CON-9 already asks.

Nothing else changes: the same places, columns, cells, memories (the very same cells for each memory), exclusion and
temperature. Two substrates are built from each set of memories, one pooled and one gated, and run side by side.

## Setup

This folder's own copies of the lab substrate and layout code, plus a gated substrate written for this experiment
(`lab/gated.js`, with its own tests). Gated dynamics, in the form used since C216: drive = (members on − t × gate size)
of the most open gate − exclusion (3 per rival cell), and a cell comes on with chance 1 / (1 + exp(−drive / T)),
T = 0.4 (0.1 s, as before). Pooled dynamics as in C238 to C243 (θ 1.5 s).

Gate settings varied (properties of the new structure): **threshold t = 0.25, 0.5, 0.75**; **gate size**: all of the
memory's other cells, or a random 8 of them (the owner's earlier finding that bonding a subsample worked better).

### Part A: sums with cells chosen at random (C238's setup)

The 55 ordinary sums; each sum s = 4 cells at random from each of its three columns (K = 4, 8, 16, 64), and C238's
setup at K = s = 1 (C217's one cell per digit). Page "a + b = ?" with whole columns, 60 sweeps, 660 questions per
setting. Right, wrong, blurred, nothing.

### Part B: items formed with strain felt (C239 to C242's measures)

Six places, A symbols, columns of 64 cells, M items formed with strain felt on a pooled substrate; the gated twin uses
the same cells. Settings: A = 12, M = 80 (room); A = 12, M = 320 (76% of cells reused in C240); A = 6, M = 320 (all
reused). 100 trials each: completion from half an item (whole-column page, and own-cells page), false recall (three
symbols from no item), a misfit's strain at the changed place, and waking (one sweep of a whole item, let go 100 sweeps:
items woken, and through chains).

## What might happen (written down so surprises can be seen, not to steer)

- C238's wrong answers came from stray cells that by chance belong to "2 + something" and "something + 3"; pooled, they
  added the two. A gate sees one memory at a time, so a stray's gates each see one operand. Strays may stop mattering,
  and C217's one cell per digit might hold sums through gates, depending on t.
- Low t may behave like pooling (a few members open a gate); high t may make completion from part of a memory hard.
- Strain, waking, false recall and stickiness were all built on pooled support. Any of them may change; I have no
  particular expectation for most.
