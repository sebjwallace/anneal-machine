# C387 · Disclosures

## Crutches carried in
C386's local wiring (unlike-first at 3 sp) and roles; C384's one-prototype fibres as given routes. **Added**: fibre start at the source's centre cell nearest its start; fibre end at the target's nearest wall cell within 3 sp (or its nearest centre cell). A fibre counts as one hop.

## Places the code could be wrong
- Some wall endings fall back to a centre cell (no wall within 3 sp of the fibre's end), which is why tissue 2 shows 1 hop for some pairs under wall ending.
- Hops are counted from any centre cell of the source unit to any centre cell of the target; one fibre landing near the centre is enough to give 1 hop.
- The "input layer" reading in the hypothesis was not computed; this is stated in the findings.
