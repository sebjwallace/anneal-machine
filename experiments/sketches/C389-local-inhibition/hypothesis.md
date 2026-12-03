# C389 · Local inhibition: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-101, B-105. **Where it sits: exploratory.**

## Question

C388: on the grown connectome, excitation alone floods the tissue and, with delayed fibres, reverberates forever (threshold 1), or dies at once (threshold 2). Brains hold the middle with **inhibition**: about a fifth of cortical cells are inhibitory; they are driven like the others but quieten their neighbours. Does local inhibition give **contained** activity: a pulse spreads, reaches its fibre targets, and stops?

## Design

C388's connectome (copied, unchanged) and cell model (fire at threshold 1, one step active, 8 refractory), fibres with real delays, start in the same unit. Changes:
- **Inhibitory cells**: when one fires, each of its local neighbours receives −g on each of the next **3 steps** (lingering inhibition). Inhibitory cells are excited like any other and send no fibres (fibres leave from centre cells, which stay excitatory).
- Which cells inhibit: **sprinkled** (a fixed random 20% of all cells other than centre cells, by seed) or **walls** (all wall cells: the input layer becomes inhibitory, like interneurons gathered at a unit's entrance).
- Strength g: 0 (C388), 1, 2.
- Two tissues: 10 runs (g 0 once per tissue).

## Readings

C388's: share ever fired, steps to 90%, first arrival at the other red units, cells firing in the last 50 steps; plus **contained**: under 50% ever fired, at least one far red unit reached, nothing firing in the last 50 steps.

## Predictions

- g 1, sprinkled: contained in both tissues.
- g 2, sprinkled: activity dies near the start (no far unit reached).
- Walls: incoming fibre pulses are damped at their target (the wall inhibits the centre's input), so fewer far units are reached than with sprinkled inhibition at the same g.
- No reverberation (nothing firing in the last 50 steps) in any run with g at least 1.
