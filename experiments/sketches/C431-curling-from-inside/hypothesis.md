# C431 · Curling from inside: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner: take the never-breaking bonds forward and find a mechanic that lets the tissue bend and curl, and see how it behaves. **Where it sits: a look (exploratory), small and fast.**

## Idea
C430 bent a strip from outside and it tore unless bonds never broke. Real sheets fold from inside: cells on one side tighten. Every bond has a rest length (the distance it holds its two cells at). If cells on one side **contract** (their bonds' rest length shortens), the strip must curl towards that side. Pulses (today's conductor) give a natural trigger: a cell contracts briefly when a wave passes it. A wave travelling along the strip, contracting one side, should make a **travelling bend**.

## Design
- **Gene** `genes/curl.json`: C430's elastic gene (one kind, type-blind cohesion, bonds that never break), 260 cells as a strip (1.6 × 0.12); plus a `contract` section (run through the hook; the hook rewrites the bonds' rest lengths): `amount` 0.3 (a fully contracted cell's bonds shorten by up to 30%; a bond's shortening is the average of its two cells' contraction), `side` top (only cells in the top half of the strip at the end of settling can contract).
- **Arms** (seed 1 for the video, seed 2 for readings; 400 settling steps, then 3,000):
  - **steady**: top-side cells contract steadily (ramping to full over 500 steps) and stay contracted.
  - **pulsed, one side**: a pacemaker (the leftmost cells) fires every 60 steps; waves run along the strip (relay to touching cells, rest 8); a top-side cell contracts fully when the wave passes and relaxes over 25 steps.
  - **pulsed, both sides**: the same, but every cell contracts.
- Video: three panels, bonds drawn, contracted cells coloured.

## Readings
- Curvature: angle turned between the left and right ends' directions (by fitting the strip's midline); pieces; by eye.

## Expectations (loose)
- **steady**: curls into an arc or a ring towards the top side, smoothly, in one piece.
- **pulsed, one side**: a bend travels along the strip with each wave, like a caterpillar; the strip may creep.
- **pulsed, both sides**: squeezes travel along it (shortening, thickening) without bending.

## Part 2 (added after Part 1's runs, before Part 2 was run)

**Part 1 barely curled.** The turn between the ends reached only 19° and 7° (steady), 7° and 0° (pulsed, one side), 2° and 4° (every cell); by eye the strips stayed flat in one piece. My reading: contraction asks bonded cells to come closer than their personal space allows (rest length about 0.04 shortened by up to 30% to about 0.028, inside the personal radius 0.035), and the personal push is stronger than the bond there, so the top side cannot actually shorten.

**The one fix: swell one side instead of squeezing the other.** The same mechanism with the sign reversed: the chosen cells' bonds **lengthen** (amount 0.4: up to 40% longer), which personal space does not resist. The swelling side is the **bottom** half, so a strip still curls towards the top. Pulsed both sides: every cell swells. Everything else unchanged.

**Expectations (loose):** steady: curls up into an arc or ring; pulsed one side: a bend travelling along the strip; pulsed both: swellings travelling along it, little bending.
