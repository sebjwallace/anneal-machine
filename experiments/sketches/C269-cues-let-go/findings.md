# C269 · Cues let go: findings

Run: `node run.js` (about 100 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. **Nothing was changed after the run, and no checks
were added.**

**Accepted crutches:** the flash (half a memory held for F sweeps); one tiring rate; one temperature; inhibition's reach
and strength; 12 trials (Part 1), 4 sheets (Part 2).

## In short

**Once the cue lets go, the substrate does one of two things, with nothing in between. Without tiring, whatever was lit
stays lit forever, exactly as it was. With tiring, everything goes dark within about fifty sweeps and never comes back.
No memory relit itself even once, no activity wandered, and with forty memories lit, nothing kept circulating. The
blinking, rhythms, regions and resonance of C249 to C268 were all driven by the held cue relighting tired memories.**

- **No tiring: stuck on.** A flashed memory stayed fully on to the end in every trial, whatever the flash length (5, 20
  or 100 sweeps), and nothing else changed (outside it, 0 to 6 cells on). With forty flashed and no rivalry, the whole
  sheet flooded during the flash (2,743 cells on; 58.5 of the 60 never-cued memories lit) and stayed exactly so to the
  end. With rivalry it settled to 29 of the 40 and 22 never-cued memories, about 800 cells, and stayed.
- **Tiring: one last blink, then dark.** A flashed memory lasted a median of 32 sweeps after a short flash, 17.5 after
  20, and **2** after 100. Zero relightings in 72 trials. Nothing else was on at the end. With forty flashed, the sheet
  was completely dark by sweep 50 after release, with or without rivalry.
- **A longer flash made it die sooner.** The memory's free cells tire during the flash; by the end of a long flash
  they're worn out (only 68% on at release after 100 sweeps), so release takes away the only thing holding them up.
- **Rivalry made no difference to one memory alone** (nothing nearby was on to compete), and trimmed what stayed on with
  many and no tiring.
- **No wandering.** At no setting did activity drift from the flashed memory to another one: it stayed put or vanished.

## Results

**Part 1 · one memory flashed** (12 trials; rivalry off and on gave identical rows, since nothing else was on)

| tiring | flash | X at release | X on: 1–10 · 11–50 · 51–200 · 201–600 after | lasts (median) | to the end | relightings | ends: on / gone / elsewhere |
|---|---|---|---|---|---|---|---|
| none | 5 | 100% | 100% · 100% · 100% · 100% | 600 | 12 | 0 | 12 / 0 / 0 |
| none | 20 | 100% | 100% · 100% · 100% · 100% | 600 | 12 | 0 | 12 / 0 / 0 |
| none | 100 | 100% | 100% · 100% · 100% · 100% | 600 | 12 | 0 | 12 / 0 / 0 |
| 0.25 | 5 | 100% | 100% · 53% · 0% · 0% | 32 | 0 | 0 | 0 / 12 / 0 |
| 0.25 | 20 | 100% | 100% · 18% · 0% · 0% | 17.5 | 0 | 0 | 0 / 12 / 0 |
| 0.25 | 100 | 68% | 39% · 9% · 0% · 0% | 2 | 0 | 0 | 0 / 12 / 0 |

**Part 2 · forty memories flashed for 20 sweeps** (4 sheets; flashed memories a quarter on, of 40 · never-cued, of 60 ·
cells on)

| tiring, rivalry | at release | 10 after | 50 after | 200 after | 600 after |
|---|---|---|---|---|---|
| none, off | 40 · 58.5 · 2743 | 40 · 58.5 · 2743 | 40 · 58.5 · 2743 | 40 · 58.5 · 2743 | 40 · 58.5 · 2743 |
| none, on | 40 · 37 · 1136 | 30 · 22 · 813 | 29.8 · 21.8 · 810 | 29.3 · 21.5 · 805 | 29 · 21.8 · 803 |
| 0.25, off | 40 · 58.5 · 2743 | 40 · 58.3 · 2729 | **0 · 0 · 0** | 0 · 0 · 0 | 0 · 0 · 0 |
| 0.25, on | 40 · 33.3 · 1027 | 19.3 · 9 · 541 | **0 · 0 · 0** | 0 · 0 · 0 | 0 · 0 · 0 |

## Reading it

**The substrate has two resting states here, and both are fixed.** A complete memory, untired, holds every one of its
cells above threshold, and at this temperature nothing knocks it off, so it stays on forever, like a latch. With tiring,
every cell that's on is wearing itself down, and when a memory's cells drop, its gates close and nothing reopens them:
the cells need a push from outside to come back, and the cue was that push. Without it, one round of activity is all
there is.

**So the cue was carrying the rhythm.** C249 to C268 found blinking, rhythms set by size and cue, resonance, in-step
regions and taking turns. All of those depended on held cells that never tired, relighting the memory after each drop.
They describe how the substrate responds to a steady input, not what it does by itself. That's still a real property
(a sustained input is a real situation), but it isn't self-sustained rhythm. C265's finding that the cue sets the rhythm
was the clue.

**Many memories don't rescue it.** I'd wondered whether forty memories sharing cells might relight each other in turn and
keep activity circulating. They didn't: they all tired together, having been lit together, and went dark together.
Relighting would need some memories to be rested while others are tired, and lighting them all at once synchronised
their tiredness.

**Without tiring, no rivalry floods.** Even a short flash of forty memories lit nearly everything on the sheet, through
shared cells, and it stayed lit: the spill C268 saw between regions, with nothing to stop it.

## What it means (observations for the table)

- **Without a held input, the substrate either latches or goes dark.** Untired, a lit memory stays on indefinitely
  (persistent activity, a crude holding in mind); tired, it lasts one round and goes dark for good.
- **The rhythms of C249 to C268 were driven by the held cue.** They're responses to a steady input, not self-sustained.
- **No memory relit itself, and nothing wandered**, at any setting here.
- **Many memories lit together tire together** and go dark together; they don't keep each other going.
- **A longer flash shortens what follows** when cells tire, because they're worn out by release.

## What was given by hand (how much to trust it)

One tiring rate and recovery (gentler tiring, or faster recovery, might sit between latch and dark), one temperature
(more noise might relight a rested memory), the flash (half held), 12 trials and 4 sheets. These show that, at these
settings, there was nothing between the two states; they don't show that nothing between exists.

## Noted, not pursued

A sweep of tiring rate and recovery, and of temperature, between latch and dark: is there a narrow middle where
activity keeps going on its own (relit by noise, or by rested neighbours)? Memories flashed at different times, so their
tiredness is out of step, which might let them relight each other. Tiring that saturates (a cell can't be more than so
tired) rather than growing without limit. What an untired latch does when a second cue arrives (does the new one
replace it, join it, or get refused?).

---

## Part 3 · Mapping between latch and dark (added 2026-12-01)

Added in place at the owner's request (backlog B-01), after C270 and C271 showed interesting behaviour tends to live in
a balance and is found by mapping. **Parts 1 and 2 above are unchanged.** Design in `hypothesis-map.md`, written before
this part ran, including the map's steps and what would count as "something emerging". Run: `node map.js` (about 85
seconds; `out-map.txt`, `results-map.json`).

