# C388 · First pulses: design and what might happen

Written before the simulation was written or run (the connectome builder was written and run first: 1,600 cells, about 5,400 local links, 19 to 29 fibre links per tissue). Date: 2026-12-03. Backlog B-101. **Where it sits: exploratory.**

## Question

The wiring is now a connectome (a table built from the grown tissue, not edited by hand). First activity on it: a pulse started in one unit. How does it spread through local circuits and along the fibres, and what do the fibres' **delays** do? A fibre 40 to 70 spacings long takes 7 to 27 steps at the same speed as local links (signals move about 3 spacings per step); brains speed long fibres up (myelin).

## Design

`build-connectome.js` makes the table from C387 (wall endings): local links (delay 1, weight 1), fibres (one link per joined pair of cells, weight = number of grown fibres on it, delay = length / 3 sp, **one way**, from the source's centre to the target's wall).
Each cell is an excitable unit (Greenberg–Hastings): at rest, it fires when the weight arriving this step from cells that fired one delay ago is at least the threshold θ; firing lasts one step; then it is refractory for 8 steps. Start: all centre cells of one red unit fire at step 0. 300 steps.
- Wiring: **local only**; **fibres with delays**; **fast fibres** (delay 1, like myelinated fibres taken to the limit).
- Threshold θ 1 and 2.
- Two tissues: 12 runs.

## Readings

- Share of cells that ever fire; steps until 90% of those have fired.
- **First arrival** at each other red unit's centre (steps).
- **Persistence**: cells firing in the last 50 steps (is activity self-sustained after the first wave?).
- A video of one run, drawn back onto the tissue: firing cells light up; pulses in fibres move along their routed paths.

## Predictions

- θ 1: the pulse reaches almost every cell under all wirings (the graph is connected).
- θ 1: fibres with delays shorten the time to 90% by under 10% (they travel no faster than the local wave); fast fibres by at least 25%.
- θ 2: the local wave still spreads through the dense local wiring (most cells have several neighbours), but slower; heavy fibres (weight 2 or more) still trigger their targets.
- Persistence only appears with fibres (loops between units long enough to outlast refractoriness).
