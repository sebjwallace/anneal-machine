# C473 · Finger to lobes: findings

Date: 2026-12-05. A map, not a search. The hypothesis is in `hypothesis.md`.

**Setup:**
- C472's sim, grow-only: growth at the heartbeat.
- From 60 cells to 400.
- The kick (how strongly a firing cell passes the beat on) set to 0.12, 0.15, 0.18, 0.2, 0.22, 0.25 or 0.3.
- Two seeds per kick.

**Outputs:**
- `sheet-at-400.png`: every body when it reaches 400 cells.
- Video: `video-finger-to-lobes.mp4` (seed 1, every kick side by side).
- `still-step45000.png`.
- Numbers: `out-all.txt`, `out-measures.txt`.

## The map (by eye from `sheet-at-400.png`, with the measured size and growth time)

| kick | form at 400 cells | arms | spread (rms size) | steps to reach 400 |
|---|---|---|---|---|
| 0.12 | a **star**: a thick round body with 4 or 5 short, broad lobes | 4 to 5 | 0.24 | 4,500 |
| 0.15 | a **star or cross**: lobes that start to draw out into short arms | 3 to 4 | 0.24 to 0.27 | 6,000 to 7,000 |
| 0.18 | **thick, branching arms**: two or three broad arms, curling | 2 to 3 | 0.28 to 0.32 | 14,500 to 20,500 |
| 0.2 | **two arms from opposite sides** of the starting knob, a bipolar body (seed 2 straight, seed 1 bent) | 2 | 0.53 to 0.62 | 14,000 to 24,000 |
| 0.22 | **one arm**: thin and long (seed 1) or thick and snaking (seed 2) | 1 | 0.35 to 0.89 | 26,000 to 40,500 |
| 0.25 | **thin fingers**, one or two. In seed 1 a finger broke away. | 1 to 2 | 0.78 to 1.0 | 21,500 to 26,500 |
| 0.3 | **one long thin finger** (C468) | 1 | 1.17 to 1.35 | 40,000 to 42,000 |

**Three things change together as the kick rises:**
- **Fewer growing points:** stars with 4 or 5 lobes, then crosses, then 2 or 3 arms, then 2 opposite arms, then 1 finger.
- **Thinner arms:** broad lobes, then thick arms, then fingers one or two cells wide.
- **Slower growth:** with weak kicks there are many heartbeats and many births at once, so the body reaches 400 cells 9 times faster.

**The change is gradual, not sudden.** Neighbouring kicks overlap: 0.2 and 0.25 both gave two arms in some seeds, and 0.22 gave one.

**At 0.2, both seeds grew two arms from opposite sides of the knob,** each with its own heartbeat at its tip. That's the arrangement C472 said budding needs: two heartbeats whose waves meet somewhere between them, here at the knob.

## Against the expectations
| expectation | result |
|---|---|
| **growing points fall as the kick rises; star, lobes, two fingers, one finger** | **met** |
| **perhaps a sudden switch** | **not met**: gradual, with overlap between seeds |
| **exactly two growing points near 0.2** | **met** (both seeds) |
| **at 0.12, a round body** (every rim cell grows) | **not met**: a star with 4 or 5 lobes, not round. Even with weak waves, a few heartbeats dominate. |

## What this says
1. **One number sets the body plan.** How far one heartbeat's beat carries before another can take hold decides the number of arms, their thickness, and how fast the body grows.
2. **A body is a set of growing points sharing the beat.** Each arm is a heartbeat that holds its own. Arms become thinner when one heartbeat holds a larger share.
3. **The two-armed body at 0.2** is a starting point for budding: two tips beating, waves meeting at the middle.

## The growing-points measure didn't work
The measure grouped births within 0.12 of each other. On a small body the whole rim falls in one group, so it reads 1 at weak kicks, which is wrong. The arm counts above are by eye.
