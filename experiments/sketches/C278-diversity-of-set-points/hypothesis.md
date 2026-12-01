# C278 · Diversity of set points: design and what might happen

Written before any code was run. Date: 2026-12-01. Backlog B-27, the owner's choice after C277, picked under the
backlog's new guidance (prefer the most fundamental mechanics). The owner's homeostatic picture ([regulators and
heat](../../../docs/theories/regulators-and-heat.md)): parts each regulating towards their own stasis either fall into a
collective stasis, keep going as rivals with different stases, or blow out. In C276 and C277 every cell had the **same**
set point; what let the memory sheet settle rather than swing was its wiring (rivalry). **Can parts that want different
things, with no rivalry, keep the substrate in the band by themselves?** And with rivalry, do the two add up or overlap?
No outcome is aimed at.

## Setup (C277's, unchanged except for the spread)

This folder's own copies of the lab (with C275's per-cell offset) and the sheet. C269 Part 3's memory sheet: 100
memories of 48, gates within 8 (t 0.5), recovery 0.95, temperature 0.35; 40 memories flashed 20 sweeps each at staggered
times, then 3,000 sweeps after the last release. Self-balancing as C275 (running average rate 0.01, offset within ±10),
around C277's working setting: **mean target 0.2, mean speed 0.05**.

## What varies (chosen beforehand)

**How cells differ** (each cell's own value drawn once, at the start, evenly at random within the range):

- **none**: every cell target 0.2, speed 0.05 (C276 and C277's case);
- **narrow targets**: targets 0.15 to 0.25, speed 0.05;
- **wide targets**: targets 0.05 to 0.35, speed 0.05;
- **wide speeds**: target 0.2, speeds 0.01 to 0.09.

**Rivalry** (inhibition between non-partners within 4): 0 or 0.5. **Tiring**: 0 or 0.02. 3 sheets each (C269's), run as
two commands (by rivalry).

## Readings and labels (C277's, fixed beforehand)

Memories lit every 250 sweeps; switching on and off in the last 1,000 sweeps; different memories lit in that time; each run
labelled **latched**, **dark**, **swinging** (90 or more memories switching together between two checks in the last 1,000
sweeps), **circulating** (memories switching on, not swinging or latched) or **still**.

## What counts as "something emerging" (set beforehand, in general terms)

Without rivalry: the whole-sheet swing breaking into circulation (or into something else partial and changing) when cells
differ in what they want or how fast they respond. With rivalry: circulation that's wider, steadier or different in kind
when cells also differ. Anything organised about which cells or memories stay lit (for example, low-target cells
quietening and high-target ones dominating), described as seen.

## What might happen

My guess: a narrow spread does nothing (the cells still move nearly together); a wide spread of targets breaks the swing
into something less than whole-sheet, because low-target cells drop out first and high-target cells hang on, so the sheet
never empties or floods at once. Whether that's circulation or just a fixed set of eager memories always on (a latch of
the high-target cells), I don't know: diversity of targets may simply sort the memories into "always" and "never",
which would be a different outcome from rivalry's handing round. Wide speeds might break the unison too, by putting cells on
different clocks, which feels closer to C269's out-of-step tiredness.
