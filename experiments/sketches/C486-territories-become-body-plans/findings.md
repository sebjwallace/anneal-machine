# C486 · Territories become body plans: findings

Date: 2026-12-06. Data: `out-all.txt`, `out-layers.txt` (from `analyse.py`), `sheet-s1.png` and `sheet-s2.png` (kind above, territory below), `video-territories-become-body-plans.mp4` (seed 2, coloured by kind).

| arm | territories, s1 / s2 | cells per territory | layered (core < middle < rim from the core) | core compactness | mean contacts | core / middle / rim cells |
|---|---|---|---|---|---|---|
| labels | 7 / 7 | 86 / 86 | 7 of 7 / 7 of 7 | 0.37 / 0.45 | 5.7 / 5.8 | 49 / 199 / 352; 47 / 223 / 330 |
| layers | 6 / 8 | 100 / 75 | 6 of 6 / 6 of 8 | 0.71 / 0.81 | 6.1 / 6.6 | 58 / 185 / 357; 86 / 212 / 302 |
| strong | 6 / 7 | 100 / 86 | 6 of 6 / 6 of 7 | **0.94 / 0.97** | 6.8 / 7.7 | 68 / 214 / 318; 91 / 198 / 311 |

- **Every territory became a layered unit:** a core of 50 to 90 cells across the body, ringed by a middle layer, with rim cells between units. As the body grew, new units appeared with their own core and ring, 6 to 8 by 600 cells, at about the same size (75 to 100 cells each). The pictures look like checkpoint 19's repeated modules (C374), but the units here come from the heartbeat in one growing body, and their layers from the beat's delay.
- **The rim forms a branching network** joining the units. Rim cells are those far from every pacemaker, at the seams between territories and along the arms. In the pictures this reads as a pale skeleton with the units set into it, a structure nobody specified.
- **The layering itself is largely by construction.** Kind follows the delay, which follows distance from the pacemaker, so even the labels arm is layered in every territory. What stickiness adds is **tighter cores**. The share of core cells mostly surrounded by core rises from 0.37 and 0.45 (labels) to 0.71 and 0.81 (layers) to 0.94 and 0.97 (strong). With strong stickiness each core is a compact red ball inside its ring.
- **The units hold under stickiness.** The risk named was that cores would pull together across territories, taking the pacemakers along. That didn't happen: the number of territories (6 to 8) and their size are about the same in every arm.
- **Mild squeeze, modest change of form.** Mean contacts rise from 5.7 to 7.7 with strong stickiness. Short-range forces keep the squeeze small, unlike C482's. Forms stay C483's lobed bodies with arms. The strong arm's seed 2 is rounder, with modules spaced around a central one.
- **Many cores sit at the body's edge:** pacemakers arise in exposed places (C463's lesson), so units often face outward, at the tips of arms.

## In short
Combining the two checkpoints works as designed. Each heartbeat territory turns itself into a layered unit (core, ring, rim) by reading how far its own beat has travelled. A growing body then adds repeated, layered modules of about the same size, joined by a rim network. Kinds that set stickiness tighten the cores without breaking the units. The honest caveat is that the layering is drawn by the delay map; the forces only sharpen it. The next real test is whether the layers feed back: kinds that change the beat (pace or conduction by kind), so the body plan and the heartbeat shape each other rather than one reading the other.
