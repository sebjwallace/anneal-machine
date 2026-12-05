# C405 · Natural sources: findings

Settled tissue 2 (positions fixed), touching neighbours, fire on one firing neighbour, rest 8 (C401). Sources: the genome's own repeated units, each firing on its own random period (60 to 120 steps): **7 modules** (their centre cells) or **24 ring compartments**. Waves **shared** (one firing state per cell: different sources' waves cancel) or in **channels** (a firing state per source: waves of different sources pass through each other). 3,000 steps. Readings in `out-all.txt`. Videos (not committed): `video-modules-shared.mp4` (steps 2,600 to 2,930), `video-modules-channels.mp4` (0 to 360), `video-rings-shared.mp4` (0 to 360).

## Readings

| Sources · waves | Periods (fastest) | Territory in the last 500 steps (share of the connected tissue) | Reach | Located by arrival times |
|---|---|---|---|---|
| 7 modules · shared | 69 to 115 (69) | **one source holds 100%** (period 115, the slowest) | — | — |
| 24 rings · shared | 61 to 118 (61) | a mosaic: largest 0.43 (period 74), seven others 0.07 to 0.16; the fastest holds 0.02 | — | — |
| 7 modules · channels | as above | — | every source 100% | **0.93** |
| 24 rings · channels | as above | — | every source 100% | **0.86** |

## What happened in "7 modules · shared"
For 2,700 steps the seven sources' waves met and cancelled, each source keeping a patch round itself. At about step 2,700 a wave from one source broke on another's resting cells and its free end **curled back on itself**: a self-sustaining circulating wave (re-entry) formed. Cells fire about every 10 steps under it (the fastest recovery allows; median 19 fires per 200 steps), far faster than any source, so it took over the whole connected tissue (about 126 cells firing every step from then on); it keeps going on its own, labelled with the source it came from.

## Predictions
- **Shared, the fastest source holds at least 60%: no** in both: with modules, a circulating wave born from collisions holds everything (it is faster than any source, consistent with "highest frequency wins", but it is not a source); with ring compartments, a mosaic, the fastest source holding 2%.
- **Channels, every source reaches at least 95%: yes** (100%).
- **Channels, arrival times locate at least 80% (modules): yes** (93%); **at least 95% (rings): no** (86%).

## By eye
- Shared: coloured waves spread from each source and stop where they meet another colour, so each source's patch is ringed by meeting lines; with modules, after the circulating wave forms, one colour sweeps the whole tissue over and over.
- Channels: waves of every colour cross each other freely; any cell is lit by each source in turn, in an order and timing set by where it sits.
