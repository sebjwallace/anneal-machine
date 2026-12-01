# C269 · Part 3 · Mapping between latch and dark: design and what might happen

Written before any code for this part was run. Date: 2026-12-01. Added to C269 in place at the owner's request (backlog
B-01), after C270 and C271 showed that interesting behaviour tends to live in a balance and is found by mapping. Parts 1
and 2 (`run.js`, `out.txt`, `results.json`) are unchanged; this part has its own script and outputs (`map.js`,
`out-map.txt`, `results-map.json`).

C269 found, at one setting (tiring 0.25, recovery 0.95, temperature 0.25), that once a cue lets go a memory either latches
on forever (no tiring) or lasts one round and goes dark (tiring). This part maps the settings between, as evenly spaced
steps chosen here, and reports every one.

## Setup (as C269)

64 × 64 sheet, 100 memories of 48 (patch 8), gates r 8 (t 0.5), no rivalry. Half a memory held for 20 sweeps, then
released; nothing held after. 1,000 sweeps after release.

## Map A · one memory flashed

- **tiring rate**: 0 (control), 0.01, 0.02, 0.05, 0.1, 0.25;
- **recovery** (tiredness kept per sweep while off): 0.9, 0.95, 0.99;
- **temperature**: 0.25, 0.35, 0.5.

6 trials at each (the same sheets, memories and draws across settings). With rate 0, recovery doesn't matter; it's run
once per temperature.

## Map B · forty memories flashed at different times

40 of 100 memories flashed for 20 sweeps each, **at staggered times** (each starting at a random sweep within the first
200), so their tiredness is out of step; then 1,000 sweeps after the last release. Tiring 0, 0.02, 0.05, 0.1, 0.25 at
recovery 0.95; temperature 0.25, 0.35, 0.5; rivalry off. 3 sheets each.

## What counts as "something emerging" (set beforehand, in general terms)

- **Alive but not stuck**: activity still present at the end that isn't simply latched (map A: the flashed memory, or
  others, still on in the last 100 sweeps, *and* it relit at least once after going under 10%, or the sheet's activity
  changed by more than a quarter across the last 200 sweeps).
- **Self-sustained blinking**: two or more relightings after release, with no cue.
- **Wandering**: other memories lighting (a quarter on) after release.
- Map B: activity alive at the end between 2% and 80% of the sheet, and **turnover** (memories that were on at one
  check and off at a later one, or the reverse).

## Readings

Map A, per setting: how long the memory lasts (median), trials lasting to the end, relightings (mean, and trials with 2
or more), other memories lit, cells on at the end, and the share of trials marked "alive but not stuck". Map B, at 100,
500 and 1,000 sweeps after the last release: flashed memories a quarter on, others a quarter on, cells on, turnover.

## What might happen

Gentler tiring with slower build-up should let a memory last longer before dropping. Whether it ever relights depends on
whether a dropped memory's cells recover before every gate closes for good: once all its cells are off, nothing calls
them back, unless noise does. So I'd guess relighting only appears at the warmest temperature, if anywhere, and noise
may also light other memories (wandering), as C261 saw at 0.5 with more memories. Staggered flashes might let rested
memories be relit by tired neighbours, but at 100 memories few share enough to matter. The likeliest outcome is that the
map shows a gradual shift from latch to dark with nothing new between; a band of self-sustained activity would be new.
