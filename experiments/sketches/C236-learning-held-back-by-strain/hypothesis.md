# C236 · Learning held back by strain: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner, who reminded that the
theory held before these experiments shouldn't steer them: the expectations below are guesses to be checked.

## The question

C235 found that learned bindings leak at the handovers: a part of the outgoing object is on with a part of the incoming
one long enough to be bound. Does holding learning back when a part is strained stop that, or is it no better than
simply requiring longer co-activity?

## Strain here

In C234/C235 the parts interact only through their own cells. A part that has a support link to a partner **calls** that
partner. The call is **refused** when the partner is off while its rival (the same-kind part of the other object) is on.
A part with a refused call is **strained**: the same idea as C216's strain (a call refused), one level up.

## Setup

C235 exactly (four rhythm parts; competition between same-kind parts given; forming: on together for 10 sweeps in a row →
a support link; four schedules; then C234's test with forming off), with three forming rules:
1. **plain** (C235);
2. **strain gate**: a pair isn't bound while either part is strained (its count of sweeps together restarts);
3. **longer dwell** (30 sweeps together, no gate): a control. If the gate only works by slowing learning down, this does
   as well.

50 runs per schedule and rule.

## Expectations (guesses)

- Before any link exists nothing can be strained, so the gate can't help when objects are only ever seen together
  (schedule 2): the muddle stays.
- Separately first, then together (schedule 3): at a handover the outgoing part still calls its partner, who is being
  refused, so it is strained, and the wrong pair isn't bound: fewer wrong links than C235's 0.66. Whether it reaches zero
  is open.
- Longer dwell: also fewer wrong links, but it may also learn the correct ones less reliably. If it matches the gate, the
  gate is nothing special.
- It is equally possible the gate does nothing, if the leaking overlaps happen before the outgoing part's partner is
  refused.
