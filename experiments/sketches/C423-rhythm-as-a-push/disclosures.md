# C423 · Disclosures

## Crutches
- **Carried in**: the signal layer through the engine's `external` hook (C420 to C422), from a "signal" section in the gene file (`genes/push-by-rhythm.json`), which the engine itself does not read. The two-disc and mixed-disc starts (`init`).
- **Added**: a negative response (−1): the same crawl, reversed. It is C409's response-table idea written as a per-kind sign. **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The kind-centre distance is meaningless in the mixed arms**: both kinds start with nearly the same centre, so dividing by the start distance (near zero) gives large numbers (127, 14, 4.9, 1.4). Only the pair arm's distance is used.
- **The seed 2 chain failed the first time** (a background launch exited before writing logs); seed 2 was rerun with the same code and seeds. No change to the code between runs.
- **Holes in the start**: the settled mixed disc had small holes (visible at step 0). In seed 2 one sat near the centre, and the fast cells ended in a ring round it. The outcome may hang on that start, so two seeds are not enough to say how often sorting is strong.
- The crawl strength (0.1 for 6 steps) is the same for towards and away; "away" may need to be weaker to move a body without loosening it.
- Pieces are counted on touching neighbours (0.049); the slow net counts as attached to the core wherever one strand touches it, so "most slow cells stayed attached" partly reflects thin contacts.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (two kinds with identical type-blind cohesion: general attraction, local push). Pulses and crawl go through the engine's `external` hook; the kinds differ only in two values of the gene's signal section (escape period and response sign). No toy geometry. Fits the main line; the signal section is not yet read by the engine itself.
