# C295 · Modulation on a learned substrate: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-47, the last item of the modulation
thread, standing on C294's local learning (the owner's choice). **Where it sits: exploratory.**

## The question

C293: modulation sent along the wiring (each module's discomfort to the modules it reaches, inhibitory) turned
cooperation between joined modules into turn-taking and left a mosaic of local winners. C294: learning made local learns a
world's pairs. C286 to C288: recall is braked by self-balancing and freed by rest. **On a substrate that has learned, what
does local modulation do to recall and to rest?** Does it make recall choose (one associate at a time), help recall
through the brake, or silence it? Does it change what rest replays?

## The learned substrates

C294's local learning, rebuilt exactly (same code and seeds): **learned** (world of pairs, wiped between episodes:
C294's wipe-pairs, 2,018 partner gates, recall 19.5% / 0.0%) and **control** (no pairs: C294's wipe-none). Each is the
state at the end of learning: its gates, offsets and running averages. Learning is off from here on.

## Modulation (C293's, made per cell)

Each module's discomfort: its 16 cells' mean running average minus the target (0.03), in percentage points. Each cell's
threshold is shifted by gain × the sum of the discomforts of the source modules of **its own bundle gates** (the modules it
learned to listen to), **inhibitory** with direction (a busy source raises the cell's threshold; a quiet one lowers it):
C293's form that made a mosaic and the first hint of calm. **Gain: 0, 0.05, 0.1, 0.2, 0.4.** Self-balancing keeps running
during every test (cells' running averages and offsets move from their learned values), so discomfort can change; each
test starts from a copy of the learned state.

## Tests (chosen beforehand)

1. **Single recall:** each of the 64 things held for 3 sweeps on a cleared sheet, then 30 sweeps free; partner's modules
   lit against other things' (as C286, but with the regulator running).
2. **Two cues at once:** 32 pairs of unrelated things (A and C, not partners), held together for 3 sweeps, then 30 sweeps;
   for each, whether **both** partners (B and D) come back (2 or more of their 4 modules lit), **one**, or **none**, and
   other things lit.
3. **Rest:** cleared, no input, 3,000 sweeps (C287): activations of things (2 of 4 modules lit), how many things active at
   once, and replay (partner active within 20 sweeps of an activation, against other things).

Temperature 0.2. The same tests on the control substrate.

## The arithmetic, done beforehand

- With two things cued, their four learned partner routes all start to relay. A partner module receiving relay from a busy
  source also receives that source's discomfort through the same gate: at gain 0.2, a source module lit (16 cells on) runs
  its average up by about 0.01 × (1 − avg) per sweep, so its discomfort climbs from about 0 to 10 or more points within 30
  sweeps, shifting receivers' thresholds by 2 or more, against a relay margin of about +3: modulation should start to brake
  relay within the test, more at higher gains.
- Both partners are reached through different routes, so competition between them would have to come through shared
  modules or rivalry, not directly: a "one wins" outcome isn't guaranteed even if modulation acts.
- At rest, C287's waking came from offsets drifting down in quiet; quiet sources send negative discomfort, which with
  inhibitory coupling lowers receivers' thresholds further: modulation should make waking earlier and more frequent at
  rest, and busy pairs should restrain what they reach.

## Readings

Per substrate and gain: single recall (partner against others), the two-cue outcome counts (both, one, none) and others
lit, rest's activations, mean things active at once, replay ratio.

## What counts as "something emerging" (set beforehand, in general terms)

Recall stronger or weaker with modulation; two cues giving one partner back more often than both (choice), or both more
often (association); rest changing: fewer pairs at once, more turn-taking, faster or slower wandering; anything else.

## What was given by hand

C294's crutches (the partner search, the wipe during learning, the world encoder, deletion, the fixed hierarchy); C293's
module-level discomfort computed by the code; gains, tests and readings.

## What might happen

My guess: at weak gains, recall is little changed; at 0.2 to 0.4, single recall weakens (busy partners restrain their
receivers), and with two cues, one partner back becomes more common than both. At rest, more waking, with pairs taking
turns rather than overlapping. The control shows modulation's effect without learned structure (no partner recall at any
gain).
