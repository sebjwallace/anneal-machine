# C431 · Curling from inside

The owner: take the never-breaking bonds forward and find a mechanic that lets the tissue bend and curl, and see how it behaves (not tuned to work). Cells on one side of a 260-cell strip change their bonds' rest lengths: squeeze (Part 1) or swell (Part 2, the one fix), steadily or as a pulse passes. Runs take seconds.

In short: **it didn't curl.** Squeezing is blocked by each cell's personal space; swelling just loosened the swollen side (helped along by a flaw: new bonds formed during swelling get swollen again). The strips stayed straight, creeping a few degrees. So far only an outside push (C430) has bent this tissue. A cleaner set-up (two real layers, the change applied only to bonds that existed before it) is the next look.

- `hypothesis.md` (Parts 1 and 2), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/curl.json`, `genes/swell.json`, `logs/`, `lab/`
- `sim.js <steady|pulsed-one|pulsed-both> <seed> [curl|swell]`: `out/`, `out-part1.txt`, `out-part2.txt`; `video.py`: `video-curling*.mp4` (not committed); `still-squeeze-end.png`, `still-swell-end.png`
