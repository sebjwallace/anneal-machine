# C481 · Growth at each module's heartbeat: findings

Date: 2026-12-06. Part 2 (Part 1 in `part1/`). Data: `out-all.txt`, `out-detail.txt`, `sheet.png` (end, all runs), `sheet-at-6000.png`, `video-growth-per-module.mp4` (seed 1, all four arms).

## Part 1
The tissue came apart in every arm, the control included, because the scaled snapshot's sparse halo (holding most modules) was beyond the engine's cohesion. Not readable. See the Part 2 note in `hypothesis.md`.

## Part 2

| arm | modules pacing (own beats over 100), s1 / s2 | births | outgrowths by eye, s1 / s2 | elongation at end, s1 / s2 |
|---|---|---|---|---|
| c = 1 (one beat) | 1 / 1 | 182, 181 (slowest growth) | one long finger / one long finger | 2.48 / 2.84 |
| c = 0.4 | 2 / 2 | 368, 305 | two arms / one finger and a lobe | 1.58 / 1.35 |
| c = 0.25 | 2 / 2 | 380, 342 | a long finger and a broad lobe / one broad lobe and a smaller bulge | 3.07 / 1.34 |
| random | (timing only) | 400, 400 | none: round | 1.09 / 1.08 |

- **The number of outgrowths follows the number of modules that keep their own pacemaker.** With one beat, a single module paces the whole body (176 and 177 own beats; the others 0 to 8), and every cell born grows where its wave ends: one long finger, as in C468. With the rim turned down, two modules pace on their own in each seed (about 175 own beats each; the rest under 40), and growth splits between their two wave ends. Every born cell last fired in a wave from one of those two modules. Growing at random places with the same timing stays round.
- **Not one outgrowth per module.** Of 8 and 7 modules, only 2 keep up their own pace on this moving tissue. The rest have small cores (2 to 4 core cells in C375's 400-cell tissue) and are taken over by a neighbour's wave. On C480's fixed 800-cell tissue, most modules kept their own beat. So here, the body plan's modules were too small, or too close once the halo was drawn in, to stay independent.
- **The outgrowths are different in kind.** At 0.25 (seed 1), one pacemaker grows a thin finger and the other a broad lobe, side by side. Born cells take their parent's role, so some outgrowths are mostly rim (relay only) and some carry core cells. In seed 2, 131 of the born cells are core, so the lobe carries new pacemaker cells of its own.
- **Turning down the rim also lets the body grow about twice as fast,** because two pacemakers drive growth instead of one.

## In short
Growth driven by each module's own beat turns one finger into as many outgrowths as there are independent pacemakers: one with one beat, two with two. The relationship is clean, but on this small tissue only two modules stay independent, so the body grows two outgrowths, not a row of them. A row needs more modules that each keep their own beat: bigger cores, a wider rim, or a larger tissue (C480's 800 cells).
