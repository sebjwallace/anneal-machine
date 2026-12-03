# Gene catalogue (experimental)

Started 3 December 2026 at the owner's suggestion. **Status: experimental**: the format, the battery and every metric are a first version, to be revised as they prove (or fail to prove) useful.

## Why

The genome is programmable (C365 to C367): structures we like can be packaged as genes and composed. A programmable genome needs what any programmable system needs: **tests** that say what each gene does without reading
its insides. Observing the phenotype under a standard battery gives each gene measured properties; the properties make a **catalogue**; the catalogue makes a **search tool** (find genes with the properties a composition
needs, or generate candidates and test them: selection); and when genes are composed and interact, recurring outcomes go into a **pattern library**. The owner's framing: observe the phenotype, catalogue it, compose from
the catalogue.

## What is here

- `genes/*.json`: one file per gene. Kinds and counts; personal space; and the relationships, either as `exp` (a ladder of reaches and a table, smooth exponential forces: the body plans) or as `pairs` (for `own`, `cross` or a
  named pair of kinds: terms with a shape (`tri` hard-edged over `lo` to `hi`), a strength `a`, optional `face` (angles at which each side senses the other; `lobes` 1 one-sided, 2 two-sided) and optional `align` (an
  angle between headings; `alobes`)); optionally `state` (lateral inhibition) and `blend` (relationships weighted by the state). Each file names where the gene was found (`from`).
- `engine.js`: one engine for every single-level gene (forces and turning from one energy; C347 Part 2's conventions). Checked against the experiments: `body-t4` gives C357's layer radii (within about 0.003), `rings` gives
  C351's roundness (1.00).
- `battery.js <gene>`: the test battery (v0), writing `catalogue/<gene>/entry.json` and `runs.json`. `--rescore` recomputes readings from saved states.
- `render.py`: `catalogue/<gene>/strip.png` and `catalogue/index.png`; `catalogue/README.md` is the index table.

## Battery v0 and its metrics (provisional)

Three starts in a wrapped unit box (the standard world), one start in a disc of the same area with a smooth soft wall (same density, a different boundary); cap 3,000 steps.
- **Settling**: steps until the mean speed stays under 2 % of its peak (C346 onwards), per start.
- **Type**: **object** if the largest cluster holds at least 60 % of particles in at least two starts (self-contained, sized: composes by placement); otherwise **material** (a spacing rule that fills: composes by filling). From the
  discussion after C367.
- **Descriptor** of a phenotype: number of clusters, largest cluster's share, mean cluster size, own-kind share of close neighbours, heading order (two-sided and one-sided), roundness of own-kind clusters (C351), the kinds' radial
  order in the largest cluster (C357), and the share in fate A for state genes (C364).
- **Repeatability**: mean similarity of the descriptors of the three box runs (mean agreement over the scaled features; Spearman for radial order). **Composability**: mean similarity of the disc run to the box runs.

## Known limits of v0

- **The scores barely discriminate** (0.88 to 0.99 for every gene). The disc's smooth wall is a gentle test; earlier experiments broke genes with rough walls (the rings inside a body, `experiments/sketches/try-texture-in-body`) and
  with regions of other shapes (C366, C367). Next battery: crescents and annuli, rough walls, two scales, a lower and a higher density, more starts.
- Readings have repeatedly failed to see what the pictures show (C344, C358, C362, C367): the thumbnails stay part of every entry, and the eye stays in the loop until a metric has earned trust.
- Single-level genes only. Growth genes (C354, C355), compartments (C361) and expression by position (C362, C363) need the multi-level machinery and a second pass.
- Each run takes 1 to 5 minutes at 400 particles; a search will need smaller tests (fewer particles, shorter caps) once the metrics are trusted.

## Next

A harder battery (above); the multi-level genes; then search (by property, and by generating and testing candidates); then pairwise composition tests feeding a pattern library.

## Search sample and first compositions (3 December 2026)

A small search, not an exhaustive one: 40 generated genes (`search.js`), 20 from the smooth ladder family (body plans) and 20 from the hard-edged oriented family (textures). Quick battery: 200 particles, cap 2,000 steps, two box starts and one disc. Sheets: `search/materials.png`, `search/objects.png`.

**Properties versus qualities.** Properties are measured and need no taste: does it settle and how fast, repeatability across starts, composability (box versus disc), object or material, and (new, in compositions) *fit*: the share of a gene's particles whose nearest parent is in its own region. Qualities are judged: structure, order, "not arbitrary". `metrics.structure` is only a provisional stand-in for judging by eye.

**What came out.**
- Hard-edged family: none were objects, 14 of 20 settled at least once, 3 settled in all three starts (cand-01, 19, 31). The best look like small motifs repeated across the box: paired blobs (19), caps hugging a core (31), rods (09), layered three-part grains (05).
- Smooth family: 13 of 20 were objects but none settled every time within 2,000 steps, and several left one kind unbound as a gas (cand-26). cand-02 gave the cleanest single body (a core and two halves).
- The structure score rates most textures "sorted", so the ranking is driven mostly by settling. It does not yet tell good order from tidy clumping.

**Compositions** (`compose.js`, `compose_render.py`, `compositions/`). C367's soft boundary, λ 0.6, 100 particles per region.
- A: body-t4 (C367 level 1) with cand-19, 31, 09 and 05, one per region. Fit 0.89, 0.78, 0.93, 0.68. cand-09 lays down neat bands in the cap; cand-31 forms a cap around a core inside the body's core region; cand-05 scatters (fit 0.68).
- B: cand-02 (found by the search) frozen as the body at 400 particles, with cand-31, 19 and 05. Fit 0.89, 0.91, 0.92. The genes follow their region's shape: cand-19 lies along the crescent; cand-05 nests in layers.
- In both, a kind whose own pull is weak is pushed out to the body's rim (red and yellow strays outside the parents). A region of 100 particles holds one motif, not a repeated texture, so these materials act as objects at this size.

**Disclosures.**
- The refactor for `init`, `external` and `allowed` attached the disc wall to the wrong `if`, so every box run collapsed onto the origin. The first search run was invalid; it was caught because every structure score was 0, fixed, and the search was rerun. The earlier "refactor-ok" check used `--rescore`, which does not run the engine, so it could not catch this.
- Turning is now divided by λ² (energies scale with λ²), so orientation keeps pace at any scale. Nothing changes at λ = 1.
- The draw order changed (headings and states are drawn after all positions), so every catalogue entry was rerun. Values moved by a point or two. salt-and-pepper now reads as an object (it is borderline at largestShare 0.6).
- cand-02 at 400 particles is looser than at 200: its halves interpenetrate a little.

**Relative scale (same day).** At λ 0.6 a child's personal space (0.021) covered about four parent spacings (0.0054), so the genes were roughly ten times too big for their regions. `compose.js ... auto` now sizes each gene to its region: it keeps the area per particle the gene had in its own box (λ 0.071 in body-t4, 0.097 in cand-02). Fit rose to 0.87–1.00, but each gene shrank into a few tight clumps. Two likely reasons, not yet tested: the soft boundary is not scaled, so at λ 0.07 it is about 14 times stronger than the gene's own forces; and these search textures make sparse motifs with empty space between them, so inside a region they read as bits, not tissue. C365's success used smooth, space-filling body genes and a plain wall.
