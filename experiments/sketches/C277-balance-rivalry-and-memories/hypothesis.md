# C277 · Balance, rivalry and memories: design and what might happen

Written before any code was run. Date: 2026-12-01. Frontier F-01, backlog B-25, the owner's choice after C276. C275:
self-balancing held a blank sheet **with rivalry** in its band across most of the range. C276: on C269's memory sheet,
**which has no rivalry**, the same self-balancing made the whole sheet swing between flood and darkness together, and lost
the hand-found circulation. The lead: rivalry is what makes neighbouring cells differ, and self-balancing seems to need
that. This adds rivalry to the memory sheet, with and without self-balancing. No outcome is aimed at.

## Setup

This folder's own copies of the lab (with C275's per-cell offset) and the sheet. C269 Part 3's sheet: 64 × 64 wrapping,
100 memories of 48 (patch 8), gates within 8 (t 0.5), recovery 0.95, temperature 0.35; 40 of the 100 memories flashed
for 20 sweeps each at staggered times (starting within the first 200), then 3,000 sweeps after the last release.

**Rivalry** (C267, C268): inhibition from non-partners within 4, at strength β.
**Self-balancing** (C275, unchanged): running average rate 0.01; offset += speed × (average − target), within ±10, on cells
with gates.

## The map (chosen beforehand)

- **rivalry β**: 0 (C276's case), 0.25, 0.5, 1;
- **tiring**: 0, 0.02, 0.1;
- **self-balancing**: off; target 0.1 at speed 0.01; target 0.2 at speed 0.05;
- 3 sheets each (the same as C269 and C276). Run as three commands, one per self-balancing setting.

## Readings and labels (set beforehand, from C276's disclosed relabelling)

Memories lit (a quarter on) every 250 sweeps; memories switching on and off between those checks over the last 1,000
sweeps; how many different memories were lit at some check in the last 1,000 sweeps; cells on at the end. Each run gets
one label:

- **latched**: 90 or more memories lit at the end and none switching in the last 1,000 sweeps;
- **dark**: none lit at the end;
- **swinging**: 90 or more memories switching on, or 90 or more switching off, between any two checks in the last 1,000
  sweeps (the whole sheet moving together);
- **circulating**: some memories switching on in the last 1,000 sweeps, not swinging, not latched;
- **still**: anything else (some lit, nothing changing).

## What counts as "something emerging" (set beforehand, in general terms)

Circulating across many settings of tiring (not one), with self-balancing on, where it wasn't without; a sheet holding a
changing, partial set of memories with no cue; the swing turning into something less than whole-sheet (regions swinging
separately); anything organised in which memories light, described as seen.

## What might happen

Without self-balancing, rivalry should trim the latch (C269 Part 2: rivalry with no tiring settled at about 29 of 40 flashed
memories, stable) and may help or hurt circulation. With self-balancing and rivalry, my guess is the C275 picture: the
swing breaks up because neighbours now differ, and the sheet settles into a partial, changing set of memories at several
tiring settings. The other possibility is that rivalry here (reaching 4, against gates reaching 8) is too weak a
difference-maker for overlapping memories, and the sheet still swings, perhaps in regions rather than as a whole.
