# C392 · Disclosures

## Crutches carried in
C391's dense connectomes (copied unchanged), start, refractory 8, delayed fibres, brake and sprinkled inhibition. **Added**: probabilistic firing, 1 / (1 + e^−(x − 4) / 0.5) for input x > 0 (no spontaneous firing); three repeats per arm with different chance draws.

## Places the code could be wrong
- Contained is judged per run (under 50% fired, a far unit reached, quiet at the end); with chance, borderline runs (for example 52% fired) flip between contained and not.
- The temperature (0.5) and threshold (4) are set by hand; other values would move every number.
- Wide inhibition strengths (0.5 to 2 per contact) were carried over from C390's scale; on dense wiring each inhibitory cell reaches about 22 cells, so they are far stronger here than there.
