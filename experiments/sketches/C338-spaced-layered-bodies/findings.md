# C338 · Spaced, layered bodies: findings

Run: `S=0`, `S=-0.25`, `S=-0.5`, `S=-1 node run.js` (50 to 95 seconds each; deterministic; states to `/tmp/c338-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code. Date: 2026-12-03.
Backlog B-78. **Where it sits: exploratory.** Nothing changed after the run.

## In short

**Even spacing, yes; concentric layers, no: the bodies layered as stripes.** With a long push between the outer kind's particles, about 27 to 30 bodies formed per world, of similar size (variation 0.30 to 0.49),
spaced almost evenly (spacing variation 0.06 to 0.11, against 0.17 to 0.21 without the push): the spacing rule carried over. But very few bodies were layered core inside middle inside outer (0% to 17%). The
pictures show why: the bodies are **sandwiches**, a band of core, a band of middle, a band of outer side by side, or **inverted**, the outer kind in the middle ringed by the middle kind. The design couldn't make a
shell: a ring of the outer kind must hold together sideways while pushing other bodies away, and a pair of kinds here has only one sign and one range, so the outer kind pushed itself apart too.

## Numbers (seeds 1 · 2 · 3 · 4)

| long push s | bodies | size variation | nearest spacing (variation) | layered (concentric) |
|---|---|---|---|---|
| 0 (none) | 24 · 23 · 23 · 22 | 0.41 · 0.60 · 0.61 · 0.54 | 0.15 to 0.17 (0.17 · 0.19 · 0.17 · 0.21) | 0.04 · 0.22 · 0.09 · 0.14 |
| −0.25 | 28 · 27 · 29 · 27 | 0.43 · 0.38 · 0.33 · 0.49 | 0.16 to 0.17 (0.11 · 0.09 · 0.07 · 0.10) | 0.14 · 0.11 · 0.10 · 0.11 |
| −0.5 | 27 · 30 · 30 · 30 | 0.48 · 0.30 · 0.36 · 0.35 | 0.16 to 0.17 (0.06 · 0.09 · 0.07 · 0.06) | 0.00 · 0.07 · 0.03 · 0.13 |
| −1 | 30 · 28 · 29 · 29 | 0.43 · 0.33 · 0.32 · 0.33 | 0.15 to 0.16 (0.10 · 0.09 · 0.08 · 0.10) | 0.17 · 0.07 · 0.07 · 0.17 |

All 16 settled. Full: `out-s*.txt`.

## Against the predictions

- **s −0.5 and −1: evenly spaced (variation under 0.25) and layered (70%) in 3 of 4**: spacing held (8 of 8); **layering failed** (0% to 17%).
- **s 0: less evenly spaced than s −0.5 in 3 of 4**: held (4 of 4).
- **Body count rises with the push**: held loosely (22 to 24 at s 0; 27 to 30 with a push).

## What the pictures show

`sheet.png` (rows s 0, −0.25, −0.5, −1; columns seeds; core red, middle blue, outer yellow); `large-s-0.5-seed1.png`, `large-s0-seed1.png`. Evenly spaced bodies, most of them striped sandwiches (red, blue, yellow
bands), some inverted rings (yellow inside, blue round), a few chains of bands.

## What it means

Range transfers spacing to compound bodies: the long push between outer layers spaced them evenly whatever their inside. A concentric body (a cell with a membrane) needs one more thing: a relationship that
both holds close and repels far, for the same pair of kinds. That is the classic shape of short-range attraction with long-range repulsion within one pair, which our one-term relationships can't express.
