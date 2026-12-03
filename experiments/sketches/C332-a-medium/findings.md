# C332 · A medium: findings

Run: `MID=0.5 node run.js`, `MID=0 node run.js` (about 50 seconds each; deterministic; final states to `/tmp/c332-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.** Nothing changed after the run; the large pictures were chosen beforehand except where noted in disclosures.

## In short

**With a solvent, the sticks formed bilayers: two rows lying tail to tail, heads out on both sides, the structure of a cell membrane, at every length.** The medium sorted them completely: every
tail ended hidden from the solvent (100% in all 24 runs) and 92% to 100% of heads touched it. The bilayer strips joined into branching nets that divide the space into large polygon-like cells, most
clearly with neutral middles (one connected net of nearly all sticks in 3 of 4 seeds at length 3). But the solvent didn't behave as a filling medium: attracting itself, it condensed into small
droplets clinging to the heads, and the space between stayed empty. Nothing pressed on the membranes from every side, and no strip closed into a vesicle.

## Numbers (seeds 1 · 2 · 3 · 4)

| world | tails buried | heads wet | alignment | largest cluster (of all assemblies) | settled |
|---|---|---|---|---|---|
| length 2 (both m; no middles) | 1.00 ×4 | 0.92 · 0.99 · 0.96 · 0.96 | 0.66–0.78 | 449–450 of 450 | 2 of 4 |
| length 3, m 0.5 | 1.00 ×4 | 0.99–1.00 | 0.79 · 0.93 · 0.98 · 0.86 | 373 · 191 · 303 · 288 of 400 | 1 of 4 |
| length 3, m 0 | 1.00 ×4 | 0.96–0.98 | 0.74–0.87 | 399 · 331 · 396 · 321 | 1 of 4 |
| length 4, m 0.5 | 1.00 ×4 | 0.97–1.00 | 0.64–0.73 | 182 · 205 · 343 · 363 of 375 | 0 of 4 |
| length 4, m 0 | 1.00 ×4 | 0.93–0.99 | 0.68–0.71 | 365 · 373 · 369 · 375 | 2 of 4 |

Alignment (touching sticks parallel or antiparallel) rose from C331's 0.47 to 0.69 to 0.64 to 0.98. Clusters here include the solvent droplets attached to heads. Full: `out-mid0.5.txt`, `out-mid0.txt`.

## Against the predictions

- **Tails buried and heads wet above 70%**: held, all 24.
- **Length 2: micelles with heads out**: **failed**: bilayer strips at length 2 too.
- **Length 3 and 4: bilayers or vesicles in at least 2 of 4 seeds for at least one m; more with m 0**: **held for bilayers** (all seeds, both m), **no vesicles**; m 0 gave longer, more connected nets.
- **Settles in at least 18 of 24**: **failed** (6 of 24): the nets kept slowly rearranging at the cap.

## What the pictures show

`sheet-mid0.png`, `sheet-mid0.5.png` (rows lengths 2, 3, 4; columns seeds; solvent grey); `large-mid0-L3-s1.png`, `large-mid0-L4-s1.png`, `large-mid0.5-L4-s1.png`, `large-mid0.5-L2-s1.png`. Ladders of
sticks (red edges, yellow centre line) running in strands that branch at junctions into a net of large polygons; grey solvent droplets dotted along the strands' faces; empty space inside the
polygons.

## What it means

The medium did what the owner's intuition and real biology say: it turned knots into membranes. The bilayer is the right structure, and it is what C331 lacked. What is still missing is the
closing: a compartment needs the medium to be everywhere, so that a strip's open edges, where tails meet solvent, are costly enough to close the strip into a ring. Here the solvent gathered
into droplets and the empty space between them costs nothing. A medium that fills the space (more solvent, or solvent that doesn't condense) is the next step.
