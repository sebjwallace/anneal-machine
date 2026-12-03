# C366 · Polymorphic genes: findings

Run: twenty processes, `GENE=… ENV=… node run.js` (level 1 computed once and cached; level 2 about 70 seconds in a region, 13 in open space; deterministic; states to `/tmp/c366-pos`), then `python3 render.py`. Design in
hypothesis.md, written before the run code. Date: 2026-12-03. Backlog B-90. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**Some genes are polymorphic in the owner's sense: the same character everywhere, adapted to where they are placed.** Four genes from earlier experiments were placed, 100 particles each at the frozen body's spacing,
into four regions of C357's table-4 body (a round core, two curved rings, a crescent cap) and into open space (`sheet.png`: rows genes, columns environments).

- **rings** (C351's side-sensing) is the clearest: **always rings** (roundness 1.00 in the core, the red ring and the cap; 0.63 in the green ring), but their **number and size follow the space**: ten small rings in open
  space, **one large nested ring** of nearly all hundred particles in the round core (`large-rings-core.png`) and in the cap, three or four medium rings spaced along the curved regions (`large-rings-red.png`).
- **body-t4** (the reliable body plan) **kept its layer order everywhere** (Spearman against open space 1.00, 0.80, 1.00, 1.00): a whole small body in the core and the cap; smeared along the region in the curved rings, the
  order still there.
- **body-t2** (the two-form gene) **changed form by environment**: one order in open space, another in the core and cap, others again in the green and red rings (`large-body-t2-green.png`): context chooses the form.
- **spots** adapted strongly but lost much of its character: instead of fifteen small spots (open space) it made two to six large blobs in the regions (`large-spots-cap.png`).

So genes differ in how they respond to context: rigid (body-t4: the same plan, squeezed), polymorphic (rings: the same kind of structure, sized and counted by the space; body-t2: the form chosen by the space), and
plastic (spots: reshaped by the space).

## Numbers

| gene | core | green | red | cap | open space |
|---|---|---|---|---|---|
| body-t4: order vs open (Spearman), cap kind | 1.00, 2 | 0.80, none | 1.00, none | 1.00, 2 | (reference), 2 |
| body-t2: kind order, centre → edge | 1 3 2 0 | 1 0 2 3 | 2 0 1 3 | 1 3 2 0 | 1 2/3 0 |
| spots: spots (mean size) | 2 (50) | 4 (24) | 6 (16) | 5 (20) | 15 (6) |
| rings: rings (mean size), roundness | 1 (99), 1.00 | 3 (33), 0.63 | 4 (25), 1.00 | 1 (100), 1.00 | 10 (10), 1.00 |
| elongation of the gene's cloud | 1.23 · 1.03 · 1.56 · 1.24 | 1.33 · 1.22 · 1.15 · 1.24 | 1.35 · 1.47 · 1.58 · 1.58 | 1.25 · 1.02 · 2.27 · 1.00 | 1.25 · 1.29 · 1.12 · 1.08 |

Elongation listed per environment for body-t4 · body-t2 · spots · rings. Full: `out-*.txt`.

## Against the predictions

- **body-t4: identity kept in 3 of 4 environments**: held (4 of 4).
- **spots: spot size within 50 % of open space in 3 of 4**: failed (16 to 50 against 6).
- **rings: roundness at least 0.7 in 3 of 4**: held (3 of 4).
- **Elongation higher in the rings and cap than the core for 3 of 4 genes**: failed (1 of 4). The reading is crude for curved spaces: particles spread round an arc can have a round cloud. Adaptation shows in count and size,
  not elongation.
- **body-t2 different by environment; the others recognisable everywhere**: held for body-t2, body-t4 and rings; spots only partly.

## What it means

A gene library needs a second label besides reliability (C365): **how a gene responds to context**. Rigid genes repeat themselves; polymorphic genes keep their kind of structure and let the environment set its size, number
or form; plastic genes are reshaped. Polymorphic genes such as rings are the useful middle: dependable in character, adaptive in detail, as the owner hoped. body-t2's form choice by environment is polymorphism in the
programming sense: the same gene, a different form chosen by where it is used.
