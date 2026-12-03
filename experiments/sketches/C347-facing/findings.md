# C347 · Facing: findings

Run: `OWN=… CROSS=… TAG=… node run.js` (four arms in parallel, about 3 minutes; deterministic; states to `/tmp/c347-pos`), then `python3 render.py`. Design and Part 2 in hypothesis.md, each written before
its run. Date: 2026-12-03. Backlogs B-73, B-78. **Where it sits: exploratory.** Large pictures chosen after the sheet.

## Part 1 (fault)

The turning had the wrong sign (headings turned up the energy). The control reproduced C346 exactly; every angle reading sat at chance. Outputs in `part1/`. Fixed in Part 2, nothing else changed.

## In short (Part 2)

**Facing turns rosettes into directed forms.** With own kind pulling only ahead and behind (ends), each kind lines up head to tail into straight filaments, and filaments of the four kinds lie side by side in
parallel bundles (`sheet.png`, row 2); seed 2 made a square frame, bundles crossing at its corners (`large-own-ends-s2.png`). Adding a cross-kind pull at the ends stretched bundles into longer, frayed
filaments joined end to end and side by side (row 3). Putting the cross-kind pull on the **sides** gave the most striking forms: **segmented ribbons**, short rods of one kind stacked side by side with the kinds
alternating, like the segments of a body, several per world, each curving gently (row 4; `large-own-ends-cross-sides-s4.png`). Headings inside a kind became strongly aligned (order 0.72 to 0.97 against 0 in the
control). Energy fell in every run, so C324's fault did not return; but no run with angles settled within 3,000 steps.

## Numbers (Part 2; seeds 1 · 2 · 3 · 4)

| arm | heading order (own kind) | cross-pair |cos α| (chance 0.64) | bodies | empty share | settled | energy @300 → end |
|---|---|---|---|---|---|---|
| control (C346) | −0.02 · 0.02 · 0.03 · −0.01 | 0.64 · 0.63 · 0.63 · 0.64 | 5 · 3 · 4 · 4 | 0.24 · 0.52 · 0.40 · 0.40 | 4 of 4 | −5.9 → −12.6 (seed 1) |
| own ends | 0.75 · 0.75 · 0.78 · 0.72 | 0.45 · 0.45 · 0.48 · 0.48 | 4 · 3 · 3 · 4 | 0.36 · 0.48 · 0.60 · 0.44 | 0 of 4 | −4.8 → −10.8 |
| own ends, cross ends | 0.80 · 0.82 · 0.74 · 0.80 | 0.57 · 0.55 · 0.58 · 0.56 | 2 · 3 · 3 · 4 | 0.40 · 0.28 · 0.32 · 0.28 | 0 of 4 | −3.2 → −9.0 |
| own ends, cross sides | 0.97 · 0.91 · 0.94 · 0.97 | 0.48 · 0.43 · 0.46 · 0.48 | 3 · 2 · 3 · 3 | 0.36 · 0.36 · 0.56 · 0.32 | 0 of 4 | −3.3 → −6.9 |

Energy fell from step 300 to the end in all 16 runs. Full: `out-*.txt` (Part 2), `part1/`.

## Against the predictions

- **Control reproduces C346**: held exactly.
- **Own ends: own contacts at most 3; heading order at least 0.5**: order held (0.72 to 0.78); the own-contacts reading failed and cannot tell strands from clumps here (13 to 17 in every arm, control included:
  particles are packed closer than the reading's radius, so it counts neighbouring filaments too).
- **Cross ends: |cos α| at least 0.75**: failed (0.55 to 0.58): bundles put most cross-kind pairs side by side, swamping the end-to-end joins. **Cross sides: at most 0.5**: held (0.43 to 0.48).
- **Settles in at least 3 of 4; energy falls**: energy held; settling failed (0 of 12 with angles): slow turning and sliding along filaments keep the mean speed above the line.

## What it means

Orientation as a gene of the relationship works and is well behaved when it comes from one energy with broad lobes. It adds shape the scalar relationships could not give: filaments, bundles, frames and
segmented ribbons, still built from pure parts of each kind and still several bodies per world. Which way a relationship faces, relative to another relationship, decides the body plan: ends against ends make
long bundles, ends against sides make segments.