**Disclosed after the map ran:** a diagnostic (`node diag-map.js`, about 3 minutes; `out-diag-map.txt`). The map's
turnover reading counted memories switching on and off together, so it couldn't tell activity circulating from activity
slowly fading. The diagnostic reruns Map B's one live band (tiring 0.02) on the same sheets for 3,000 sweeps, counting
switches each way. It changes no result.

### In short

**One memory on its own never relit, anywhere on the map: gentler tiring only made it last longer before fading, in
almost exact proportion, like a timer. But forty memories flashed at different times, with gentle tiring, kept the sheet
alive with no cue at all in four of nine long runs: memories switched off and others switched back on, and activity
waxed and waned for 3,000 sweeps. That's the first self-sustained activity of this arc. It lives in a narrow band (one
tiring step of five) and is fragile: in the other runs the sheet died, sometimes all at once.**

- **Map A, one memory: a timer, not a rhythm.** No relighting in any of the 288 trials. How long it lasted after release
  followed the tiring rate: about 19 sweeps at 0.25, 65 at 0.1, 150 at 0.05, 380 to 430 at 0.02, and 760 to 950 at
  0.01 (sometimes to the end), roughly the same at every temperature and recovery. Recovery barely mattered, because a
  memory that never relights never uses it. Without tiring, it latched to the end as before. Nothing wandered: about one
  other memory lit at most.
- **Map B, forty memories at staggered times, at the outset: a flood.** By 100 sweeps after the last release, nearly
  every memory on the sheet was lit (about 99 of 100), as in Part 2. What happened after depended on tiring.
- **No tiring: latched** (all lit, nothing changing). **Tiring 0.05 and up: dark** within 500 sweeps (one revival at
  temperature 0.35 died by 1,000).
