# C333 · A filling medium: design and what might happen

Written before the run. Date: 2026-12-03. Backlog B-76, after C332. **Where it sits: exploratory.**

## Question

C332: with a solvent, sticks formed bilayers and membrane nets, but the solvent condensed into droplets, leaving empty space, and no strip closed into a vesicle. With solvent filling the whole box and
not attracting itself, do bilayer strips close into rings with solvent inside: compartments?

## Changes from C332

- Solvent's pull on itself **0** (C332: +0.3): it no longer condenses; it fills whatever room it has, pushed apart only at short range.
- **More solvent**, mapped: **800** and **1,200** particles. At 1,200 the solvent is packed at about the edge of its push zone (spacing about 0.03), so it presses on everything: a filling medium.
  At 800, looser.
- Middles neutral (m 0, C332's better arm). Lengths 3 and 4. Seeds 1 to 4. 16 runs. Everything else as C332 (300 stick particles, cap 3,000 steps).

## Arithmetic

- Box area 1; hexagonal packing at spacing 0.03 takes about 0.00078 per particle: about 1,280 fill the box. With 300 stick particles taking some room, 1,200 solvent packs the rest tightly; 800 leaves gaps.
- A bilayer strip's two open ends expose tails to solvent (−0.8 each contact). Closing the strip into a ring removes both ends at the cost of bending. A strip of about 20 sticks closed into a ring has a
  radius of about 20 × 0.04 / 2π ≈ 0.13: a ring that size bends gently. If the medium presses everywhere, closing should win for long strips.
- Cost: about 1,500 particles; about 25 seconds a run; 16 runs on two processes in about 3 to 4 minutes.

## Readings

As C332 (tails buried, heads wet, alignment, settling); **vesicles counted by eye** from the pictures (a closed ring of bilayer with solvent inside), recorded in findings with the pictures to check.

## Predictions

- At least one closed vesicle in at least 2 of 4 seeds at 1,200 solvent, length 3 or 4.
- Fewer or none at 800.
- Tails buried above 90% throughout.
