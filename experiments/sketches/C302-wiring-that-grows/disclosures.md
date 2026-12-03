# C302 · Disclosures

## Crutches carried in

The fixed sheet with its 4 × 4 modules wired fully inside (block gates): the local circuit is given, only long-range wiring grows.
Self-balancing's settings and fixed target (0.03); tiring; local inhibition. In the world arm, C284's world encoder.

## Crutches removed

**Bundles given by hand** (C281 Part 3 to C301: 6 links from one source module per gate, by level): here links grow singly and
nothing groups them. **Levels** (bundle slots per level of the hierarchy): replaced by a reach in straight-line distance.

## Crutches added

- **The partner search** (T-03) in a new form: a growing cell picks a random source among the cells on now within reach. A cell can't
  see which cells are on across 16 cells; this stands for growth guided by activity.
- **Six silent padding cells** so a long gate always has 6 members and opens at 3 real sources on, whatever its number of links. A
  device of the lab's gate rule (opening at a share of members), not a mechanism; without it a gate of one link would open on one
  source. Disclosed as a crutch of implementation.

## Changed after the run (disclosed)

Nothing in the code or settings. Added afterwards: `check-partners.js`, reading saved results only (links by class of thing pair in
the world arm and the no-input arm at the same reach). The combined picture `wiring-all.png` was made from the SVGs afterwards.

## The hypothesis's "random expectation"

I planned to compare purity with what random picks would give. Growth already picks at random among candidates, so the growth-time
share of links joining a gate's main module **is** that expectation; the findings compare end purity with it.

## Weak spots in the code and design

- **The band test was swamped by self-ignition** (see findings): taken from C282, which had no self-balancing. Its "no" is not
  evidence about the band.
- **No-input wiring had not settled** at 50,000 sweeps; its counts are a stage, not an end state.
- **Compressibility** was measured on the 256 × 256 matrix in module index order; the module index order follows the nested blocks,
  not rows of the sheet, so it captures spatial regularity only partly. The lattice reference compresses well partly because of that
  order. Treat the numbers as rough.
- **The picture** draws module pairs with 3 or more links; reciprocal tracts overlap as one line. It shows module-level wiring, not
  cells.
- One seed per arm; pruning per link uses string keys (slow but exact); distance is not wrapped (edges have fewer neighbours).
