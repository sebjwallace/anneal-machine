# C229 · Refractory: findings

Run: `node run.js` (10 seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before
any code was run. Date: 2026-11-30. The owner's idea. Nothing was changed after the run.

**Accepted crutches:** random items; strengths, thresholds, noise and the refractory periods set by hand.

## Results (100 runs per point, temperature 0.1)

| Refractory (where, sweeps) | completion: X whole at the end | tie: changes of winner per run | mixture: sweeps to resolve | stickiness: X holds | holding in mind: X still on after 300 sweeps |
|---|---|---|---|---|---|
| none | 92% | 0.7 | 21 | 96% | 91% |
| letters, 1 | 92% | 1.0 | 20 | 94% | 82% |
| letters, 3 | 92% | 0.9 | 18 | 97% | 71% |
| letters, 10 | 81% | 0.8 | 21 | 87% | **47%** |
| assemblies, 1 / 3 / 10 | 94 / 90 / 94% | 0.6 / 0.7 / 0.7 | 21 / 23 / 19 | 96 / 95 / 94% | 89 / 86 / 88% |
| both, 3 | 93% | 0.8 | 21 | 88% | 83% |
| both, 10 | 77% | 1.1 | 18 | 88% | **45%** |

## What it showed

**In this substrate, refractoriness barely matters, except for holding in mind.** Ties, mixtures and stickiness hardly
changed. Completion fell a little only at the longest period. The one clear effect: a memory held with nothing on the
page **leaks** when letters are refractory. Each time noise flickers a letter off, it is locked out for R sweeps; flickers
add up; once enough of X's letters are locked out at once, X loses its support and goes out. At R = 10, X survived 300
sweeps in 45 to 47% of runs, against 91% without.

**On the assemblies' own cells it did almost nothing.** An assembly's cell, held up by its letters, almost never switches
off (C228: a well-supported cell sits far above its threshold), so a lock-out after switching off rarely happens.

**Why it's weak here, and the honest limit.** The prediction was that refractoriness would turn noise's flickers into real
gaps that rivals take. It does, but there are few flickers to turn: in this substrate a cell is either on or off and
stays that way while supported. That is a sustained state, not a spike. In neurons, firing is a brief spike, and the
refractory period after every spike shapes everything: how fast a cell can fire, the timing, and how activity has to
reverberate to be held at all. **This substrate doesn't model spikes, so it can't test what refractoriness does in a
brain.** What it shows is what refractoriness does to sustained assemblies: a slow leak in held memories.

## For the taxonomy

In a sustained-state substrate, refractoriness is not a fundamental dynamic: it is a small leak, a cousin of tiring that
works per flicker instead of by wear. Whether it is fundamental at a finer level, if the substrate were built from
spikes, is open, and would need a different kind of substrate to test.

## Against the expectations

- More changes in the tie, shorter mixtures, weaker stickiness: **mostly wrong**; small or no effects.
- Holding breaks down: **right**, and it is the main effect.
- Stronger on assembly cells than on letters: **wrong**, the opposite: assembly cells rarely switch off.
- Completion unaffected: **mostly right** (a drop only at R = 10).
