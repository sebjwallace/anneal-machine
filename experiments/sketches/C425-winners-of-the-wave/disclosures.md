# C425 · Disclosures

## Crutches
- **Carried in**: the signal layer through the engine's `external` hook (C420 to C424), from a signal section in the gene (`genes/winners-of-the-wave.json`), which the engine does not read. C416's one-kind cohesion.
- **Added**: a fixed pacemaker (the cells within two touches of the centre at the start fire every 40 steps; no other cell fires on its own); a per-cell fixed random level; the competition (signal.inhibit: reach, window); winner actions (switch as a label only; pull and push as crawl on the winner's neighbours, 0.1 for 6 steps). The inhibition here is computed in the hook, not by the engine's existing state section (lateral inhibition), though it plays the same role.
- **Removed**: escape timers (C420 to C424).

## Code that could be faulty or could have skewed the result
- **The slow arm is the no-wave arm in disguise**: with reach 0.105 (about 3 cells) and the wave moving about one cell per step, every neighbour within reach fires within about 3 steps; a window of 10 includes them all. Its numbers match the no-wave arm exactly. It should have been a window of 2 or 3. Not rerun (no second fix in this experiment).
- **Window 1 compares across two steps**: cells that fired one step apart also compete, so the "front" is about two cells deep, not one; a strictly one-step front was not tested.
- **The pacemaker is a fixed set of cells**, which move with the tissue; under pull, they drift from the start centre (the red ring marks the start centre). The row reading measures direction from the start centre, which may be off by the drift in pull arms (not used for them).
- **Row alignment** counts a switched cell's nearest switched neighbour within 60° to 120° of the line to the centre; dotted rings with spacing similar to ring separation may not raise it much. The by-eye check found no rings either.
- **Clumping** (spread of neighbour counts within reach) did not capture the clear by-eye differences between pull with and without a wave; the verdict on pull and push is by eye.
- Switched cells hold back new winners for the rest of the run, which fills the tissue within the first few hundred steps; later waves change little in the switch arms.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (one kind, type-blind cohesion: general attraction, local push). Pulses, competition and winner actions run through the engine's `external` hook, from the gene's signal section (pacemaker period, inhibition reach and window, winner action). Switching is a label here; a full version would use the gene's state section (lateral inhibition and blend). No toy geometry. Fits the main line; the signal section is not yet read by the engine itself.
