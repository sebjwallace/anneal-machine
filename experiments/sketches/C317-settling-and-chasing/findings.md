# C317 · Settling and chasing: findings

Run: `T=0.2 node run.js` and `T=0.6 node run.js` (about a minute each, deterministic; frames to `/tmp/c317-frames`), then `python3 render.py` (pictures, films) and
`python3 following.py` (Part 2). Design in hypothesis.md, written before the run code; Part 2's reading added after the first run and before it was computed
(disclosed). Date: 2026-12-02. Backlog B-69. **Where it sits: exploratory.**

## In short

**The theory note's core claim held, and its hopeful part only half did.** With mutual preferences the sheet arranged itself and then held still: the coarse
picture 100 sweeps apart correlated 0.89 to 0.99 at low noise, and, measured precisely, no kind followed any other (the film runs the same backwards).
Add a lopsided part and the kinds began **following one another exactly as the preferences say**: in 79 of 79 cases where a following stood clear of the noise,
the kind that likes the other more is the one that turns up where the other just was. The sheet no longer settles, and the more lopsided, the faster the
pattern changes. **But the strongest lopsided worlds churned without form**: the two seeds where the lopsided part dominated dissolved into a fine,
fast-changing mixture, the failure named in advance as motion without form. **The interesting middle exists**, structures (bands, blobs, membranes) that
persist for a while while being slowly rearranged by the following, but nothing travelled as a body: no crawling cells, no chasing bands sliding across the sheet.

## Part 1 · settling (late window, sweeps 2,000 to 3,000)

Persistence: correlation of the coarse picture (4 × 4 blocks) with itself 100 sweeps later. 1 = unchanged.

| T | λ 0 (mutual) | λ 0.5 | λ 1 | λ 2 |
|---|---|---|---|---|
| 0.2 | 0.90 · 0.89 · 0.93 · 0.93 · 0.96 · 0.99 | 0.39 · 0.35 · 0.93 · 0.93 · 0.90 · 0.98 | 0.06 · 0.05 · 0.91 · 0.84 · 0.90 · 0.98 | 0.04 · 0.02 · 0.61 · 0.38 · 0.73 · 0.92 |
| 0.6 | 0.27 · 0.71 · 0.83 · 0.70 · 0.86 · 0.95 | 0.14 · 0.21 · 0.73 · 0.63 · 0.86 · 0.95 | 0.06 · 0.03 · 0.32 · 0.49 · 0.83 · 0.95 | 0.03 · 0.02 · 0.04 · 0.27 · 0.60 · 0.88 |

(seeds 1 to 6 in order). Persistence falls with the dial in every seed at both noise levels (one blip: seed 3, T 0.2, 0.929 → 0.932 at λ 0.5).

Against the predictions:

- **λ 0 persistence above 0.9**: 5 of 6 at T 0.2 (seed 2 at 0.885); **only 1 of 6 at T 0.6**, where the mutual sheet jitters enough to rearrange its coarse picture
  (seed 1 at 0.27 is close to melting). The prediction was too strong for T 0.6.
- **λ 0 move rate falling below 0.01**: **failed in every seed** (0.05 to 0.15 at T 0.2), but the reading was wrong-headed, not the system: a cell in empty space
  that moves to another spot in empty space gains nothing (Δ 0) and is let through half the time at any noise, and two cells of the same kind swapping change
  nothing either. The move rate counts jitter; persistence and following are the readings that tell settling apart (disclosed).
- **λ 0 sorting above 0.6**: **only 2 of 6** (seeds 5, 6). Random mutual preferences mostly make **mixed textures**: two kinds that like each other interleave into
  striped bands one cell wide, lined with empty space, like membranes (seeds 3, 4); sorting into same-kind domains is only one of the forms a mutual world settles into.
- **λ 2 persistence below 0.6**: 3 of 6 at T 0.2 (seed 3 at 0.61), 4 of 6 at T 0.6.
- **Travelling structure in at least 2 of 6 at λ 2**: **failed**: at most 3 of 10 late pairs ever showed a whole-picture shift, in no seed most of them.
- **The chasing seeds are the cycling ones** (post hoc, flagged): only seed 2's lopsided part goes round in a cycle; it churned, but so did seed 1, which doesn't cycle.
  One cycle in six seeds can't decide this.

Move rate, early → late (T 0.2): λ 0 from 0.06–0.11 to 0.05–0.15; λ 2 from 0.07–0.30 to 0.07–0.30, higher in the seeds that churn. Full tables: `out-T0.2.txt`, `out-T0.6.txt`.

## Part 2 · who follows whom

F(a→b): how much better a's blocks 20 sweeps later line up with b's blocks now than the other way round. Positive: a follows b. Noise scale: the largest |F| in
the mutual arms: **0.003** at T 0.2, **0.013** at T 0.6.

- **Mutual arms: no following.** Every |F| at λ 0 within 0.003 (T 0.2) and 0.013 (T 0.6), against lopsided values up to 0.41 and 0.62. As detailed balance requires:
  the sheet has no arrow of time once settled.
- **Lopsided arms: following, in the predicted direction.** Of the pairs standing clear of the noise, the sign matched the lopsided part of the matrix in **38 of 38**
  (T 0.2) and **41 of 41** (T 0.6). Chance would give about half.
- **Following grows with the dial** in seeds 3 to 6; in seeds 1 and 2 it peaks at λ 1 and dips at λ 2, where the picture has churned so finely that 4 × 4 blocks
  carry less structure to follow.
- Clear following needed both lopsidedness and structure: seed 6, whose mutual part makes strong same-kind domains, showed following only at λ 2 and only for one pair.

Full table: `out-following.txt`, `following.json`.

## What the pictures show

`final-T0.2.png`, `final-T0.6.png`: every seed and dial setting at sweep 3,000. `film-seed1.gif` (chosen before the run), `film-seed4.gif` and `film-seed5.gif`
(chosen after, for showing the middle): one seed, the four dial settings side by side, a frame every 20 sweeps.

- **Seed 1, 2** (the lopsided part strong against the mutual part): at λ 0, blotchy sorting; from λ 0.5, a fine speckle that never settles: motion without form.
- **Seed 3, 4**: at λ 0, a labyrinth of striped two-kind bands separated by empty channels; at λ 1 the labyrinth coarsens into thicker blobs that drift, merge and
  split; seed 4 at λ 2 dissolves into speckle.
- **Seed 5**: at λ 0, a fine mosaic of blue and yellow; with the dial up, blue gathers into round islands in a mixed sea, and at λ 2 the islands loosen into streams.
- **Seed 6**: compact yellow and red domains in a striped matrix at every setting; the dial barely moves it until λ 2, where domains grow and wobble.

## What it means

The theory note's fork is real on our sheet: **a shared downhill gives rest; lopsided preferences remove it and the kinds follow one another, as predicted
pair by pair.** But removing the downhill isn't enough for organic motion: the strong lopsided worlds churned, the moderate ones rearranged slowly, and nothing
moved as a body. The balance between the mutual part (which builds structure) and the lopsided part (which sets it moving) decides which, and the useful range
looks narrow, as the note's pushback expected. What the owner's particle systems had that this lattice lacks is discussed in the corollaries.
