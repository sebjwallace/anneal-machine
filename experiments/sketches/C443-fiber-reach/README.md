# C443 · Fiber reach

The owner: keep the number of fibers per cell the same, but let some reach beyond the immediate neighbours, up to a maximum radius: two dials, reach and spread. What does it do to the material, and to expanding and contracting tissues together? An engine addition: fibers laid out at the start with a chosen spread and reach, never more than 6 per cell. Tested on the curling strip and on a swelling core in a ring. One run each, seconds per run.

In short: **where fibers go sets stiffness.** With the same number of fibers, the more that reach out, the stiffer the tissue: the strip's curl falls from 115° to 18°, and the swelling core swells less and stretches its ring less. A little reach (1 of 6) **spreads the bend along the whole strip** instead of hooking only the ends. The price: reaching fibers disorder the swelling layer and knit the layers together across their boundary. (Part 1 had a flaw, cells exceeding their fiber count; fixed in Part 2.)

- `hypothesis.md` (Parts 1 and 2), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/`, `logs/`, `part1/`, `lab/`, `out-all.txt`
- `sim-strip.js <arm>` (built on C441's), `sim-ring.js <arm> 1` (built on C438's); `video.py` and `video.py ring`: `video-fiber-reach-strip.mp4`, `video-fiber-reach-ring.mp4` (not committed); `still-strip-end.png`, `still-ring-end.png`
- Engine: `fibers.layout` (see B-92).
