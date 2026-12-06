# C466 · Pulses change type: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`; pilot (choice of tally and thresholds) in `pilot/`. One class to start; C463's charge; each cell's slow tally of firing neighbours (about 3,000 steps) turns it to type 1 above 26 per 1,000 steps and back below 22. Type 1 relays waves weakly (kick 0.1 instead of 0.3), sticks to its own kind more (0.4; 0.15 to type 0), or both. Disc of 300, strip of 6 x 44, 12,000 steps, two seeds. Video `video-pulses-change-type.mp4` (seed 1), `still-step6000.png`, `still-end.png`; timelines `out-timeline.txt`.

## What happened (both seeds alike)

**The first change is the same in every arm.** The tally fills slowly; between steps 4,000 and 5,000 the whole inside of the body crosses the threshold together and turns type 1 (240 of 300 in the disc; 143 to 154 of 264 in the strip): the inside is hit through about 6 neighbours, the rim through fewer. What happens next depends on what type 1 does.

| arm | disc | strip |
|---|---|---|
| no change | all type 0 | all type 0 |
| **relay only** | the type-1 core insulates itself: waves from the rim can't cross it, the centre stops being fired, its tally falls, and over the next 3,000 steps **the centre turns back** (109 to 132 cells back in 1,000 steps, then fewer). What's left is **a ring of type 1 just inside the rim** (73 cells), with a type-0 centre and a type-0 rim. Around step 10,000 the ring gains another 23 cells (96). The rim keeps 14 pacemakers by the end (2 before) | the inner rows stay type 1 (154 to 189); no turning back: in a strip 6 cells wide, waves still reach the inner rows from both edges |
| **forces only** | the type-1 core pulls itself together, which gives its cells more neighbours, which raises their tally, which turns more cells: **a runaway**. Nearly every cell ends type 1 (273 to 274) and the disc shrinks to half its size (0.194 to 0.099), **over-packed** (see disclosures) | the inner rows turn type 1 and pull together: the strip **shortens and thickens** (size 0.45 to 0.36; width/height 10.5 to 8) |
| **both** | as relay only: the centre turns back and **a ring of type 1** stays (94 to 117 cells), with **small changes back and forth** continuing to the end (up to 15 cells a direction per 1,000 steps); no collapse, since only the ring sticks harder | as forces only: the strip shortens and thickens (to 0.36 to 0.37), the inner rows type 1 |

## Against the expectations
- **forces only: a tight core in a looser rim, a one-way change: met, but as a runaway.** The core's tightening feeds its own tally, so it spreads to nearly the whole body and over-packs it.
- **relay only: an oscillation of the core, or a ring: the ring, met.** No lasting oscillation: one swing (core on, core off), then a stable ring, with a late addition.
- **both: ring or oscillation with the shape moving too, the best chance of continued unfolding: ring met; continued unfolding only weakly** (small back-and-forth changes go on, the shape barely moves).
- **strips**: no ring or banding; the strip is too thin for insulation to cut waves off.

## What this says
1. **The loop does unfold, in stages.** Pulses turned the inside into a new type; the new type changed where pulses could go; that turned the centre back; what remained was a ring that nobody laid down: a global pattern made by the pulses, then reshaped by its own effect on the pulses. That's the owner's loop, two turns of it.
2. **Insulation makes rings.** A type that blocks waves cuts off whatever is behind it; the cells behind it lose their signal and revert, so only a layer facing the source survives. A ring at the depth the waves can still reach.
3. **Stickiness makes a runaway.** A type that pulls together gains neighbours and so more signal, which recruits more cells: positive feedback that swallows the body.
4. **Together, insulation wins and limits stickiness.** In the disc with both, the ring forms as with insulation alone and the stickiness is held to the ring, so the body keeps its size; the small continuing changes are where the two feedbacks meet.
5. **Thin bodies don't pattern this way.** The strip's waves reach every row from two edges, so nothing gets cut off.
