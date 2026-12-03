# C297 · Overlapping associates: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's go-ahead, after stepping back: every
learning experiment so far fed the substrate separate pairs, so nothing learned ever shared wiring, and C295 found that
competition needs shared wiring. **Where it sits: exploratory** (novelty search). The pieces built one at a time (local
learning, C294; tiring in place of the wipe, C296; local modulation, C293 and C295) go into one substrate, in a world whose
structure overlaps.

## The world: families of three

C284's 64 things (4 scattered modules each, same assignment). 63 of them are grouped at random (new seed) into **21
families**: a **hub** with **two associates** (call them B and C). With chance 0.8 an episode shows one family's hub with
one of its associates (family and associate at random); otherwise a random pair that is not hub–associate. **B and C are
never shown together on purpose** (only by chance, as any two things are). The 64th thing is a loner. So the hub is shown
twice as often as each associate. **Control:** random pairs only; the same families defined, never shown.

## The substrate and learning

C296's tire arm: C294's local learning (per-cell growth with the partner search, per-gate pruning), self-balancing as
C286, **no wipe**, **tiring 0.05, recovery 0.9** on every sweep, temperature 0.2. **1,600 episodes** of 60 sweeps (chosen so
each hub–associate link is shown about as often as each pair was in C296: 1,600 × 0.8 / 42 ≈ 30 times).

## Tests (learning off; tiring and the regulator running, each cue from a copy of the learned state)

Modulation as C295 (each cell's threshold shifted by gain × the summed discomfort of the modules its own bundle gates
listen to; inhibitory with direction), at **gain 0, 0.1 and 0.2**.

1. **Hub cue:** each hub held 3 sweeps on a cleared sheet, then **150 sweeps** free; **5 repeats** per hub (105 cues). Each
   sweep, whether B is active and whether C is active (a thing is active with 2 of its 4 modules lit; a module lit with 12
   of 16 cells on). Read: B or C ever active; **both ever**; **both at once** (any sweep with both); and, among cues where
   both came, whether they came together or **one after the other** (never at once); **switches** (changes between "only B"
   and "only C" along the way); other things ever active (the noise floor over 150 sweeps).
2. **Associate cue:** each B and C held, then 150 sweeps, 3 repeats (126 cues): hub ever active; **the sibling** (the other
   associate) ever active, and whether after the hub (a two-step wander, sibling → hub → sibling); other things.
3. **Routes:** gates by class: hub–associate (shown), **sibling** (between B and C, never shown on purpose), same thing,
   other.

## The arithmetic, done beforehand

- C296's tire run: each pair shown about 30 times gave about 1,460 partner gates for 32 pairs (about 46 per pair, both
  directions) and recall 12.9% of a partner's modules. Here: about 42 links, so perhaps 1,900 link gates; the hub's cells
  can grow gates from both associates (4 slots per cell, one per level), so the hub may be wired more thickly than either
  associate.
- If each associate came with chance p per hub cue, independently, both would come with chance p². With 12.9% of modules
  lit in C296 over 30 sweeps, "active" (2 of 4 modules) might be around 10% to 20% over 150 sweeps; both ever: 1% to 4%, one
  or two cues of 105. **The test may be underpowered for choice**: that is itself an answer about how weak recall is.
- Siblings share the hub as a source; sibling gates can grow only from leftovers or chance co-activity (B shown, tiring
  slowly, C shown next with its hub). Expect few.
- Over 150 sweeps a cued thing tires and lets go within tens of sweeps; then the regulator, with offsets frozen nowhere
  (it runs), may let quiet things re-light (C287's rest). The others' reading is the floor to compare with.

## What counts as "something emerging" (set beforehand, in general terms)

Recall of a hub giving one associate at a time more often than independence predicts (choice), or associates following
each other (wandering), or an associate leading through the hub to its sibling, against the control and the noise floor;
equally, siblings wiring to each other although never shown together. Or none of these: structure that overlaps behaving
like separate pairs.

## What might happen

My guess: links learned as in C296; the hub wired more thickly than its associates; hub cues bring one associate more
often than both, but at counts too small to tell choice from independence; associate cues bring the hub fairly often and
the sibling rarely. Modulation may raise recall (C295's release) more than it makes choice. The surprise to watch for is
wandering: a cue that brings B, then the hub again, then C, over the 150 sweeps.
