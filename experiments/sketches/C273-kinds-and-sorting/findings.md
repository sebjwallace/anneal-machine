# C273 · Kinds and sorting: findings

Run: `node run.js` (about 35 seconds), then `node make-viewer.js`. Deterministic. Design in hypothesis.md, written
before any code was run, including the map's steps, the stickiness arms, what would count as "something emerging" and
the viewer's recordings. Date: 2026-12-01. The first experiment in the owner's architectural direction. **Nothing was
changed after the run, and no checks were added.** The viewer is published: https://claude.ai/artifact/L7sYiBNyAGQFFgzZBaXoSQ

**Accepted crutches:** the signalling rule (each cell's signal moving towards 1 / (1 + (n / 0.35)^h)) and its constants;
the reaches and steepnesses mapped; two kinds only, read off at a signal of 0.5; the stickiness values; one temperature
(0.3) for swaps; 8 connections per cell within reach 4; 3 sheets. No activity, no memories, no gates.

## In short

**Identical cells became different kinds, but only in a band of settings. Once they had kinds, stickiness sorted them
into regions with borders when cells could move, and when cells couldn't move, it sorted their connections instead,
giving two separate networks threaded through the same space. That last one is architecture in the wiring, with the
cells still scattered.**

- **Becoming different kinds needed a balance.** With cells listening only to their nearest neighbours (reach 1) and a
  steep response (4 or 8), the sheet split into a fine salt-and-pepper of almost equal shares (48% A, most A cells with
  no A neighbour): kinds from identical starts. With a gentle response (2) it never settled (about 400 cells still
  changing kind at the end). At reach 2 only the steepest response worked, giving a very regular fine maze (41% A, the
  pattern repeating every 2.6 cells, prominence about 11, the most regular of any map so far). At reach 2 with gentler
  responses, and at reach 3 with every response, **nothing happened**: every cell settled at the same in-between level
  (0.37 to 0.42) and no kinds formed.
- **Seen but not measured: patches of checkerboard.** In the viewer, the reach-1 sheet is a checkerboard made of patches
  shifted against each other, with seams between them. The cells are only two kinds, but the patches differ in which
  squares are which. The readings didn't capture this.
- **Sorting by moving: light stickiness sorted best; strong stickiness froze.** Starting from the reach-2 maze: with no
  stickiness difference, cells just mixed (A in about 50 clusters, almost all touching B). With weak stickiness, A
  gathered into regions (16 clusters by the end, only 48% of A cells on a border, the largest region 41% of all A, still
  growing). With medium, similar but slower (61% on a border). With strong, it barely moved (80% on a border at the end):
  swaps that break same-kind contacts were so costly that cells got stuck. In the viewer, medium stickiness gives smooth,
  rounded regions with clean borders.
- **Unequal stickiness: large, rough-edged regions.** When one kind was stickier (by a little), regions grew larger (the
  largest 56% of A when A was stickier, 63% when B was) with rough, ragged borders. Which kind ended up outside the
  other wasn't clear in these numbers (A on a border 55% and 57%; B 46% and 47%).
- **Sorting by connections: two networks in one space.** With cells fixed in place, the connections sorted by kind
  fast (by 100 sweeps) and far: the share joining like to like went from chance (51%) to 65% (weak), 82% (medium) and
  **95%** (strong), with no freezing even at the strongest. And each kind remained one connected network spanning the
  whole sheet (largest network 100% of its kind, every arm). So the cells stayed interleaved in space while their wiring
  split into two networks, threaded through each other.

## Results

**Stage 1 · becoming different kinds** (3 sheets each)

| reach | steepness | share A | A with no A neighbour | spacing (prominence) | still changing (last 50 steps) |
|---|---|---|---|---|---|
| 1 | 2 | 38 to 41% | 100% | 32 to 64 (7 to 10) | 376 to 492 |
| 1 | 4 | 48% | 91 to 92% | 2 to 11 (2) | 48 to 61 |
| 1 | 8 | 48% | 85 to 87% | 2.0 (3) | 24 to 41 |
| 2 | 2 or 4 | 0% | – | – | 0 (uniform, 0.39 to 0.42) |
| 2 | 8 | 41 to 42% | 4% | **2.6 (11)** | 40 to 47 |
| 3 | any | 0% | – | – | 0 (uniform, 0.37 to 0.42) |

**Stage 2a · cells move** (from the reach-2, steepness-8 sheets; A clusters, largest as a share of A · A cells on a
border · B cells on a border)

| stickiness | sweep 100 | sweep 500 | sweep 2,000 |
|---|---|---|---|
| none | 56 (81%) · 100% · 99% | 49 (89%) · 100% · 99% | 50 (88%) · 100% · 99% |
| weak | 19 (38%) · 76% · 62% | 20 (25%) · 60% · 49% | **16 (41%) · 48% · 38%** |
| medium | 24 (17%) · 82% · 69% | 19 (21%) · 71% · 59% | 14 (26%) · 61% · 49% |
| strong | 26 (18%) · 86% · 73% | 25 (15%) · 84% · 70% | 25 (16%) · 80% · 67% |
| A stickier | 33 (31%) · 80% · 70% | 36 (41%) · 65% · 54% | 36 (56%) · 55% · 46% |
| B stickier | 27 (61%) · 81% · 67% | 35 (48%) · 67% · 57% | 39 (63%) · 57% · 47% |

At sweep 0 the maze is two clusters (A connected throughout), every A and B cell on a border.

**Stage 2b · connections sort** (same-kind connections, chance 51% · largest A network · largest B network)

| stickiness | sweep 100 | sweep 2,000 |
|---|---|---|
| none | 52% · 100% · 100% | 52% · 100% · 100% |
| weak | 66% · 100% · 100% | 65% · 100% · 100% |
| medium | 81% · 100% · 100% | 82% · 100% · 100% |
| strong | 95% · 100% · 100% | **95% · 100% · 100%** |
| A stickier | 59% · 100% · 100% | 59% · 100% · 100% |
| B stickier | 63% · 100% · 100% | 63% · 100% · 100% |

## The viewer

Stage 1 maps at steepness 8 for reach 1, 2 and 3; Stage 2a played over 2,000 sweeps for medium stickiness and both
unequal arms (chosen beforehand). It shows two things the numbers didn't: the reach-1 checkerboard made of shifted
patches with seams, and the difference in border texture (smooth and rounded at medium, rough at unequal stickiness).
Stage 2b isn't shown (connections are hard to draw at this size).

## Reading it

**Kinds need a balance between noticing neighbours and being swamped by them.** A cell that listens to a few neighbours
can see one of them edging ahead and turn away from it, so differences grow. A cell that listens to many sees only their
average, which is the same everywhere, so the uniform state holds. The response's steepness decides how strongly a small
difference is amplified. Once more, the interesting outcome sat in a band, with nothing either side.

**Sorting is the oil-and-water story, with a twist about strength.** Cells that prefer their own kind gather into regions.
But when the preference is very strong, a cell at a border can't leave without breaking contacts it values, so the
pattern locks early. The lightest preference tried sorted furthest. That's the same lesson as the annealing work: too
strong a pull freezes things in place.

**Sorting connections is a different kind of architecture.** If cells can't move, a preference for their own kind can
still be satisfied by choosing who to connect to. The result is two networks occupying the same space, each spanning the
sheet, barely talking to each other. In the brain, different cell types are interleaved in the same tissue yet wired into
different circuits, which is this kind of arrangement. Here it emerged from one local preference, quickly and without
freezing.

**For associative memory, later:** a substrate whose wiring has split into two interleaved networks might hold two
independent sets of assemblies in the same space, or let them meet only at the few cross-links. That's a question for
when activity comes back in, not something tested here.

## What it means (observations for the table)

- **Identical cells become different kinds by local signalling only within a band of reach and steepness**; outside it,
  they stay uniform or never settle.
- **The pattern of kinds depends on reach**: salt-and-pepper (in patches with seams) at the shortest reach, a very regular
  fine maze one step farther.
- **Cells that can move sort into regions with borders; light stickiness sorts furthest, strong stickiness freezes.**
- **Cells that can't move sort their connections instead**, into two networks that share space and each span the sheet:
  architecture in the wiring, with the cells interleaved.

## What was given by hand (how much to trust it)

The signalling rule and its constants, two kinds read at 0.5, the stickiness values (one strength scale), one swap
temperature, 8 connections within reach 4, starting Stage 2 from one map (reach 2, steepness 8), 3 sheets. The
behaviour of sorting depends on the temperature as well as stickiness; only one was tried.

## Noted, not pursued

The patches of checkerboard with seams (regions that differ in arrangement rather than kind: a second level of
structure); more than two kinds; kinds and sorting running together rather than one after the other (does sorting feed
back on signalling?); connection sorting with cells allowed to move as well; activity on the two interleaved networks
(do assemblies stay within one network?).
