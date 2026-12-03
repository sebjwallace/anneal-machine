# C397 · Segments into modules: findings

C396's strand, with roles from the frozen half (first half core, second border) setting adhesion once both cells are frozen. Readings in `out-all.txt` (window 20 to 85 cells along for modules and sorting). Picture: `sheet.png` (rows: period 300 off / on, period 600 off / on, period 300 uncoupled on). Video (not committed): `video-T600-K0.05-on-s1.mp4`.

## Readings

| Period · coupling | Roles | Core modules (ticks 10.8 / 5.4) | Sorting | Stripe size CV (whole strand) | Strand pieces |
|---|---|---|---|---|---|
| 300 · 0.05 | off | 11, 10 | 0.765, 0.769 | 0.60, 0.43 | 1, 1 |
| 300 · 0.05 | on | 11, 10 | 0.779, 0.798 | 0.14, 0.11 | 1, 2 |
| 600 · 0.05 | off | 5, 5 | 0.887, 0.881 | 0.28, 0.35 | 1, 1 |
| 600 · 0.05 | on | 6, 6 | 0.891, 0.892 | 0.11, 0.21 | 3, 3 |
| 300 · 0 | off | 9, 14 | 0.607, 0.517 | 0.74, 0.95 | 1, 1 |
| 300 · 0 | on | 11, 13 | 0.634, 0.530 | 0.48, 0.73 | 1, 1 |

## Predictions
- **One core module per tick with roles on: yes** (10 or 11 against 10.8; 6 against 5.4). **But the same without roles** (10, 11; 5): C396's segments were already one core patch per tick; roles did not create the modules.
- **Sorting up by at least 0.05: no** (+0.004 to +0.03).
- **Boundaries straighten: yes by eye**, and segment sizes become far more even along the whole strand (CV 0.11 to 0.21 from 0.28 to 0.60). **Strand stays in one piece: no**: at the strand's free starting end the first segments come apart (2 or 3 pieces in three of four coupled runs): the first core rounds into a ball and pinches off, and the first border block separates.
- **Roles cannot rescue an uncoupled clock: mostly yes** (sorting +0.01 to +0.03; ragged by eye); module count off by more than 2 in seed 2 (13) but not seed 1 (11).

## By eye
- Roles on: core and border blocks are rectangular with straight edges; the starting end no longer mixes into a blob. At the free end, the first core balls up and detaches, the start of segments budding off, as somites do. Cores flanked on both sides stay as blocks.
