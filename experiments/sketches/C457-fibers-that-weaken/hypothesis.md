# C457 · Fibers that weaken: hypothesis

Date: 2026-12-05.

## The question
C456 let fibers snap at a hard threshold. The owner proposed a softer model: a fiber is like a bit of muscle made of many small strands. Pulled hard, some strands break, so the fiber as a whole gets weaker the more it has been stretched, rather than snapping at once. Only stretching counts; squashing does no damage for now.

## The mechanism (an engine addition, opt-in)
`fibers.weaken = { at, width }`. Each fiber remembers the worst stretch it has ever had (stretch = (length − set point) / set point; squashing counts as zero). Its strength is the share of its small strands still intact, if their breaking stretches are spread around `at` with spread `width`:

  strength = g(worst) / g(0), with g(e) = 1 / (1 + exp((e − at) / width)).

So a fiber that has never been stretched has full strength; at a stretch of `at` it has about half; well beyond, almost none. Strength never comes back, and the fiber is never removed (a fiber at 1% strength is still there, just very weak). The fiber's pull is its stiffness × strength × (length − set point).

This is the fiber-bundle idea: lots of strands with different breaking points, failing one by one. It fits the main line as one more fiber setting in the gene, read by the expression engine. Width here is 0.2 × at for every arm (soft, not a step).

## The set-up
C456's two strips (plain curling strip 6 x 44, local fibers; meander 6 x 88, half the fibers reaching across), 4,000 steps, two seeds (the plain strip is deterministic, so one result). Half strength at a stretch of 1.2, 1.0, 0.6 and 0.3 (the same numbers as C456's breaking points), and never weakening. No breaking (breakStrain 100), no new fibers.

## Expectations (written after running one arm, plain at 0.6, as a test of the code: turn -34 degrees, blue fibers almost all under 10% strength)
- **As in C456, blue fibers go first**: they weaken to almost nothing; fibers across the layers lose some strength; orange fibers keep most of theirs.
- **Weakening feeds itself**: a weakened fiber stretches further, which weakens it more, so blue fibers end up near zero rather than at half strength: the soft threshold acts almost like a hard one for the most loaded fibers.
- **The bend is lost as in C456**, perhaps a little more (no fiber is fully gone, but the blue layer is no longer a sheet).
- **The difference from C456: no clean break.** Weak fibers still tether the blue cells, so instead of a loose scatter the blue layer becomes a soft, sagging cushion close under the orange band; at 120% the torn lace becomes a stretched, saggy net.
- **Meander**: folds kept down to 1.0 as in C456; at 0.3 the folds go, but the strip stays more of one piece (weak across fibers still hold the layers loosely).

## Measures
Strength of the fibers by layer pair at the end (mean; how many under 10% and under 50%); the number under 10% over time; total turn and folds. Video with each fiber drawn as bright as it is strong.
