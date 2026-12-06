# C463 · Charge that fires: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`; backlog B-127, idea 1. Every cell holds a charge that rises on its own, drains through each cell it touches, and fires at a threshold (reset, rest, kick to neighbours). Firing does nothing, pulls neighbours in, or pushes them away. A disc of 300 and a strip of 6 x 44, 8,000 steps of charge, two seeds. **Part 1**: firing's force 0.05 (`part1/`). **Part 2**: 0.2 (pull and push arms; the none arms are the same in both). Video `video-charge-that-fires.mp4` (seed 1; none from Part 1, pull and push from Part 2), stills `still-step1000.png`, `still-end.png`.

## 1. The shape makes its own pacemakers (firing does nothing)
- Nobody was told to be a pacemaker, but a few rim cells became them: cells with only **3 neighbours**, where the rim has a notch or corner, and the strip's ends. Disc: 4 cells (3 in seed 2), all on the rim (radius 0.97 to 1.0 of the disc's), firing 41 times each. Strip: 4 main ones (3 in seed 2), plus a few that fired early and then fell silent.
- Each pacemaker firing sends a wave through the whole body (300 firings per wave in the disc, 264 in the strip), about every 200 steps, steady for the whole run.
- Cells with 4 neighbours would reach the threshold on their own too, but the waves from the faster 3-neighbour cells reset them first: **the fastest pacemakers silence the rest** (as C421: the fastest beat rules). The number of active pacemakers falls from 7 or 8 in the first 500 steps to 4 and stays.

## 2. The loop: firing pulls (Part 2)
- **Disc**: the body pulls in tighter (size 0.194 to about 0.15) and keeps **churning**: 93% of neighbour contacts present at step 1,000 are gone by the end. Pacemaking **moves around**: 6 to 13 different cells fire on their own in each 500 steps, 87 to 110 different cells over the run, always cells at the rim with few neighbours at that moment. It never freezes in 8,000 steps.
- **Strip**: within the first thousand steps the strip **breaks into 4 round balls** (both seeds), each with its own pacemakers (17 to 37 self-firing cells per 500 steps across the four), and each keeps churning inside (78% of contacts lost).
- Part 1's weaker pull (0.05) only shortened the strip a little (width/height 10.1 to 9.2) and left the disc unchanged: the loop needs enough force to close.

## 3. The loop: firing pushes (Part 2)
- A runaway. Pushing rim cells out gives them fewer neighbours, so they fire more, so they push more. Within 2,000 to 4,000 steps both bodies **fall apart into a gas of single cells** (on average under one neighbour each), and nearly every cell becomes its own pacemaker (250 to 285 cells firing on their own per 500 steps).
- Part 1's weaker push only crumpled the strip slightly and left one pacemaker winning.

## Against the expectations
- **none: pacemakers at the rim and ends, waves inward, the fastest sets the rhythm: met.** Fewer pacemakers than the rim's length: only cells with 3 neighbours, not every rim cell.
- **pull: rim cells compact and stop being pacemakers; pacemaking moves; the body tightens; the rhythm slows and may freeze: mostly met, except freezing.** Pacemaking moves and the body tightens, but it never freezes: it keeps churning. The strip breaking into balls was not expected.
- **push: a positive loop, the rim frays, cells peel off, the body may break up: met, completely.** Total break-up.

## What this says
1. **Structure can make its own pulses.** A plain drain-through-your-neighbours rule turns the cells with the fewest neighbours into pacemakers, so the shape decides where the rhythm starts.
2. **The loop closes, both ways.** Pull is a negative loop: firing removes the conditions for firing (cells gain neighbours), so pacemaking keeps moving to wherever the rim is thinnest, and the body is kneaded endlessly. Push is a positive loop: firing creates the conditions for more firing, and the body explodes.
3. **A pulling loop splits a strip into units.** Each ball has its own pacemakers and its own rhythm: the strip divides into self-running pieces, not by a placed pattern but by the loop.
4. **Neither loop settles into a stable shape here.** One kneads forever, the other disperses. A body that keeps a shape would need something between them, or a slower change (the charge pattern as a memory: B-127 idea 3).
