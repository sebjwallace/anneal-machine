# C285 · Growth that follows co-activity: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-41, combined with B-40's quieter
substrate, the owner's choice after C284. Gap G-01, frontier F-03.

**Where it sits: in between.** It tests the two explanations C284 gave for learning nothing; it doesn't tune towards
learning, and keeps C284's control.

## The question

C284: growth at random plus use-driven pruning, driven by a world with usual pairs, left no trace of the pairings. Two
reasons: relay at the balance answered its own routes (8 shown modules lit about 43), and random growth offered partner
routes too rarely to select (about 8 of 470). **If new routes sprout only between modules lit in the same episode, and the
substrate starts bare (so at first nothing relays), does growth propose the world's associations, pruning confirm them,
and recall follow? Or does relay along the routes it grows bring back C284's problem?**

## The rule change (only this)

**Growth follows co-activity.** After each episode, each empty slot of a module **that lit** sprouts with chance **s**,
taking its source from the modules **that lit in the same episode** among that slot's candidates (its level's region,
as before); if none lit there, the slot stays empty. Pruning is C283's, unchanged (a route whose source lit and whose
receiver didn't withers with chance 0.1). Everything else is C284's: the world (64 things of 4 scattered modules, 32
usual pairs shown 80% of the time; control: random pairs), showing by holding 3 sweeps then up to 60, temperature 0.2,
recall, readings.

**Quiet:** every run **starts bare** (no routes), so at first only shown modules light. C284's overgrown start began
with random routes that relay; it is left out here on purpose, and that's a choice to state, since an overgrown start
would test pruning of existing relay instead.

## The arithmetic, done beforehand

- Each module pair belongs to exactly one level, so for a module there is exactly one slot that can hold a given other
  module. Each thing pair has 16 module pairs in each direction; in a shown pair, every module of both things lit, so the
  slot that can hold a partner module is eligible whenever it's empty and the partner's module (or a same-thing module,
  or anything else lit in that region) lit too.
- A thing is shown in about 2 of every 64 episodes (about 37 times in 1,200), 80% of them with its partner in the pairs
  arm. With s = 0.1 an eligible slot sprouts about one showing in ten; with 0.02, one in fifty.
- **The risk:** once partner routes exist, showing A relays to B, and anything B's routes reach lights too; growth then
  links whatever relay lit. If chains form, relay returns and C284's problem with it. The modules lit per episode,
  watched over time, will show whether that happens.

## Arms (chosen beforehand)

Pairs and no pairs (control), at **s = 0.02 and 0.1**; bare start; 1,200 episodes; the same world as C284. 4 runs.

## Readings

As C284: every 100 episodes, share of slots full, modules lit per episode, failed share of tried bundles; at the end,
routes into each module by class (same thing, partner, other), observed and expected by chance (from random sprouting,
as C284; here a reference, not a null, since growth isn't random); **recall** of partners against other things. The main
comparison is pairs against the control: in the control, the "partner" labels mean nothing.

## What counts as "something emerging" (set beforehand, in general terms)

Partner routes clearly more common in the pairs arm than in the control (say twice or more); recall of partners above
recall of other things in the pairs arm and not in the control; modules lit per episode staying low (relay contained), or
rising over time (relay returning); anything organised.

## What was given by hand

C284's crutches; co-activity growth's choice among lit candidates (at random); s; bare start only.

## What might happen

My guess: same-thing routes grow strongly in both arms; partner routes grow in the pairs arm several times more than in
the control; recall of partners rises above other things in the pairs arm. As routes accumulate, relay will rise, and with
it links to whatever relay lights; at s = 0.1 that may blur the picture by the end. I'd put a clear partner signal (twice
the control or more, with recall to match) at about even odds.
