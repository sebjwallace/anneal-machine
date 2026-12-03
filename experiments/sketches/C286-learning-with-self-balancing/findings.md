# C286 · Learning with self-balancing: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 11 tests); then `RUNS=a node run.js` and
`RUNS=b node run.js` (about 32 and 36 minutes, side by side; five runs each). Deterministic. Design in hypothesis.md,
written before the run code, including the regulator, the target from the arithmetic (0.03, the world's own level), the
runs and the readings. Date: 2026-12-02. Gap G-01, frontiers F-01 and F-03. **Where it sits: in between. Nothing was
changed after the run, and no checks were added.** The runs without self-balancing reproduce C285 exactly at 1,200
episodes (same seeds): a built-in check that the code change left the rest alone.

**Accepted crutches:** C285's; the regulator (rate 0.01, speed 0.05, bound ±10) and its targets (0.015, 0.03, 0.06);
2,400 episodes.

## In short

**Self-balancing kept the substrate in its learning window. With each cell steering itself towards the world's own level
of activity (target 0.03), relay stayed at about 10 modules lit per episode for the whole run (the 8 shown, plus about 2),
where without it relay climbed to 25 at slow growth and 51 at fast growth. Learning then held, and at fast growth, where
C285 lost it, it was saved: 217 partner routes against 54 to unrelated things, and holding one thing lit 27.7% of its
partner against 0.3% of anything else. The price was the one predicted: the brake on echo is also a brake on recall,
which is relay along learned routes. Recall was weaker than C285's best but far more selective, and it grew through the
run. Set the target too low (0.015) and recall died completely, though the wiring learned was the cleanest of all.**

| run (pairs arm) | modules lit per episode (end) | partner routes | other routes | recall: partner / others (2,400) | recall at 1,200 |
|---|---|---|---|---|---|
| s 0.02, off | 25.2 | 86 (×8.6) | 222 | 36.7% / 5.5% | 48.0% / 3.6% |
| s 0.02, on 0.03 | 9.6 | **143** (×13.5) | **28** | 20.7% / 0.4% | 10.9% / 0.1% |
| s 0.1, off | 51.6 | 16 (×1.8) | 511 | 21.5% / 18.5% | 29.3% / 17.3% |
| s 0.1, on 0.015 | 8.0 | 196 (×12.7) | 21 | 0.0% / 0.0% | 0.8% / 0.0% |
| s 0.1, on 0.03 | 9.2 | **217** (×14.4) | **54** | **27.7% / 0.3%** | 15.6% / 0.2% |
| s 0.1, on 0.06 | 16.9 | 112 (×9.4) | 282 | 19.1% / 2.9% | 11.3% / 4.2% |

**Controls (no pairings), at 2,400:** off, partner routes 4 (s 0.02) and 10 (s 0.1), recall 3.5% / 5.3% and 16.4% /
16.6%; on 0.03, partner routes 0 and 2, recall 1.2% / 1.2% and 0.0% / 0.4%. Routes within a thing were enriched in every
run (always shown together), most with self-balancing (163 and 315 in the controls).

- **The regulator held its level exactly.** The share of cells on over sweeps settled at the target in every run with
  it on (0.030, 0.015, 0.060), within the first 400 to 1,400 episodes, with mean offsets of about +3 to +4.4 at 0.03, +6.5
  at 0.015 and +3 at 0.06: cells made themselves harder to light, as the echo would otherwise have raised their activity.
- **Slow growth: learning held and got cleaner.** Without self-balancing, C285's result faded over the longer run
  (partner routes 102 → 86; other routes 135 → 222; recall 48% → 37% of partner against 3.6% → 5.5% of others). With it,
  partner routes grew (100 → 143) while other routes fell (36 → 28).
- **Fast growth: learning saved.** Without self-balancing, partner routes stayed at about chance against 500 others and
  recall barely beat the control. With it at 0.03, 217 partner routes against 54 others, and recall 27.7% against 0.3%.
- **Selectivity against strength.** Recall of the partner divided by recall of other things: about 7 (slow, off, 2,400),
  52 (slow, on), 92 (fast, on), 1.2 (fast, off). Strength fell with the brake (C285's best 48% against 21% to 28%),
  selectivity rose by an order of magnitude.
- **Recall grew during the run with self-balancing on** (10.9% → 20.7% slow; 15.6% → 27.7% fast; 11.3% → 19.1% at 0.06),
  where without it, it fell.
- **The target is a dial between clean and responsive.** At 0.015, relay was held to the 8 shown modules exactly, the
  wiring was the cleanest (196 partner routes, 21 others) and recall was zero: nothing could relay at all. At 0.06, relay
  rose to about 17, other routes to 282 and selectivity fell (19.1% against 2.9%).

## Reading it

**Why it works.** The world holds its modules on firmly (a lit module's block gate sits far above any offset reached),
so the world's showings get through whatever the regulator does. Echo arrives through bundle gates with little to
spare, so cells that keep getting lit by echo raise their offsets and stop answering it. Relay is held down, growth
links mostly what the world showed, and pruning sees mostly the world's activity. Self-balancing keeps the substrate on
the quiet side, where C285 found learning works, without anyone choosing that side: the target was the world's own
level, and the cells found their offsets themselves.

**Why recall is weaker.** Recall is relay along learned routes. A brake on echo can't tell a good echo (the partner
coming back) from a bad one (activity spreading to unrelated things), so it damps both. The two lean differently on it:
unrelated spread fell almost to nothing, partner recall to about half. At 0.015 the brake was tight enough to stop all
relay, and recall with it. Recall grew through the run because partner routes kept accumulating: more routes into a
partner module means more of its cells can be lit past their offsets.

**The shape of the result.** Self-balancing and learning do work together, as C285's corollaries conjectured, but as a
trade: the regulator decides how much echo the substrate allows, and that single setting sets both how clean the
learning is and how strongly it can be recalled.

## What it means (observations for the table)

- **Self-balancing keeps a learning substrate in its quiet window**: relay held near what the world shows, learning
  holding over a long run and at fast growth, where without it the world's signal was lost.
- **The cleanest learning yet**: 217 partner routes against 54 others; one thing lit its partner at 27.7% against 0.3%
  for anything else; the controls flat.
- **A brake on echo is a brake on recall**: recall was weaker than without the regulator but 10 to 100 times more
  selective, and it grew as routes accumulated.
- **The regulator's target is a dial between clean and responsive**: too low and nothing can be recalled; higher, and
  echo and unrelated routes return.

## Noted, not pursued

Something that lets recall through while echo is held (recall as a held cue that lowers the brake, or offsets that
respond to the world's showings differently from relay, a modulating signal, B-13); targets between 0.015 and 0.03 and
between 0.03 and 0.06; longer runs (recall was still rising); a world with chains (things that follow one another);
going cold instead of deleting; whether a module that is recalled also comes on in the right shape (assemblies, not just
modules).
