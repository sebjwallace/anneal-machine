# C253 · A background rhythm: findings

Run: `node run.js` (about a minute); `CHECK=1 node run.js` also runs the check (another two minutes); `node
lab/test-gated.js` first (five tests). Deterministic. Design in hypothesis.md, written before any code was run, including
the thresholds for "locked" and "apart". Date: 2026-12-01. An exploration: a background rhythm added as a plain
ingredient, the same for every cell, with nothing assigning memories to phases.

**One check added after the first run (disclosed):** memories that shared nothing, with tiring and a weak slow rhythm,
locked to the rhythm at different preferred phases. The check asks whether those phases are a stable property of each
memory or noise: longer runs, each memory's phase measured in the first and second halves (`out-check.txt`). The main
table is unchanged by it.

**Accepted crutches:** memories placed by hand; corners held by the code; the rhythm (a sine wave added to every cell's
drive), its amplitude and period, tiring, temperature set by hand; the choice of four memories (apart or neighbours).

## In short

**It happened.** Four memories that share no cells, each tiring, under a weak, slow background rhythm, locked to the
rhythm, and **each settled at its own point in the cycle**: on average about a sixth of a cycle apart, with two thirds of
pairs more than a tenth of a cycle apart, and only about one of the four on at a time. Each memory's preferred point
was stable through a run (it moved by about a thirtieth of a cycle between halves, a fifth of the gap between memories).

It needed three things together:

- **tiring**: with no tiring, the rhythm did nothing at all (every memory stayed fully on, locking 0);
- **a weak, slow rhythm**: as the amplitude rose, all the memories were pulled to the same point (gap 0.16, then 0.09,
  then 0.07 of a cycle; check: 0.15, 0.09, 0.04); a fast rhythm (period 20) hardly locked them at all;
- **memories that don't touch**: neighbours that share cells locked to the rhythm but at one shared point (gap 0.02 to
  0.06), moving together.

## Results (8 trials, four memories each)

| Memories | tiring | A | P | locking | locked | phase gap | pairs > 0.1 apart | each on | on at once (of 4) |
|---|---|---|---|---|---|---|---|---|---|
| apart | 0 | 0 to 4 | any | 0.00 to 0.02 | 0% | – | – | 84 to 100% | 3.3 to 4.0 |
| apart | 0.25 | 0 | – | 0.10 | 0% | – | – | 15% | 0.6 |
| apart | 0.25 | 1 | 20 | 0.31 | 22% | 0.07 | 25% of 4 | 25% | 1.1 |
| apart | 0.25 | 4 | 20 | 0.31 | 44% | 0.03 | 0% of 6 | 47% | 2.1 |
| apart | 0.25 | **1** | **60** | **0.53** | **97%** | **0.16** | **67% of 45** | 23% | **1.0** |
| apart | 0.25 | 2 | 60 | 0.47 | 78% | 0.09 | 34% of 29 | 37% | 1.6 |
| apart | 0.25 | 4 | 60 | 0.64 | 100% | 0.07 | 27% of 48 | 48% | 2.0 |
| neighbours | 0 | 0 to 4 | any | 0.00 to 0.02 | 0% | – | – | 100% | 4.0 |
| neighbours | 0.25 | 4 | 20 | 0.45 | 97% | 0.03 | 2% of 45 | 55% | 2.4 |
| neighbours | 0.25 | 1 | 60 | 0.50 | 100% | 0.06 | 17% of 48 | 51% | 2.2 |
| neighbours | 0.25 | 4 | 60 | 0.60 | 100% | 0.02 | 0% of 48 | 52% | 2.2 |

Every row in `out.txt`. Locking: 0 means activity doesn't follow the rhythm, 1 means a memory is on at one point of the
cycle only. Phase gap: the average distance between locked memories' preferred points, as a share of a cycle (0.5 is
opposite).

**The check** (apart, tiring 0.25, period 60; 16 trials, 1,800 sweeps):

| A | locked in both halves | a memory's own drift between halves | gap between different memories | pairs > 0.1 apart |
|---|---|---|---|---|
| 1 | 46 of 64 | 0.034 | 0.154 | 63% |
| 2 | 52 of 64 | 0.021 | 0.092 | 37% |
| 4 | 64 of 64 | 0.005 | 0.042 | 8% |

A memory's point in the cycle moved about a fifth as much as the distance between memories (weak rhythm), so the
different points are properties of the memories in that run, not noise.

## Reading it

**Without tiring, a held memory doesn't feel the rhythm.** Its cells support each other far more strongly than a bias
of 4 can shift; the rhythm rises and falls underneath and nothing moves.

**With tiring, each memory has its own cycle, and a weak rhythm nudges where it sits.** A tiring memory already comes
and goes on its own (C249). A gentle rhythm doesn't override that; it biases each memory towards coming on at some point
of the wave, and where that point is depends on the memory: its size of support, how its cells tire, its history. So
four memories that share nothing settle at four slightly different points, and take turns: about one on at a time.

**A strong rhythm overrides the memories' own cycles** and drives them all on at the peak, together. **Shared cells
override the rhythm the other way**: neighbours pull each other into step (C250, C251) and then lock to the rhythm as
one.

## What it means (observations for the table)

- **Memories on concurrently at different phases arise from plain ingredients**: memories that don't share cells, each
  with its own cycle from tiring, and a weak, slow background rhythm common to all. Nothing assigned them a phase.
- **The rhythm's strength sets a balance**: weak, the memories keep their own points in the cycle; strong, it sweeps
  them all to one. Shared cells collapse them to one point regardless.
- **Without tiring there is nothing for a rhythm to work on**: held memories ignore it.

This is a description of what these ingredients do, not a claim that phases mean anything yet. Whether content (what
is cued) can move a memory from one point to another, the owner's idea, is the obvious next question and was not tested.

## What was given by hand (how much to trust it)

The rhythm (one global sine wave), its amplitudes and periods, tiring, temperature, held corners, the choice of four
memories, and the readings' thresholds (locked at 0.3, apart at a tenth of a cycle). 8 trials per row, 16 in the check.

## Noted, not pursued

Changing what is cued partway through, to see whether memories move between points in the cycle; more than four
memories (how many points can there be?); rhythms with a cap; tiring in the connections instead of cells.
