# C309 · Clock and wavefront: findings

Run: `node run.js` (about 4 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-60.
**Where it sits: exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**A clock in every cell and a front sweeping across turned time into stripes, and the kind of stripes depended entirely on how the clocks
kept time together. Clocks started together and exact gave perfect straight stripes, about 5 cells wide, 14 across, identical in every seed.
With ±5% noise in each cell's clock (and no coupling) the stripes were gone almost at once: salt and pepper, as with clocks started at random.
Coupling neighbours' clocks (K = 0.02) brought the stripes back, the right number and width (13.9 per row, 4.8 cells), but not straight: wavy,
branching, labyrinthine stripes like a fingerprint or a zebra's coat, different in detail every seed (agreement 49%) and the same in kind.
From a random start, coupling made travelling waves rather than one common rhythm, and the front froze the waves' shape. A ragged front
notched them; an accelerating front changed little visibly against that disorder. Cut and unfrozen, a square of stripes did not heal: with
coupling it fell into one shared phase (coherence 0.54 to 0.88), a plain patch, not stripes; without, noise.**

| arm | stripes per row | width (cells), spread | straightness (left / right half) | agreement between seeds |
|---|---|---|---|---|
| ideal (together, exact) | 14.0 | 4.8, CV 0.17 | **1.00** (1.00 / 1.00) | **100%** |
| noisy clocks (together, ±5%) | 30.3 | 2.1, CV 0.70 | 0.62 (0.68 / 0.55) | 54.8% |
| random start | 32.8 | 1.9, CV 0.69 | 0.55 | 50.0% |
| **coupled** (random start, ±5%, K 0.02) | **13.9** | **4.8**, CV 0.44 | 0.67 | 49.3% |
| coupled, ragged front (±1.5 cells) | 16.1 | 4.0, CV 0.56 | 0.66 | 49.6% |
| coupled, accelerating front (0.03 → 0.09) | 12.7 | 5.0, CV 0.50 | 0.67 | 49.0% |

(Straightness: in each column, the share of cells with the column's majority identity, 1 for stripes straight across, 0.5 for none. Agreement of
50% is chance for two identities.)

The cut (a 16 × 16 square unfrozen after patterning, fresh random phases, 2,000 steps of running clocks): noisy clocks, square agreeing with before
45% to 58%, phase coherence 0.03 to 0.08 (noise); coupled, 34% to 72%, coherence 0.54 to 0.88 and straightness in the square 0.89 (a mostly uniform
patch, in one phase, still ticking).

Pictures: `arms.png` (ideal, noisy, random start), `arms-coupled.png` (coupled; ragged front; accelerating front), `coupled-seeds.png` (five seeds
coupled), `cut.png` (noisy and coupled, before and after the cut, the square marked in red).

- **Exact, shared time gives exact stripes**: the frozen phase depends only on when the front passed.
- **Uncoupled noise destroys them quickly.** I estimated a spread of about 0.8 radians by the time the front starts (some order at the left); the
  left half's straightness was 0.68, already mostly gone, and the right 0.55.
- **Coupling gives stripes of the right size but not the right shape.** From random phases, neighbours pulling into step made local agreement and
  waves travelling across the sheet in curved fronts; the stripes trace those fronts: forks, ends, curves, the count and spacing right.
- **The front's details barely showed** against the coupled arms' own disorder: the accelerating front's widening (3 to 9 cells predicted) is not
  visible in the widths' mean, and the ragged front added notches (more, narrower pieces).
- **No healing.** Stripes are a record of when the front passed each cell; a cut square has no front to pass it again.

## Reading it

**Two kinds of order again, as in C306.** Shared, exact time gives a reproducible layout; local coupling gives a reproducible rule (stripe count and
width) with a layout set by noise. Embryos get straight segments because their clocks are kept in step along the whole tissue (and waves of the clock
travel along the axis, from a pacemaking end), so the front reads a single, orderly phase map. Here, starting from random phases, there was no such
order to read; coupling built local order only.

**The fingerprint look.** The coupled stripes have the balance the owner has been looking for in a different form: unmistakably ordered (spacing,
width, direction roughly along the front) and irregular in detail (forks and ends). They are the frozen shape of the clock's own waves.

**Why the cut doesn't heal.** Stripes from a clock and front live in the past: the information was the timing of the front. C308's cascade stored its
information in present sources and boundaries, so it regrew. This difference, predicted by C308's corollaries, held.

## What it means (observations for the table)

- **A clock and a moving front turn time into stripes**, exact when clocks are shared and exact.
- **Clock noise without coupling destroys the stripes quickly; coupling restores their size but not their straightness**: from a random start, coupled
  clocks form waves, and the stripes trace the waves (fingerprint-like, the same in kind every seed, different in detail).
- **Pattern laid down by a passing front doesn't regrow when cut**, unlike pattern held by present sources (C308).

## Noted, not pursued

A pacemaker (clocks kept in step by a source at one end, as in embryos) to see straight stripes survive noise; coupling strength mapped; the front tied to
a receding gradient (the cascade's A); clocks combined with the cascade (segments within regions); the accelerating front with ideal clocks (to see the
widening cleanly); a cut that restarts the front locally.
