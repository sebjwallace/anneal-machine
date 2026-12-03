# C374 · Modules from an activator–inhibitor: design and what might happen

Written after three pilots and before the experiment's code was run. Date: 2026-12-03. Backlog B-93. **Where it sits: objective.**

## Question

C373: long-range lateral inhibition put every module centre on the tissue's edge. The standard spacing mechanism in development is an **activator–inhibitor** (Gierer–Meinhardt): a substance that makes more of itself and of its own inhibitor; the inhibitor spreads faster and further. Spots form at a regular spacing set by the two spreads. Can it place spots **through the bulk**, and can one module program then build the same layered unit at every spot?

## Pilots (looked at, this time)

On C373's settled tissue, neighbours within 1.6 spacings, spread as relaxation towards the neighbour mean (no edge advantage from neighbour counts). Reaction: activator a gains 0.01 a²/h, loses 0.01 a, plus 0.0001; inhibitor h gains 0.01 a², loses 0.02 h. Pictures `pilot.png`, `pilot2.png`, `pilot3.png`:
- Activator spread 0.005: single-cell spots, many at the edge.
- Activator spread 0.05 or more: three huge blobs, or nothing.
- **Activator 0.015, inhibitor 0.3**: about eight multi-cell spots evenly through the interior, plus small spots along the edge. Chosen.

## Design

C373 Part 3's run (growth to 800 by clock; body cohesion; spacing sp measured at step 2,000), with the spacing step replaced:
- **Steps 2,000 to 3,400**: the activator–inhibitor above, 30 rounds per step on the current neighbours (cells keep moving under the body term). a starts at 2 with ±1% noise, h at 2.
- **Roles at 3,400**: core where a > half the maximum; middle within 2 sp of a core cell; rim elsewhere.
- **Module program** (3,400 to 5,400): C373's role forces (core–core +1, middle–middle +0.6, rim–rim +0.6, core–middle +0.5, middle–rim +0.3, core–rim −0.5); strength w.
- Arms: control, w 1, w 3; two seeds.

## Readings

C373's (modules: core clusters of at least 3 cells; role sorting; module size CV; layering), plus **modules at commit**, and **where the cores are**: share of core cells in the inner half of the tissue's radius against the share of all cells there (about 0.4).

## Predictions

- 6 to 14 modules at commit, with the core share in the inner half at least 0.25 (not edge-bound).
- Modules at the end equal modules at commit within 2 at w 3.
- Role sorting higher at w 3 than control by at least 0.05 in both seeds.
- Layering ordered in at least 80% of modules at w 3.
- By eye at w 3: separate units through the tissue, each a core ringed by middle cells.
