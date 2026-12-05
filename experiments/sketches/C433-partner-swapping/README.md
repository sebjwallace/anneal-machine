# C433 · Partner swapping

Bond medium (B-125), after C432. Cells now and then drop their farthest near partner for their nearest unbonded neighbour (a gradual handover, no threshold), slowly or fast. Does it let sorting go further? Runs take seconds.

In short: **no.** Sorting improved only slightly (1.04 → 1.10 at best), and swaps ran out once every cell's partners were its nearest. The real cause showed up: **a bond that pulls until touching does nothing once the cells touch**, so in a packed body the type table's strengths make no difference: there is no stickiness to sort by. The next step is a bond with a little grip at contact, so stronger bonds pack tighter and win.

- `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`, `logs/`, `out-all.txt`
- `sim.js <none|slow|fast> <seed>` (built on C432's); `video.py <seed>`: `video-partner-swapping-s<seed>.mp4` (not committed); `still-organised.png`
