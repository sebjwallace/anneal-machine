# C378 · Types from development

C377 dealt unit types by hand. Here types come from the tissue: from position (a signal made at one edge, spreading cell to cell and fading; units take a type by its level) or from neighbours (lateral inhibition between units, so neighbours differ). Wiring as C377. Where it sits: exploratory.

In short: the developmental mechanism sets the circuit's layout. Position gives a convergent projection: many far units wire to the few near the source, and their threads bundle along the tissue's edge like a fibre tract; with the cycle rule, a short chain plus a long return. Neighbours give a short alternating local mesh, almost error-free (88 to 96%). Position's bands came out very unequal, which cost specificity (51 to 68%, chance 12 to 19%).

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js <tissue> <position2|position3|neighbours>`: `out/`, `out-all.txt`; `render.py`: `sheet.png`
