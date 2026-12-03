# C304 · Disclosures

## Crutches carried in

All of C302's and C303's (given modules; the partner search; padding cells; pruning by deletion; tiring; local inhibition; the fixed target or
the energy rule's constants).

## Crutches removed / added

None. The test is a measurement: temperature 0 during the test only, and a nudge (one module switched on once, not held).

## Changed after the run

Nothing. The chart (`plot.py`, `damage-all.png`) was made afterwards from the saved results.

## Weak spots in the code and design

- **The band's mark is weak at small sizes**: two sheets with their long links removed met "6 bins, no gaps" with damage of at most 50 and 57
  cells. The mark doesn't require large spreads; I read the shape together with the sizes.
- **Temperature 0 changes the dynamics** the wiring grew under (0.2): the test asks what the wiring carries deterministically, not what happens in
  the running substrate.
- **30 sweeps** may cut long spreads short; the largest spreads (400 to 500 cells) may be truncated.
- Four moments and 16 trials each per wiring; one seed per wiring; the nudged module is chosen among modules off at that moment.
- Removing the long links keeps the offsets and tiredness from the grown run, so the "modules and inhibition only" test runs with the readiness the
  grown wiring produced.
- Explanations in the findings (readiness patches, the mesh's many weak paths) are readings, not measured.
