# C373 · Repeated modules: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-93. **Where it sits: objective** (the owner's aim: brain-like modularity, repeated units like columns).

## Question

C368 to C372 composed one texture per region. Brains repeat a module many times (columns, barrels, glomeruli): the same internal structure, copied across a sheet. Can one continuous tissue make **many copies of one module**, each with the same internal layers, from one program and **no module identity** in the forces?

Biology's recipe: a spacing mechanism picks evenly spaced centres (long-range lateral inhibition, as in bristle and feather-bud spacing); each centre sends a signal; cells read their distance from the nearest centre as a role (French flag); roles have different adhesions, so cells sort into the same layered unit around every centre.

## Pilot (disclosed)

C364 found mean-normalised lateral inhibition fails at long reach. A pilot on C368's control tissue used **summed** inhibition (I = Σ (1 − d/L) u over neighbours within L, u relaxes to 1/(1 + (g I)^4) at rate 0.05). Reach L = 6 spacings with g = 3 gave 15 centres, nearest-centre distance 6.8 spacings, CV 0.04, 1 undecided cell. Those values are used here.

## Design

- **Tissue**: C368's growth (50 to 800 cells by clock, every 400 steps), one region; body cohesion is body-t4's core own term (smooth, 0.74 at reach 0.15) shared out by 100 / N; personal space −5 inside 0.035.
- **Spacing** (steps 1,600 to 3,000): measured spacing sp at step 1,600; summed lateral inhibition at L = 6 sp, g = 3. Cells keep moving under the body term.
- **Roles** (committed at step 3,000): signal s = strongest u·exp(−d / sp) over centres (u > 0.5). Core where d < 1.5 sp (s > e^−1.5), middle 1.5 to 2.6 sp, rim beyond.
- **Module program** (steps 3,000 to 5,000), hard-edged terms on all pairs by role only, lengths in sp (contact sp, reach 2.5 sp): core–core +1, middle–middle +0.6, rim–rim +0.6, core–middle +0.5, middle–rim +0.3, core–rim −0.5 (reach 3 sp). Strength w multiplies all.
- Arms: **control** (roles, no module forces), **w 1**, **w 3**. Two seeds. 6 runs.

## Readings

- Centres: count and CV of nearest-centre distance (at commit).
- **Modules at the end**: clusters of core cells (linked within 1.5 sp); count against centres.
- **Role sorting**: share of each cell's six nearest with the same role, mean over cells.
- **Module size CV**: cells per module (each cell to the nearest core cluster).
- **Layering**: share of modules where mean distance from the core centroid orders core < middle < rim.

## Predictions

- 12 to 18 centres, CV under 0.15, in every run.
- Module count equals centres within 2 in every w 3 run (modules neither merge nor split).
- Role sorting higher at w 3 than control in both seeds by at least 0.1.
- Module size CV under 0.25 at w 3.
- Layering ordered in at least 80% of modules at w 3 (control is ordered by construction; forces must not undo it).
- By eye at w 3: a honeycomb of separate units, each a core ringed by middle, with rim cells forming walls between units.
