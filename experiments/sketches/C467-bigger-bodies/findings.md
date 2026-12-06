# C467 · Bigger bodies: findings

Date: 2026-12-05. The hypothesis is in `hypothesis.md` and the pilot in `pilot/`.

**Setup:** C466's rule and genes, unchanged. A disc of 700 cells (C466 used 300) and a strip 12 cells wide by 50 long (C466 used 6 wide). Arms: no change, relay only, both. 12,000 steps; six seeds for the changing arms, two for the reference.

**Outputs:**
- Video: `video-bigger-bodies.mp4`, showing seed 1, plus relay-only seed 2.
- Stills: `still-step6000.png`, `still-end.png`.
- Depth profiles over time: `out-profile.txt`, seeds 1 and 2.
- End states for all seeds: `out-seeds.txt`.
- Where cells fire on their own: `out/pacemakers-*.json`, from a rerun with logging on that gave identical results.

## What happened

### Every arm starts the same way
As in C466, the inside turns type 1 between steps 3,500 and 5,000. Then the centre turns back, and the turning back sweeps across the disc as a **front**, often wedge- or spiral-shaped. You can see it in the video around steps 5,000 to 7,000.

### Strip, 12 wide: a frame, in all 12 seeds
The middle rows turn back, as C466 predicted. What remains is a **green frame**: a band about two cells deep, one row in from each edge, running round the ends too. The outermost row stays blue, and the middle stays mostly blue (5 to 30% green). This happens in every seed, with and without stickiness. With stickiness, a bright green knot sometimes forms at one end.

### Disc with both rules: a single ring, in 6 of 6 seeds
At the end the ring is 229 to 285 green cells, 81 to 97% green at its depth, about one ring in from the rim. Inside the ring, green spreads a little and slowly toward the centre (to 15 to 34% just inside it), and the centre stays blue. There are **no concentric rings**, which matches my doubt rather than C466's prediction.

### Disc with relay only: not settled; it splits by seed
| result | seeds |
|---|---|
| a ring | s1, with the ring 84% green at its depth |
| a thinner ring | s4, 54% green |
| **the centre turns back, then turns green again**, so the whole disc ends green with a blue rim (604 to 616 cells) | s2, s5 |
| mixed, half-refilled | s3, s6 |

In seed 2 the refill came between steps 7,000 and 8,000, when 218 cells turned up together.

### Pacemakers stay on the rim
Cells that fire on their own are always rim cells with 2 to 4 touching neighbours, at 0.39 to 0.43 from the centre. No pacemaker ever starts inside, including in the seeds that refilled. So the refill isn't the centre making its own waves: rim waves got back in.

## Against the expectations
| expectation | result |
|---|---|
| **disc: one ring, not concentric rings** | **met** with both rules, 6 of 6. With relay only, the ring forms in only some seeds, and in others the whole disc goes green. Never concentric. |
| **strip: two edge bands** | **met**, as a frame that runs round the ends too. Every seed. |
| **a second ring would mean an inner pacemaker** | no inner pacemakers and no second ring, which is consistent |

## What this says
1. **A blocking layer only holds if it's whole.** A ring of weak relayers keeps the centre cut off. In a bigger disc, the relay-only ring is sometimes patchy. My reading, not tested: waves get through the gaps, refill the centre, and the centre's tally rises again. Once everything is green it stays green, because the gap between the up and down thresholds lets a weak-relay body still collect enough. The same rule therefore has two stable ends, ring or all green, and the seed decides between them.
2. **Stickiness makes the ring reliable.** With both rules the ring forms in every seed. C466 found that stickiness alone runs away. Here, combined with blocking, it seems to close up the ring's gaps (a conjecture: I didn't measure the gaps). So the positive feedback that was a problem on its own helps once the negative feedback bounds it.
3. **Strips make frames.** A strip wide enough to cut off its middle gives a band round the whole outline: the strip's version of the ring.
4. **One layer, not many.** The cut-off centre has no wave source of its own, so nothing re-makes a second layer. More layers would need a source inside, or a third type.
