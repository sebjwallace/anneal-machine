# C230 · One rhythm: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. The first step towards oscillation and synchronisation, as agreed with the owner.

**A check made after the run (disclosed):** the overall spread with almost no noise came out at 0.30, not near 0, so the
distribution of periods was examined (20 runs at temperatures 0.001 and 0.1). It showed two kinds of cycle: the real
ones, and short re-flickers at the moment of switching off. Both are reported. Nothing in the dynamics changed.

**Accepted crutches:** one stored item; tiring and recovery rates, thresholds and noise set by hand; X's letters held by
the code.

## Results (50 runs × 3000 sweeps)

| Setting | period (average, all cycles) | spread (all cycles) |
|---|---|---|
| baseline: tiring 0.03, recovery 5%, temperature 0.1 | 103 | 0.32 |
| temperature 0.001 (almost no noise) | 125 | 0.30 |
| temperature 0.05 | 118 | 0.31 |
| temperature 0.2 | 54 | 0.46 |
| temperature 0.3 | 26 | 0.64 |
| tiring 0.01 | 225 | 0.34 |
| tiring 0.1 | 55 | 0.27 |
| recovery 2% | 141 | 0.29 |
| recovery 20% | 88 | 0.30 |
| **control**: no tiring, strained, temperature 0.3 | 7.5 | **0.78** |

**The check:** with almost no noise, about 1 cycle in 10 was shorter than 60 sweeps; the rest averaged **138 sweeps,
spread 0.06** (prediction: 139). At temperature 0.1, the cycles of 60 or more sweeps averaged 112, spread 0.14.

## What it showed

**The blinking is a real rhythm.** The main cycles keep a steady beat: with almost no noise each is within about 6% of
the last, and their length matches what tiring and recovery predict (on until tiredness climbs by 3 at 0.03 a sweep,
about 100 sweeps; off until it falls back by 5% a sweep to 0.5, about 39 sweeps). Switching by noise alone (the control)
has no beat: spread 0.78, near random.

**Tiring and recovery set the beat.** Slower tiring, longer cycles (225 sweeps at 0.01); faster, shorter (55 at 0.1).
Faster recovery shortens the off part (88 at 20%). A rhythm made of a slow wear and a fast switch, like a dripping tap.

**Noise makes it early and jittery, and in the end destroys it.** With noise, the cell tips before it reaches its
threshold, so cycles shorten (138 to 112 to 54 to 26 sweeps as temperature rises) and the beat jitters (spread 0.14 at
0.1). At 0.3 it is closer to noise than to rhythm (0.64).

**Re-flickers at the switching-off moment.** About one cycle in ten is a quick off-on-off right as the assembly lets go:
a letter not yet updated briefly re-lights the cell. It comes from cells being updated one at a time in random order, so
it is partly a property of this simulation's timing. Worth knowing before synchronisation, where switching moments
matter.

## For the taxonomy

Oscillation is a compound: tiring plus a threshold gives a real rhythm, with a beat set by how fast it tires and
recovers. Noise is the enemy of the beat. There is now something real to synchronise.

## Against the expectations

- Almost no noise, a clock, about 139 sweeps: **right** for the real cycles (138, spread 0.06); re-flickers weren't
  expected.
- Noise shortens and jitters, staying well below random while tiring sets the beat: **right** up to 0.2; at 0.3 it
  nears random.
- Tiring and recovery shorten the period as computed: **right.**
- Control near random: **right** (0.78).
