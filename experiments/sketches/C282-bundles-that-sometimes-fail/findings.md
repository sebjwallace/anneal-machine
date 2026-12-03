# C282 · Bundles that sometimes fail: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 10 tests); then `TEMP=0.2 node run.js` and
`TEMP=0.5 node run.js` (about 8 and 11 minutes, side by side), then `node band.js`. Deterministic. Design in
hypothesis.md, written before the run code was written, including the steps of p, the whole-module poke (and why), the
arithmetic and the band's definition (C281's, unchanged). Date: 2026-12-02. Backlog B-38. **Where it sits: exploratory.**
**Nothing was changed after the run, and no checks were added.** One reading below (spread against reach, per ignited
poke) was computed afterwards from `results-0.2.json`, which already held every avalanche; it uses no new run.

**Accepted crutches:** C281 Part 3's (the hierarchy, fully wired 4 × 4 modules, bundles of 6 needing 3, t 0.5, rivalry
within 4 at β 1, counting rules); bundle presence decided once per module and level; the whole-module poke; the steps of
p; two temperatures; three wirings × 32 pokes.

## In short

**Removing bundles at random opened a band: a stretch of the setting where a single lit module sets off avalanches of
every size, from nothing to hundreds of cells, spread smoothly across 6 to 8 doubling bins with no gaps. It ran from
p = 0.2 to 0.4 (5 of 11 steps), and it was the same stretch at both temperatures. With every bundle present, as in C281,
it was all or nothing; with too few, activity stayed home. In between, the structure of the web decides how far a
cascade can go, and it can go any distance.**

- **The band, by the definition set beforehand: 5 steps of p wide (0.4, 0.35, 0.3, 0.25, 0.2) at temperature 0.2, and the
  same 5 at 0.5.** C281 found none at any temperature. The control stayed dark at every setting, so the poke always
  mattered; what decided the band was the spread.
- **Above the band, all or nothing returns.** At p = 1 and 0.8 every poke ran to about 1,000 to 1,300 cells (C281's
  spaced pattern, about 49 to 54 modules lit); at 0.6 and 0.5, most did, with a few fizzles and a gap between.
- **Below it, activity stays home.** At 0.1, 82% of pokes lit nothing beyond their module (largest 55 cells); at 0, none.
- **Temperature barely moved anything between 0.2 and 0.5**: means within about 20% of each other at every p, the same
  band. The setting that placed the substrate in or out of the band was structural.

## Results (96 avalanches per setting; size = cells on 3+ sweeps in a row, not the poked 16)

| p | fizzled (0.2) | mean (0.2 / 0.5) | largest (0.2) | modules lit at the end (0.2) | reachable through bundles | in band |
|---|---|---|---|---|---|---|
| 1 | 0% | 1,185 / 1,260 | 1,326 | 53.2 | 255 | |
| 0.8 | 0% | 1,070 / 1,165 | 1,225 | 49.2 | 255 | |
| 0.6 | 7% | 828 / 899 | 1,093 | 39.6 | 225 | |
| 0.5 | 9% | 661 / 742 | 1,028 | 32.4 | 203 | |
| **0.4** | 22% | 345 / 392 | 852 | 18.3 | 140 | **both** |
| **0.35** | 26% | 198 / 234 | 675 | 11.1 | 96 | **both** |
| **0.3** | 31% | 130 / 144 | 564 | 7.9 | 53 | **both** |
| **0.25** | 41% | 62 / 63 | 416 | 4.4 | 11 | **both** |
| **0.2** | 53% | 27 / 27 | 171 | 2.5 | 2.8 | **both** |
| 0.1 | 82% | 5 / 5 | 55 | 1.2 | 0.5 | |
| 0 | 100% | 0 / 0 | 0 | 1.0 | 0 | |

**Sizes in doubling bins at 0.2** (0, then 1+, 2+, …, 1,024+; counts of 96):

| p | 0 | 4+ | 8+ | 16+ | 32+ | 64+ | 128+ | 256+ | 512+ | 1,024+ |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | | | | | | | | | 96 |
| 0.6 | 7 | | | 1 | 1 | | | | 77 | 10 |
| 0.4 | 19 | 1 | 1 | 7 | 2 | 5 | 6 | 21 | 34 | |
| 0.35 | 23 | 1 | 1 | 10 | 3 | 14 | 12 | 21 | 11 | |
| 0.3 | 27 | 2 | 1 | 12 | 7 | 15 | 9 | 22 | 1 | |
| 0.25 | 34 | 3 | 2 | 11 | 12 | 16 | 15 | 3 | | |
| 0.2 | 44 | 4 | 3 | 13 | 15 | 13 | 4 | | | |
| 0.1 | 69 | 7 | 3 | 12 | 5 | | | | | |

**Spread against reach** (computed afterwards from the saved avalanches, temperature 0.2): among pokes that lit anything
beyond their module, the modules lit at the end as a share of those reachable through bundles was about 0.2 from p = 1
down to 0.4, then rose: 0.27 at 0.35, 0.40 at 0.3, 0.59 at 0.25, 0.81 at 0.2.

## Reading it

**Where the band comes from.** Each module sends on average 4p bundles. From the wiring alone, how far a lit module can
reach falls steeply as p drops: all 255 others at 0.8, 140 at 0.4, 11 at 0.25, under 3 at 0.2. That's the familiar
switch of a random web, from one connected whole to scattered small clusters, around the point where each module sends
about one bundle onward. Near the switch, reachable clusters come in every size, and so do the avalanches. The
substrate's activity followed the structure it was given.

**What rivalry did to it: it stretched the band.** The activity reached far less than the wiring allowed: about a fifth
of the reachable modules when the web was well connected, because lit modules hold their neighbours off (the spaced
pattern caps how many can be lit at once). As the web thinned, rivalry mattered less (most of a small cluster could
light), so the activity fell off more gently than the reach did. The structural switch alone would sit around 0.25 to
0.3; with rivalry, broad spreads ran from 0.2 up to 0.4. Rivalry turned a narrow structural switch into a wider band.

**Why temperature didn't matter here.** Relay along a present bundle is near certain at both temperatures, and noise
couldn't light anything in this range. What varies is which routes exist, fixed in the wiring. That's the sense in
which this band is held by structure: the substrate sits in it because of how it's wired, not because a setting of its
activity was tuned.

**The honest limits of "band".** The sizes are broad and smooth, but not a clean power law: they cluster in the middle
bins and fall off at both ends, and the fizzled share (pokes whose module sends no bundle that relays) is a separate
spike at zero. The band's mark set beforehand (6+ bins, no gap) was met; whether this is a true edge in the physicist's
sense would need larger sheets and finer steps.

## What it means (observations for the table)

- **Making some routes between modules absent turns all-or-nothing relay into avalanches of every size, over a range of
  the setting (p 0.2 to 0.4 here)**: C281's narrow-to-nothing became a band 5 steps wide.
- **The band is held by structure, not tuned through activity**: the same stretch at two temperatures, with no
  regulation; a second route to the balance, beside self-balancing.
- **Rivalry stretches the band**: it caps how much a well-connected web can light, so spread falls off more gently than
  reach as routes thin.
- **Activity follows the reachable structure**: what the wiring can reach sets the ceiling, and rivalry sets how much of
  it lights.

## Noted, not pursued

Larger sheets and finer steps of p, to see whether the band's width holds and how its sizes are shaped; the same with
rivalry varied (does stronger rivalry stretch it further?); whether the band survives higher temperatures where noise
starts to ignite modules; and memories (assemblies) laid on a substrate sitting in this band.
