# C424 · Disclosures

## Crutches
- **Carried in**: the signal layer through the engine's `external` hook (C420 to C423), from a "signal" section in the gene files, which the engine itself does not read. Mixed-disc and two-disc starts (`init`).
- **Added in Part 1**: a response table by pair, `respond[kind][kind of the relaying neighbour]` (`genes/follow-your-own.json`).
- **Added in Part 2 (the one fix, written into the hypothesis before running)**: waves carry their source's kind (`col`), a relay table `relay[kind][wave kind]`, and **sensing**: a cell that touches a firing cell of a wave it does not relay, is not resting and is not already crawling, crawls by `respond[kind][wave kind]` (away) without firing (`genes/coloured-waves.json`, `sim2.js`). Sensing is new behaviour: a cell reacting to a wave it does not carry.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **Kind-centre distance is meaningless in the mixed arms** (both kinds start with the same centre; dividing by a near-zero start distance). Only the pair arms' distance is used.
- **Sensing rule details**: a sensing cell takes the response sign of the last other-kind neighbour in its list (`rr`); with two kinds this is always the same sign, but with more kinds it would be wrong. A sensing cell only reacts when it is not already crawling (`cl === 0`), so a cell firing in its own wave ignores a coincident other-kind wave; this may weaken fleeing at the contact.
- **Seeds in Part 2** use a different local random offset (+100) from Part 1, so Part 2's starts are not the same mixed discs as Part 1's; the comparison between parts is by arm, not by matched start.
- The crawl force and duration (0.1, 6 steps) are carried in from C420 for towards and away alike; the failure to part may be a matter of this one number.
- Pieces count touching neighbours (0.049); patches joined by thin contacts count as one piece.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (two kinds, identical type-blind cohesion: general attraction, local push). Pulses, relay and crawl run through the engine's `external` hook, from the gene's signal section: escape periods, a relay table and a response table, all per kind or per pair of kinds, so they read as gene values. Coloured waves need one bit of state per firing cell (the wave's kind), which a signal layer in the engine would carry. No toy geometry. Fits the main line; the signal section is not yet read by the engine itself.
