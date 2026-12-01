# C273 · Kinds and sorting: design and what might happen

Written before any code was run. Date: 2026-12-01. The first experiment in the owner's architectural direction. Activity
and memory are set aside: the question is **how cells interacting by simple local rules can organise a substrate into
parts that differ in kind** (the agreed meaning of architecture: regions that differ in kind, not just in place). Two
principles from developmental biology, at the root of that: **identical cells becoming different kinds** (a cell that
tips towards one fate tells its neighbours not to follow: lateral inhibition), and **cells sorting by stickiness** (cells
that stick to their own kind a little more than to others separate into regions, like oil and water). No outcome is aimed
at. The other ideas raised (connections growing by rules, wiring cost) are in the backlog as B-21 and B-22.

This folder's own copy of the random generator; no other lab code is needed (no activity, no gates).

## Stage 1 · Becoming different kinds

A 64 × 64 wrapping sheet. Every cell carries one level, its **signal** (0 to 1), all starting at 0.5 plus a tiny random
nudge (±0.01). Each step, in random order, a cell's signal moves a tenth of the way towards 1 / (1 + (n / 0.35)^h), where n
is the mean signal of its neighbours within reach L: the more its neighbours signal, the less it does. 400 steps. A cell
whose signal ends above 0.5 is **kind A**, otherwise **kind B**. Nothing else.

Mapped (chosen beforehand): reach L = 1, 2, 3; steepness h = 2, 4, 8. 3 sheets each.

Readings: share of kind A; how many A cells have no A neighbour within 1 (isolated); the spacing of A (the strongest
repeat in the map, as C270 and C271) and its prominence; how settled (cells changing kind over the last 50 steps).

## Stage 2 · Sorting by stickiness

Starting from Stage 1's sheets at **reach 2, steepness 8** (chosen beforehand), the kinds are fixed, and stickiness acts in
two ways:

- **2a · cells move.** Neighbouring cells swap places. A swap is kept with probability depending on how it changes the
  sheet's total stickiness (summed over every pair of touching cells, 8 ways): w(A,A), w(B,B), w(A,B); kept always if it
  raises it, otherwise with probability e^(change / 0.3). 2,000 sweeps (a sweep = one attempt per cell).
- **2b · cells stay, connections sort.** Cells don't move. Each starts with 8 connections to random cells within 4.
  Repeatedly, one connection of a random cell is offered a new random partner within 4, kept by the same rule applied to
  that one connection's stickiness. 2,000 sweeps.

**Stickiness** (chosen beforehand):

| arm | w(A,A) | w(B,B) | w(A,B) |
|---|---|---|---|
| none | 1 | 1 | 1 |
| weak | 1 | 1 | 0.8 |
| medium | 1 | 1 | 0.5 |
| strong | 1 | 1 | 0 |
| A stickier | 1.5 | 1 | 1.1 |
| B stickier | 1 | 1.5 | 1.1 |

Readings, at sweeps 0, 100, 500 and 2,000. 2a: clusters of A (touching, 8 ways): count, largest as a share of all A;
the share of A cells touching a B cell; the same for B (borders); in the sticky-unequal arms, which kind ends up outside
the other (the share of each kind's cells touching the other). 2b: the share of connections joining the same kind
(against what chance gives, from the kinds' shares); the largest group of A cells joined by A–A connections, as a share
of A (does A form one network threaded through B?), and the same for B.

## What counts as "something emerging" (set beforehand, in general terms)

Cells becoming different kinds with regular spacing; regions forming with borders; arrangements (clumps, layers, one kind
wrapped around the other); connections separating by kind into networks that share space.

## A viewer

Stage 1 maps (one per reach at steepness 8), and Stage 2a played over time for the medium and both unequal arms.

## What might happen

Stage 1: at steepness 2 nothing (the uniform start is stable); at 8, the textbook salt-and-pepper, A cells evenly spaced
and isolated, the spacing growing with reach. Stage 2a is close to known physics (like C261's domains, but with conserved
kinds, as C263): A cells clump into blobs that slowly merge; with unequal stickiness, the less sticky kind should end up
on the outside (biology's engulfment) — but with A a minority, the result may just be A blobs in B. Stage 2b is the part
with no biological counterpart I know of: cells stay salt-and-pepper in space but their connections sort, which could
give two networks threaded through the same space. That would be architecture in wiring rather than in place.
