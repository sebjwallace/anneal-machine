# C234 · Binding by timing: design and expectations

Written before any code was run. Date: 2026-11-30. Agreed with the owner after C232 and C233. It builds only on what the
experiments found: support between rhythms brings them into step (C232); competition between them puts them in opposite
phase (C218).

## The question

When two things are on at once, can the substrate keep each thing's parts together, and the two things apart, by timing
alone? This is the binding problem (red square and blue circle: what stops "red circle"?). If support keeps one object's
parts in step and competition keeps the two objects in turns, then at any moment the parts that are on together belong
together.

## Setup (by hand: accepted crutches)

Four parts, each a rhythm as in C230 (its own six places of 12 symbols; symbols held at 3, the other 3 free; its own cell
tires at 0.03 a sweep and recovers 5%): **A1, B1** (object 1) and **A2, B2** (object 2). A1 and A2 are the same kind of
part (say, two shapes), B1 and B2 another (two colours). They interact only through their own cells:
- **support** (a link, C232): A1 and B1 support each other (w = 1), A2 and B2 likewise: the learned binding of each
  object;
- **competition** (pushing off, C221; agreed to be competition one level up): A1 and A2 push each other off (2), B1 and
  B2 likewise: rival parts of the same kind.

Temperature 0.1. 50 runs × 4000 sweeps, random starting points.

## Conditions

1. **Full**: support and competition, with tiring.
2. **No support**: competition only.
3. **No competition**: support only.
4. **No tiring**: support and competition, no rhythm.

## Recorded (share of sweeps)

- **object 1 clean**: A1 and B1 on, A2 and B2 off; **object 2 clean** likewise;
- **swapped**: A1 with B2 (or A2 with B1) on, the others off: a wrong pairing;
- **all on**: all four on: both objects at once, pairing unreadable;
- whether both objects get time (each clean at least 10% of the run).

## Expectations

- Full: the objects take turns, each clean much of the time, swaps rare: binding by timing works.
- No support: A and B rhythms each alternate, but independently, so A1 pairs with B1 or B2 by chance: swaps about as
  often as correct pairings.
- No competition: all four in step (C232): all on together most of the time: both objects present but the pairing
  unreadable.
- No tiring: one object wins and holds for ever (stickiness, C227); the other never gets a turn.
