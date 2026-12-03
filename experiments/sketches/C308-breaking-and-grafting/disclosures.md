# C308 · Disclosures

## Crutches carried in

C307's (the chemistry substrate, edge sources, fixed thresholds, the boundary rule, level 1 and 2 settings, Schnakenberg). Part B3 reuses
the thresholds as absolute values from the 64-wide sheet's noise-free gradients.

## Crutches added

- **The cut** (all chemicals in a square set to zero; repeats reset with fresh noise); the cells keep their own rates, so identities return
  exactly by construction. A cut that replaced the cells too (new rates) was not tried.
- **The grafts**: a second source held at 1 at the right edge (B1, B3); a line of cells made to produce C (B2), by hand.

## Changed after the first run (disclosed)

- **Part B3 added** after B1 erased the A axis instead of mirroring it: a sheet 128 wide, otherwise the same, written up in
  `hypothesis-part-b3.md` before it ran. B3's cells have new random draws (a new sheet), so its seeds are not B1's.
- My B1 arithmetic put the middle of the narrow sheet on the threshold (0.27 against 0.27); it came out above (zero-flux edges add the two
  gradients' reflections). The result is reported as run.

## Weak spots in the code and design

- **Spots in the cut square** were few (0 to 3 per seed, centres inside the square), so "spots back in the same place" (40% in both arms) is not
  informative; the correlation is the reading.
- **The graft line** sat beside the region's existing core spot, which may be why it moved little; one placement only.
- **Mirror symmetry** on the normal 64-wide sheet is already 0.81, because the thresholds put the boundaries at 21 and 43, symmetric about the middle;
  B3's one-source arm (0.15) is the fair reference for the mirror.
- Five seeds; one cut, one graft line, one wide sheet size.
