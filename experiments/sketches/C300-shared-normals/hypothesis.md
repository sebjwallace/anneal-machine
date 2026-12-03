# C300 · Shared normals: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-50, the third of the adaptive set points
thread (the owner's go-ahead). **Where it sits: exploratory.**

## The question

C299: set points that follow each cell's own history can follow silence to zero, and then nothing wakes the cell; sheets sealed
wholly or partly, leaving living and dead regions side by side. **What if a cell's sense of normal is pulled towards its
neighbourhood's activity, not only its own?** Does a dead region next to a living one revive from its border, or does the living
region get dragged down? Does sharing stop regions sealing one by one, or whole sheets sealing?

## The substrate (C299's, plain, no input)

Block gates only, local inhibition, temperature 0.2, tiring 0.05 / 0.9, running average 0.01, offsets bounded ±10, initial targets
0.03. **Settle 8,000 sweeps** with fixed set points (long enough for every speed used here to have woken; C299's design weakness),
then **30,000 sweeps** with drift on.

## The sharing (the one new thing)

Each cell's target drifts towards a mix of its own running average and its **neighbourhood's**: target += drift × ((1 − w) ×
own average + w × neighbourhood average − target). The neighbourhood is the 5 × 5 modules around the cell's own module (its own
included; clipped at the sheet's edges), averaged over their cells' running averages. **w = 0** (C299's own history), **0.5**,
**1** (wholly social).

## Three conditions (from C299's map)

1. **A planted dead quarter** (speed 0.05, drift 0.0003, which lived in C299): at the end of the settle, the top-left quarter's
   cells are switched off and their targets set to 0, the sealed state C299 found. Does it revive, from where, and does the living
   part suffer?
2. **Partial death** (speed 0.1, drift 0.0003: a third of the sheet sealed in C299): does sharing keep it whole?
3. **Total death** (speed 0.05, drift 0.003: sealed in C299): does sharing keep it alive?

Nine runs (three conditions × three values of w), the same seed.

## Readings

Every 3,000 sweeps: activity and mean target of the planted quarter (condition 1, also by **ring**: its modules' distance from the
nearest living module, 1 to 8) and of the rest. At the end: cells sealed (target below 0.001 and never on in the last 5,000
sweeps), overall and in the planted quarter; the four quarters' pairwise correlation of activity (50-sweep windows); the time each
planted ring first has a window with activity above 0.01.

## The arithmetic, done beforehand

- **Revival at the border (w = 0.5).** A dead module on the border has a neighbourhood about half living (activity near 0.03 to
  0.04 in C299's live runs) and half dead, so its neighbourhood average is near 0.015 to 0.02, and its target drifts towards 0.5 ×
  0 + 0.5 × 0.02 = 0.01, at 0.0003 a sweep: most of the way within about 3,000 sweeps. Its offsets then fall at 0.05 × 0.01 =
  0.0005 a sweep; from about −4 to the firing point (about −5.3, C298) takes another 2,500 or so. **So the first ring should
  revive after roughly 5,000 sweeps**, then the next ring, each needing the one before to be active first: a **front** moving in
  about one ring per 5,000 sweeps, so perhaps rings 1 to 5 revived by the end; the corner (ring 8) maybe not. At w = 1 the pull is
  twice as strong (target towards 0.02): faster. At w = 0 nothing pulls the dead quarter: it stays dead.
- **The living border.** Living modules next to the dead quarter have neighbourhoods averaging lower, so their targets drift down
  (w = 0.5: towards roughly 0.75 of their own level): the border of the living part may quieten. Whether that spreads (the living
  dragged down) or the dead are revived is the race.
- **Partial and total death.** With w = 0.5 a cell can only seal if its neighbourhood is silent too; isolated sealing (C299's
  patchwork) should vanish, but a sheet falling silent all together (condition 3: drift 0.003 is fast, and everyone shares the same
  silence) is not helped by sharing: neighbours are silent too. I expect condition 2 to stay whole and condition 3 to seal anyway.

## What counts as "something emerging" (set beforehand, in general terms)

A front of revival moving into the dead quarter, or of death moving out of it; a stable border between living and dead; sharing
that keeps a sheet whole (or doesn't); regions keeping time together or apart.

## What might happen

My guess: at w = 0.5 and 1, the dead quarter revives from its border inward as a slow front, faster at w = 1; the living border
dips but recovers. Sharing keeps condition 2 whole; condition 3 seals at every w.
