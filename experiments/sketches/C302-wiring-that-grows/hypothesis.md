# C302 · Wiring that grows link by link: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-53, the first of the emergent form thread
(the owner's go-ahead). **Where it sits: exploratory.** Until now the substrate was handed its wiring between modules as bundles
(6 links from one source module on one gate); only which bundle linked where was grown. Here single links grow and wither, and
nothing says they should bundle.

## The substrate

The 64 × 64 sheet with its 256 modules of 4 × 4, each cell with its **block gate** (the other 15 cells of its module, opening at
half): the local circuit is given (a crutch, disclosed). Local inhibition (reach 4, β 1), temperature 0.2, tiring 0.05 / 0.9,
self-balancing (target 0.03, speed 0.05, running average 0.01, bound ±10).

**Long-range wiring, grown.** Each cell has **two long gates**, each holding up to **6 links**, opening when **3** of its links' sources
are on (as a bundle did). A link is one source cell. Nothing groups a gate's links by module.

- **Growth:** each sweep, each cell that is on and has room in a long gate grows a link with chance **0.01**: from a source cell that is
  on now, within **reach L** (straight-line distance in cells), outside its own module, not already linked; into one of its long gates
  with room, chosen at random. (The choice of an on source within reach is the code's: the partner search, T-03, disclosed.)
- **Pruning, per link:** when a link's source is on and its cell is off, the link starts waiting; if its cell comes on within **8 sweeps**
  it was answered; if not, it is removed with chance **0.1**.

## Arms (each 50,000 sweeps, the same seed)

- **reach 8, 16, 32**, no input: wiring shaped only by the substrate's own activity (self-balancing wakes it, C287).
- **reach 16, no pruning**: growth alone (does selection matter for what forms?).
- **reach 16, a world**: C284's 64 things in 32 pairs, one pair held for 3 sweeps every 60 sweeps (80% partners).

## Readings

Every 5,000 sweeps: links, activity, gates with 3 or more links from one module (**working bundles**). At the end:

- **Bundling:** gates by number of links; each gate's purity (largest share of its links from one module); working bundles; the
  same counts expected if each gate's links had been drawn at random from all on cells within reach (estimated from the run's
  own growth events: for each, the chance the source shared a module with the gate's other links).
- **The wiring between modules:** link counts module to module; mean link length; how many source modules each module listens to
  (spread and largest: hubs); **tracts** (module pairs with 6 or more links); reciprocity of tracts; **compressibility** of the
  module-level wiring (deflate length of the 256 × 256 yes/no matrix against the same number of yes entries placed at random and
  placed as a regular lattice).
- **Dynamics:** 64 pokes on a cleared copy (one module held 3 sweeps, 30 free, offsets as they stand, no learning): cells lit
  beyond the poked module, sizes in doubling bins; a control of 64 runs without a poke. **In the band** (C282's mark, set before):
  sizes across 6 or more doubling bins with no gaps, and the pokes mattering against the control.
- **A picture of the wiring** (SVG, from the data): modules as squares, module-to-module connections with 3 or more links as
  lines, thicker for more links.

## The arithmetic, done beforehand

- **How much growth.** A cell is on about 3% of the time, so about 1,500 sweeps in 50,000, each a 1% chance: about 15 growth attempts
  per cell, enough to fill 12 slots if few are pruned. Pruning sets the balance (C283).
- **Why bundles might form without being asked.** When a cell is on, the cells on within reach are mostly in a few active modules
  (a module latches as a whole through its block gate). So consecutive links grown while one neighbour module is active come from
  that module: co-activity alone groups links by source. Selection then adds to it: a gate whose links come from one module opens
  when that module is active (3 of its links on together) and its cell answers; a gate of scattered links rarely gets 3 sources on
  together, its links fire alone, the cell doesn't follow, and they are pruned (about 10 unanswered firings each). **I expect working
  bundles well above the random expectation with pruning, and fewer, less pure gates without it.**
- **Reach.** Short reach (8) keeps links to the next modules or so: a local, lattice-like wiring. Long reach (32) lets links cross the
  sheet; with activity spread over the sheet, sources are drawn from far, so purity should fall and fewer bundles form. Middle reach
  may give the mix of local regularity and some long tracts.
- **Dynamics.** Bundles relay (C281); the number that survive is set by growth against pruning (C283 settled near the upper edge of
  C282's band). So I expect the grown wiring near the band, possibly in it at some reach.
- **The world.** Showing pairs should add tracts between partners' modules (C285, C294), on top of whatever the substrate grows by
  itself.

## What counts as "something emerging" (set beforehand, in general terms)

Links gathering into bundles beyond chance; wiring with structure at the level of modules (tracts, hubs, reciprocity, compressibility
between a lattice and noise) that differs by reach and with or without selection; and grown wiring whose dynamics sit in the band.
Equally: a homogeneous mesh, or noise, which would say these rules don't make form.

## What might happen

My guess: with pruning, most surviving gates are bundles (purity near 1), well above chance; wiring at reach 8 looks like a lattice of
neighbour tracts, at 32 sparser with long tracts, at 16 a mix; without pruning, many scattered links and little relay. The dynamics at
one of the reaches falls in the band. I'm least sure whether anything like hubs or repeated circuits forms with no input at all.
