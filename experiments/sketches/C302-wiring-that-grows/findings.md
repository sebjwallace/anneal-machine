# C302 · Wiring that grows link by link: findings

Run: `node lab/test-gated.js` (9 tests) first; then `ARM=r8|r16|r32|r16-noprune|r16-world node run.js` (about 2.5 minutes each).
Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-53. **Where it sits:
exploratory. Nothing was changed after the run. One check added afterwards, reading saved results only (disclosed):
`check-partners.js`, links between partners' modules in the world arm. The pictures: `wiring-*.svg` and `wiring-all.png`.**

## In short

**Links gathered into bundles by themselves, and selection is what did it. Single links grew towards activity and were pruned when
unanswered; nothing grouped them by source. Yet at reach 8 the surviving gates were 87% one module's links, with 2,047 working
bundles (3 or more links from one module), though only 57% of links had joined a gate's main module when they grew. Without
pruning, gates filled with a mix (purity 0.39). Bundling fell as reach grew (purity 0.87, 0.74, 0.60 at reach 8, 16, 32), because
far reach offers sources from all over. The tracts that formed were almost always two-way (446 of 464 at reach 8): pairs of
modules wired back and forth, little loops. The wiring looked organised at short reach, a circuit-like web of local chains,
triangles and loops, and like a mesh at long reach or without pruning. Given a world of pairs, the wiring took the world's shape
instead: links between partners' modules 90 times as dense as between unrelated ones. What didn't come: the dynamics in the band.
On this regulated substrate, cells light by themselves within the test's 33 sweeps whether poked or not, so a poke made no
difference in any arm, and the band as defined beforehand was never met.**

| arm | links (of 49,152 slots) | mean length (cells) | purity at the end / same module at growth | working bundles | source modules per module: mean, CV, largest | tracts (6+ links), both ways | compressed (got / random / lattice) |
|---|---|---|---|---|---|---|---|
| reach 8 | 16,089 | 6.9 | **0.87** / 0.57 | **2,047** | 2.5, 0.47, 6 | 464, **446** | 818 / 960 / 152 |
| reach 16 | 17,863 | 11.2 | 0.74 / 0.30 | 1,176 | 4.8, 0.46, 11 | 782, 690 | 1,382 / 1,559 / 210 |
| reach 32 | 18,260 | 20.4 | 0.60 / 0.10 | 177 | 13.0, 0.40, 25 | 1,339, 840 | 2,422 / 3,078 / 396 |
| reach 16, no pruning | 47,374 | 11.3 | **0.39** / 0.14 | 2,427 | 23.2, 0.31, 49 | 2,004, 1,668 | 3,062 / 4,308 / 578 |
| reach 16, a world | **6,946** | 12.0 | **0.91** / 0.41 | 454 | 3.8, **0.51, 17** | 267, 196 | 1,233 / 1,294 / 188 |

Pokes (64, against 64 unpoked controls on the same cleared copy, 33 sweeps): reach 8, mean 136 cells beyond the poked module
against 121 for the control; reach 16, 78 against 83; reach 32, 471 against 455; no pruning, 57 against 31; world, 54 against 53.
Sizes occupied 2 to 4 doubling bins; never the 6 the band needs.

World arm, links between modules by class of thing pair (the check): partners 1.83 per module pair, same thing 4.95, unrelated 0.020
(the no-input arm at the same reach: 0.39, 0.11, 0.27).

- **Selection makes bundles.** Purity at the end was far above the share of links that joined a gate's main module as they grew
  (0.87 against 0.57; 0.74 against 0.30; 0.60 against 0.10), and without pruning it stayed low. Scattered links fire alone, their
  cell doesn't follow, and they are cut; links from one module fire together, open the gate, and are answered.
- **Reach sets the look.** At reach 8 each module listens to 2.5 others on average (6 at most): a sparse web of local tracts. At 32,
  13 on average (25 at most): a mesh of long, thinner connections. At 16, between.
- **Loops everywhere.** Most tracts were reciprocal (96% at reach 8, 88% at 16, 63% at 32): co-activity links both ways at once.
- **Still growing.** Without input, links were still rising at the end in every pruned arm (reach 16: 13,426 at 40,000 sweeps,
  15,243 at 45,000, 17,863 at 50,000). The world arm settled early (about 6,000 to 7,000 links from 15,000 sweeps), with its offsets
  higher (2.5 against about 0.5): showing things raised activity above the target, the regulator pushed back, and less spontaneous
  activity was left to grow on.
- **Compressibility** of the yes/no module wiring sat between the lattice and random, closer to random (the grown wiring was 71% to
  95% of random's size); a weak measure here (see disclosures).

## Reading it

**Bundles came from use, not design.** This is the first time the project's key structural element was grown rather than given.
The reason is the same one that made bundles matter in C281: a gate opens only when several of its sources are on at once, which
happens reliably only when they share a module. So the pruning rule, which keeps what is answered, keeps bundles and cuts scattered
links. Function selected the form.

**What it looks like.** At short reach the picture has the quality the owner described: not a uniform mesh, not noise, but chains,
triangles and loops of local tracts with gaps between, irregular but plainly organised. Longer reach washes that out into a mesh.
Without pruning, everything connects to everything nearby. The world arm looks different again: sparser, with long tracts joining
the scattered modules of partner things, the world's structure drawn into the wiring.

**Why the band wasn't met.** The poke test came from C282, a substrate without self-balancing. Here every cell's offset is regulated,
and from a cleared sheet with offsets as they stand, cells ignite by themselves within the test whether poked or not (controls lit
31 to 455 cells). So the test can't tell a poke's spread from the substrate's own ignition: it measured the substrate's restlessness
more than its relay. That is a weakness in the design, not a finding that the wiring is outside the band. A fair test needs the
spontaneous ignition held back (offsets read when the substrate is quiet, or the test run during activity rather than from a cleared
sheet).

## What it means (observations for the table)

- **Bundled wiring can emerge from single links**: growth towards activity plus pruning of the unanswered gathers links by source
  (purity 0.87 against 0.57 at growth; 0.39 without pruning).
- **Reach shapes the form**: short reach gives a sparse, organised web of local tracts and loops; long reach a mesh.
- **Co-activity wiring is reciprocal**: most tracts run both ways.
- **A world writes its structure into grown wiring**: partners' modules 90 times as densely linked as unrelated ones; without a world,
  wiring follows distance.
- **The dynamics test failed as designed**: on a regulated substrate, a poke from a cleared sheet can't be told from self-ignition.

## Noted, not pursued

A fair band test (pokes into a quiet or running substrate); longer runs until no-input wiring settles; the reach between 8 and 16;
measures of form that respect space (motifs, loops, how tracts chain); repeated circuits (are the triangles and loops the same few
shapes?); energy in place of the target (B-54); cells that move or sort (morphology); more seeds.
