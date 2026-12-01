# C262 · Avalanches: findings

Run: `node run.js` (about 45 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration from the physics list. **Nothing was
changed after the run, and no checks were added.**

**Accepted crutches:** memories placed at random; the poke (8 cells of one memory, held 3 sweeps); temperature 0.1; the
stopping rule; one radius; 128 pokes per density.

## In short

**Every density was below the tipping point. Pokes died out locally, and nothing ran across the sheet. But the spread
of sizes widened steadily as memories packed in, with the tail stretching about eightfold from 100 to 400 memories.**

- **No supercritical behaviour.** The largest avalanche at any density was 255 cells (6% of the sheet), and none of the
  two-humped pattern (fizzles plus sheet-wide runs) appeared. My guess that 300 to 400 memories would run everywhere was
  wrong at this temperature.
- **A poke rarely even completes its own memory.** On average under one memory reached a quarter on at 100 and 200
  memories, and about two at 400. This matches the weak recall at r = 4 under inhibition seen since C255: the sheet is
  heavily damped.
- **Density widens the spread.** The share that fizzled (under 8 cells) fell from 71% to 39%, the mean size went from 6
  to 24, and the largest went from 34 to 255. At 400 memories the counts fall off gradually across five doubling bins
  (8–15: 36, 16–31: 14, 32–63: 14, 64–127: 11, 128–255: 3). That's broader than below, but cut off well short of the
  sheet, so it isn't a power law. It's what approaching the edge from below looks like, not being at it.
- **Small fragments are left behind.** About half of all pokes left something on when the sheet stopped changing (mean 7
  to 13 cells): pieces that hold themselves at 0.1 without completing. More at higher densities hit the 300-sweep limit
  still changing (1% to 12%), so the bigger avalanches also tend to linger.

## Results (128 pokes per density)

| memories | fizzled | mean size | largest | memories reached | left something on | hit the limit | mean length |
|---|---|---|---|---|---|---|---|
| 100 | 71% | 5.7 | 34 | 0.4 | 58% (7 cells) | 1% | 21 sweeps |
| 200 | 59% | 7.4 | 40 | 0.4 | 55% (7 cells) | 2% | 25 sweeps |
| 300 | 52% | 15.9 | 118 | 0.8 | 59% (10 cells) | 7% | 50 sweeps |
| 400 | 39% | 24.3 | 255 | 1.9 | 51% (13 cells) | 12% | 59 sweeps |

**Sizes in doubling bins** (cells that came on, not counting the poked 8):

| memories | 0 | 1 | 2–3 | 4–7 | 8–15 | 16–31 | 32–63 | 64–127 | 128–255 | 256+ |
|---|---|---|---|---|---|---|---|---|---|---|
| 100 | 13 | 11 | 37 | 30 | 28 | 8 | 1 | 0 | 0 | 0 |
| 200 | 7 | 9 | 30 | 29 | 43 | 7 | 3 | 0 | 0 | 0 |
| 300 | 1 | 6 | 23 | 37 | 23 | 14 | 19 | 5 | 0 | 0 |
| 400 | 3 | 7 | 13 | 27 | 36 | 14 | 14 | 11 | 3 | 0 |

## Reading it

**Set beside C261, temperature looks like the stronger dial.** In C261, at 0.5 with 300 memories, activity lit from
noise and spread into one connected territory across the sheet. Here, at 0.1, a deliberate poke at the same density
mostly dies within a patch. So the sheet goes from damped to spreading somewhere between those temperatures, and the
tipping point (if there is a sharp one) sits along temperature at least as much as along density. This experiment
didn't vary temperature, so where exactly is open.

**Nothing in the sheet tunes itself to the edge.** In a sandpile the pile's own slope keeps it at the tipping point
without anyone setting it. Here the distance from the edge is set by hand (density, temperature, inhibition), and
avalanches don't change any of those, so there's no reason for it to sit at the edge on its own. That's a structural
point about this substrate, not just this run: self-organised criticality would need something that pushes back,
such as tiring that grows with spread or a cap that follows activity (C247), so that big avalanches make the next
one smaller and quiet spells make it bigger.

**The left-behind fragments are interesting in their own right.** Half the pokes leave a few cells holding each other
up without completing any memory, stable at this temperature. They're small partial assemblies that stay put after the
input has gone: a trace of where the poke happened, with no learning involved.

## What it means (observations for the table)

- **At a cold temperature, the sheet is below its tipping point at every density tried.** Disturbances stay local.
- **Packing memories more densely brings it closer to the edge**, widening the range of avalanche sizes without
  reaching a power law.
- **Temperature appears to move it further than density does** (C261 against this), so the edge probably lies along
  temperature.
- **Nothing here holds the sheet at the edge by itself.** That would need a mechanism that pushes back against spread.
- **Pokes leave small self-holding fragments behind** about half the time.

## What was given by hand (how much to trust it)

The poke's size and length, temperature 0.1, the stopping rule (3 quiet sweeps, or 300), four densities, one radius, 128
pokes each. Sizes count cells that were ever on, so a cell that flickered once counts the same as one that stayed.

## Noted, not pursued

A sweep along temperature to find where avalanches change from local to sheet-wide, and whether the edge is sharp; a
pushback mechanism (tiring, or a cap that follows activity) to see whether the sheet then finds the edge by itself;
repeated pokes without clearing, sandpile-style, so each lands on what the last left behind; what the left-behind
fragments are and whether they shape the next poke.

---

## Part 2 · Avalanches along temperature (added 2026-12-01)

Added in place at the owner's request (backlog B-09), after C270, C271 and C269 Part 3 showed interesting behaviour
tends to live in a balance and is found by mapping. **Part 1 above is unchanged.** Design in
`hypothesis-temperature.md`, written before this part ran, including the steps and what would count as "something
emerging". Run: `DENSITY=300 node temperature.js` and `DENSITY=400 node temperature.js` (about 3.5 and 4 minutes each;
`out-temperature-300.txt`, `out-temperature-400.txt`, and matching `results-temperature-*.json`). **Nothing was changed
after the runs, and no checks were added.**

