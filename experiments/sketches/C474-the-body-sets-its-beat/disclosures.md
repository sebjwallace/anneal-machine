# C474 · Disclosures

## Crutches
**Carried in:**
- C473's sim: C468's growth at the heartbeat, with parking.
- C466's tally.

**Added:**
- A kick per firing cell, from its age or tally, between 0.15 and 0.3.
- A newborn inherits its parent's tally.
- The 60 starting cells count their age from step 0.

**Removed:**
- C472's collision test, which is unused here: kicks are no longer recorded for it, so the logs show 0 collision events.

## Possibly faulty or misleading
- **Order of work:** the sim was adapted from C473 after the hypothesis was written.
- **Forms are described by eye** from the sheet and video. The measured numbers are the spread, the share of weak cells, and where the weak cells sit.
- **The age arms:** a fast-growing body has few old cells, so "old" is mostly the starting knob and its first ring.
- **The tally** depends on the number of neighbours (C466): inside cells score higher than rims, so the use-based arms are partly position-based. This was named as a doubt in the hypothesis.
- **The cap:** growth stops at 500 cells (reached between 10,000 and 33,500 steps), so the forms are compared at 500 cells, at different times.
- **Seeds:** two per arm. Both seeds gave the same kind of form in every arm.

## Fit with the main line (genome → expression engine → phenotype)
- Growth is emulated by parking, as in C468.
- The kick rule is a per-cell state set in the hook, with its numbers in the gene (`ownKick`).
- It would fit as a signal section in the engine, but the engine has none yet.
