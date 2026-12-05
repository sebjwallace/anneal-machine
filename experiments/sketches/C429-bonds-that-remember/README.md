# C429 · Bonds that remember

The owner's direction: make the tissue behave like a material (plastic, real tissue) rather than a fluid. Our forces are anonymous: any neighbour is as good as any other. Here cells get **bonds to specific partners**, an engine extension agreed with the owner (a new category: per-pair state). Bonds form on touch, hold at the distance they formed at, and break past a strain. Four settings: none (liquid), never break (elastic), break at 0.25 (plastic), break at 0.08 (soft). Where it sits: frontier primitive with an engine extension.

In short: **Part 1 (pull and release) showed our tissue was never a liquid**: at rest it is a soft, jammed solid that keeps any shape it is pulled into and tears open holes rather than flowing. Bonds mostly keep neighbours (96% against 84%) and never-breaking bonds spring back a little. **Part 2 (the one fix, bonds in the driven colony that crushes itself into knots)**: never-breaking bonds stop the crush (an even, loose body); breaking bonds still knot but keep a smooth outline with limbs. The soupiness all day was driving, not the material; bonds resist the driving.

- `hypothesis.md` (Parts 1 and 2), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/` (Part 1: `liquid`, `elastic`, `plastic`, `soft`; Part 2: `driven-*`), `logs/`, `calib/`, `lab/`
- `sim.js <gene> <seed> [pull]` (Part 1), `sim2.js <gene> <seed>` (Part 2, built on C427's sim): `out/`, `out-part1.txt`, `out-part2.txt`; `render.py`: `sheet-pull.png`, `sheet-pull-s2.png`; `render2.py`: `sheet-driven.png`, `sheet-driven-s2.png`
- Engine: `gene-catalogue/engine.js` gains an optional `bonds` section (see B-92).
