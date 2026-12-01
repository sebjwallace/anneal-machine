# C241 · Sparsity and load at scale: findings

Run: `node run.js` (about a minute); `node lab/test.js` first, eight tests. Deterministic. Design and expectations in
hypothesis.md, written before any code was run. Date: 2026-12-01.

**One check added after the first run (disclosed):** false recall came out far higher than expected. Looking at single
trials showed whole items completing at the free places (all their cells, not flickers) from a cue that shared only
**one** symbol with them. The check runs false recall at two cooler temperatures and counts how many cue symbols each
completed item shares. The main table is unchanged from the first run (`out-first-run.txt`). The check's first column
repeats the main measure on a separate random stream, so it differs from the main table by a few points.

**Accepted crutches:** items formed by C239's rule; random items; θ, T and exclusion by hand; the own-cells page (the
code knows the cued item's cells), as in C240.

## In short

- **The flood is gone, and strain never vanished.** C222's densest setting blurred every place and made no strain on a
  misfit (CLM-80). Here, in every one of 16 settings, the densest included, a misfit strained the item's own cells at the
  changed place (100%), and activity rose gradually (2% of cells to 29%), never filling every place.
- **Crowding follows full columns, not density as such.** Completion from half an item stays clean until symbols are
  shared by more items than their columns can give cells to, then falls, with wrong items winning. How fast it falls
  tracks reuse.
- **New, and not expected: a gap fills from a single shared symbol, through noise.** With half the places left empty, an
  item sharing just one of the written symbols often completes into them. C222 saw no false recall at all with 6 or more symbols. Cooling
  the substrate to half the temperature cuts it from 44 to 97% down to 2 to 31%. With many cells per item, the same
  temperature gives noise many more chances: **at scale, the same temperature acts warmer.**

## Results (100 trials per measure; whole-column page unless stated)

| Symbols | Items | Reuse | Completion: clean / blurred / another item | Activity | Own cells: clean | False recall | Misfit: strain located · total |
|---|---|---|---|---|---|---|---|
| 24 | 5 | 0% | 100% / 0 / 0 | 2% | 100% | 39% | 100% · 1.4 |
| 24 | 80 | 0% | 97% / 0 / 3% | 2% | 100% | 100% | 100% · 9.2 |
| 24 | 320 | 8% | 90% / 1% / 9% | 2% | 100% | 100% | 100% · 32.6 |
| 12 | 20 | 0% | 94% / 1% / 5% | 4% | 100% | 100% | 100% · 8.6 |
| 12 | 80 | 9% | 88% / 3% / 9% | 5% | 91% | 100% | 100% · 27.1 |
| 12 | 320 | 76% | **33% / 17% / 50%** | 5% | 82% | 100% | 100% · 148 |
| 6 | 20 | 0% | 84% / 5% / 11% | 9% | 100% | 100% | 100% · 18.6 |
| 6 | 80 | 25% | **40% / 8% / 52%** | 10% | 82% | 100% | 100% · 76 |
| 6 | 320 | 100% | 4% / 8% / 88% | 15% | 40% | 100% | 100% · 297 |
| 3 | 5 | 0% | 85% / 4% / 11% | 18% | 100% | 99% | 100% · 10.1 |
| 3 | 20 | 56% | 18% / 33% / 49% | 20% | 37% | 100% | 100% · 36.6 |
| 3 | 80 | 96% | 7% / 27% / 66% | 24% | 28% | 100% | **100% · 77** |
| 3 | 320 | 100% | 6% / 0 / 94% | 29% | 36% | – | 100% · 136 |

(Selected rows; all 16 in `out.txt`. No completion ever ended with an empty place. At 3 symbols and 320 items every
combination of three symbols belongs to some item, so false recall can't be asked.)

C222 at its flood (3 symbols, 80 items): every place blurred, false recall 100%, **no strain at the misfit**. Here, at
the same setting: 27% blurred, 66% another item, and the misfit strained in every trial.

## No flood, strain always felt

On C222's substrate, one cell stood for a symbol in every item, so at high load every symbol cell had support from dozens
of items and every place filled: nothing was refused, so nothing strained. On the larger substrate an item's support
reaches only its own cells, and the item held on the page holds each place with its own cells. A misfit still calls the
item's own cell at the changed place and is refused there, at any load. Total strain grows with load (more items call
at the changed place), which is the opposite of C222: **here, the busier the substrate, the more strain a misfit makes.**
Activity spreads, but slowly: 29% of cells on at the very densest setting.

## Crowding follows full columns

Completion stays clean while columns have room (90 to 100% with 24 symbols up to 320 items, 94% with 12 symbols and 20
items) and drops as cells have to be reused: 88% at 9% reuse, 33% at 76%, 7% at 96%. The losses are mostly wrong items,
not blurs: rivals sharing two of the three written symbols win their places outright (C240). The own-cells page holds up
better where reuse is low (100%, 91%, 82%) and fails the same way once reuse is high (28 to 40%). So the regimes are
still there, clean and crowded, but **the change is gradual, set by how full the columns are**, not a sudden switch into
a flood.

## False recall: a gap filled by noise

Expected: little false recall, because an item sharing only one of three written symbols gets 1 s of support at the free
places, below θ = 1.5 s. Seen: 39% even at the sparsest setting, 100% at most. The check shows what happens. At the
usual temperature, the items that complete share one written symbol in most cases (26 of 33, 75 of 85, 56 of 64, 65 of
94 completions), not two. One of an item's free cells comes on by noise now and then; with two or three of them on
together, the item's other free cells cross θ and it completes. The free places are empty, a gap rather than a
contradiction, so nothing refuses it (C224: a gap completes).

Cooler, it nearly stops: at half the temperature, 2% to 31%; at a quarter, 0% to 33% (what remains is mostly items sharing
two symbols, which complete without noise). On C222's substrate an item had one assembly cell, which needed three of its six
symbols on; here each item has twelve free cells, any of which noise can push, and a few together are enough. **At scale, the same temperature is
effectively warmer**, and temperature (CON-2's hand-set noise) would have to be set with the substrate's size in mind,
or come from somewhere else.

## What it means

- **CLM-79 and CLM-80 need narrowing.** The regimes are real (clean, then crowded), but the flood, the sudden change and
  "a dense substrate can't feel heat" were properties of one cell per symbol. On this substrate a misfit is always felt,
  and more strongly the busier it is.
- **Crowding is a question of room, not density.** What matters is whether the columns can give every item its own
  cells. That ties C238's cell cost and C239's forming together: run out of room and the substrate crowds.
- **Noise at scale is a new condition to watch.** The annealing balance (a little noise helps, too much melts) still
  holds, but where the balance sits moves with size. A large substrate needs to be cooler, or its noise needs another
  source than a fixed temperature.

## What was given by hand (how much to trust it)

Forming (C239's rule); random items; θ, T and exclusion; the 40-sweep hold; the whole-column page for the four measures
(as C222). False recall counts anything completing at the free places, as designed; the check confirmed these were whole
items, not stray cells.

## Open

- Temperature against size, directly: how the false-recall rate scales with cells per item at a fixed temperature.
- Stickiness is next, the last item on the re-check list.
