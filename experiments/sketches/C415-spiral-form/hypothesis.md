# C415 · Spirals in form: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121. **Where it sits: exploratory.**

## Question

The owner: spirals in **form**, as in plants (the spirals of a sunflower head or a pine cone, leaves round a stem), and plants that combine spiralling with branching. Can we grow them, compatibly with the expression engine, and do pulses help, or is it a different mechanic?

The known mechanism in plants (phyllotaxis; Hofmeister's rule, Douady and Couder's experiments): a growing tip makes new organs (primordia) one at a time at its rim, each where the existing ones inhibit least; older organs are carried outward by growth. With slow growth relative to the tip's size, successive organs fall about 137.5° apart (the golden angle) and the pattern shows interlocking spirals in Fibonacci numbers; with fast growth, organs alternate at 180°. The essential parts are **lateral inhibition** and **growth from a tip**.

## Design

- A growing tip seen from above: a rim of radius 1. Organs are points that drift outward with growth (distance from the centre multiplied by 1 + g each step); each organ inhibits the rim with strength e^(−d/λ), d the distance (λ = 0.5).
- A new organ forms on the rim at the angle where inhibition is lowest, as soon as that lowest value is under a threshold (0.3); a little noise (±1°) in where it lands.
- **Inhibition carried two ways** (arms):
  - **field**: inhibition felt at once (a smooth field, like the engine's lateral inhibition in its state section, C364).
  - **pulses**: each organ beats every 20 steps; each beat travels outward as a ring at speed 0.05 per step; when a beat reaches a rim point it adds e^(−d/λ) to that point's inhibition, which fades by 10% per step. Inhibition is then carried by travelling pulses (arrival time = distance), as in C405 and C406.
- **Growth** (g): 0.002, 0.005, 0.02 per step (slow to fast relative to the tip); field arm at all three; pulses arm at 0.005. 400 organs each; seeds 1 and 2.

## Readings
- **Divergence angle**: angle between successive organs, median of the last 200 (folded into 0° to 180°).
- Pictures: organs sized by age (a sunflower head), coloured to show the spirals; counts of visible spirals by eye.

## Predictions
- **field, slow growth (0.002, 0.005)**: divergence within 3° of 137.5°, and spirals in Fibonacci numbers (such as 8 and 13, or 13 and 21) by eye.
- **field, fast growth (0.02)**: divergence near 180° (alternate) or a smaller Fibonacci-like angle; not 137.5 within 3°.
- **pulses (0.005)**: the same golden angle within 5° (pulses can carry inhibition, at the cost of a delay).

## Part 2 (written after Part 1, before running Part 2)

Part 1: in the field arm every growth rate gave the same repeating cycle of four angles (about 75°, 105°, 170°, 175°; median 167° to 169°), not the golden angle. A design error: a new organ forms when the last has drifted far enough for inhibition to fall below the threshold, so the drift per organ (the parameter that decides the pattern, Douady and Couder's G) is set by the inhibition's reach λ and the threshold, not by the growth rate; changing g only changed how fast the same pattern was made. In the pulses arm, organs piled up at one spot (divergence about 2°): a **bug**: a new organ's first beat came 20 steps after it formed, so for 20 steps it inhibited nothing.
- **Fix to the design**: vary the inhibition's reach instead: **λ = 0.5** (Part 1), **0.25**, **0.12** (relative to the tip's radius 1), growth 0.005; field arm at all three; pulses arm at 0.12 and 0.25.
- **Bug fix**: a new organ beats on the step after it forms, then every 20 steps.
- Predictions: field: the shorter the reach, the more organs share the rim and the closer to 137.5°: **λ 0.12 within 3° of 137.5°**, with Fibonacci spirals by eye; λ 0.5 as Part 1. Pulses at λ 0.12: within 5° of 137.5°.
