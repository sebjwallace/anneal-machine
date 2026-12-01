# C270 · Patterns that become assemblies: findings

Run: `node run.js` (the first run, about 80 seconds); `CHECK=1 node run.js` (the check, about 90 seconds); `node
diag-ramp.js` (a diagnostic, seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. The first experiment in the developmental category.

**Disclosed after the first run:**

1. **A check** (`CHECK=1`; `out-check.txt`, `results-check.json`): in the first run, rivalry (or tiring) wiped out the
   random start on the first sweep and nothing ever relit. Borrowed from development, where inhibition matures after
   excitation, the check lets rivalry grow from nothing to its full strength (β 0.5) over the pattern stage instead of
   being there from the start. Nothing else changed.
2. **A diagnostic** (`diag-ramp.js`, `out-diag.txt`): I first described the check as the sheet flooding and then
   switching off all at once. I hadn't measured that, so I traced cells on through the check's pattern stage (first
   run, R 4 and 8). It showed I was wrong (below). It changes no result.

No viewer was built: there was nothing on the sheet during bonding to watch. (`viewer-data.json` and
`viewer-data-check.json` hold the recorded frames, all but empty.)

**Accepted crutches:** the starting gate of every cell (neighbours within 2, t 0.25), rivalry's strength and reaches,
temperature, the 20% random start, the bonding rule, the growth schedule in the check.

## In short

**No assemblies grew, in any setting, in either run: the sheet ended either fully on or fully dark before bonding could
start. But the diagnostic found that, as rivalry grew, there was a stretch where a few hundred cells stayed on alongside
darkness, for a hundred to two hundred sweeps, before rivalry grew past it. The design walked past the one window where
a pattern might have lived.**

- **No rivalry: flood.** Local encouragement alone lit every cell within a few sweeps, every time, and it stayed that
  way. With every cell on, bonding has nothing to choose: no gates formed (each cell's starting gate was already fully
  open, so the 80% rule skipped it).
- **Tiring with no rivalry: dark.** The flood tired as one and went dark, as in C269.
- **Rivalry from the start: dark on the first sweep.** A 20% random start gives every cell several non-partners on
  within reach; rivalry pushed everything off at once, and at temperature 0.3 nothing relit. The same as C261's jumble.
- **Rivalry growing (the check): flood, a partial stretch, then dark.** Traced (diagnostic), R 4: the sheet was fully on
  by sweep 5 and stayed so to about sweep 100, then fell to 554 cells on by 150, 298 by 200, 79 by 250, and 6 at 300
  (under 40 from sweep 259, rivalry about 0.43). R 8: fully on by sweep 10, then 729 by 50, 366 by 100, 247 by 150, 177
  by 200, 33 by 250, 0 at 300. So activity didn't vanish in one step: there was a long stretch where part of the sheet
  stayed on. What shape it had (spots, stripes, or scattered) wasn't measured. By the time bonding began (rivalry at
  full 0.5), it was gone in every run.
- **My prediction of a flood without rivalry was right; my guess of spots spaced by rivalry's reach didn't happen at
  the balance I chose.** I'd flagged in advance that all-on or all-dark was possible.

## Results (4 runs per setting; cells on at the end of the pattern stage / at the end of bonding, per run)

| rivalry reach | tiring | first run | check (rivalry growing) |
|---|---|---|---|
| none | 0 | 4096 / 4096 every run | 4096 / 4096 every run |
| none | 0.25 | 0 to 2 / 0 | 0 to 2 / 0 |
| 4 | 0 | 0 to 2 / 0 | 0 to 6 / 0 |
| 4 | 0.25 | 0 to 2 / 0 | 0 to 2 / 0 |
| 6 | 0 | 0 to 2 / 0 | 0 to 4 / 0 |
| 6 | 0.25 | 0 to 2 / 0 | 0 to 2 / 0 |
| 8 | 0 | 0 to 2 / 0 | 0 to 2 / 0 |
| 8 | 0.25 | 0 to 2 / 0 | 0 to 2 / 0 |

Gates formed: 0 everywhere. Assemblies grown: none, so the memory test had nothing to test.

**Diagnostic** (check, first run, no tiring; cells on at sweeps 1, 2, 5, 10, 50, 100, 150, 200, 250, 300):

