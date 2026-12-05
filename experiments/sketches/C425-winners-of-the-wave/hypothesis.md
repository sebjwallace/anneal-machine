# C425 · Winners of the wave: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. **Where it sits: exploratory.** On the main line (gene → engine; signal layer through the hook). The owner's idea.

## Question (the owner's)

Pulses plus local dynamics: when a wave passes, the cells it excites compete, each holding back its neighbours, and only the winners respond (switch type, pull their neighbours in, or push them away). The wave sets **when** the competition happens; the holding back sets **where** the winners are. Earlier work had each half alone: holding back neighbours (lateral inhibition, the gene's state section) gives an even, scattered spacing once; pulses changed every cell they touched the same way. Does the combination make something neither does alone?

My guess (not the owner's): a wave arrives as a front, so if the competition is quick, it runs **along the front**: winners spaced along each front, a dotted ring per wave, building **rows** outward from the pacemaker (as feather buds appear row by row behind a wave in skin). If the competition is slow, cells across a wide band compete and the result looks like plain spacing, with no rows.

## Design

- **Gene** `genes/winners-of-the-wave.json`: C416's one-kind type-blind cohesion (3,000 cells, engine-expressed, disc world radius 2.0); signal section: one pacemaker (the cells within two touches of the centre fire every 40 steps; no other cell fires on its own), relay to touching neighbours, rest 8.
- **Competition** (signal.inhibit): every cell carries a fixed random level (its own variability). When a cell fires, it waits `window` steps, then **wins** if no cell within `reach` (0.105, about 3 cells) that fired within `window` steps of it has a higher level (and, for switching, no already-switched cell is within reach).
- **Winners act** (signal.winners):
  - **switch**: the winner switches type for good (a label here; it does not change forces). Switched cells hold back their surroundings in later waves.
  - **pull**: the winner's neighbours within reach crawl towards it (0.1 for 6 steps).
  - **push**: the winner's neighbours within reach crawl away from it (0.1 for 6 steps).
- **Arms** (seeds 1 and 2; 200 settling steps, then 2,500 with pulses, about 62 waves):
  - **switch, quick** (window 1), **switch, slow** (window 10), **switch, no wave** (every 40 steps all cells "fire" at once and compete with all neighbours within reach: inhibition alone, same clock).
  - **pull, quick**; **pull, no wave**; **push, quick**.

## Readings
- **switch**: number of switched cells; spacing (distance to the nearest switched cell: mean and spread); **row alignment**: share of switched cells whose nearest switched neighbour lies **across** the line to the pacemaker (within 30° of tangential); random directions give about 0.33; rows along wave fronts give more.
- **pull / push**: by eye (end states, video); clumping: spread of the number of cells within reach of each cell (standard deviation over mean).

## Predictions
- **switch, quick**: rows: alignment at least 0.5; **switch, no wave**: about 0.33 (0.25 to 0.42); **switch, slow**: in between or near 0.33.
- **pull, quick**: evenly spaced clusters (buds), clumping at least 1.5 times the no-wave pull arm's.
- **push, quick**: holes or a mesh (by eye).
