# C421 · Fission by rhythm: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. Six runs (three arms × seeds 1, 2), 6,000 steps of pulses each.

## Result: no fission. The prediction failed in every arm.

| arm | seed | living at end | pieces (≥ 20 cells) | own-firing cells in the last 500 steps |
|---|---|---|---|---|
| short beat, attend | 1 | 3,200 | 1 | 100 |
| short beat, attend | 2 | 3,200 | 1 | 86 |
| short beat, ignore | 1 | 3,200 | 1 | 237 |
| short beat, ignore | 2 | 3,200 | 1 | 209 |
| long beat, attend | 1 | 597 | 1 | 6 |
| long beat, attend | 2 | 602 | 1 | 7 |

Every run stayed one piece at every check (every 500 steps). Predicted: at least 3 pieces for short-attend; that did not happen.

## What happened instead (by eye, `sheet.png`, `strip-short-attend-s1.png`, the video)

- **Short beat, attend: a dense core that leads, with lobes.** Cells crawling towards wave sources pulled the middle of the colony into a tightly packed mound. From about step 4,000 the waves run as rings out from that core (white rings in the strip); the core is the pacemaker. Edge lobes grew out where side pacemakers sat for a while (small white rings at the rim at the end), but they stayed attached. Attending cells drift inward, towards the beat, so the rim is pulled back to the body rather than split from it.
- **Short beat, ignore: an even round disc.** Many cells fire on their own (twice as many as with attending), waves collide everywhere, and nothing moves because of them; the colony just grows as a flat round disc.
- **Long beat, attend: grew slowly and stayed round.** With a wave only every 200 to 250 steps, cells divided rarely (birth needs 3 waves), so the colony reached only 600 cells. Too small for the question; see disclosures.

## What this says

1. **Attending makes a centre, not a split.** Waves come from wherever the beat is, and attending cells move towards it. Once one region leads more often than others, cells pile into it, it gets denser, and (with more neighbours to pass waves) it keeps leading. The rhythm built a **centre of mass for the beat**: a core with a rim, the opposite of fission.
2. **Attending also cut the number of self-starting cells by about half** (100 and 86 against 237 and 209). A tighter body passes waves more reliably, so fewer cells run out of time before a wave comes.
3. **Several pacemakers in one body did happen** (the reading "pieces with far-apart pacemakers" was true in nearly every check), but a second pacemaker is not enough to split a body when the cells round it crawl towards their own beat and the cohesion still binds the two halves. Splitting in C420 came from C417's states (types pushing apart), not from rhythm alone.
