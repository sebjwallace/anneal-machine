# C473 · Finger to lobes: hypothesis

Date: 2026-12-05. Backlog B-128. Proposed after C472 as a cheap look at the ground before C474. This is a map, not a search for a target.

## The question
C472 found by accident that how strongly a firing cell passes the beat on (the kick) changes how a body grows at its heartbeat:
- at 0.3, one finger;
- at 0.15, three or four lobes.

What lies between, and beyond? How does the number of growing points change with the kick, and is the change gradual or sudden?

## The setup
- C472's sim, grow-only: C468's growth at the heartbeat, with no cut.
- Start at 60 cells; growth stops at 400.
- Kicks of 0.12, 0.15, 0.18, 0.2, 0.22, 0.25 and 0.3.
- 60,000 steps, two seeds.
- Firings on the cell's own are logged with their place.

**Measures:**
- The form at the end: elongation, reach, size.
- **Growing points:** heartbeats in a 3,000-step window, grouped by place (within 0.12), counted over the time the body grows.
- How fast it grows: the step at which it reaches 400.

## Expectations
- **Growing points** fall as the kick rises, from many at 0.12 to one at 0.3. The form goes from a round, lumpy body, through three or four lobes, to two fingers, to one finger.
- **The change could be sudden:** at some kick one heartbeat's waves start reaching the whole body before any other can fire, and from there on there is one finger.
- **Somewhere near 0.2** there might be exactly two growing points, which C472 suggested budding would need.
- **At 0.12** waves may barely carry, so every rim cell grows on its own, giving a round body, as in C411.
