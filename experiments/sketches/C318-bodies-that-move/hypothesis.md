# C318 · Bodies that move: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-69, after C317, with the theory note
[cooperation and nested basins](../../../docs/theories/cooperation-and-nested-basins.md) (step 1: bodies from cooperation, moved by competition).
**Where it sits: exploratory.**

## The question

C317: mutual preferences settle; lopsided ones make kinds follow each other, but strong lopsidedness churned into speckle and nothing moved as a body.
The conjecture from C317's corollaries, in the owner's terms: **bodies need cooperation inside them that outlasts the competition between them.** If every
kind strongly likes its own kind (cohesion), and cells feel their neighbours over a wider range, do kinds form bodies that hold together **and** move,
driven by the lopsided pulls between kinds?

## What changes from C317 (and why)

C317's model, the same rule (own comfort into empty space; swaps by both agreeing; Glauber acceptance at T 0.2), the same seeds' draws for S and A, with:

1. **Cohesion fixed**: the diagonal of S (how much a kind likes its own kind) set to **c** for every kind instead of drawn at random. Off-diagonal S and A as
   C317 (seeds 1 to 4 draw exactly C317's matrices, then the diagonal is overwritten).
2. **Range**: preferences counted over radius **r** (r 1: the 8 nearest; r 2: the 24 in a 5 × 5 square), with comfort scaled by 8 / (number counted) so a move's
   Δ keeps C317's scale and T 0.2 means the same.
3. **Room**: **50% empty** (C317: 30%). Bodies need space to move into. A change of two things at once from C317, disclosed; the λ 0 arms are the control for
   it.

Mapped, not tuned: r 1 and 2; c 1 and 2; λ 0, 0.5, 1, 2; seeds 1 to 4; T 0.2. 64 runs, 3,000 sweeps each, 96 × 96 wrapped.

## Arithmetic

- Kinds have 50% / 3 ≈ 17% of the sheet each, about 1,540 cells. With cohesion c 2, a cell surrounded by its own kind has comfort 16 (8 × 2); a cell
  alone in empty space has 0. A lopsided entry of size λ·|A| ≈ 0.5 to 2 between kinds is a quarter to equal of the cohesion per neighbour at c 2, a half to twice at
  c 1. So c 2 with λ ≤ 1 should keep bodies whole; c 1 with λ 2 should not.
- Moving a body: a body moves only by its edge cells stepping. A cell on the edge facing a kind it likes (more than that kind likes it) gains by stepping
  towards it; a cell on the back edge loses its neighbours by staying behind and gains by closing up. So a body facing a kind it chases should creep towards it,
  and the chased body creep away: a chase of bodies, if cohesion holds them together.
- Random drift of a resting body: with n cells and m edge moves per sweep, the centroid wanders by about √(m·t)/n. For a 50-cell body with ~5 accepted moves a
  sweep, that is about √(500)/50 ≈ 0.45 cells in 100 sweeps. A directed body moving 1 cell per 10 sweeps would cover 10.
- Range 2: 24 neighbours triple the cost; about 8 seconds a run against C317's 3. 64 runs on 2 processes in about 4 minutes.

## Readings (late window, sweeps 2,000 to 3,000, frames every 20 sweeps)

1. **Persistence** and **following** as C317 (4 × 4 blocks, lag 100 and lag 20).
2. **Bodies**: each kind's 8-connected clusters (wrapped) of at least 12 cells. Tracked from frame to frame (20 sweeps) by overlap: a body continues as the
   cluster of its kind in the next frame that covers at least 30% of it, the largest such. **A tracked body** = followed for 5 frames (100 sweeps).
3. **Moving body**: a tracked body whose centroid (wrapped) moved at least **6 cells net** in those 100 sweeps. Report: number of tracked bodies, share moving,
   median net displacement, and **directedness** (net displacement over the summed frame-to-frame steps; 1 = straight line).
4. Films: seed 1, r 2, c 2, all four λ side by side (chosen now); final pictures of all 64 runs.

## Predictions

- **λ 0**: compact bodies of each kind (more of them coarsening into fewer); share moving < 5% (they rest and drift by under a cell).
- **c 2, r 2, λ 1**: tracked bodies in every seed, **share moving > 30%**, directedness > 0.5: bodies that hold together and travel.
- **c 1, λ 2**: few tracked bodies (churn breaks them), as in C317.
- **r 2 moves more bodies than r 1** at the same c and λ.
- Following stays sign-correct, as in C317.
- The three regimes in order along the dial at c 1 or c 2 (frozen, moving bodies, churn): seen in at least two seeds.

## What would count against the conjecture

c 2 bodies that hold together but don't move at any λ (cohesion freezes them: the chase only reshapes edges); or that move only when they break apart.

## Loops

Fixed sweep counts; tracking loops over a fixed number of frames.

---

## Part 2 · extending the dial (added after Part 1 ran and was read; disclosed)

Part 1 found cohesion 2 frozen at every setting (the counter-case named above) and the only moving bodies at cohesion 1 with λ 2, the end of the dial. That
suggests the regime is set by the **ratio of lopsided pull to cohesion**, not by either alone, and that Part 1's dial stopped too early to see it. Part 2
extends the dial at range 2: **λ 3 and 4**, cohesion 1 and 2, seeds 1 to 4 (16 runs, same code and readings; output tagged `-ext`).

Predictions, written before it runs:

- **Cohesion 1, λ 3 and 4** (pull two to four times cohesion): churn: persistence below 0.5 and fewer tracked bodies than at λ 2 in at least 3 of 4 seeds.
- **Cohesion 2, λ 3 and 4** (pull 1.5 to 2 times cohesion, about where cohesion 1 sat at λ 2): moving bodies: share moving above 5% in at least 3 of 4 seeds
  at λ 4.
- Together: frozen, then moving bodies, then churn along the dial at each cohesion, with the moving band shifting to larger λ as cohesion grows.
