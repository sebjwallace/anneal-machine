# C243 · Shared structure in families: design and expectations

Written before any code was run. Date: 2026-12-01. Agreed with the owner after the re-check (C238 to C242): follow up on
how similar memories come to share structure on a substrate that keeps them clean and separate. The owner finds it
points at something very interesting. An exploration: change something and see what happens.

## Where this comes from

- **C239**: forming with strain felt gives each memory cells of its own; two memories merge only when they share four or
  more of six places, and otherwise share nothing.
- **C240**: on such a substrate, similar memories meet only through a symbol lit without context. Below the merging
  boundary they have no structure in common.
- **C224** (on the small substrate): a family of variants didn't loosen the separation boundary; that "needs kinds".
- The owner's long-standing picture: what memories share (their overlap) becomes a shared part, an abstraction, and
  repeated co-occurrence tightens it (Hebb's rule, Sagan's intercomparison).

## The question

When the substrate sees **a family** (several memories alike in some places and different in others), does a **shared
part** form where they agree? Does it grow as more members are seen? And what does it cost and give? Two things are
changed: how many members a family has, and **how strictly strain keeps new memories off cells already in use**.

## Setup

This folder's own copies of the lab substrate and of the layout and forming code (C242's, with one arm added). Six
places, 12 symbols, columns of 64 cells, s = 4; θ 1.5 s, T 0.1 s, exclusion 3 per rival cell.

**Families.** 8 families per run. A family has a **core**: c places with fixed symbols (c = 3 or 4), and N members, each
the core plus random symbols at the other places (N = 2, 4, 8, 16). All members of all families are shown once each,
in one random interleaved order, with forming.

**Forming, weighted strain.** In each column on the page, the s cells with the highest drive win, with
drive = support − λ × refused (C239's terms). **λ = 1 is C239's strain felt; λ = 0 is plain forming** (which collapsed in
C239). λ = 0, 0.25, 0.5, 0.75, 1. This is the "loosening" agreed with the owner.

**Measures** (10 runs per setting):

1. **Shared part.** In each core column, how many separate sets of cells the family's members use there: the distinct
   cells used, divided by s. 1 means all members share one set (a single shared part); N means none share.
2. **Group size.** For core cells, how many members use each one, on average.
3. **Leaks across families.** The share of a family's core cells also used by a member of another family.
4. **Recall of a member** (precision): the member's own cells written at all but one of its varying places (the page in
   context, as in C240), 40 sweeps; read its core places and the left-out varying place. Clean if every read place holds
   the right symbol only. 50 trials per run.

## Expectations, worked out from the numbers (to be checked, not to steer)

A core cell already used by m members, when a new member of its family is shown, has support of about 3 (its
column-mates) + 4 (c − 1) (its partners in the other core columns, if the members share them) and is refused by its
partners at the varying places: about 4 m (6 − c), since other members' varying symbols rarely match. A fresh cell has
drive 0. So a used cell is reused while support > λ × 4 m (6 − c):

- **c = 3, λ = 1**: 11 against 12 m: never reused. **Every member separate** (C239), at any N.
- **c = 4, λ = 1**: 15 against 8 m: reused at m = 1 only. **Pairs**: each core cell shared by two members at most, so the
  number of shared parts grows with N instead of one part forming.
- **λ = 0.5**: c = 3, 11 against 6 m: pairs; c = 4, 15 against 4 m: groups of up to 4.
- **λ = 0.25**: c = 3, groups up to 3; c = 4, up to 7.
- **λ = 0**: everything reused, across families too (C239's collapse): one set per column, shared by every family.

If this holds, the main finding is uncomfortable for the owner's picture: **under strain-felt forming, more members
don't grow a shared part, they split it.** Each new member adds refusals at the places where the family varies, and the
variety itself pushes members apart. Repetition doesn't tighten a core; only loosening strain lets members share, and
then only in small groups, unless strain is switched off, when the boundary between families goes too.

For recall: where members share core cells, those cells call every sharing member's varying cells, so recall of one
member from its own cells should blur or go wrong in proportion to the group size. Sharing should cost precision.
