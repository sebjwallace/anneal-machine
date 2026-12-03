# C368 · Disclosures

## Crutches carried in
- **Cell clock**: divisions every 400 steps and the switch at the last division are set, not signalled.
- **Asymmetric division** for sub-kinds: mother random, daughter the next one. Sub-kinds come in roughly equal shares, so filled-cells (native 3:1) runs at about 1:1.
- **λ from measured spacing** (texture contact distance set to the tissue's mean nearest-neighbour spacing at the switch).
- **Body pull shared out by 100 / N**, so a growing body does not crush itself. Personal space is not shared out.

## Added or removed
- Removed: freezing, nested runs, the soft boundary rule, walls (all used in C359 to C367 and the catalogue compositions).
- Texture personal space is not used; one personal space (−5 inside 0.035) for all cells.

## Places the code could be wrong
- Texture term code is copied from the catalogue engine (angle factors, torque), not shared; a mismatch would not show as an error.
- The sorting reading assumes equal sub-kind shares (chance = 1 / K); asymmetric division makes that roughly true, not exactly.
- Layout uses distance from the circular mean centre of all cells; regions 0 and 3 sit at nearly the same radius in control (0.131 and 0.138), so their order is fragile anyway.
- Only two seeds per arm; the w 3 s1 end/peak speed (0.068) means it was still moving.
