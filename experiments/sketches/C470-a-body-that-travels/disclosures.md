# C470 · Disclosures

## Crutches
**Carried in:**
- C468's growth (room rule, daughter placed pointing outward with a random turn) and its parking of unused cells.
- C463's charge.
- C469's "where the wave ends" (the last cell the previous wave reached).

**Added:**
- Removal: taking cells out of the world. There is no debris, unlike C469, where cells that let go stayed in the world.
- One birth and one removal per firing on its own.
- A fallback to a random removal when the wave's end is not usable. In front-back that was 8,900 to 13,200 of 14,400 to 20,400 removals, because once the body has broken up, small pieces' waves often reach no other cell.

**Removed:** none.

## Possibly faulty or misleading
- **The fallbacks:** front-back is mostly random removal after the break-up, so front-back and front-random are close by then. Before the break-up, fallbacks were few.
- **Cell count:** the count falls from 150 to 120 to 142, because a removal still happens when a birth fails for lack of room. Failed births: 8 to 30.
- **Firing rate:** the number of firings on its own isn't held constant, and rises 30-fold after the break-up. The turnover rate is part of the result, not a fixed setting.
- **Pieces** are counted by touching (within 0.05) from frames every 100 steps.
- **The world** is a disc of radius 8. No cell came near the parking area (`strayed` = 0). Pieces spread to about 2 from the start, well inside the wall.
- **Fixed view:** the video's view (2.8 across) cuts off pieces that travel further.
- **Order of work:** the code was adapted from C468 after the hypothesis was written.

## Fit with the main line (genome → expression engine → phenotype)
As C468: division and removal are emulated by parking cells, because the engine has a fixed number of cells. To fit, the engine needs a variable number of cells. The numbers are kept in the gene (`growth`).
