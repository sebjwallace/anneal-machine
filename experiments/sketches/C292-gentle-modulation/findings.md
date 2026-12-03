# C292 · Gentle modulation: findings

Run: `node lab/test-gated.js` first; then `PART=a node run.js` and `PART=b node run.js` (about 13 minutes each, side by
side). Deterministic. Design in hypothesis.md, written before the code, including the gains, seeds, labels and the second
reading of energy. Date: 2026-12-02. Backlog B-42, the first item of the modulation thread. **Where it sits: exploratory.
Nothing was changed after the run, and no checks were added.**

## In short

**Gentle modulation didn't bring the regions to a calmer collective state, as far as this map can tell: the differences
in collective discomfort at weak gains were no bigger than the difference between two seeds with no modulation at all
(16.0 against 7.2). What the finer map did show is how differently the couplings give way. Excitation tipped abruptly:
near set points at 0.05, the whole sheet dark at 0.1, flooded from 0.15, all within a tenth of a gain. Inhibition drifted
gradually, and on the way it rearranged the regions: with inhibition that only says "uncomfortable", by gain 0.25 the
region set to be quietest had become the busiest and the one set to be busiest the quietest. The unsigned ring never
locked in anywhere in the range.**

**Label and collective discomfort per gain (two seeds each):**

| coupling, signal | 0.05 | 0.1 | 0.15 | 0.2 | 0.25 | 0.3 |
|---|---|---|---|---|---|---|
| none (gain 0) | near set points 16.0 / 7.2 | | | | | |
| inhibitory, signed | near 10.7 / 10.4 | near 12.6 / 11.1 | other 12.9 / 14.3 | other, near 19.6 / 17.4 | other 27.8 / 27.7 | other 33.3 / 31.1 |
| inhibitory, unsigned | near 13.9 / 15.3 | other, near 10.6 / 11.6 | near 13.4 / 14.6 | other 20.8 / 19.1 | other 21.9 / 24.0 | other 23.9 / 24.8 |
| excitatory, signed | other, near 19.4 / 22.1 | **dark** 19.8 / 19.9 | **flooded** 186 / 191 | flooded 380 | flooded 380 | flooded 380 |
| excitatory, unsigned | other, near 13.7 / 9.0 | other 18.4 / 16.5 | other, flooded 184 / 187 | flooded 380 | flooded 380 | flooded 380 |
| mixed ring, signed | near, other 15.1 / 10.2 | other, near 12.7 / 16.1 | 15.7 / 13.4 | 22.8 / 15.8 | 17.4 / 21.9 | 16.9 / 22.6 |
| mixed ring, unsigned | near 11.3 / 13.5 | other 13.8 / 13.4 | 14.6 / 14.5 | 10.7 / 11.6 | 12.1 / 14.4 | 11.1 / 11.1 |

(Collective discomfort in percentage points, sweeps 2,000 to 3,000; "near" is "near set points": every region within half
to twice its target. Energy among active regions only matched C291's reading wherever no region was dark.)

- **No calmer collective state beyond the noise.** Without modulation, the two seeds gave 16.0 and 7.2. At gains up to
  0.15, every coupling except excitation gave 10 to 16: within that range. No coupling clearly lowered collective
  discomfort; inhibition and excitation clearly raised it from about 0.2 up.
- **Excitation tips abruptly.** With direction: near set points at 0.05, all four regions dark at 0.1 (both seeds),
  flooded at 0.15 and above. Without direction: mostly active at 0.05 and 0.1, half-flooded at 0.15 (about 50% of cells
  on everywhere), fully flooded from 0.2. The safe range for excitation ends between 0.05 and 0.15.
- **Inhibition drifts and rearranges.** From about 0.15, regions moved away from their own set points without locking:
  some above, some below. With direction, by 0.25 to 0.3 one region was nearly dark and another two to three times its
  target (partial winners, e.g. 0.004 and 0.188). Without direction, the order of the regions turned over: at 0.25 the
  region set to 0.02 was at 0.116 and 0.119, while the region set to 0.08 was at 0.052 and 0.056.
- **The unsigned ring holds.** Its collective discomfort stayed at 10.7 to 14.6 at every gain and the regions stayed in
  their target order, a little below targets in the middle two.

## Reading it

**Why no calmer state.** At gains this weak, the signals are small next to each region's own regulation and next to the
noise of the substrate itself, which already differs by a factor of two between seeds. Any easing of collective discomfort
would have to be larger than that to show, and none was. The owner's picture of falling together into lower energy
isn't contradicted here, but it isn't seen either: in this substrate the regions' own regulation already does most of
the settling, and modulation, at strengths too weak to lock in, mostly adds or rearranges rather than relieves.

**Why excitation tips and inhibition drifts.** Excitation spreads discomfort as encouragement: a busy region makes others
busier, whose discomfort makes it busier still; and with direction, quiet regions make others quieter. Either way the
loop reinforces itself, and once it outruns the regulators the whole sheet goes one way. Inhibition spreads discomfort as
restraint: a busy region quietens others, which then (with direction) excite it, or (without) quieten it too. The loops
work against each other, so the system shifts gradually instead of tipping.

**Why inhibition without direction turns the order over.** Under this coupling, every uncomfortable region raises
everyone else's threshold. Regions with high set points are often the most uncomfortable (their discomfort, in points,
swings widest), so they restrain the others most; the regions set lowest send least and are restrained by the rest. The
outcome is that the regions' own set points no longer decide which is busiest: the pattern of signals does.

## What it means (observations for the table)

- **Weak modulation didn't measurably lower collective discomfort**; differences were within the substrate's own noise
  between seeds.
- **Excitatory modulation tips abruptly** (from near set points to dark to flooded within a tenth of a gain); **inhibitory
  modulation drifts gradually** and rearranges regions; **the unsigned ring held steady** across the range.
- **Under inhibition without direction, the signals, not the set points, decide which region is busiest**: by gain 0.25
  the order of the regions was reversed.

## Noted, not pursued

More seeds (two seeds differed by a factor of two without modulation, so smaller effects can't be seen); a reading of
discomfort that isn't dominated by the regions with the highest set points (relative rather than absolute discomfort);
B-43 to B-46 as planned.
