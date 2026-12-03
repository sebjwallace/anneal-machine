# C285 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C285 measured, under its rules. Conjectures are
inferences: **none has been tested**.

## What C285 established (the ground)

Routes between modules grew only between modules lit in the same episode (an empty slot of a lit module sprouting, with
chance s, from a co-lit module), and withered when their sender lit and their receiver didn't. Driven by a world of 64
things with 32 usual pairs, from a bare start: at s = 0.02, partner routes reached 102 against 5 in a control with no
pairings, and one thing recalled its partner (48% of its modules lit against 3.6% for other things). Relay rose over the
run (8 to 20 modules lit per episode). At s = 0.1, relay returned to C284's level (about 51) and the signal blurred
(partner routes 19 against 5; recall 29% against 17%).

## Corollaries

1. **Co-occurrence can be learned by proposing and pruning.** Growth that proposes routes between things lit together,
   and pruning that removes routes whose receivers don't follow their senders, together keep the routes a world uses and
   lose the ones it doesn't. This is the first co-occurrence learning in the project (gap G-01).
2. **Proposal matters as much as selection.** The same pruning rule learned nothing with random growth (C284) and learned
   partners with co-activity growth: what gets proposed decides what can be kept.
3. **Learning and liveliness pull against each other.** The routes learned add relay, relay lit modules get linked too,
   and the substrate drifts towards the lively balance where routes are kept for carrying activity. The world's signal is
   cleanest while the substrate is quiet.
4. **Growth rate sets how long the quiet window lasts.** Fast growth closed it within a few hundred episodes; slow growth
   kept it open for the whole run, though narrowing.

## Conjectures (untested)

5. **A learning substrate needs a brake on its own liveliness.** Since learned routes add relay, something has to keep
   relay down while learning goes on: cells raising their own thresholds as activity rises (self-balancing, C275), growth
   that slows when much is lit, or rivalry that strengthens. The conjecture is that learning and self-balancing are
   meant to work together: self-balancing keeps the substrate quiet enough to learn, learning gives it structure worth
   holding.
6. **Telling the world from the substrate's echo.** Growth links what relay lit as well as what the world showed. A signal
   present only while the world is showing something (a kind of modulation, B-13) would let growth and pruning learn from
   the world and ignore the echo. In brains, neuromodulators present during real input are thought to gate learning in
   just this way.
7. **Recall is relay along learned routes.** Recall here is nothing but the relay mechanism of C281 to C283 running along
   routes the world shaped: the same thing that floods a lively substrate is what retrieves a partner on a quiet one. Memory
   and runaway activity may be one mechanism at two settings.
8. **The quiet window is a developmental stage.** A substrate that starts bare and quiet, learns its world's structure,
   and becomes livelier as it does, resembles early development (sparse, quiet, highly plastic) giving way to a mature,
   active brain where plasticity is constrained.

## Predictions for experiments (untested)

- **Longer at slow growth:** relay will keep rising and partner recall will fall as other routes accumulate, unless
  pruning holds it (corollary 3).
- **With self-balancing (C275):** cells raising their thresholds as activity rises will hold relay down, keeping partner
  recall high and partner routes enriched for longer, at faster growth too (conjecture 5).
- **With a world signal (B-13):** growth and pruning that only count modules lit while the world is showing (a marker
  present during the hold) will keep the signal clean even when relay is lively (conjecture 6).
- **Chains in the world:** a world of things that follow one another (A then B then C) will grow routes that recall the
  next in the chain, and relay along them will play a sequence (conjecture 7).

## Limits

One world, two growth rates, one pruning chance, 1,200 episodes (the slow run hadn't settled), a bare start only, showing
by holding modules by hand, deletion rather than going cold, and recall read by holding one thing for 30 sweeps.
