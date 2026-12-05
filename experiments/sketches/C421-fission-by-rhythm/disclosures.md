# C421 · Disclosures

## Crutches
- **Carried in**: birth and parking through the hook (C418), not yet part of the engine; escape timers and the crawl run through the hook (signal layer, C420). The colony's size limit (3,200 cells) is the parking pool.
- **Added**: none beyond C418 and C420's layer. **Removed**: C418's death and its starting pacemaker; pulses come only from escape timers.

## Code that could be faulty or could have skewed the result
- **"Pieces with far-apart pacemakers" is a weak reading.** It counts any two cells that fired on their own in the 500-step window more than 10 cells apart. At the rim, cells often run out before a wave arrives and fire once; that alone sets the flag. It was true in nearly all checks of all arms, including the long beat, so it does not tell lasting pacemakers from one-off edge firings. The verdict (no fission) rests on the piece count and the pictures, not on this reading.
- **The long-beat arm is confounded**: birth is tied to waves (3 waves), so a slow beat also means slow growth (600 cells against 3,200). It does not test one leader in a large body. A fair control would tie birth to time, not waves.
- **Fitted view**: the end-state pictures are each fitted to the colony, so the long-beat colony looks as large as the others; it is about a fifth of the cells and spread wider (spacing is the cohesion's, not denser packing).
- The crawl force (0.1 for 6 steps) is C420's; a stronger crawl might change the core and lobes.
- Pieces are counted on touching neighbours (0.049); a narrow neck still counts as one piece.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (type-blind cohesion: general attraction, local push). The pulse layer (escape timers, relay, rest, crawl) runs through the engine's `external` hook and maps onto a proposed gene "signal" section (period ranges, rest, response). Birth by parking is a stand-in for engine-level birth (B-92 notes). No toy geometry. Fits the main line, with birth and the signal section still outside the engine proper.
