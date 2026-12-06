# C478 · Disclosures

## Crutches
**Carried in:** C477 Part 2 (the border signal, the slow average, the flat-leak tissue, source tracking).

**Added:**
- Recruitment (every 50 steps, two border neighbours over 120° apart, permanent).
- A third kind for border cells that have let go.
- Letting go from step 8,000.

**Removed:** none.

## Possibly faulty or misleading
- **Seeds:** the random stream is new (47,800,000 and up), so seeds don't match C477's. Spread 2%, seed 1 came out as one domain.
- **The 120° angle and the 50-step interval** were set without a pilot. A stricter angle (for example 150°) would spread less, but probably still across patches in a packed sheet.
- **"Near a seam"** is generous and nearly always true with small units.
- **Pieces** are unit cells joined by touching unit cells (5 or more).
- **Seeds:** two per setting.

## Fit with the main line (genome → expression engine → phenotype)
As C477: border kinds are kinds the engine reads, with their pulls in the gene. The border signal and recruitment are in the sim's hook, with their numbers in the gene (`border`, `recruit`).
