# C468 · Growth at the heartbeat: findings

Date: 2026-12-05. The hypothesis is in `hypothesis.md`; this is backlog B-128.

**Setup:**
- One class and C463's charge.
- Every time a cell fires on its own, one cell divides. The arm decides which cell.
- The body starts at 40 cells and grows to 400. Three seeds per arm.

**Outputs:**
- Video: `video-growth-at-the-heartbeat.mp4`, 60,000 steps.
- `sheet-end.png`: the end state of all 9 runs.
- `still-step20000.png`.
- Numbers: `out-all.txt`, `out-lineage.txt`, `out-jumps.txt`.

## What happened

**Dividing at the pacemaker grows a long finger, in all three seeds.** The cell that fires on its own divides. Its daughter lands beyond it with only one or two neighbours, so the daughter becomes the next fastest cell, fires on its own, and divides in turn. The tip renews itself: 86 to 89% of divisions come from one of the 5 newest cells, against 18 to 24% at random. The starting blob stays a small knob at one end.

The finger:
- is a few cells wide, single file at its newest end and thicker further back;
- meanders, curls, and in seed 1 hooks back on itself;
- reaches 2.8 to 7 times further than a round body of the same cells. Elongation was 3.2, 7.1 and 1.3; the 1.3 in seed 3 is because its two arms bend back toward each other.

**The growing point also jumps.** Now and then the heartbeat moves to a different thin spot, usually on the knob or a kink, and a new finger starts there. Seed 3 grew two long arms from the knob, one after the other, and its final tip forks. In seed 1, a thin side finger sprouted from the knob (visible at step 20,000) and became the long tail. The two tips sometimes take turns. The growing point moved more than 0.15 between divisions 63 to 87 times per run, a crude count that includes the back-and-forth.

**Dividing where the wave ends: round, lumpy bodies.** These look the same as the random control. No comet, and no ends swapping. The body stays a compact disc with lobes: elongation 1.0 to 1.3 and size about 0.24, the same as random. For 18 to 28% of divisions the last wave had reached no cell with room, so a random cell divided instead.

**Random (control):** compact round bodies with a few lobes, as C411 found.

## Against the expectations
| expectation | result |
|---|---|
| **pacemaker: a finger, tip renewing itself** | **met, strongly**. It isn't a single chain: the newest part is single file and the older part is thicker. Branching came from the heartbeat jumping to a new spot rather than from kinks along the finger. |
| **wave-end: lengthens away from the heartbeat, or swaps ends** | **not met**. The far side of the wave isn't one fixed place. As the body grows, where the wave ends moves around, so the growth spreads evenly. |
| **random: round** | met |

## What this says
1. **Growth tied to a shape-made heartbeat amplifies bumps.** C411 found that growth with room only makes round bodies, because nothing gives a bump more growth. Here the bump's tip has the fewest neighbours, so it beats first, so it grows, which makes a new tip with the fewest neighbours. That's a positive loop between form and rhythm, and it makes a growing tip, like a root hair or a fungal thread.
2. **The heartbeat is a place that moves.** Most of the time it stays at the tip. When another spot becomes thinner, the heartbeat moves there and a new branch starts. Branching here is the rhythm changing its address, not a tip splitting.
3. **The body beats from its own tip.** Each wave starts at the newest end and travels back to the old knob. The form records where the rhythm has been: the length of the finger is a history of the heartbeat.
4. **Growing away from the heartbeat doesn't make a direction.** Without a fixed place for growth, it averages out.
