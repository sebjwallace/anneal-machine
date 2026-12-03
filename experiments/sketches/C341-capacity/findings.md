# C341 · Capacity: findings

Run: `V=inf|1|2|3|4 node run.js` (20 to 60 seconds each; deterministic; states to `/tmp/c341-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code. Date: 2026-12-03. Backlog B-79.
**Where it sits: exploratory.** Nothing changed after the run.

## In short

**Capacity ended the blobs, but traded them for a tangle.** With unlimited capacity, the cohesive tables crushed particles into dense, many-layered blobs (17 to 42 close neighbours each; 85% to 99% of particles
buried inside). Limiting each particle to 1 to 4 bonds removed every blob: close neighbours fell to 4 to 7, and every particle was in use. But what formed instead was a loose, space-filling structure: scattered
pairs at capacity 1, meandering chains and loops at 2, a gel-like branching network at 3 and 4, with a few denser patches in one seed. None of the capacity worlds settled within 3,000 steps: bonds keep breaking
and re-forming. My blob reading turned out to be muddied by crowding: 800 particles in this box give every particle a few close neighbours whatever the structure, so even the open networks score about half.

## Numbers (seeds 1 · 2 · 3 · 4)

| capacity | close neighbours (within 0.045) | "blob share" (5+ close) | bonds per particle | largest cluster (of 800) | settled |
|---|---|---|---|---|---|
| unlimited | 17 · 39 · 21 · 42 | 0.85 · 0.97 · 0.99 · 0.98 | – | 184 · 99 · 86 · 76 | 3 of 4 |
| 1 | 6.6 · 4.4 · 4.9 · 4.5 | 0.55 · 0.46 · 0.57 · 0.54 | 0.85 to 0.94 | 225 · 800 · 800 · 800 | 0 |
| 2 | 6.6 · 4.4 · 5.0 · 4.6 | 0.56 · 0.48 · 0.59 · 0.52 | 1.71 to 1.93 | 579 · 800 · 800 · 800 | 0 |
| 3 | 6.6 · 4.6 · 5.2 · 4.8 | 0.58 · 0.54 · 0.61 · 0.59 | 2.54 to 2.89 | 272 · 797 · 795 · 799 | 0 |
| 4 | 6.5 · 4.8 · 5.3 · 4.9 | 0.57 · 0.60 · 0.65 · 0.63 | 3.32 to 3.80 | 399 · 800 · 782 · 798 | 0 |

Full: `out-v*.txt`.

## Against the predictions

- **Blob share under 10% at capacity 1 to 3, over 40% unlimited**: unlimited held (85% to 99%); capacity **failed as measured** (46% to 61%), though the pictures show no blobs: the reading counts crowding.
- **Capacity 2 chains and rings; 3 branched networks**: held by eye.
- **Coordination within 1 of capacity**: **failed** (4.4 to 6.6, set by crowding not bonds; bonds per particle did track capacity: 0.9, 1.8, 2.7, 3.6).

## What the pictures show

`sheet.png` (rows: unlimited, 1, 2, 3, 4; columns seeds; bonds as grey lines); `large-v2-s1.png`, `large-v3-s1.png`. Unlimited: compact layered blobs and chains of blobs. With capacity: a field of pairs, then chains
and loops, then a mesh filling the space; seed 1 keeps patches of its blue and green kinds where they bond among themselves.

## What it means

Capacity is the right lever against waste: no particle is buried, every one holds a few partners. But on its own it gives no shape: the network fills whatever space there is, like a gel, and keeps rearranging. The
blobs were a strong, wasteful kind of order; capacity removes the waste and the order with it. Combining it with range (spacing, C337 to C340) or with a lower density might give structures that are both open and
shaped: chains and rings that also keep their distance.
