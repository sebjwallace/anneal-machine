# C361 · Compartments: findings

Run: six processes per part, `ARM=… TABLE=… node run.js` (about 110 seconds each: 77 for the body, 35 for the children; deterministic; states to `/tmp/c361-pos`), then `python3 render.py`. Design and Part 2 in
hypothesis.md, each written before its run. Date: 2026-12-03. Backlogs B-88, B-72, B-89. **Where it sits: objective.** Large pictures chosen after the sheet.

## Part 1 (fault)

Compartments were defined by "nearest parent is of kind k", which also holds in the empty space outside the body, so the outer regions' children leaked out into the world (`part1/sheet.png`). Part 2 closed every
compartment at the body's edge (a point must also lie within 0.02 of its parent kind); nothing else changed.

## In short (Part 2)

**The owner's compartments work: a frozen body becomes a set of bounded small worlds, and each fills with its own structure.** Every child stayed in its compartment. With only personal space (control), each
compartment filled evenly with its three child kinds mixed at chance (own-kind share 0.29 to 0.36 in all 8 compartments). With child forces (each compartment running its own random table), compartments took on
structure shaped by their walls. The clearest is table 4's blue **core compartment**: two of its child kinds lined the compartment's wall as a ring and the third packed into a dense centre, **a cell with a membrane
and a nucleus** (lining ratio 4.14 hard, 3.06 smooth; `large-hard-t4.png`). Table 2's core made a lined wall too, with the third kind spread inside rather than gathered. The outer compartments made spots and crescents
following the body's curve (yellow spots along the yellow region's arc; red and green clumps), and in table 4 one compartment sorted almost completely (own-kind share 0.95 hard, 0.90 smooth).

Hard-edged and smooth child forces gave much the same structures here: the compartment walls, not the force shape, dominate at this scale.

## Numbers (Part 2; own-kind share per compartment, regions 0 · 1 · 2 · 3; lining ratio of the core, region 1)

| arm · table | own-kind share | core lining | outside |
|---|---|---|---|
| control · 2 | 0.29 · 0.31 · 0.32 · 0.32 | 1.15 | 0 |
| control · 4 | 0.34 · 0.32 · 0.36 · 0.30 | 1.06 | 0 |
| hard · 2 | 0.35 · 0.35 · 0.50 · 0.43 | 1.08 | 0 |
| hard · 4 | 0.43 · 0.67 · 0.95 · 0.51 | **4.14** | 0 |
| smooth · 2 | 0.35 · 0.42 · 0.56 · 0.48 | 1.14 | 0 |
| smooth · 4 | 0.41 · 0.60 · 0.90 · 0.42 | **3.06** | 0 |

Children pack below their personal space where their table pulls (spacing 0.004 to 0.010 against 0.01). Full: `out-*.txt`, `part1/`.

## Against the predictions

- **No child outside its compartment**: held (Part 2, every run).
- **Hard: own-kind share at least 0.5 in 6 of 8 compartments**: failed (4 of 8).
- **Smooth more sorted than hard in 6 of 8, at most 2 domains per kind**: failed (3 of 8; domains 1 to 3.7).
- **Control within 0.1 of 1/3 in 6 of 8**: held (8 of 8).
- **The core lined in both tables under hard and smooth**: failed: held in table 4 (4.14, 3.06), not by the reading in table 2 (1.08, 1.14), where one kind lines the wall but the others spread through the interior.
- **Under 5 minutes**: held.

## What it means

A frozen body plan can be turned into compartments, and each compartment becomes a small world whose structure depends on its own rules and on the shape of its walls. A round compartment with the right table
makes a cell (membrane and nucleus) inside the body; curved compartments make spots along their curve. This gives three levels in one world: the body plan, the compartments, and the structure inside each, with
each level written by a different part of the genome (the parents' table; the compartments by freezing; the children's tables). The next level follows the same recipe: freeze the children and compartmentalise again.
