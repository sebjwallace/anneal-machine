# C296 · Separating moments without the wipe: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Technical item T-02, the owner's go-ahead.
**Where it sits: in between.** It looks at what in the substrate, rather than the code, could separate one moment from
the next. Three candidate mechanisms are mapped side by side, each at one setting chosen beforehand; none is tuned.

## The problem (from C294)

With local learning, the sheet wiped between episodes learned the world's pairs (2,018 partner gates against 11 in the
control; recall 19.5% against 0.0%). Without the wipe, leftovers from the last episode were still on when the next pair
was shown, and a rule that learns "on together" read them as co-occurrence: unrelated gates (1,177) outnumbered partner
gates (545), offsets rose (4.4 against 2.7) and recall failed (0.8%). The wipe is a hand-made reset. What could stand in
for it?

## The arms (all without the wipe; C294's substrate, world, rules and seeds otherwise unchanged)

- **none**: C294's no-wipe run, rerun as the baseline (it should reproduce C294's numbers exactly; a check on the copy).
- **onset** (learn from what has just turned on, not what stays on; T-02's first candidate, C289's succession idea made
  local for growth): each cell keeps two counts of its own history, how long it has been on and how long it was off before
  it last came on. A cell is **fresh** if it came on within the last **30 sweeps** after being off for at least **10**.
  Growth needs both the growing cell and its source cell to be fresh. Pruning is unchanged.
- **tire** (what was shown lets go by itself): the lab's tiring (C249), on for every sweep, including recall: a free cell
  that is on tires by **0.05** a sweep, and a cell that is off recovers (tiredness × **0.9** a sweep). Learning unchanged.
- **signal** (a brief restraint at each new input; a broadcast "something new" signal): for the 3 sweeps the world holds a
  new pair, every free cell's drive is lowered by **1**. Learning unchanged. Applied the same way in recall.

Each arm runs on the pairs world and the control (no pairs) world: 8 runs of 1,200 episodes.

## What's still given by hand (crutches, to disclose)

C294's (the partner search, bundles of 6, windows and chances, the world encoder, deletion) stay. **signal** adds one: the
code knows when a new input arrives and broadcasts it, which is a gentler cousin of the wipe; its interest is how little of
a reset is needed. **onset** and **tire** add no knowledge beyond each cell's own history.

## The arithmetic, done beforehand

- **What is left over.** In C294 without the wipe, offsets sat near +4.4; latched modules hold through their block gates
  (a gate full of on cells has margin 0.5) and drop out only by chance or offset. I will measure the leftover directly:
  cells on just before each new pair is shown, as a share of the sheet, and how many modules are active (8 of 15 block-mates
  on) at that moment.
- **onset.** A shown cell is fresh for about 30 sweeps: 30 chances at 0.002, about 0.06 sprouts per slot per episode, a
  little over half of C294's rate (about 0.1), so learning will be slower; at 1,200 episodes it may look like C294 at 600 to
  700 episodes. A leftover cell that came on 60 or more sweeps ago is never fresh, so leftovers can't start growth or be its
  source, unless they drop out for 10 sweeps and come back (by chance or by relay from the new pair, which links them to the
  pair correctly or not).
- **tire.** A cell on for k sweeps has tiredness 0.05k: after 10 sweeps 0.5, which cancels a full gate's margin (0.5);
  so a latched module should let go within about 10 to 20 sweeps (temperature 0.2 makes it gradual). Off cells recover with
  a half-life of about 7 sweeps. So a shown pair lives for roughly a third of an episode and has mostly gone before the next
  one: fewer leftovers. The cost: less time on together, so less growth (perhaps 10 to 20 chances per slot instead of 50),
  and relay that needs time may be cut short.
- **signal.** A drive 1 lower gives an on cell with a full gate (margin 0.5, offset around +3) a drive near −3.5; at
  temperature 0.2 the chance of staying on is about exp(−17.5): practically every free cell goes off in the first sweep. With
  its block-mates off, a gate can't reopen, so leftovers should be gone by the end of the hold. This is nearly the wipe, but
  through drive rather than by clearing (tiredness and offsets left alone); I expect it to come close to the wiped result.

## Readings

As C294 (routes by class, as gates; how evenly modules listen to sources; recall, one thing held on a cleared sheet). Plus
the leftover: mean share of the sheet on, and modules active, just before each new pair is shown, and just after the hold.
Every 200 episodes: gates, modules lit per episode, mean offset, leftover.

## What counts as "something emerging" (set beforehand, in general terms)

A mechanism that lets learning without the wipe recover partner routes outnumbering unrelated ones, and partner recall
clearly above other things, against its own control; and how close each comes to the wiped result. Equally, how each
changes the dynamics (the leftover, the offsets) whether or not learning recovers.

## What might happen

My guess: **signal** comes close to the wipe (it is nearly one). **tire** reduces leftovers but may also cut learning and
relay short, so partner routes recover partly. **onset** keeps leftovers out of growth but not out of pruning, and learns
more slowly; I expect partner routes to outnumber unrelated ones again, with recall weaker than the wiped run's. The
interesting possibility is that the leftovers matter less for learning than for the offsets (the regulator's response to
leftover activity), in which case only the mechanisms that remove leftovers (tire, signal) would recover recall.
