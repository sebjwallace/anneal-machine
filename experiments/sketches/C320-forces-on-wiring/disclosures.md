# C320 · Disclosures

## Model and crutches

A new lab model: cells fixed at random positions (types random, equal shares) on a wrapped sheet; each cell owns 6 connections and moves them by its own comfort (Glauber
acceptance). The comfort's terms and constants are mine: a triangular distance profile peaking at 0.6 of radius 6, wire cost ℓ, crowding κ 0.5 above room 6, cooperation c
(returned connections and shared targets, untyped). The table is given by hand (random, per seed). No activity runs on the wiring: this is wiring alone.

## Added after the run

- **Part 2 readings**: the force layouts (`layout.py`) and the beads-on-strings measure (`beads.py`) were added after the planned readings showed nothing and the sheet pictures
  were unreadable. No predictions were written for them; they describe what was seen. The layout is networkx's spring layout with a fixed seed: a picture, not a measurement.
- Nothing in the model or settings was changed; nothing was re-run.

## Readings that misled or carry little

- **Specificity** is dominated by small-community sampling noise (length, with untyped wiring, scores 0.36 to 0.38). Only differences well above that mean anything.
- **Modularity and Louvain levels** are high and similar for any short-range mesh; they didn't separate the arms.
- **Lopsided** here differs from C317 to C319: wiring is placed by its source alone in every arm, so even a mutual table doesn't make the dynamics mutual. The comparison tests
  only whether the table's own asymmetry matters.

## Weak spots

The cooperation term is not typed; whether that, or the abundance of choice, is why types didn't organise isn't separated. One layout seed. Three seeds per arm.
