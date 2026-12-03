# C322 · Phases: findings

Run: `node run.js` (Part 1, about a minute) and `PART=2 node run.js` (Part 2, about 4 minutes); deterministic; frames to `/tmp/c322-frames` and `/tmp/c322-frames-p2`; then
`python3 render.py` and `PART=2 python3 render.py`. Design in hypothesis.md, written before the run code; Part 2 (a fault fixed) added after Part 1 was looked at, before it ran
(disclosed). Date: 2026-12-03. Backlog B-70. **Where it sits: objective** (aimed at a target the owner described; relabelled from "a tangent" at his request, 3 December 2026).

## In short

**Building in phases gives layered, repeated cells, but by growing outward and dressing earlier structure, not by filling in a body plan.** Phase 1 settles into a scaffold:
one or two compact ringed bodies in two seeds, an evenly spread lattice in the third (whose table pushes its two kinds apart). From phase 2 on, children are born on their
frozen parents, are thrown outward, and most of the final structure ends up outside phase 1's footprint (69% to 98% of the occupied area). The scaffold doesn't set the
outline. What it does set is **where later structure forms**: phases 3 and 4 stay on the scaffold (79% to 100% of their particles within range of earlier ones) and build
around it. Around phase 1's central body, concentric green rings. Around phase 2's bodies in the lattice seed, a nucleus, an inner ring and crescent membranes, **the same layered
cell repeated across the field**, each copy a little different. With the same range at every phase, later structure is about as large as the first (radius ratio 0.7 to 1.0);
with a shrinking range it is a quarter to a third the size, as predicted, but reads as fine dust around the early bodies rather than as finer organs. The layered cells, the
most organic result, came from the same-range arm.

## Settling (Part 2, the fair test; Part 1 in brackets where different)

Every phase settled inside the 4,000-step limit except: the lattice seed's phase 1 in both arms (its pushed-apart particles creep for a long time) and shrinking seed 1's phase 2.
Part 1's fault: 6 of 18 later phases had frozen at the 200-step minimum, measured against the birth burst; in Part 2 none of the later phases stopped at the minimum (phase 1 of
seed 2 at 400 in both arms). Part 2's settling took 550 to 3,750 steps per phase.

## Per phase (Part 2)

| run | phase 1 | phase 2 | phase 3 | phase 4 | outside phase 1's area |
|---|---|---|---|---|---|
| same s1 | 2 bodies, r 0.028 | on scaffold 0.48, from parent 0.21 | 0.99, 0.05, r 0.039 | 1.00, 0.11, r 0.020 | 0.94 |
| same s2 | 1 body (120), r 0.022 | 0.45, 0.18 | 1.00, 0.05, r 0.029 | 0.98, 0.11, r 0.019 | 0.98 |
| same s3 | dispersed (limit) | 0.94, 0.13 | 1.00, 0.06, r 0.029 | 1.00, 0.12, r 0.016 | 0.69 |
| shrinking s1 | as same s1 | 0.53, 0.14 (limit) | 0.96, 0.04, r 0.014 | 1.00, 0.02, r 0.0068 | 0.92 |
| shrinking s2 | as same s2 | 0.58, 0.09 | 1.00, 0.03, r 0.015 | 1.00, 0.04, r 0.0066 | 0.97 |
| shrinking s3 | dispersed (limit) | 0.96, 0.07 | 1.00, 0.03, r 0.013 | 0.79, 0.04, r 0.0070 | 0.72 |

"On scaffold": share within that phase's range of any earlier particle; "from parent": mean distance from the parent at the end; r: mean radius of that phase's clusters. Part 1's
numbers are in `out.txt`; its children ended nearer their parents in phase 2 (0.05 to 0.13) because they froze mid-flight. Full: `out-part2.txt`.

## Against the predictions

- **Every phase settles inside the limit**: Part 1 yes, but with the fault; Part 2: 15 of 18 phases (the lattice seed's phase 1 twice, shrinking s1's phase 2).
- **Children stay on the scaffold (at least 80% in every phase)**: **failed for phase 2** (45% to 58% in the body seeds), held for phases 3 and 4 (79% to 100%).
- **Phase 1 sets the overall outline**: **failed**: 69% to 98% of the final occupied area lies outside phase 1's.
- **Same range: phase 4 clusters not smaller (ratio above 0.7)**: held (0.71, 0.88).
- **Shrinking range: ratio under 0.5**: held (0.24, 0.30).
- **Part 2: at most 2 of 18 phases at the minimum**: held (1, phase 1 of seed 2, which simply settled fast). **Children nearer their parents than in Part 1**: **failed, the
  opposite**: with time to settle they went further, so Part 1's halo was real, not an artefact of freezing.

## What the pictures show

`phases-same-part2.png`, `phases-shrinking-part2.png` (each seed after each phase; Part 1's: `phases-same.png`, `phases-shrinking.png`); `final-same-s3-part2.png` and
`final-same-s1-part2.png` (the end, large); films `film-same-s1-part2.gif`, `film-same-s3-part2.gif` (chosen after Part 1 was looked at, disclosed), `film-shrinking-s1-part2.gif`.

- **Body seeds (1, 2)**: phase 1 a ringed cell (red core, orange ring) or a cored body; phase 2 caps it with blue and throws a wide halo; phase 3 adds green rings round the
  core and lime arcs; phase 4 seeds violet and magenta bodies through the halo. The centre is a nested, many-layered body; the outskirts a scattered field.
- **Lattice seed (3)**: phase 1 an even scatter of red and orange; phase 2 condenses into blue and cyan bodies between them; phase 3 wraps those in green cores and lime
  crescents with orange satellites; phase 4 fills the gaps with violet bodies and magenta threads. The layered cell (cyan nucleus, green inner ring, lime crescents, orange
  satellites) appears a dozen times, each slightly different.

## What it means

The owner's idea, settle and freeze then build on it, gives what the overlay arc never did: structure at several levels where each level is built **with** the one before
(new particles feel the frozen ones and arrange themselves around them), not computed from it. The order isn't "outline first, then detail inside it": it is more like
growth by accretion, where each phase dresses the last one's structures and spreads beyond them. The first phase acts less like a body plan than like a set of seeds or
anchors. A lattice of anchors gave the most organic result: many copies of one layered cell, which is the repeated microcircuit the wiring experiment (C320) was looking for.
