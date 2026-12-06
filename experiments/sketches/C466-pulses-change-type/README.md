# C466 · Pulses change type

The owner's loop: start with one class; the waves change cells' types; the new type changes how waves travel and how cells stick; which changes the waves again. A slow tally of firing neighbours decides the type (fast flickering averaged out in C464 and C465). Type 1 relays waves weakly, sticks to its own kind more, or both.

**Result**: the loop unfolds in stages in the disc. First the whole inside turns type 1 (it's hit through more neighbours). If type 1 blocks waves, the centre is cut off, turns back, and what remains is **a ring of type 1 inside the rim**: a pattern nobody laid down. If type 1 only sticks more, the change runs away to the whole body (and over-packs it). With both, the ring wins and holds the stickiness to the ring. A strip is too thin for anything to be cut off, so no ring.

Files: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`; `sim.js` (node sim.js <gene> <disc|strip> <seed>; TYPES=off for exposure), `genes/`, `pilot/`, `video.py`, `logs/`, `out-all.txt`, `out-timeline.txt`, stills.
