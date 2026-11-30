# C223 · Separation: findings

Run: `node run.js` (7 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration, as agreed with the owner. Nothing was changed after the run.

**Accepted crutches:** the pool's random wiring (some starting connectivity, so anything can be driven at all);
competition for the code written as "the 4 most driven cells win" rather than run as dynamics; one forming step per
experience; the experiences are random strings. **Arm 3's rule is a declared design choice**: a code cell's drive loses
one for every learned symbol of its that is refused. In arm 4, the code decides (C219's gate, a reference only).

## Setup in one paragraph

Six places of 12 symbols (C222's clean regime). A pool of 100 cells, each with fixed random wiring from about a fifth of
the symbol cells. An experience (six symbols held) gets a code of 4 pool cells: the 4 most driven win and bind to its
symbols. Drive is the wired symbols that are on, plus learned bonds to symbols that are on (arms 2 to 4). Pairs of
experiences sharing s of their six places (s from 0 to 5) were shown once each, one after the other, in a fresh pool:
500 pairs per s. Measured: the share of the 4 code cells the two assemblies share, against the share of places the
experiences share.

## Results

| Shared places (input overlap) | wiring only (baseline) | plain | strain felt by the cell | strain gate by the code |
|---|---|---|---|---|
| 0 of 6 (0%) | 9% | 9% | **0%** | 0% |
| 1 of 6 (17%) | 10% | 20% | **0%** | 0% |
| 2 of 6 (33%) | 16% | 38% | **3%** | 0% |
| 3 of 6 (50%) | 19% | **90% (62% merged)** | **13%** | 0% |
| 4 of 6 (67%) | 44% | 100% (all merged) | **82% (42% merged)** | 0% |
| 5 of 6 (83%) | 38% | 100% (all merged) | **100% (all merged)** | 0% |

("Merged" is the share of pairs whose codes are identical.)

## What it showed

**Random wiring alone already separates a little.** With no learning between the two, codes come out less alike than the
experiences: 50% of places shared gives 19% of code shared, 83% gives 38%. Picking the few most driven cells from a
large pool decorrelates by itself.

**Plain binding does the opposite: it pulls similar things together.** The first experience's learned bonds make its
cells the most driven for anything that shares a few of its symbols, so they win again. From half the places shared, the
second experience mostly gets the first's code (90%, merged in 62% of pairs), and from four of six, always. Overlap
comes out above the input's: completion, applied to forming, merges.

**When a cell feels its own strain, the substrate separates, beyond chance, up to a point, and then merges.** With a code
cell's drive lowered by each of its learned symbols that is refused, the first experience's cells are pushed out of the
running for anything that contradicts them:
- **below the baseline at low similarity**: 0% shared at 0 and 1 places, 3% at 2, 13% at 3, all lower than the 9 to 19%
  random wiring gives. The second experience is actively steered away from the first's cells. That is separation: the
  output less alike than chance would make it;
- **a sudden switch at high similarity**: at four of six shared, 82% (merged in 42%); at five of six, 100% merged. When
  an experience shares enough, the first assembly's support outweighs its strain, and it is recognised as the same
  thing.

The switch is set by the dynamics: a first-assembly cell's drive is roughly the shared symbols minus the refused ones
(s minus 6 − s), against the drive of fresh cells from wiring. Nothing in the code says "separate below 4".

**The code's gate separates at every level** (0% throughout), including five of six shared. That is by construction, and
shows what the felt version does differently: it **keeps** a boundary where near-identical experiences are treated as the
same.

## For the taxonomy

Separation came out as **a compound, not an element**: forming, competition among cells for the code, and strain acting
on the assembly's own cells. But that compound has a notable property. Completion and separation turn out to be two sides
of one balance: below a similarity threshold, strain outweighs support and the substrate separates (more than chance);
above it, support outweighs strain and it merges (recognition). **The threshold is like a category boundary, and the
dynamics set it.**

It also answers C219's open question in part: when a cell feels its own strain, the substrate itself does what C219's
code did, and better (it keeps "the same thing" together).

## Against the expectations

- Wiring only rises with s and stays below s/6: **right** (with a dip at 5 of 6, 38% against 44% at 4 of 6, likely
  noise).
- Plain merges from about 2 shared: **right in kind**, from 3 shared in practice (2 gives 38%, not a merge).
- Strain felt separates up to 4 and merges at 5: **close.** It separates up to 3, partly merges at 4 and fully at 5.
- Gate 0% throughout: **right**, by construction.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted, and one claim needs narrowing. With strain felt, codes at 3 of 6 shared places now come out at chance (21%, the same as wiring alone), so **separation beyond chance holds up to 2 shared places**, not 3. Plain binding now pulls together from 2 shared places (62%). The switch to merging at 4 and 5 (85%, 100%) stands.
