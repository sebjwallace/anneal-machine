# C315 · A shape that answers back: findings

Run: `node run.js` (Part 1, about 100 seconds); `LEAK=1 node run.js` (Part 2); `FEED=1 node run.js` and `FEED=1 VOUT=1.2 node run.js` (Parts 3
and 3b). Deterministic. Design in hypothesis.md (Part 1), hypothesis-part2.md and hypothesis-part3.md (each written before its part ran) and
hypothesis-part3b.md (written after 3b ran, disclosed). Date: 2026-12-02. Backlog B-68 (1). **Where it sits: exploratory. Parts 2 to 3b were
added after Part 1, and two of my assumptions were wrong; all disclosed.**

## In short

**Closing the loop between pattern and shape didn't give branches, but it gave something the open loop couldn't: a body that stopped growing by
itself. When tissue could only grow out of its own spots, it grew lobes, one spot to each, and then stopped, because each new lobe carried its spot
inward and left the edge with nothing to grow from: clusters like bunches of grapes, 733 to 1,219 cells at the larger spot size and 285 to 421 at
the smaller, the size set by the loop, not by us. The open loop (growth anywhere at the edge) kept growing into a round, ragged blob until stopped.
Faster growth than the chemistry could follow gave blobs with the pattern smeared. My two attempts to keep spots at the growing edge, where tips in
real tissues keep their signal, failed for reasons of chemistry I got wrong: draining the second chemical at the edge starved growth (in this
chemistry it is the activator's fuel, not an inhibitor), and feeding it from outside made the activator run away.**

**Part 1:**

| arm | steps (limit 400,000) | area (cells) | compactness | arms | spots |
|---|---|---|---|---|---|
| control (growth anywhere at the edge) | 21,280 to 23,040 | 3,001 to 3,004 | 152 to 230 (rough edge) | 4 to 8 | 13 to 14 |
| **loop, γ 1** | **400,000 (stopped growing)** | **733 to 1,219** | 65 to 134 | 3 to 7 | **5 to 8** |
| **loop, γ 2** | **400,000 (stopped growing)** | **285 to 421** | 42 to 63 | 2 to 4 | 4 to 7 |
| loop, γ 1, fast growth (G 0.2) | 2,440 to 2,840 | 3,005 to 3,022 | 117 to 177 | 3 to 9 | 5 to 9 |

**Parts 2 to 3b** (loop, γ 1 and 2): Part 2 (the second chemical drained into empty space): no growth at all (113 cells, the starting disc, in all ten
runs). Parts 3 and 3b (the second chemical supplied from outside at 1.8 and 1.2): the chemistry blew up at the fed edge (the activator's mean became
undefined; areas 116 to 144 cells). These parts' readings are not usable beyond that.

Pictures: `shapes-control.png`, `shapes-loop-g1.png`, `shapes-loop-g2.png`, `shapes-loop-fast.png` (five seeds each; activator dark), `growth-loop-g1.png` and
`growth-loop-g2.png` (one seed during growth and at the end), and Part 2's `shapes-leak-*.png`, `growth-leak-*.png` (no growth). Part 3's pictures were
removed (undefined values).

- **Self-limiting growth.** In every loop run the tissue stopped well short of the target, a size set by the chemistry: larger spots, larger body. Nothing in the rules
  says "stop at this size".
- **Lobes, one per spot.** The loop bodies are scalloped clusters, each bump holding a spot (visible in the pictures): the form follows the pattern, and the pattern
  is the form's own.
- **The open loop has no form of its own**: a round, ragged blob of any size.
- **Fast growth loses the pattern**: the chemistry can't keep up; the shape becomes a blob.
- **No branching.** Spots didn't stay at the edge, so no tips formed.

## Reading it

**Why it stops.** A spot at the edge grows tissue outward. The new cells carry the spot's chemistry, but the spot then settles where the chemistry prefers it, which in
this reaction (with nothing passing the edge) is away from the edge, inside its own new lobe. With every spot surrounded by tissue, the edge sits in the low ground
between spots, and nothing grows. So the loop finds a state where pattern and shape are consistent with each other, and stays there: a small, lobed body, each lobe a
spot's territory. That is form as an outcome of the loop: limited, scalloped, sized by the chemistry. Organ size control in real tissues is partly this kind of thing:
growth signals that the growth itself shuts off.

**What branching needs.** Tips must keep their signal at the edge as they grow, so growth keeps going where it started; in tissues, that comes from how the edge exchanges
with the surroundings (signals lost or supplied there). In Schnakenberg's chemistry the second substance is the activator's fuel: lose it at the edge and the edge
starves; supply it and the activator runs away. So this reaction is the wrong one for tips. A chemistry with a true inhibitor that leaks away at the edge, and an
activator that saturates (Gierer and Meinhardt's, with saturation), is the textbook route to tip growth and branching.

## What it means (observations for the table)

- **Closing the loop between pattern and shape gives self-limiting, lobed bodies**: tissue growing out of its own spots stops by itself at a size set by the chemistry, with
  a lobe for each spot; the open loop grows without form.
- **Branching needs the signal held at the growing edge**; this chemistry can't do it by edge exchange (its second substance is fuel, not inhibitor).

## Noted, not pursued

Gierer–Meinhardt with saturation and inhibitor leaking at the edge (the textbook tip-growth loop); growth that also responds to crowding (pressure); a damaged loop body (does it
regrow to the same size?); the same loop with cells that move (B-68, 2).
