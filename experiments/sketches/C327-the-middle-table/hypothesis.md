# C327 · The middle table: design and what might happen

Written before the run. Date: 2026-12-03. Backlog B-75, after C326. **Where it sits: exploratory.**

## Question

C326 (heat as strain): with bias 0 every colony grew without limit; with bias 0.3 one seed grew an irregular body that limited itself and two burned out from a strained start. Is there a middle
bias where self-limiting bodies appear reliably?

## Design

C326's model and code unchanged except the settings mapped: **bias 0.1, 0.15, 0.2**; hot threshold **H 3** only (C326: H mattered less than the table, and H 3 killed fewer); **seeds 1 to 6**
(more seeds, to judge reliability); cut or not. 36 runs, about a minute.

Outcomes, defined now, for uncut runs: **self-limiting** = growth in the last 500 steps under 10% and at least 50 particles at the end; **collapse** = under 50 at the end; **unlimited** = growth
of 10% or more.

## Arithmetic

Raising the bias raises the share of attracting pairs (at bias 0, about half; at 0.3, about 65%) and the average pull, so the inside of a body packs and strains sooner: bias 0 never became
strained enough to stop, 0.3 was strained from the start in two seeds. In between, a body should pack enough to stop growing only once it has grown.

## Predictions

- Self-limiting in at least half the seeds at bias 0.15 (3 of 6), with collapses rarer than at 0.3 (C326: 2 of 3) and unlimited growth rarer than at 0 (C326: 3 of 3).
- Outcomes shift with bias: more unlimited at 0.1, more collapse at 0.2.
- Self-limited bodies regrow after the cut to 0.8 to 1.25 of their pre-cut size in at least half the cases.
