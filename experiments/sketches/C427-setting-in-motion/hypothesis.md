# C427 · Setting in motion: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-123 (setting), C426's corollaries. **Where it sits: frontier primitive.** On the main line (setting through the engine's blend section).

## Question

C426: setting works as a gene state (a narrow bond between set cells through the engine's blend section), but the tissue it was tested in was nearly still, so there was little to stop. The owner's picture is a structure that holds while other parts keep moving. Here the tissue keeps moving: C421's growing colony whose cells crawl towards each wave's source (it churns into a dense core with lobes). Old cells set: they bond, stop dividing and stop crawling; young cells at the rim keep growing and crawling. Does a set skeleton hold while the fluid rim flows, and does the colony keep a form it could not keep without setting?

## Design

- **Gene** `genes/setting-in-motion.json`: C426 Part 2's gene (one kind, type-blind cohesion; blend bond a = 0.8 over 0.033 to 0.043 between set cells), with the crawl (0.1 for 6 steps towards each wave's source, C421).
- **Growth and pulses**: as C421/C426: birth with room after 3 waves, up to 3,200 cells, escape timers 30 to 40 steps, rest 8, box world side 8, 200 starting cells.
- **Set state**: a cell sets once it has received N waves since birth; set cells bond (blend), stop dividing and **stop crawling**; they still pass waves on.
- **Arms** (seeds 1 and 2; 6,000 steps of pulses): **fluid** (no setting; C421's short-attend under this code), **set after 12**, **set after 24**.

## Readings (every 500 steps)
- Living and set cells; **movement** over the last 500 steps: set cells (set at both checks) and fluid cells (fluid at both checks) in the same window; outline (rim cells per √cells); pieces; pictures and a video.

## Predictions
- **set arms**: while growth goes on, set cells move at most 20% as far as fluid cells in the same window (a skeleton that holds while the rim flows).
- **set arms**: no dense core: the fluid control packs a dense core (C421); with setting the old cells cannot crawl in, so the end state is visibly less packed in the middle (by eye) and more ragged at the rim (outline at least 1.3 times the control's).
