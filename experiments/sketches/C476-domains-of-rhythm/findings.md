# C476 · Domains of rhythm: findings

Date: 2026-12-05. The hypothesis, Part 2 and the follow-up sweep are in `hypothesis.md`; Part 1 is in `part1/`.

**Setup:**
- A broad tissue: a disc of 600 cells, one class, no growth.
- C463's charge, with a fixed per-cell spread in gain.
- Each firing is traced back to the heartbeat whose wave it belongs to. A cell's domain is the heartbeat it fired for most in a 2,000-step window.

**Outputs:**
- Video: `video-domains-of-rhythm.mp4`, the waves over the first 8,000 steps, coloured by heartbeat.
- `part1/sheet-domains-end.png`, `part1/sheet-domains-2000.png`, `sheet-part2-domains.png`, `still-step8000.png`.
- Numbers: `out-all.txt`, `out-sizes.txt`.

## Part 1: the drain runs through touching cells (as before)

**Every heartbeat is on the rim.** Rim cells have fewer neighbours to drain through, so they always fill first. Domains are wedges reaching in from the rim, not tiles.

| kick | what happened |
|---|---|
| strong (0.2) | the wedges merge into one domain by step 10,000 |
| weak (0.08) | 11 to 15 wedges coarsen into 6 or 7 that keep changing (20 to 69% of cells keep their domain between windows). Sizes are very uneven (variation 0.65 to 1.25). With gain 0.01 part of the centre never fires. |
| middle (0.12) | one stable split into 5 domains (gain 0.013, seed 2); the others merged into one, or kept changing |

## Part 2: a flat leak, so every cell can be a heartbeat

**A stable tiling.**
- **The tissue splits into 12 to 19 domains,** each round a heartbeat. 8 to 13 of the heartbeats are inside the tissue, not on the rim.
- **It is unchanged from step 2,000 to 20,000:** every cell keeps its domain in every window.
- **Sizes are much more even** than in Part 1 (variation 0.37 to 0.50). In the sheet the tiling looks like a patchwork of compartments.

**The kick doesn't matter here.** The partition was identical for kicks from 0.06 to 0.2. With a flat leak, all cells rise together and are close to firing when a wave reaches them, so any kick fires them.

**The spread in pace decides how many domains there are**, the opposite of my prediction:

| spread | domains (seeds 1, 2) | variation in size |
|---|---|---|
| 0.5% | 20, 14 | 0.37 to 0.43 |
| 1% | 23, 21 | 0.35 to 0.45 |
| 2% | 19, 12 | 0.37 to 0.50 |
| 4% | 9, 6 | 0.28 to 0.47 |
| 8% | 2, 1 | (one or two) |

When cells differ a lot, the fastest gets so far ahead that its wave reaches far before anyone else fires, so it takes a big domain. When cells are nearly alike, many cells fire at almost the same moment, each claiming a small patch.

**Same seed, same layout.** Within a seed the spread only scales the same random differences, so the heartbeats sit in the same places at 0.5%, 1% and 2%.

## Against the expectations
| expectation | result |
|---|---|
| **Part 1: rim wedges, one domain at strong kicks** | met |
| **Part 2: sources everywhere, a tiling** | met: stable, fairly even |
| **domain size set by the kick** | **not met**: no effect, because of the flat leak |
| **sweep: a smaller spread gives fewer, larger domains** | **wrong direction**: a larger spread gives fewer, larger domains |
| **doubt: churn or coarsening** | in Part 1 yes; in Part 2 none |
| **doubt: spirals** | none seen |

## What this says
1. **A tissue can tile itself into stable units by rhythm.** Each unit is a heartbeat and the patch its waves reach first; the borders are where neighbouring waves meet. No unit is placed.
2. **It needs every place to have a fair chance.** When the shape gives some cells an edge (the rim, through fewer neighbours), those cells take everything and the units are wedges that churn or merge. When all cells are alike except for small differences, the tissue splits into many units and they hold.
3. **How alike the cells are sets the unit size.** Nearly alike gives many small units; very different gives a few big ones, or one. That is a dial for modular grain, though a dial made of variation rather than of an intrinsic length.
4. **The tiling is frozen.** The same heartbeats win every beat. That is stable, which is what modules need, but it is not alive. Nothing in it changes once set.

## Correction (2026-12-06, from a later test that was deleted at the owner's request)
A later test (wires grown between C476's units, on a strip 6 x 100; deleted) checked when cells fire within one cycle. The whole tissue fires within about 13 steps, most of it within 5. So **Part 2's units are not separate rhythms.** With a flat leak, every cell rises together and any kick fires it, so one beat crosses the whole tissue each cycle. The units are the places where each beat starts a step or two earlier: each has its own starting point, not its own rhythm. Wires between units therefore had no effect: a wire's kick arrived after its target had fired. Coordinating units by wiring (the owner's idea of global signalling, like nerves) needs units with independent rhythms first: weak coupling between neighbours and real differences in pace.
