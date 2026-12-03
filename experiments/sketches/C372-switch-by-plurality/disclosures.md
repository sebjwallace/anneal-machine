# C372 · Disclosures

## Crutches carried in
C371's (clock for divisions, asymmetric division, λ from spacing, body share-out, community signal rates 0.02 and 0.2, reach 0.04, boost B 1). **Removed**: the threshold. **Added**: the "other" signal (largest single other-region share, relaxing at 0.02, not shared).

## Places the code could be wrong
- `run.js` is C371's with the signal loop replaced (syntax checked; THETA removed, checked by count).
- Both signals start at 0 and relax at the same rate, so at the first step a cell commits if its own share already exceeds the largest other share: that is why thick regions commit at spread 0.
- Seeds are C371's (and C370's), so the clock comparison also differs by seed.
