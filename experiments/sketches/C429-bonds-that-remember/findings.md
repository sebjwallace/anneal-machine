# C429 · Bonds that remember: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md` (Part 1, and Part 2 added before its runs). An engine extension (agreed with the owner): an optional `bonds` section giving cells bonds to specific partners (formed on touch, held at the distance they formed at, broken past a strain). Four genes: **liquid** (no bonds), **elastic** (never break), **plastic** (break at strain 0.25), **soft** (break at 0.08); stiffness 30, formRate 0.05, formWithin 0.045, at most 6 per cell. Seeds 1 and 2.

## Part 1: pull and release (800 cells; pull 800 steps, release 2,000)

| gene | seed | stretch | kept (0 = springs back, 1 = keeps the pulled shape) | neighbours kept | bonds formed / broken |
|---|---|---|---|---|---|
| liquid | 1, 2 | 0.251, 0.237 | **1.09, 1.01** | 0.83, 0.86 | none |
| elastic | 1, 2 | 0.231, 0.219 | 0.83, 0.80 | **0.96, 0.96** | 2,141 / 0; 2,140 / 0 |
| plastic | 1, 2 | 0.233, 0.225 | 0.93, 0.94 | 0.95, 0.95 | 2,533 / 407; 2,487 / 348 |
| soft | 1, 2 | 0.244, 0.229 | 1.07, 0.99 | 0.89, 0.89 | 6,087 / 3,952; 5,868 / 3,726 |

**Against Part 1's predictions:** liquid rounds back (kept at most 0.3): **not met** (1.09, 1.01). Elastic stretches at most half as much as the liquid and springs back: **not met** (stretch 0.22 to 0.23 against 0.24 to 0.25; kept 0.80 to 0.83: it sprang back only about 20%). Elastic keeps at least 0.9 of its neighbours: **met** (0.96). Plastic keeps the pulled shape (at least 0.6): **met** (0.93, 0.94), but so did everything. Soft like the liquid: **met**.

**By eye** (`sheet-pull.png`, `sheet-pull-s2.png`): pulled apart, the tissue does not narrow like a liquid; it **tears open holes** inside. Without bonds, large holes; with never-breaking bonds, fewer and smaller ones.

**What Part 1 says:** at rest, our tissue is **not a liquid** but a soft, jammed solid that keeps whatever shape it is left in and tears rather than flows when pulled. The soupiness seen all day comes from **driving** (pulses, crawl, growth), not from the material. What bonds change is **neighbours**: with bonds cells keep 95 to 96% of their partners through a pull, against 83 to 86% without.

## Part 2 (the one fix): the same genes in a driven tissue (C427's growing colony crawling to pulses, no setting)

| gene | seed | neighbours kept per 500 steps (range) | moved per 500 steps (range) | living at end | outline | form by eye |
|---|---|---|---|---|---|---|
| liquid | 1 | 0.88 to 0.94 | 0.033 to 0.043 | 3,200 | 0.64 | dense knots, ragged lobes |
| liquid | 2 | 0.88 to 0.94 | 0.026 to 0.034 | 3,200 | 0.74 | dense knots, broken bits |
| elastic | 1 | 0.93 to 0.96 | 0.042 to 0.045 | 2,614 | 0.49 | **no knots**: an even, loose round body |
| elastic | 2 | 0.91 to 0.95 | 0.029 to 0.037 | 2,568 | 0.47 | **no knots**, even and loose |
| plastic | 1 | 0.89 to 0.97 | 0.038 to 0.088 | 3,200 | 0.46 | knots, but a smooth outline and a long arm |
| plastic | 2 | 0.91 to 0.97 | 0.044 to 0.088 | 3,200 | 0.48 | one knot, smooth outline |
| soft | 1 | 0.89 to 0.96 | 0.024 to 0.040 | 3,200 | 0.46 | knot, smooth outline, a long arm |
| soft | 2 | 0.89 to 0.97 | 0.025 to 0.038 | 3,200 | 0.51 | knot, smooth outline |

**Against Part 2's predictions:**
- liquid crushes into knots: **met**.
- elastic and plastic: no knots, **met for elastic only**; plastic still knots. Neighbours kept at least 0.1 higher than the liquid's: **not met** (about 0.02 to 0.05 higher).
- soft between liquid and plastic: roughly **met** (by eye, close to plastic).

**By eye** (`sheet-driven.png`, `sheet-driven-s2.png`): every bonded tissue has a **smoother outline** than the liquid (0.46 to 0.51 against 0.64 and 0.74): no stray bits, rounded lobes. Never-breaking bonds stop the crush entirely (the colony stays an even, loose round body; it also grew more slowly, 2,614 and 2,568 cells). Bonds that break (plastic, soft) still let the crawl pile cells into knots, but the tissue round them holds together as smooth limbs and arms.

## What this says
1. **Our tissue is already a soft solid at rest.** It holds shape and tears when pulled; the soupiness is motion we put in. "More like a material" therefore means **resisting the driving**, not gaining solidity.
2. **Bonds to specific partners act as a skin and a memory of neighbours**: smoother outlines, no loose bits, more neighbours kept. Bonds that never break stop the crush altogether; bonds that break let it happen but keep the tissue round it in one smooth piece.
3. **The engine extension is small and general**: three or four values give a range from torn and knotted, through smooth limbs, to an even, loose body. It is per-pair state, so it is also where bonds that learn (B-124) would live.
