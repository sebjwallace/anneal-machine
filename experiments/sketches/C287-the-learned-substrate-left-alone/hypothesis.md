# C287 · The learned substrate left alone: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C286 (a new item, not
from the backlog). Frontier F-02 (the substrate's own life).

**Where it sits: exploratory.** No outcome is sought. The world stops; the substrate is watched.

## The question

C286 ended with substrates that had learned a world's pairings: routes grown between modules lit together, pruned where
receivers didn't follow, with every cell steering its own sensitivity. **What does such a substrate do when the world
stops showing it anything?** Does it go dark, latch, light at random, replay what it learned (partners lighting each
other with nothing prompting them), wander from pair to pair, or something not on this list? Brains replay what they've
learned at rest; the project has a notion of rest; this asks what rest is for this substrate, without deciding
beforehand.

## The substrates (rebuilt exactly)

C286's runs are deterministic, so their final states are rebuilt by running C286's learning again with the same seeds
(the code copied, unchanged): routes, offsets and running averages as they stood after 2,400 episodes. Three:

- **Learned, balanced:** pairs world, s = 0.1, self-balancing at 0.03 (217 partner routes, 54 others).
- **Control, balanced:** no-pairs world, s = 0.1, self-balancing at 0.03 (same-thing routes, no partner structure).
- **Learned, lively:** pairs world, s = 0.1, self-balancing off (16 partner routes, 511 others).

The rebuild is checked against C286's numbers before anything else runs.

## Rest (chosen beforehand)

The sheet is cleared and nothing is held. It runs for **3,000 sweeps** at a fixed temperature: **0.2, 0.3, 0.4, 0.5,
0.6** (0.2 is what it learned at; above, a little warmth). Two ways the cells behave at rest:

- **Regulating:** self-balancing carries on as during learning (target 0.03, speed 0.05). With the world gone, cells will
  be quieter than their target, so their offsets should fall (cells becoming easier to light). Where that leads is part of
  what's watched.
- **Frozen:** offsets stay as they were at the end of learning.

The lively substrate has no regulator, so it rests only at the five temperatures (no regulating/frozen split).

## The arithmetic, done beforehand

- At the end of learning, mean offsets were about +4 on the balanced substrates. A bundle gate at rest has margin −3, a
  block gate −7.5, so with offsets of +4 a resting cell's best margin is about −7: at 0.2 the chance of lighting per sweep
  is about e^−35 (never); at 0.6, about e^−12 per cell (about one cell in 40 sweeps across the sheet).
- Regulating: a quiet cell's average decays towards 0 at rate 0.01 per sweep, and its offset falls by 0.05 × (average −
  0.03) per sweep, about −0.0015 once the average is near zero: from +4 to 0 in roughly 2,500 to 3,000 sweeps, faster if
  averages fall sooner. So regulating cells should wake within the run, around its end at 0.2, earlier when warm. What
  they wake into is the question.
- A thing whose modules light can relay to its partner through learned bundles (6 of 6, margin +3, less the offset).
  With offsets near +4, relay along a single bundle fails; with offsets falling, it should start to carry.

## Readings

Every 10 sweeps: modules lit (12+ of 16 cells on), cells on, mean offset. A **thing is active** when 2 or more of its 4
modules are lit. Per run: when each thing was active; **activations** (a thing becoming active); **co-activation**: for
each activation, whether the thing's partner was active within the next 20 sweeps, against the same for other things
(a replay ratio, partner against others, scaled per thing); **succession**: for each activation, which thing activates
next, and whether it is the partner more often than chance; the longest run of distinct things activating in a chain;
and C277's run labels, fixed in advance: dark (nothing lit in the last 1,000 sweeps), latched (the same things active
throughout the last 1,000 sweeps), swinging (more than half the things switching together between two readings),
circulating (things switching on in the last 1,000 sweeps, not swinging or latched), still (anything else).

## What counts as "something emerging" (set beforehand, in general terms)

Partners activating together or one after the other more than other things do, in the learned substrate and not the
control (replay); chains of things activating one after another; activity that appears only after the regulator has
lowered the offsets (the substrate waking itself); rhythms; a difference between regulating and frozen; anything else
organised, described as seen.

## What was given by hand

C286's crutches; the temperatures; 3,000 sweeps; "active" as 2 of 4 modules; the 20-sweep co-activation window; the
labels.

## What might happen

My guess: frozen balanced substrates stay dark at 0.2 to 0.4 and flicker at 0.5 to 0.6, with little replay. Regulating
ones go quiet, then wake late in the run as offsets fall, and the first things to wake pull their partners in (replay
above chance in the learned substrate, not the control); as offsets keep falling, activity may spread past pairs and the
regulator then pushes back, perhaps settling into circulation among pairs. The lively substrate, warm, probably lights
everything it can reach with no pair structure visible. Equally possible: nothing at all happens within 3,000 sweeps
except at the warmest step, or the substrate wakes all at once (a swing) rather than pair by pair.
