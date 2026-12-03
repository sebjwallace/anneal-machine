# C289 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C289 measured, under its rules. Conjectures are
inferences: **none has been tested**.

## What C289 established (the ground)

With a timing rule for growth and pruning (a module that turns on may listen to a module that turned on within 8 sweeps
before it; a route withers when its source turns on and its receiver doesn't turn on within 8 sweeps), and self-balancing,
a substrate shown 16 sequences of 4 things learned direction: 194 forward routes against 11 backward (shuffled control 48
and 48). Recall from the second thing went forward 38% of the time and backward never. Recall ran a chain within a sweep or
two and usually stopped after one or two steps. At rest, no ordered replay appeared in any arm.

## Corollaries

1. **Order in time can become direction in wiring, by a local timing rule.** Nothing pointed one way to begin with; the
   rule's two halves (listen to what came just before; drop what isn't followed) were enough.
2. **The timing rule and the co-activity rule learn different things from the same world.** Co-activity learns what
   belongs together (dense, both ways); timing learns what follows what (sparse, one way). Shuffled, timing learns only
   nearness in time.
3. **Learned sequences recall compressed.** Relay along routes is faster than the world's pace, so a recalled sequence
   plays out in a fraction of the time it took to show.
4. **A substrate can hold order and still not replay it at rest.** Learning a direction doesn't by itself make the
   substrate step through it when idle; replay needs links strong enough, and waking whole enough, to carry a step.

## Conjectures (untested)

5. **Associations and sequences may need two kinds of learning at once.** The co-activity rule binds a thing's parts
   and what goes with it; the timing rule lays down what comes next. A substrate with both might hold things as wholes
   (co-activity) linked into sequences (timing), the way the owner's frames and transitions separate states from
   transitions.
6. **Compressed recall is a computational advantage.** Playing a learned sequence faster than it was experienced lets a
   substrate look ahead: from where it is, it can run what usually follows before the world gets there. That's
   prediction from memory, with no extra machinery.
7. **Replay at rest needs stronger routes than recall does.** A cue lights a whole thing; waking at rest lights part of
   one. The conjecture is that only well-practised sequences (many bundles per step) would replay in order at rest, so rest
   replay would favour what was learned most, a filter of its own.
8. **Branching sequences will show competition.** Where two sequences share a thing (A→B→C and D→B→E), recall from B should
   choose between C and E by rivalry, or by which route is stronger, or by context from what came before B. Whether the
   substrate can carry context through B is a question about holding state, close to the owner's distributed state
   machines.

## Predictions for experiments (untested)

- **More practice or larger bundles:** recall chains will run further, and at some point rest replay will begin to step
  forward through sequences (conjecture 7).
- **Both rules together:** things will hold as wholes and link forward; recall from A will light all of B (not part of
  it) and pass on more reliably (conjecture 5).
- **Branching sequences:** recall from a shared thing will choose one branch at a time, or light both weakly; context from
  before the branch will not carry through without something that holds it (conjecture 8).
- **The succession rule on simultaneous pairs:** routes will grow both ways only where onsets happen to differ by a sweep,
  so pairs will be learned weakly and without a stable direction.

## Limits

One world of 16 sequences of 4, one window (8 sweeps) and step (6 sweeps), one seed per arm, 2,400 episodes, waking at
rest read as 2 of 4 modules lit, and the timing rule applied by the code from module-level onsets.
