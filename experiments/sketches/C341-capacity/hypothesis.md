# C341 · Capacity: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-79. **Where it sits: exploratory.**

## Question

The owner's concern: particles clump into dense blobs, wasting most of them inside. Give each particle a **capacity**: a limited number of partners it can be pulled by at once. Do blobs give way to pairs,
chains, rings and networks?

## Design

C337's single particles and force (universal push inside 0.03; each pair's pull or push to its range; one range 0.1 here), 800 particles, 4 kinds, wrapped box, random mutual tables with entries −1 to 1 **plus 0.3**
(so most pairs attract, the clumping case). **Attraction acts only through bonds**:
- each particle has **v** bond slots;
- two particles of an attracting pair (a > 0) form a bond when within 0.05 of each other and both have a free slot (each step, closest candidates first);
- a bond pulls with that pair's attraction profile; it breaks if the two get farther apart than the range (0.1);
- pushes (a < 0) and the universal short-range push act on everyone, bonded or not.
**Mapped**: v 1, 2, 3, 4, and **unlimited** (every attracting pair pulls, as in C337: the control). Seeds 1 to 4. 20 runs, cap 3,000 steps.

## Arithmetic

- With unlimited capacity, a particle in a blob is pulled by every neighbour (about 6 at close packing, more when squeezed): blobs are dense, and most particles are inside, touching only their own kind.
- With v 1, particles pair up (dimers); with v 2, chains and rings (each particle holding two); with v 3, branched networks (honeycomb-like); with v 4, square-like nets or small dense clusters.
- Bonds form only on contact (0.05), so structure grows by meeting; ranges and pushes still shape it.
- Cost: bonds add a small per-step bookkeeping; a run about 10 to 20 seconds.

## Readings

1. **Blob share**: share of particles with 5 or more other particles within 0.045 (inside a dense blob).
2. **Coordination**: mean number of particles within 0.045.
3. Bonds per particle (used slots), and the share of particles in clusters of at least 5; largest cluster.
4. Settling; pictures with bonds drawn.

## Predictions

- Blob share falls with lower capacity: under 10% at v 1 to 3 against over 40% unlimited, in at least 3 of 4 seeds.
- v 2: chains and rings; v 3: branched networks (by eye).
- Mean coordination close to v for v 1 to 3 (within 1).