Size here counts only cells that stayed on 3 or more sweeps in a row (so noise flickers don't count), and every sheet
also had an **unpoked** control run, to show what noise alone does.

### In short

**At 400 memories there's a window, around temperature 0.2 to 0.25, where a single poke sets off avalanches of widely
different sizes, from a few cells to several hundred, spread across seven doubling bins with no gaps, and far larger than
noise alone produces on the same sheets. That's the closest this arc has come to the edge. Above it, noise lights the
sheet by itself and pokes stop mattering; below it, pokes stay local. At 300 memories, noise took over before
avalanches got big: no such window. Nothing looked like a sharp edge; the change was gradual.**

- **400 memories, 0.2:** sizes 8+ to 512+ (counts 1, 13, 19, 5, 4, 3, 3): rising to a peak at 32 to 63 cells, then a long
  falling tail up to 634 cells. Mean 108, against an unpoked control of 21 and 29. This meets the broad-spread mark set
  beforehand (six or more bins, falling gradually, no gap), though with a hump at the small end rather than a straight
  power law.
- **400 memories, 0.25:** sizes 32+ to 512+ (11, 13, 8, 5, 11): broad, but with a second bump at the largest sizes, a
  hint of the two-humped shape past the edge. Mean 246 against a control of 49 and 95.
- **400 memories, 0.3 and up:** the control caught up (289 and 842 at 0.3, about 1,000 at 0.35 and 0.4, 1,400 at 0.5):
  the warm sheet lights itself, and poke sizes track the noise. Here, reaching a quarter of the sheet (10% at 0.35, 52% at
  0.4, 100% at 0.5) is the sheet's own warmth, not the poke.
- **300 memories:** the broadest spread was at 0.15 (1+ to 64+, peaking at 16 to 31 cells; largest 100), and from 0.2
  the control was as large as the pokes (0.25: poke mean 49, control 28 and 59). Avalanches grew steadily with
  temperature, but noise grew with them: there was no temperature where pokes ran large while noise stayed small.
- **Never quiet once warm.** From 0.2 up, every avalanche ran to the 200-sweep limit: the warm sheet keeps flickering, so
  "the end of an avalanche" stops being well defined. Sizes there are what accumulated in 200 sweeps.

### Results (48 pokes per setting; size = cells on 3+ sweeps in a row)

**400 memories**

| temperature | fizzled | mean | largest | sizes by doubling bin (1+, 2+, 4+, …, 1024+) | control (unpoked) |
|---|---|---|---|---|---|
| 0.1 | 63% | 25 | 202 | 6, 9, 8, 9, 2, 1, 2, 4, 0, 0, 0 (0: 7) | 0, 0 |
| 0.15 | 15% | 46 | 244 | 0, 0, 7, 16, 12, 5, 1, 7, 0, 0, 0 | 6, 13 |
| **0.2** | 0% | **108** | **634** | 0, 0, 0, 1, 13, 19, 5, 4, 3, 3, 0 | **21, 29** |
| **0.25** | 0% | **246** | **796** | 0, 0, 0, 0, 0, 11, 13, 8, 5, 11, 0 | **49, 95** |
| 0.3 | 0% | 451 | 945 | 0, 0, 0, 0, 0, 1, 1, 16, 9, 21, 0 | 289, 842 |
| 0.35 | 0% | 760 | 1103 | …, 1, 8, 34, 5 | 940, 1007 |
| 0.4 | 0% | 1020 | 1385 | …, 23, 25 | 998, 1100 |
| 0.5 | 0% | 1489 | 1695 | …, 48 (all 1024+) | 1401, 1421 |

**300 memories**

| temperature | fizzled | mean | largest | sizes by doubling bin (1+, 2+, …, 512+) | control |
|---|---|---|---|---|---|
| 0.1 | 69% | 8 | 47 | 7, 10, 7, 6, 6, 3, 0 (0: 9) | 0, 0 |
| **0.15** | 31% | 18 | 100 | 3, 6, 5, 9, 15, 8, 1 (0: 1) | 0, 9 |
| 0.2 | 4% | 26 | 89 | 0, 0, 2, 8, 28, 8, 2 | 5, 28 |
| 0.25 | 0% | 49 | 96 | …, 9, 30, 9 | 28, 59 |
| 0.3 | 0% | 85 | 185 | …, 1, 6, 37, 4 | 58, 67 |
| 0.35 | 0% | 152 | 362 | …, 22, 23, 3 | 87, 136 |
| 0.4 | 0% | 233 | 368 | …, 31, 17 | 228, 215 |
| 0.5 | 0% | 499 | 717 | …, 27, 21 | 483, 717 |

Every avalanche in the results files.

### Reading it

**The edge sits where the poke's own spread outruns the noise.** Warmth does two things at once: it helps a poke spread
(cells near threshold tip over), and it lights the sheet by itself. Where memories are dense (400), spreading gets going
at a lower temperature than self-lighting does, so there's a band (0.2 to 0.25) where a poke can set off anything from
a small slide to a large one while the sheet left alone stays fairly quiet. Where memories are sparser (300), the two
arrive together, and pokes never stand out from the noise.

**It isn't a clean sandpile.** The spread at 400 and 0.2 rises to a peak before its long tail, rather than falling
straight from the smallest sizes, and by 0.25 a second bump appears at the largest sizes. And nothing in the substrate
holds it at the edge by itself (Part 1's point still stands): the window was found by mapping temperature, and density
has to be high enough for there to be one at all.

**Measurement caveat.** Once warm, nothing ever went quiet, so sizes are what accumulated within 200 sweeps, and the
3-sweeps-in-a-row rule decides what counts as part of an avalanche. The comparison with the unpoked control is what
makes the 0.2 to 0.25 window meaningful.

### What it means (observations for the table)

- **With memories dense enough, there's a band of temperature where a single poke can set off avalanches of every size
  from small to large**, well above what noise alone does: the closest this arc has come to the edge.
- **The band sits where spreading outruns self-lighting**; with sparser memories the two arrive together and there's no
  band.
- **The change is gradual, not sharp**, and the shape isn't a clean power law.
- **Again, the interesting behaviour lived only in the balance**, found by mapping.

### What was given by hand (how much to trust it)

The steps (temperature 0.1 to 0.5, two densities), the poke, the 200-sweep limit, the 3-in-a-row rule for counting, 48
pokes per setting. The window at 400 is two steps wide; a finer map around 0.15 to 0.3 would say more.

### Noted, not pursued (B-09 kept open for these)

A finer map around 0.15 to 0.3 at 400 and 500 memories; a pushback mechanism (tiring that grows with spread, or a cap
that follows activity) to see whether the sheet then finds and holds the band by itself; sandpile-style repeated pokes
without clearing.
