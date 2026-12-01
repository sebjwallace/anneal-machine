# C276 · Balance on memories: design and what might happen

Written before any code was run. Date: 2026-12-01. Frontier F-01 and backlog B-25, the owner's choice after C275, which
found that cells each nudging their own sensitivity towards a modest level of activity kept a blank sheet in its
interesting band across most of the range. The owner's question: **can the same mechanism, unchanged, find and hold a
band we previously found only by hand?** The test: C269 Part 3's sheet of memories, where once cues let go the sheet
latched (no tiring), went dark (tiring 0.05 and up), or, at one hand-found setting (tiring 0.02), kept itself going with
memories relighting, in 4 of 9 long runs. No outcome is aimed at; the map is the same as C269's, with self-balancing
off and on.

## Setup (C269 Part 3, unchanged)

This folder's own copies of the lab (with C275's per-cell offset) and the sheet. 64 × 64 wrapping, 100 memories of 48
(patch 8), gates within 8 (t 0.5), no rivalry. Recovery 0.95.

## Self-balancing (C275's, unchanged)

Each cell keeps a running average of how often it's on (rate 0.01) and moves its offset by speed × (average − target),
within ±10. Cells that belong to no memory have no gates and can never come on, whatever their offset; they're left out
of the offset readings.

## Map A · one memory flashed

Half of one memory held 20 sweeps, then released; 3,000 sweeps after. Tiring 0, 0.02, 0.1; temperature 0.35;
self-balancing off, or on (target 0.1 or 0.2, speed 0.01 or 0.05). 4 trials. Readings: how long it lasts, relightings
(rising from under 10% to over 50% on), other memories lit, cells on at the end. (C269: a lone memory never relit; it was a
timer.)

## Map B · forty memories at staggered times

As C269 Part 3: 40 of 100 memories each flashed for 20 sweeps, starting at random within the first 200; then 3,000 sweeps
after the last release (as C269's diagnostic). Tiring 0, 0.02, 0.05, 0.1, 0.25; temperature 0.25, 0.35, 0.5;
self-balancing off, or on (target 0.1 or 0.2, speed 0.01 or 0.05). 3 sheets each (run as three commands: off, target
0.1, target 0.2).

Readings: memories lit (a quarter on) every 250 sweeps; memories switching **on** and **off** between those checks;
cells on. A run counts as:

- **latched**: 90 or more memories lit at the end and no memory switching in the last 1,000 sweeps;
- **dark**: nothing lit at the end;
- **alive with relighting**: something lit at the end, short of latched, and at least one memory switching on in the
  last 1,000 sweeps.

## What counts as "something emerging" (set beforehand, in general terms)

Activity alive with relighting across many settings of tiring and temperature, not one; a lone memory relighting by itself;
anything organised in which memories light (an order, a travel, a recurring set), described as seen.

## What might happen

Without self-balancing, C269 again: latched at tiring 0, alive in some runs at 0.02, dark above. With it, a latched sheet
should loosen (busy cells make themselves harder to light, so some drop out and others can come in), and a darkening sheet
should be caught (quiet cells make themselves easier), so I'd guess "alive with relighting" spreads across most tiring
settings. Two ways it could fail: memories lit together regulating in unison and the sheet swinging as one (C275's weak
end, and C269's own failure); and tiring and self-balancing pulling against each other (both make busy cells drop), which
at high tiring may just make things darker. A lone memory might relight by itself under self-balancing: once dark, its
cells become easier to light until noise or partners bring them back.
