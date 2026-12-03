# C310 · A pacemaker: findings

Run: `node run.js` (Parts A and B; about 20 seconds) and `node run-part-c.js` (Part C; about 20 seconds). Deterministic. Design in hypothesis.md
(Parts A, B) and hypothesis-part-c.md (written after A and B, before C). Date: 2026-12-02. Backlog B-65. **Where it sits: exploratory. Part C
was added after A failed, disclosed; and a fault in my pacemaker, found from Part C's pictures, is disclosed below.**

## In short

**What straightened the stripes wasn't a pacemaker; it was clocks that started together. Started in step (as cells from a common origin would
be) and coupled to their neighbours, noisy clocks stayed in step, and the front froze straight stripes: straightness 0.96, the same in every
seed (93.7% agreement, against 49% from a random start). With that, the body plan worked: the cascade's regions above and below, and the
middle band (a trunk) segmented into straight stripes across its three regions, 94.1% the same between seeds. My pacemaker did nothing in Part
A, and the reason, seen in Part C's pictures, was my fault: its cells started at random phases and weren't coupled to each other, so the
"pacemaker" was a column of disagreeing clocks, not one rhythm. With clocks started together (so the pacemaker started coherent too), a 4-column
pacemaker did leave its mark: 16 stripes per row instead of 14, narrower (4.1 cells against 4.8), still straight.**

| arm | stripes per row | width (CV) | straightness (thirds, left → right) | agreement between seeds |
|---|---|---|---|---|
| A · coupled, random start, no pacemaker | 13.7 | 4.8 (0.34) | 0.68 (0.69, 0.69, 0.68) | 48.6% |
| A · + pacemaker, 1 column, 1.1×, K 0.02 | 14.5 | 4.6 (0.35) | 0.68 (0.69, 0.69, 0.66) | 48.7% |
| A · + pacemaker, K 0.05 | 14.3 | 4.6 (0.29) | 0.71 | 49.0% |
| A · + pacemaker, exact clocks | 14.3 | 4.6 (0.32) | 0.69 | 49.7% |
| **C · started together, coupled** | **14.0** | **4.8 (0.17)** | **0.96** (0.95, 0.97, 0.97) | **93.7%** |
| C · started together, coupled, pacemaker (4 columns, 1.1×) | 16.0 | 4.1 (0.27) | 0.96 | 93.8% |
| C · random start, pacemaker (8 columns, 1.2×) | 16.5 | 4.0 (0.48) | 0.67 | 50.0% |

The body plan (clocks only in the middle band of regions):

| | identities agree between seeds | trunk stripes agree | trunk stripes per row, width | trunk straightness |
|---|---|---|---|---|
| B · random start, pacemaker, K 0.02 | 80.0% | 49.9% | 14.6, 4.5 | 0.84 |
| **B again (Part C) · started together, coupled** | **94.1%** | **92.7%** | 14.0, 4.7 | **0.97** |

Pictures: `part-a.png` and `part-a-phase-at-start.png` (Part A's four arms: stripes, and the phase map when the front began), `part-c.png` (Part C's
three arms), `body-plan.png` (Part B, five seeds), `body-plan-c.png` (Part B again, five seeds: regions pale above and below, the trunk segmented).

- **Starting together is what mattered.** C309's noisy clocks started together lost their order (no coupling); C309's and Part A's coupled clocks started
  at random formed their own drifting domains (visible in the phase map when the front began: large blobs). Together and coupled, they stayed in step
  through 3,000 steps of warm-up and the front's whole passage.
- **The pacemaker as built in Part A was not a pacemaker**: one column of cells at random phases, not listening to each other (nor to anything), each
  running exactly 10% fast: a line of disagreeing clocks. Part C's random-start arm had the same fault over 8 columns (its pacemaker region is salt and
  pepper in the picture). So Part A's "pacemakers don't work" is not a finding; only "this one didn't".
- **A coherent pacemaker changes the spacing**: in Part C, started together, the 4-column pacemaker gave narrower stripes (16 per row against 14), as waves
  from the pacemaker met the front. Straightness unchanged.
- **The body plan** with clocks started together: three bands, head and tail unsegmented and the trunk segmented into straight stripes running through all
  three of its regions, reproducible.

## Reading it

**Shared origin as a source of order.** In embryos, the cells of the tissue that becomes segments descend from a small group and their clocks start
together; coupling (cells telling neighbours their phase) then keeps them together against noise. Here that was enough: no pacemaker needed for straight
stripes. The pacemaker's role (what my coherent one showed) is to set the waves' direction and spacing, not to create order from disorder.

**Why the random start fails even with coupling.** Coupled oscillators started at random settle into domains that each keep their own phase; boundaries
between domains move slowly. A front reading them freezes the domains' shapes. Only a large, coherent driver could overcome that, and mine wasn't one.

**The body plan.** This is the first composite structure: the cascade's regions (C306 to C308) give the plan, and the clock and front (C309, here) give
repeated segments inside one band. Each mechanism contributes its own kind of order, laid one on the other.

## What it means (observations for the table)

- **Clocks started together and coupled keep time against noise, and a front freezes straight, reproducible stripes** (0.96; 93.7% across seeds).
- **Started at random, coupled clocks form domains of their own** that a front freezes as fingerprint-like stripes; a weak or incoherent pacemaker doesn't
  change that.
- **A coherent pacemaker sets the stripes' spacing** (narrower, from waves meeting the front).
- **Segments can be laid into one band of the cascade's regions**: a reproducible body plan (94.1%).

## Noted, not pursued

A proper pacemaker from a random start (its cells coupled to each other and started coherent; its size and lead mapped); the front tied to the cascade's
gradient (receding with growth); segments that then become organisers (a cascade below the segments: each segment with its own front and back); growth
(B-61).
