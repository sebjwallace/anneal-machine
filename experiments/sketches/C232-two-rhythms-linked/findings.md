# C232 · Two rhythms, linked: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. The third step towards synchronisation, as agreed with the owner. Nothing was changed
after the run.

**Accepted crutches:** as C231, plus the link and its strength, set by hand.

## Setup in one paragraph

C231's two rhythms on separate places (each its symbols held at 3 places, tiring 0.03, recovery 5%, random starting
points), plus a supporting link: while one's own cell is on, it adds w to the other's support. Both ways, w = 0 to 2, at
temperatures 0.1 and 0.001; and one-way (X to Y only). 50 runs × 4000 sweeps. The bar from C231: lock about 0.3, offsets
spread.

## Results

| Link | Temperature | lock | drift | offsets by quarter (first and last = near in step) | period | both on |
|---|---|---|---|---|---|---|
| none | 0.1 | 0.28 | 0.23 | 9, 10, 14, 17 | 116 | 53% |
| both ways, 0.25 | 0.1 | 0.68 | 0.11 | **29, 0, 0, 21** | 117 | 67% |
| both ways, 0.5 | 0.1 | 0.83 | 0.04 | **21, 0, 0, 29** | 123 | 72% |
| both ways, 1 | 0.1 | **0.95** | 0.02 | **24, 0, 0, 26** | 142 | 76% |
| both ways, 2 | 0.1 | **0.96** | 0.01 | **19, 0, 0, 31** | 181 | 79% |
| none | 0.001 | 0.83 | 0.08 | 13, 10, 15, 12 | 140 | 51% |
| both ways, 0.25 | 0.001 | 0.94 | 0.04 | 30, **8, 6**, 6 | 144 | 67% |
| both ways, 1 | 0.001 | 0.96 | 0.04 | 39, **2, 1**, 8 | 174 | 75% |
| both ways, 2 | 0.001 | 1.00 | 0.01 | 33, 0, 0, 17 | 213 | 78% |
| one-way X to Y, 1 | 0.1 | 0.78 | 0.07 | 19, 0, 0, 31 | 116 | 70% |

## What it showed

**A supporting link makes two rhythms fall into step.** With a link both ways, every one of the 50 runs at temperature
0.1 ended near in step, for every strength tried, against offsets spread anywhere without a link. The lock rose from
0.28 to 0.68 with the weakest link and to 0.95 with a link of 1. The mechanism is the one expected: when one switches on,
the other, if it is resting and nearly recovered, is pulled on with it; while both are on, each holds the other up.

**Even a weak link works, which wasn't expected.** Predicted: a threshold of strength below which nothing happens, since
support below a threshold was invisible in C221. But a link of 0.25 synchronised every run. The difference: C221's cells
were already over their threshold, where extra support changes nothing. Here, a resting assembly's tiredness falls
gradually towards its threshold, so even a small push changes *when* it crosses. **Support that is invisible to a cell
well above its threshold matters to one near it, through timing.**

**Noise helps them find step.** With almost no noise, a weak link left some pairs stuck at the offset they started with
(14 of 50 runs at 0.25 ended away from in step, 3 of 50 at a link of 1). With noise, none did. Without noise, a pair
starting far apart never gets close enough for the link to act; noise moves them around until it does, and then the link
holds them. Annealing again: a little noise lets a system find the state its structure favours.

**Linked rhythms beat more slowly and spend more time on together.** Holding each other up, both stay on longer before
tiring out: the cycle lengthened from 116 to 181 sweeps (link 2), and the share of time both are on rose from 53% to 79%.

**A one-way link makes a follower.** With X pulling Y but not the reverse, Y fell into step with X (lock 0.78), and X's
beat was unchanged (period 116, the same as without a link).

## For the taxonomy

Synchronisation is a compound: oscillation (tiring plus a threshold) plus a supporting link, with noise helping the pair
find step. Its opposite, the opposite-phase turn-taking of C218, is oscillation plus competition. So:
- **support between rhythms gives in-step;**
- **competition between rhythms gives opposite-phase.**

The new point that matters beyond rhythms: support below a cell's threshold isn't always invisible. It shifts the timing
of a cell approaching its threshold.

## Against the expectations

- A strong enough link brings them into step, lock well above 0.3, offsets near in step, more time on together, longer
  cycles: **right.**
- A threshold of strength below which nothing happens: **wrong.** The weakest link tried synchronised every run, because
  timing near the threshold is graded.
- One-way: Y follows X, X unaffected: **right.**
