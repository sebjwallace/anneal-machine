# C259 · Heat that spreads: findings

Run: `node run.js` (about 40 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration from physics: strain produces heat
where it happens, heat spreads to neighbouring cells and cools, and each cell's noise follows the heat where it sits.
**Nothing was changed after the run.**

**Accepted crutches:** as C255 (memories placed by hand, corners held, gates and inhibition built by the code); the heat
rules (+1 per strained cell per sweep, spreading 0.2 towards the four neighbours' average, cooling 0.1) and k set by
hand; strain read only within 16 cells of the cued memories (to keep the run short; nothing is on beyond that).

## In short

**Heat behaved as melting, not as reorganising.** It made cells restless everywhere it reached, wore memories down, and
left the strain it came from where it was.

- **Two fronts meeting**: with heat, the empty stretch between them grew (67% empty with no heat, 81% at k = 2) and both
  memories' facing halves came back less (42% and 31% with no heat, 18% and 21% at k = 2). Strain stayed about the same
  (13 to 15 strained cells) at every k: the misfit wasn't resolved.
- **Heat pooled only a little at the boundary**: the heat sat slightly nearer the midpoint between the memories than the
  active cells did (7.0 to 7.4 cells from it, against 7.5 to 8.3), and cells near the midpoint switched more than cells
  elsewhere only at the mildest heat (0.068 against 0.057 per sweep at k = 0.5; at k = 2, elsewhere switched more).
- **One front**: heat melted the far side (far half 28% with no heat, 9% at k = 2) and **produced more strain as it rose**
  (3.4 strained cells with no heat, 6.3 at k = 2): noise from heat let other memories' cells flicker on, which refused
  more of the memory, which made more heat. A feedback loop, running the wrong way for a fix.

## Results (16 trials, 200 sweeps; strain and churn over the last 50)

**Part A · two overlapping memories cued from opposite corners**

| k | facing halves | stretch: first · second · empty | strain | heat: total · distance from midpoint (heat vs active) | churn: near midpoint · elsewhere |
|---|---|---|---|---|---|
| 0 | 42% · 31% | 19% · 13% · 67% | 14.1 | 0 · – vs 7.4 | 0.013 · 0.019 |
| 0.5 | 34% · 33% | 15% · 16% · 68% | 14.5 | 133 · 7.0 vs 8.3 | **0.068 · 0.057** |
| 1 | 25% · 29% | 13% · 13% · 74% | 12.6 | 112 · 7.2 vs 7.5 | 0.093 · 0.089 |
| 2 | 18% · 21% | 9% · 9% · **81%** | 14.8 | 139 · 7.4 vs 8.3 | 0.114 · 0.154 |

**Part B · one memory, corner held**

| k | recall near · far | spill | strain | heat |
|---|---|---|---|---|
| 0 | 51% · 28% | 0.09 | 3.4 | 0 |
| 0.5 | 48% · 23% | 0.08 | 3.5 | 31 |
| 1 | 48% · 20% | 0.14 | 5.1 | 46 |
| 2 | 41% · **9%** | 0.15 | **6.3** | 56 |

(At k = 0 this is C255's setup run for 200 sweeps instead of 60, with different trials, so its numbers differ somewhat
from C255's.)

## Reading it

**Heat here can only shake activity, and the misfit is in the cues.** The two fronts are each held up by a corner that
never lets go; their meeting is a standing contradiction between two held memories. Raising the noise where they meet
gives cells more chances to switch, but no arrangement of activity resolves the contradiction, so strain carries on,
heat keeps being made, and the extra noise mostly knocks cells off. The memories erode; the boundary stays a boundary,
only wider.

**Heat feeds itself.** In Part B, heat let other memories' cells flicker on near the front, and those refused the
memory's own cells, which is strain, which makes more heat. With nothing to carry the heat away except the fixed
cooling, hotter meant more strain, not less.

**The owner's theory has heat do something this substrate can't yet do.** In the theory, heat loosens structure, so the
bonds themselves can reconfigure where the strain is, and then cool into a better fit. Here heat only loosens
activity: the structure (the gates) never changes. This experiment is heat without plasticity.

## What it means (observations for the table)

- **Spreading heat from strain, acting only on noise, melts rather than resolves**: it erodes memories around a misfit
  and widens the boundary between rivals, without reducing the strain that made it.
- **Heat and strain can feed each other** when noise lets rivals flicker on near a memory.
- **Heat pools only weakly** at a boundary with these spreading and cooling rates; mostly it spreads through both memories.

## What was given by hand (how much to trust it)

The heat rules and rates (one spreading rate, one cooling rate), the link from heat to noise (temperature = 0.25 + k ×
heat), the held corners (a misfit that can't go away), the region where strain is read, 16 trials.

## Noted, not pursued

Heat that loosens structure rather than activity (raising plasticity where it is hot, so gates can form or change there,
the owner's original picture); cues that are let go, so a misfit can actually resolve; other spreading and cooling rates
(heat that stays local versus heat that travels); heat flowing out of the substrate rather than simply decaying.
