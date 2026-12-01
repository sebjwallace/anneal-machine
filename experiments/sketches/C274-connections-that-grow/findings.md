# C274 · Connections that grow: findings

Run: `node run.js` (about 30 seconds), then `node make-viewer.js`. Deterministic. Design in hypothesis.md, written
before any code was run, including the map, what would count as "something emerging" and the viewer's maps. Date:
2026-12-01. Backlog B-21. **Nothing in the run was changed after it.**

**Disclosed after the run:** one look at saved data (`node diag-split.js`, `out-diag-split.txt`): the full spread of
connections received on the viewer's five saved maps, to see whether cells split into two groups or spread smoothly. It
reads saved maps only and changes no result. The viewer is published: https://claude.ai/artifact/7Fupwvn5MxnPJUmrihExVH

**Accepted crutches:** the growth rule (chance in proportion to (received + 1)^α), the steps of α, the reaches, the cap
of 32, 8 connections per cell on average, connections added in random order, sampled clustering and path lengths, 3
sheets. No activity, no memories.

## In short

**With a strong enough rich-get-richer pull, cells split into kinds by wiring alone. Within a short reach, the split is
into two groups: receivers, filled to as many connections as their neighbourhood can give, and a large group receiving
nothing at all (pure senders). Across a wide reach, it's instead a few giants that receive hundreds each, and a long tail
down to nothing. A gentle pull gives only a smoother spread, no kinds. And unlike the earlier spots, the receivers
weren't laid out at any regular spacing: the architecture here is in kinds of cell, not in a pattern across space.**

- **A threshold in the pull.** At α 0 and 0.5, every reach: one hump of how many each cell receives, almost no cell left
  out (1 to 71), no hubs. At α 1: a broader spread, some hubs (2 to 6 at reach 4; about 90 at reach 16 or across the
  sheet), still a single hump (diagnostic, reach 4). At α 1.5 and 2: hundreds to thousands of cells receiving **none**
  (1,000 to 3,000 of 4,096).
- **Short reach: two kinds.** At reach 4 and α 2, the spread had two humps (diagnostic, sheet 0): 1,775 cells receiving
  nothing, 483 receiving 32 to 48 (48 being every cell within reach), fewer between (257 receiving 8 to 15). With the cap
  of 32, the same split with more cells filled to the cap (637).
- **Wide reach: a few giants.** At reach 16 and α 2, no second hump: 2,697 cells receiving nothing, then a falling tail to
  42 cells receiving over 256 (the most, about 785). Across the whole sheet at α 2, one cell received from every other
  cell (4,095): a star. The top 1% took 76% (reach 16) and 93% (sheet) of all connections.
- **Receivers connect to receivers.** At α 1.5 and 2, connections from hubs went to other hubs far more than their
  numbers alone would give (reach 4: 54% against 12%; reach 16: 85% against 2%; sheet: 93%). This follows from the rule
  (everyone prefers popular cells, hubs included), so it's a consequence rather than a separate effect.
- **No regular spacing.** The hubs' map never showed a clear repeat (prominence 1.2 to 2.1, against 6 to 17 for C271's
  spots). Receivers came out scattered.
- **Clustering rose with the pull**, most at short reach (0.18 at α 0 to 0.42 at α 2, reach 4) and in the star (0.97);
  steps apart fell slightly with wider reach and stronger pull (to 2.0 for the star).

## Results (3 sheets; most received per sheet; means otherwise)

