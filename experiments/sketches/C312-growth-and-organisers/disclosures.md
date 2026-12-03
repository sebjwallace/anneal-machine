# C312 · Disclosures

## Crutches carried in

C311 Part B's growing sheet (growth by hand, new columns copying the edge) and chemistry; C307's gradient B, thresholds and the organiser rule (here D only),
with C307's draws (the second of each pair of draws, as C307 drew them).

## Crutches added

None beyond combining them: each cell reads the organiser D of its place on the full sheet (D is computed once on the full 64 × 64 sheet, so a column added by
growth reads D as if it had always been there: the organiser is treated as part of the tissue's plan, independent of growth).

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **D is computed on the full sheet, not grown with it**: the horizontal organisers depend only on height here, so this is close to growing them, but not the same.
- My prediction (0.5 to 0.8) was too high; the reason offered (the starting phase along x) is a reading of the pictures and the thirds, not tested.
- Lattice regularity judged by eye.
- Five seeds; two growth speeds.
