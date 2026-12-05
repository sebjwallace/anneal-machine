# C404 · Receptive cells: findings

C403's setup (tissue 2 on its own particle physics, unchanged; waves on touching neighbours; crawl after firing), with signalled pacemakers (A right, B left) and responses by region. Region shifts are along the line between the pacemakers (right +), relative to the whole tissue's shift. 3,000 steps, one run per arm. Part 1 in `part1/`; Part 2 in `out/` and `logs/`. Picture: `sheet.png` (Part 2: one type strong, two signals, random responders). Video (not committed): `video-two-p100.mp4`.

## Readings

| Arm | Whole tissue shift | Region shifts relative to the tissue (regions 0, 1, 2, 3) | Fires per cell |
|---|---|---|---|
| Part 1 · one type (region 0 → A) | +0.0143 | −0.0006, +0.0017, −0.0024, +0.0028 | 30.9 |
| Part 1 · attract–repel (0 → A, 3 away from A) | +0.0133 | −0.0002, +0.0015, −0.0017, +0.0024 | 47.2 |
| Part 1 · two signals (B's waves died; see below) | +0.0143 | as one type | 31.0 |
| Part 1 · random responders (B's waves died) | +0.0194 | −0.0001, +0.0020, −0.0024, +0.0023 | 41.0 |
| Part 2 · two signals, alternating every 50 (0 → A, 3 → B) | +0.0095 | +0.0001, +0.0011, −0.0020, +0.0024 | 21.1 |
| Part 2 · random responders, alternating | +0.0090 | 0.0000, +0.0019, −0.0031, +0.0032 | — |
| Part 2 · one type, crawl 5 × stronger | +0.0242 | +0.0016, +0.0028, −0.0046, +0.0012 | 12.7 |

## Predictions
- **one type: region 0 moves towards A by at least twice the tissue's shift: no.** It moves with the tissue (−0.0006 relative). A quarter of the cells crawling drags the whole body.
- **attract–repel: region 0 right, region 3 left, ≥ 0.02 each: no** (both within 0.003 of the tissue). The tissue moves towards A as one.
- **two signals: regions 0 and 3 move apart ≥ 0.02 each: not testable in Part 1** (B's waves died within 3 steps: A's waves, started 25 steps earlier, reached B's side first; a design error). **Part 2 (alternating every 50): no** (+0.0001 and +0.0024).
- **random responders: no region more than 0.01: yes** (all within 0.0032), but the type-based arms were no different.
- **one type, strong crawl: region 0 ≥ 0.02 towards A relative to the tissue: no** (+0.0016). The tissue moved further (+0.024), and by eye the pacemaker's patch was pulled from the edge of the tissue, so its waves reached fewer cells (12.7 fires per cell against 30.9).
- **Integrity of regions 0 and 3 within 0.1: yes** everywhere (0.92 to 0.96).

## By eye
- In every arm the tissue keeps its layout. Responding cells don't move through the others: their pull is shared by the whole body through the physics.