- **Tiring 0.02: alive, with turnover.** At 1,000 sweeps, activity was still present in 2 of 3 sheets at every
  temperature. The diagnostic (3,000 sweeps, switches counted each way) shows what it was:
  - **sustained with real relighting** in 4 of 9 runs: temperature 0.35 sheet 0 (lit memories 63, 58, 64, 38, 55, 63, 38,
    53, 64 every 250 sweeps from 1,000, with 8 to 26 switching **on** in several intervals), 0.35 sheet 2 (small and
    steady: 7 to 13 lit, switching on and off), 0.5 sheet 0 (91 down to 49 and back to 64, up to 15 switching on per
    interval) and 0.5 sheet 2 (74 to 93, up to 19 switching on per interval);
  - **died** in the other 5: two at once (98 or 99 memories off between two checks), the rest after a slow fade, one
    after a revival (temperature 0.25 sheet 2: 34 lit, then 85 again, then 0).

### Results

**Map A** (one memory; how long it lasted after release, median of 6, by tiring and temperature; recovery 0.9 to 0.99
gave nearly the same)

| tiring | 0.25 | 0.35 | 0.5 |
|---|---|---|---|
| 0 | 1,000 (to the end) | 1,000 | 1,000 |
| 0.01 | 787 to 947 | 785 to 925 | 764 to 944 |
| 0.02 | 380 to 383 | 381 to 428 | 382 to 420 |
| 0.05 | 146 to 148 | 146 to 155 | 150 to 167 |
| 0.1 | 65 | 65 to 73 | 67 to 71 |
| 0.25 | 19 | 18 to 20 | 19 |

Relightings: 0 everywhere. "Alive but not stuck": only at tiring 0.01 (0 to 2 of 6), all slow fades rather than
relighting.

**Map B** (forty flashed at staggered times; flashed memories lit · others lit · cells on, at 100 / 500 / 1,000 after the
last release; 3 sheets)

| temperature | tiring 0 | 0.02 | 0.05 | 0.1 and 0.25 |
|---|---|---|---|---|
| 0.25 | all lit, unchanged | 40 · 60 · 2680 / 14 · 23 · 948 / 6 · 8 · 300 | dark by 500 | dark |
| 0.35 | all lit, unchanged | 40 · 60 · 2690 / 24 · 32 · 1464 / 11 · 15 · 692 | 7 · 11 · 367 / 11 · 17 · 704 / dark | dark |
| 0.5 | all lit, unchanged | 40 · 60 · 2698 / 24 · 37 · 1551 / 22 · 36 · 1481 | dark by 500 | dark |

**Diagnostic** (tiring 0.02, 3,000 sweeps; memories lit every 250 sweeps, with the number switching on and off): every
run in out-diag-map.txt. Sustained with relighting in 4 of 9 runs; died in 5.

### Reading it

**One memory can't relight itself; many can relight each other.** A lone memory, once its cells tire and drop, has
nothing to call it back: its own gates are closed, and no neighbour is on. On a sheet where many overlapping memories are
lit and tiring at different times, a memory that has dropped and rested is surrounded by others still on, which share
cells with it and call it back. Then it carries others. Activity hands itself around. The staggered start gave the
memories different tiredness to begin with, and the flood made sure everything overlapping was in play.

**It's a balance, and a narrow one.** Too little tiring and everything latches; too much and everything goes dark before
anything can be relit. Only one step of the five tried (0.02) sat between, and even there it survived in under half the
runs. Where it died all at once, the whole sheet seems to have tired in step and dropped together, the same failure as
Part 2.

**Temperature helped, a little.** Sustained runs came only at 0.35 and 0.5; at 0.25, one run revived once and then died.

**For associative memory:** this is the first case in the arc of activity that keeps itself going without input,
carried between memories by their overlaps. It's sheet-wide, not one memory held in mind, and it starts from a flood,
so it's closer to the substrate idling than to remembering something in particular. What's circulating, and whether
there's any order to which memories relight, isn't known yet.

### What it means (observations for the table)

- **A lone memory after its cue lets go is a timer**: gentle tiring sets how long it lasts, and it never relights.
- **Many overlapping memories at gentle tiring can keep activity alive with no cue**, memories relighting one another,
  waxing and waning for thousands of sweeps.
- **It lives in a narrow band** (one tiring step of five here) and survived in 4 of 9 long runs; elsewhere it latched,
  faded, or died all at once.
- Again, interesting behaviour lived only in the balance.

### What was given by hand (how much to trust it)

The map's steps (tiring, recovery, temperature) and the flash; Map B's staggering (within 200 sweeps) and 40 memories,
which flooded the sheet; no rivalry; 3 sheets per setting and 9 long runs in the diagnostic. The band is one tiring step
wide in this map, so a finer map around 0.01 to 0.05 would say how wide it really is.

### Noted, not pursued (added to the backlog as B-20)

What's circulating: which memories relight, in what order, and whether it travels (a viewer); a finer map of tiring
around 0.02, and of how many memories are flashed (does it need a flood?); why some sheets die all at once; rivalry with
it, which might stop the flood while letting circulation continue.
