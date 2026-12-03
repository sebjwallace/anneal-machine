# C317 · Settling and chasing: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-69, the first test of the theory note
[settling and chasing](../../../docs/theories/settling-and-chasing.md), from the owner's idea of kinds of cell attracting and repelling each other.
**Where it sits: exploratory.**

## The question

Cells of a few kinds sit on a sheet with some empty space. Each kind has its own liking or dislike for each other kind. A cell moves (into an empty
neighbouring spot, or by swapping with a neighbour that also agrees) only if the move makes it more comfortable by its own preferences. When the
preferences are **mutual** (A likes B exactly as much as B likes A), does the sheet sort and come to rest? When a **lopsided** part is added on top,
does it keep moving, and do structures persist while they move (travel, chase), or does it just churn?

## The model

- Sheet 96 × 96, **wrapped round** (a torus: no edges, so no edge effects; disclosed as a simplification).
- Three kinds of cell plus empty. 30% empty; the rest split equally at random (about 2,150 cells of each kind).
- Preferences M[a][b]: how much a cell of kind a likes having a b next to it. Nobody has feelings about empty (0).
  **M = S + λ·A**: S symmetric, every entry (diagonal included) drawn from −1 to 1; A lopsided (antisymmetric: A[a][b] = −A[b][a], diagonal 0), off-diagonal
  entries drawn from −1 to 1. Both drawn per seed. **λ is the dial**: the same S in every arm of a seed, only the lopsided part grows.
- A cell's comfort: the sum of M[its kind][neighbour's kind] over its 8 neighbours.
- One step: pick a site at random. If empty, nothing. Otherwise pick one of its 4 neighbours at random.
  - Neighbour empty: the cell moves if it gains comfort (Δ = comfort there, with its old spot now empty, minus comfort here), accepted with chance
    1 / (1 + e^(−Δ/T)).
  - Neighbour occupied: they swap only if **both** agree, each by its own preference: chance σ(Δa/T) × σ(Δb/T).
- A sweep = 9,216 steps (one try per site on average). 3,000 sweeps.
- **T**, the noise, is mapped, not tuned: T 0.2 (nearly greedy) and T 0.6.
- **λ** mapped: 0, 0.5, 1, 2. Seeds 1 to 6. 2 × 4 × 6 = 48 runs.

## Why the mutual arm must settle (arithmetic, checked by hand)

With S symmetric, the total E = −(sum over touching pairs of M[a][b]) is a shared downhill. A cell moving into empty space changes E by exactly −Δ
(its lost and gained contacts are the only ones that change, empty contributes nothing). Two neighbours swapping: their contact with each other is kept, every
other contact that changes involves one of them, so the change in E is −(Δa + Δb). Acceptance: σ(x)/σ(−x) = e^x, so forward over reverse is e^((Δa+Δb)/T) =
e^(−ΔE/T). That is detailed balance with energy E: **at λ 0 this is an equilibrium system for any T**. It can jitter, but no current flows on average and
nothing travels. At T 0 it would stop completely. With λ > 0, Δa no longer matches anyone else's change, and no E exists in general.

## The scale of the numbers

- Each comfort is a sum over 8 neighbours, about 5.6 of them occupied, of entries with spread about 0.58 (uniform −1 to 1): spread about 1.4. A move's Δ has
  spread around 2. T 0.2 makes moves nearly greedy (a loss of 0.5 is taken about 1 time in 13); T 0.6 lets about 1 in 2.3 such losses through.
- Coupling of about 0.5 over 8 neighbours puts the point where sorting melts at roughly T 1 to 2 (a Potts-like guess), so both T values sit on the sorting side.
- At λ 2 the lopsided part (spread about 1.15) outweighs the mutual one: preferences mostly disagree in sign across a pair.
- Random mixing: among occupied–occupied contacts, about 1/3 same kind.
- Cost: 9,216 × 3,000 steps × about 30 neighbour lookups ≈ 830 million per run; about 3 seconds in node; 48 runs in about 3 minutes.

## Readings (late window: sweeps 2,000 to 3,000)

1. **Move rate**: moves made per cell per sweep (late), with the first 100 sweeps for comparison.
2. **Sorting**: same-kind share of occupied–occupied contacts (1/3 is random).
3. **Persistence**: correlation of the coarse-grained picture (4 × 4 blocks, each kind's count, 24 × 24 blocks) between sweep t and t + 100, averaged over the late
   window. 1 = unchanged; 0 = unrelated.
4. **Drift**: for the same pairs, the wrapped shift (in blocks) that best lines up t + 100 with t, and how much better it lines up there than at no shift. Travelling
   structure = best shift not zero **and** the gain at least 0.1, in most late pairs. Speed in cells per sweep.
5. **Films**: one seed (seed 1, chosen now), all four λ side by side, T 0.2, a frame every 20 sweeps. Final pictures of every seed.

## Predictions

- **λ 0** (both T): sorting > 0.6; late persistence > 0.9; late move rate far below the early rate (at T 0.2, below 0.01); drift: no travelling seed.
- **λ 2**: late move rate stays up (> 0.05 at T 0.2); persistence < 0.6 in most seeds; travelling structure in at least 2 of 6 seeds.
- **The dial**: persistence falls and move rate rises with λ, seed by seed, in most seeds.
- **Not every lopsided matrix chases**: some seeds at λ 2 will freeze or churn. I expect the chasing seeds to be the ones whose lopsided part goes round in a cycle
  (A chases B chases C chases A), and will check that after the run (flagged as post hoc).

## What would count against the theory note

Lopsided arms that settle (persistence > 0.9) in most seeds: the swap rule or the lattice would be supplying a downhill of its own. Or lopsided arms that never
settle but show no structure (sorting near 1/3, persistence near 0): motion without form.

## Loops

Fixed sweep counts; no loop without a limit.

---

## Part 2 · who follows whom (added after the first run, before this reading was computed; disclosed)

The first run's drift reading looks for the whole picture sliding one way, and found almost none. Looking at the pictures, structures in the lopsided arms
rearrange locally rather than sliding as a whole, so a global shift can't see them. A reading that can, computed from the frames already saved (no re-run):

**Following.** For each pair of kinds a, b: over the late window (frames every 20 sweeps, 2,000 to 3,000), using the same 4 × 4 blocks,
F(a→b) = corr(b's blocks at t, a's blocks at t + 20) − corr(a's blocks at t, b's blocks at t + 20). Positive means a turns up where b was: **a follows b**.
For a mutual system, the film run backwards is statistically the same as forwards (detailed balance), so F must be zero up to noise at λ 0; the λ 0 arms give
the noise scale.

**Prediction from the matrix.** a likes b more than b likes a exactly when A[a][b] > 0 (M[a][b] − M[b][a] = 2λ A[a][b]). So the theory predicts **a follows b
when A[a][b] > 0**: the sign of F(a→b) should match the sign of A[a][b] in the lopsided arms, for pairs where F stands clear of the λ 0 noise. Chance would
match half. Also: |F| grows with λ.
