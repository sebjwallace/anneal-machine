# C424 · Follow your own: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md` (Part 1, and Part 2 added before its runs). 1,000 cells of each kind, identical type-blind cohesion, 5,000 steps of pulses, seeds 1 and 2.

## Part 1: response by who passed the wave on

| arm | seed | mixing (random ≈ 0.5) | pieces ≥ 20 (fast/slow) | kind-centre distance |
|---|---|---|---|---|
| mixed, one-way | 1 | 0.438 | 1000/1000 | (not meaningful) |
| mixed, one-way | 2 | 0.430 | 1000/1000 | (not meaningful) |
| mixed, both ways | 1 | 0.403 | 1000/1000 | (not meaningful) |
| mixed, both ways | 2 | 0.386 | 1000/1000 | (not meaningful) |
| pair, both ways | 1 | 0.031 | 1000/1000 | **0.394** of start |
| pair, both ways | 2 | 0.032 | 1000/1000 | **0.374** of start |

**All three predictions failed.** Nothing split; every run stayed one piece. The mixed discs barely sorted (worse than C423's 0.085 and 0.29). The pair was **pulled together**, just as in C422 (0.35, 0.39 there). The fast beat ruled everything (the slow kind's own firings went to zero after the first window), so inside the slow body the fast wave travels **through slow cells**: following "your own" relays sends deep slow cells back towards the contact. Only border cells saw the other kind's relays, and the bulk won. In the mixed disc, a cell's firing neighbours are of both kinds and the pulls largely cancel.

## Part 2 (the one fix): waves carry their source's kind; each kind relays only its own, and senses and flees the other's

| arm | seed | mixing | pieces ≥ 20 (fast/slow) | kind-centre distance | own-firing, fast:slow (last 500 steps) |
|---|---|---|---|---|---|
| mixed, coloured | 1 | **0.175** | 895/986, then pure-fast 49 (3 slow), 26, 23 | (not meaningful) | 1,363 : 390 |
| mixed, coloured | 2 | **0.174** | 420/293, 394/278, 186/429 | (not meaningful) | 1,624 : 468 |
| pair, coloured | 1 | 0.002 | 876/1000, then pure-fast 80, 44 | 0.993 of start | 1,519 : 521 |
| pair, coloured | 2 | 0.003 | 962/1000, then pure-fast 20 | 1.018 of start | 1,458 : 583 |

**Against Part 2's predictions:**
- **mixed, coloured** (mixing below 0.2; a pure-fast and a pure-slow piece of at least 200 cells each): **sorting met** (0.175, 0.174), **splitting not met**: no large pure pieces. Seed 1 stayed one big mixed piece with a few small pure-fast pieces budded off; seed 2 broke into three large pieces, each still a patchwork of both kinds.
- **pair, coloured** (centres at least 1.2 apart, 2 pure pieces): **not met.** The bodies kept their distance exactly (0.99, 1.02); they neither merged (as in C422) nor parted. Only small pure-fast pieces broke off the far side of the fast body.

## What it looks like (by eye: `sheet.png`, `sheet-part2.png`, `strip-mixed-coloured-s1.png`, the video)
- **Coloured waves give each kind its own beat back**: the slow kind fires on its own about 400 to 600 times per 500 steps (zero in Part 1, C422 and C423).
- **Mixed, coloured: the tissue coarsens into patches** of each kind, growing slowly over the run (mixing falling steadily 0.37 → 0.17), like oil and water separating, with a ragged outline and small pure-fast buds breaking off. No clean two bodies by the end.
- **Pair, coloured: two bodies that will not merge.** The slow body stays a smooth round disc; the fast body roughens and loses small pieces; the contact line stays where it was. Fleeing at the contact balanced cohesion's pull; neither won.

## What this says
1. **While one beat crosses everything, local rules cannot tell the groups apart.** Part 1 shows that responding by who passed the wave on still follows the leader's wave home. Groups need their **own** beats before rhythm can act between them.
2. **Waves that carry their source's kind (and are only passed on by that kind) keep separate beats in one tissue**, and with "flee the other's wave" the kinds sort steadily (0.17) from a random mix by pulses alone. This is the first coarsening by pulses that keeps going rather than stopping.
3. **Still no fission on the core mechanics.** The fleeing push (crawl 0.1, only while a wave passes) is about as strong as cohesion's pull between touching bodies: it stops merging and drives sorting, but it does not pull bodies apart. Splitting would need the push to win at the contact (stronger or longer fleeing) or the cohesion between kinds to weaken.
