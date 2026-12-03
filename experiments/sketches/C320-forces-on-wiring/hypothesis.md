# C320 · Forces on wiring: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-71, the first test of the note
[forces on wiring](../../../docs/theories/forces-on-wiring.md), the owner's choice after the particle tangent (C319). **Where it sits: exploratory.**

## The question

Cells sit still on a sheet; only their wiring moves. Give cells types, give each pair of types a pull felt over a distance profile with a preferred distance,
limit each cell's connections and each target's room (frustration), and add a cooperation term from the wiring itself (closing loops, sharing targets). Does the
connectome take on organised structure that wiring grown by a length cost alone doesn't have: modules with a typed composition **repeated across the sheet** (a
microcircuit), modules of modules, and does it settle when the table is mutual and keep rewiring when it is lopsided?

## The model

- Sheet 48 × 48 (2,304 cells), **wrapped** (no edges). Four types, assigned at random in equal shares.
- Each cell has **k = 6** outgoing connections (no self, no duplicates), each to a cell within **radius R = 6**. Start: 6 targets drawn at random within the radius.
- A cell's **comfort** is the sum over its own outgoing connections i → j of:
  - **typed pull**: P[type i][type j] × tri(r/R), with tri peaking at 1 at r/R = 0.6 (3.6 cells: the preferred distance) and falling linearly to 0 at 0.2 and 1.0;
  - **wire cost**: −ℓ × r/R;
  - **crowding**: −κ × max(0, in(j) − 6), where in(j) counts j's incoming connections (i's included): targets have room for about 6;
  - **cooperation**: c × ([j → i] + |out(i) ∩ out(j)|): a connection is more comfortable where it is returned, and where the target wires to the same cells.
- One proposal: pick a connection i → j at random; propose a new target j′ drawn at random within radius R (not i, not already a target). Accept with chance
  1 / (1 + e^(−Δ/T)), Δ = i's comfort after minus before. **Only i's comfort counts**: wiring is lopsided by nature (the target doesn't consent).
- A sweep = 13,824 proposals (one per connection). 200 sweeps. T 0.1. ℓ 0.2, κ 0.5 (both fixed, my choice).

## Arms (mapped, 3 seeds each)

| arm | table P | ℓ | c |
|---|---|---|---|
| **length** (the energy-like control) | 0 | 1.0 | 0 |
| **cooperation only** | 0 | 0.2 | 0.5 |
| **table** | mutual | 0.2 | 0 |
| **table + coop 0.25 / 0.5 / 1** | mutual | 0.2 | 0.25, 0.5, 1 |
| **lopsided + coop 0.5** | lopsided | 0.2 | 0.5 |

Mutual P: symmetric, entries −1 to 1; lopsided: every entry independent, −1 to 1; drawn per seed (the same draw's upper triangle in both).

## Arithmetic

- About 113 cells lie within radius 6; a quarter of each type, about 28. A cell has plenty of candidates of each type at its preferred distance (the ring
  from 1.2 to 6 cells holds about 108), so the table can be met unless crowding or cooperation pull the other way: the frustration is between the table, the
  room at targets and the pull to close loops.
- Cooperation's scale: a returned connection is worth c; each shared target c. At c 0.5, two shared targets equal a full positive pull. At c 1 cooperation
  should dominate the table.
- Crowding: mean in-degree is 6 (connections = 6 per cell), so crowding acts only where targets are popular, which a positive table makes certain: a
  type everyone likes runs out of room.
- Cost per proposal: comfort of one cell before and after, 6 connections × (6 + 36) lookups, about 500 operations; 13,824 × 200 × 500 ≈ 1.4 × 10⁹: around
  10 to 20 seconds a run. 21 runs on 2 processes in about 4 minutes.

## Readings (final wiring, and sweeps 150 against 200)

1. **Settling**: accepted moves per connection per sweep, late; **edge persistence**: share of sweep 150's connections still present at 200.
2. **Realised table**: share of connections from type a going to type b, against P.
3. **Reciprocity**: share of connections returned.
4. **Modules**: Louvain communities of the undirected wiring (fixed seed): modularity Q, count, median size, and spatial radius (mean distance of members to
   their centroid). Q is high for any short-range wiring, so it is reported, not relied on.
5. **Typed composition and repetition** (communities of at least 10): **specificity** = mean L1 distance of a community's type shares from the sheet's; **repetition**
   = mean pairwise cosine of the communities' share vectors after subtracting the sheet's shares. Repetition near 0: compositions random; well above 0: the
   same non-uniform composition repeated (a microcircuit); below 0: alternating kinds. Baseline: the same readings for random spatial partitions of the same sizes
   are given by the length arm.
6. **Hierarchy**: Louvain's levels (communities of communities): number of levels and modularity at each.
7. Pictures: wiring drawn on the sheet; cells coloured by community; the connection matrix ordered by community (blocks).

## Predictions

- **Length**: short connections to nearest cells; reciprocity high; communities compact spatial patches; specificity small (sampling noise only); repetition near 0.
- **Table**: the realised table follows P (positive pairs over-represented, negative avoided), connections at the preferred distance; specificity above length's;
  repetition modest.
- **Cooperation only**: tighter modules (reciprocity and shared targets up), untyped (specificity like length).
- **Table + cooperation**: specificity **and** repetition above both table and cooperation alone: **repetition above 0.3 in at least 2 of 3 seeds at c 0.5**: a
  repeated typed microcircuit. More hierarchy levels than length.
- **Lopsided + cooperation**: keeps rewiring: late acceptance at least 2× and persistence lower than table + coop 0.5.
- Mutual arms settle: late acceptance under 1% of connections per sweep.

## What would count against the note

Table + cooperation looking like the table alone with tighter patches (no repeated composition): the forces would only reflect the random placement of types.

## Loops

Fixed sweep counts; Louvain from networkx (bounded by its own convergence).

---

## Part 2 · seeing the wiring in its own space (readings added after the run, disclosed)

After the run, the readings showed no repeated typed composition anywhere, and the wiring drawn on the sheet was an unreadable tangle. The note itself says the
substrate's space is its wiring, so the fair picture is the connectome in its own geometry: a force layout of the graph (`layout.py`), nodes coloured by type. That
showed a clear difference between arms, which I then measured (`beads.py`): the graph of communities, and how many neighbouring communities each has (chains have
2, branch points 3 or more, dead ends 1), with the share of connections that stay inside communities. No prediction was written for these; they describe what was
seen.
