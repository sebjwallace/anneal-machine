# C471 · Two bodies meeting: findings

Date: 2026-12-05. Backlog B-131. The hypothesis, with Part 2, is in `hypothesis.md`; Part 1 is in `part1/`.

**Setup (Part 2):**
- Two bodies of 150 cells, A and B, each a block 10 wide and 15 tall, slid face to face after settling.
- Each body has C463's charge with its own gain: B equal, 5% faster, or 30% faster than A.
- Waves cross the face with a weak kick (0.1) or a strong one (0.3).
- A cell holds on to the other body (C462's pull) in proportion to its grip: how often its beats and the other body's arrive together (within 6 steps).
- 20,000 steps, three seeds. The seeds behave alike: the face-to-face blocks give nearly identical runs.

**Outputs:**
- Video: `video-two-bodies-meeting.mp4` (seed 1).
- Stills: `still-step2000.png`, `still-end.png`.
- Numbers: `out-all.txt`, `out-timeline.txt`.

## Part 1 (discs)
- **Setup bug:** the discs started 0.085 apart and contracted as they settled, so they never touched. Fixed by sliding the bodies together at the end of settling.
- **Then:** round discs touch at a single point (0 to 2 touching pairs), so weak waves don't couple them at all.
- **The one clear result:** with strong waves across, the faster body took over in 2 of 3 seeds.

## What happened (Part 2)

| arm | in step? | grip at the face | the face | rhythm |
|---|---|---|---|---|
| **same beat** | yes, by step about 3,000 | 1 (all) | **zips up**: the bodies pull flat together (centres 0.33 to 0.31 apart, the same as the fixed grip) | both beat together; heartbeats in both |
| **close beat** (B 5% faster) | **no** | 0.01 to 0.15, flickering | touching but not held: drifts slowly closer (0.35 to 0.33) | A 4 to 6, B 6 firings per cell per 1,000 steps |
| **far beat** (B 30% faster) | no | about 0.03, a brief 0.3 | touching, not held (0.32) | A 4 to 6, B 8 |
| **far, fixed grip** (control) | no | (irrelevant) | zipped from the start (0.30) | A keeps its own beat, B its own |
| **far, strong waves across** | **yes: B takes over** | 1 | zips up (0.31) | **A's own heartbeats stop (0) for the whole run**; both fire at B's rate (8) |

**Recognition by rhythm works, and it's strict.** Only bodies with the same beat held on to each other. A 5% difference was enough to keep them apart under weak coupling. With strong coupling, the faster body imposed its beat on the slower one: the slower body's heartbeats went silent. Once they were in step they held on, like the same-beat pair.

**No fusion beyond the face.** Bodies that held on zipped their faces together and stayed two blocks. There was no mixing beyond the facing row (15 cells mixed) and no rounding into one body within 20,000 steps. The blocks are jammed: nothing in them moves cells around.

## Against the expectations
| expectation | result |
|---|---|
| **same beat: fall into step, grip, zip up, maybe merge** | in step, grip and zip: **met**. Merging: **not met**. |
| **close beat: fall into step like the same beat** | **not met**. Weak waves can't pull even a 5% difference into step, so they don't hold. |
| **far beat: stay apart** | met |
| **far, fixed grip: stick regardless** | met |
| **far, strong: B takes over, they stick** | met, in all three seeds |
| **doubt: chance coincidences let grips creep up** | grips flicker to 0.1 to 0.35 at times, but never settle high |

## What this says
1. **Holding on can depend on rhythm.** Two bodies that beat alike hold each other; bodies that beat differently touch but don't hold. That's a way for bodies to tell their own kind apart, with no labels: the beat is the label.
2. **Strong coupling turns difference into dominance.** If waves cross freely, the faster beat silences the slower body's heartbeats and they become one rhythm, and then they hold. Meeting then means being taken over.
3. **Weak coupling keeps identities apart.** At a weak coupling, even a small difference in pace is enough to stay separate. Where the line falls between "taken over" and "kept apart" is set by how strongly waves cross the face.
4. **Holding isn't fusing.** In jammed bodies, holding only closes the gap at the face. Merging would need cells to move: a looser body, or growth (C468) across the face.