| reach | cells on | under 40 from |
|---|---|---|
| 4 | 2251, 3558, 4096, 4096, 4096, 4096, 554, 298, 79, 6 | sweep 259 (rivalry ≈ 0.43) |
| 8 | 2144, 3320, 4077, 4096, 729, 366, 247, 177, 33, 0 | sweep 245 (rivalry ≈ 0.41) |

## Reading it

**Again two resting states with nothing stable between them, at fixed settings.** All on (encouragement wins) or all
dark (rivalry or tiring wins). This is the third time this arc that the substrate has shown that shape (C261's jumble,
C269's latch or dark), now on a sheet with no memories at all. With only these ingredients and a fixed balance, the
substrate seems to fall to one side or the other.

**But a slowly changing balance passes through something in between.** As rivalry grew, part of the sheet stayed on
for a long stretch, shrinking as rivalry rose. In pattern-forming systems, that in-between stretch is exactly where
spots or stripes would sit. Whether these were spots, and whether they'd hold steady if rivalry stopped growing there,
is the open question, and it's the one that matters for the original idea. The design fixed bonding at full rivalry, so
it never got to bond what lived in the window.

**Nothing here bears on associative memory yet.** No assemblies grew, so the step that keeps this experiment inside
associative memory (testing grown assemblies as memories) never happened. That's the honest status.

## A lesson across experiments: the interesting things live in a balance

Added after the write-up, at the owner's request, because this run made a pattern across the arc hard to miss.

**Out of balance, the substrate shows nothing.** Again and again, a setting too far one way or the other has given a
plain, dead outcome, and the interesting behaviour, if any, sat between:

- C261 (domains): cold, the sheet stayed silent; warm, it lit and spread everywhere. Nothing in between was looked at.
- C262 (avalanches): at a cold temperature every density was below the tipping point; the edge itself was never
  reached.
- C264 (resonance), first run: tiring too strong for the cue left the memory dark, with no rhythm to resonate. The
  resonance only showed once the balance between tiring and cue gave a real blink.
- C269 (cues let go): untired, a memory latches forever; tired, it goes dark for good. Nothing between was found at
  the one setting tried.
- C270 (this run): all on, or all dark, at a fixed balance; the one in-between stretch was passed through, not held.

**So finding the balance is part of the work, not a nuisance.** In novelty search, much of what turns up is noise and
dead ends; the point is to notice when something recognisably interesting emerges (a pattern, a structure, a
behaviour), and that often only happens in a narrow band of settings. An experiment that runs at one setting, out of
balance, can miss the very thing it was built to look at, as this one did.

**How to hunt for the balance without cheating.** The danger is fine-tuning: turning knobs until the result we hoped for
appears, then presenting that setting as if it were natural. The safeguards, from here on:

- **Map, don't tune.** Sweep a setting across its whole range in even steps, chosen before running, and report every
  step, including the dead ones. The result is a map of where things happen, not a single chosen setting.
- **Look for anything, not something.** Write down beforehand what would count as "something emerging" in general terms
  (activity holding steady alongside darkness, a repeating pattern, structure forming), not what we hope it will look
  like.
- **Name every hand-set choice as a crutch.** Where a balance was found by searching, say so, and say how wide the band
  was: a behaviour that lives only in a sliver of one setting is a different finding from one that holds across a range.
- **Disclose every look after the first run**, as always, and keep the first run's outputs.

## What it means (observations for the table)

- **A blank sheet with local encouragement and farther-reaching rivalry, at a fixed balance, ends all on or all dark.**
  No pattern, no grown assemblies.
- **With rivalry growing slowly, there's a long in-between stretch** where part of the sheet stays on, before rivalry
  grows past it. Its shape wasn't measured.
- **Bonding needs something to bond.** A flood gives nothing to choose; darkness gives nothing at all.
- **The developmental question (can a substrate lay out its own assemblies?) remains open**; this run didn't reach it.

## What was given by hand (how much to trust it)

The starting gates (reach 2, t 0.25), rivalry's strength (0.5) and reaches, temperature 0.3, the 20% start, the growth
schedule, bonding only at full rivalry. The two-state result is for this balance; the in-between stretch suggests other
balances exist where activity coexists with darkness.

## Noted, not pursued (in the backlog as B-18)

Holding rivalry steady inside the in-between window (around 0.15 to 0.4 here) and looking at what's on (spots? their
spacing?) with a viewer, and bonding there; mapping where, across rivalry strength, threshold and temperature, on and
off coexist at all (a map of where, not a search for spots).