| reach | cap | α | most received | top 1% share | receiving none | hubs (32+) | hub to hub (chance) | clustering | steps apart |
|---|---|---|---|---|---|---|---|---|---|
| 4 | none | 0 | 18 to 19 | 2% | 1 | 0 | – | 0.176 | 7.96 |
| 4 | none | 1 | 33 to 35 | 4% | 324 | 2 to 6 | 1% (0%) | 0.220 | 7.95 |
| 4 | none | 1.5 | 47 to 48 | 5% | 1,022 | 239 to 252 | 24% (6%) | 0.327 | 7.89 |
| 4 | none | 2 | 48 | 6% | 1,742 | 473 to 483 | 54% (12%) | 0.415 | 7.84 |
| 4 | 32 | 2 | 32 | 4% | 1,647 | 635 to 643 | 60% (16%) | 0.374 | 7.89 |
| 16 | none | 0 | 20 | 2% | 2 | 0 | – | 0.012 | 3.43 |
| 16 | none | 1 | 64 to 91 | 6% | 470 | 91 to 100 | 12% (2%) | 0.018 | 3.38 |
| 16 | none | 1.5 | 681 to 734 | 37% | 1,511 | 180 to 183 | 63% (4%) | 0.175 | 2.91 |
| 16 | none | 2 | 783 to 788 | 76% | 2,721 | 74 to 83 | 85% (2%) | 0.476 | 2.67 |
| 16 | 32 | 2 | 32 | 4% | 1,813 | 832 to 837 | 81% (20%) | 0.031 | 3.33 |
| sheet | none | 1 | 66 to 78 | 6% | 465 | 82 to 91 | 11% (2%) | 0.006 | 3.20 |
| sheet | none | 1.5 | 2,619 to 4,007 | 56% | 1,671 | 90 to 131 | 67% (3%) | 0.348 | 2.17 |
| sheet | none | 2 | 4,095 | 93% | 2,996 | 12 to 15 | 93% (0%) | 0.965 | 2.00 |
| sheet | 32 | 2 | 32 | 4% | 1,831 | 832 to 853 | 83% (21%) | 0.010 | 3.14 |

Every row, including α 0.5 and the other capped rows, in out.txt.

**Diagnostic: how many cells receive how many** (sheet 0)

| setting | 0 | 1 | 2–3 | 4–7 | 8–15 | 16–31 | 32–63 | 64–127 | 128–255 | 256+ |
|---|---|---|---|---|---|---|---|---|---|---|
| random, reach 4 | 0 | 6 | 115 | 1,648 | 2,317 | 10 | 0 | 0 | 0 | 0 |
| α 1, reach 4 | 318 | 311 | 633 | 983 | 1,271 | 578 | 2 | 0 | 0 | 0 |
| α 2, reach 4 | **1,775** | 543 | 448 | 282 | 257 | 308 | **483** | 0 | 0 | 0 |
| α 2, reach 4, cap 32 | **1,592** | 590 | 442 | 310 | 238 | 287 | **637** | 0 | 0 | 0 |
| α 2, reach 16 | 2,697 | 661 | 367 | 180 | 77 | 34 | 18 | 11 | 9 | 42 |

## The viewer

Five maps (chosen beforehand): brightness is how many connections each cell receives, with a bar chart of the spread. It
shows the even texture of random growth, the speckle of receivers in a black field at strong pull and short reach, and the
few blazing giants at wide reach.

## Reading it

**Popularity feeds itself, and how far a cell can be seen decides the shape.** With a strong pull, a cell that gets an
early connection or two becomes more likely to get the next, and the rest get passed over. Within a short reach, no cell
can receive more than its neighbourhood has to give, so the winners fill up and stop, and the neighbourhood's remaining
cells get nothing: two kinds. With a wide reach there's no such ceiling, so the earliest winners keep winning, and a few
become giants.

**These are kinds made by wiring, with nothing else different.** Every cell follows the same rule and has the same
properties. Yet at the end some are receivers and many are pure senders, and that would matter a great deal to any
activity on top: a receiver hears from many cells; a pure sender hears from none and can only be lit from outside.

**No spatial pattern this time.** Unlike the spots of C271 or the maze of C273, the receivers weren't spaced out. Picking
is one at a time and random among the popular, and nothing makes neighbouring receivers push each other apart, so they
land wherever early luck put them.

## What it means (observations for the table)

- **A strong rich-get-richer pull splits identical cells into kinds by wiring alone**; a gentle pull doesn't.
- **Short reach gives two kinds** (full receivers and pure senders); **wide reach gives a few giants and a long tail**,
  and across the whole sheet a single cell can take everything.
- **Receivers connect mostly to receivers**, as a consequence of everyone preferring them.
- **Receivers weren't spatially patterned**: the architecture is in kinds of cell, not a layout.

## What was given by hand (how much to trust it)

The rule's form and steps, the reaches and cap, growth in random order to a fixed total, one connection per step, sampled
measures, 3 sheets; the two-group split was checked on one sheet per setting (diagnostic).

## Noted, not pursued (backlog B-24)

Growth with something that keeps receivers apart (a receiver discouraging nearby cells from becoming receivers, as C273's
signalling did for kinds), which might lay receivers out in a pattern; growth together with C273's kinds (do the kinds
grow different wiring?); pruning or limited supply that removes connections over time; and, later, activity on a sheet
of receivers and pure senders.
