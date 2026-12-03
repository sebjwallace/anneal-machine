# C281 · Part 3 · Bundled or scattered links between modules: design and what might happen

Written before any code for this part was run. Date: 2026-12-02. Added in place after Part 2. **Parts 1 and 2 are
unchanged.**

**Where it sits: in between.** Parts 1 and 2 suggested a specific mechanism (below); this part tests it, by changing
only how the links between modules are arranged. It isn't tuned towards spreading or towards a band: bundled links may
flood, may relay in a pattern, or may do nothing, and scattered links may surprise.

## What Parts 1 and 2 showed, and the idea

In both parts a module (a fully wired 4 × 4 block) could hold itself on once lit, but never passed activity to another
module, in any arm, at any temperature. In both, the links between modules were **scattered**: a cell's few links from
outside its block came from different places, one or two from each. A cell lights through a gate only when a share of
that gate's members are on (t = 0.5), so one lit module could only ever offer a far gate one or two of the several it
needs. This is a known pattern in network science: spreading that needs several lit inputs at once (a threshold, as
here, as opposed to catching it from any single lit neighbour) crosses between clusters only over **wide bridges**,
several links from the same source arriving together; sparse long links don't carry it. Brains, for their part, wire
between areas in **bundles** (tracts), not scattered single links.

So: give the links between modules as **bundles**. A module receives, at each level of the hierarchy, a bundle of links
from **one** other module, landing on a gate of their own in every cell; and compare with the same links scattered.

## The wiring (each link carries the gate it lands on)

The wiring description now gives each cell a list of gates, each a list of the cells it listens to (`lab/wiring.js`,
added for this part; Parts 1 and 2's functions unchanged). Re-drawing a link at the same length in a random direction
keeps the gate it lands on, so **every cell has the same gates, of the same sizes, in every arm**.

- **Arm N, nested modules with bundles.** Each cell: a **block gate** holding the 15 other cells of its 4 × 4 block. Then,
  for each level 2 to 5, its block is given **one source block** at random among the 4 × 4 blocks inside its block at that
  level but outside its block one level down (the same source for every cell of the block), and each cell takes **6 links
  from that source block** (6 of its 16 cells, drawn per cell) onto a **bundle gate** for that level. 15 + 4 × 6 = 39
  inputs on 5 gates.
- **Arm O, modules with scattered links.** The same block gates. Every bundle link re-drawn at the same length in a random
  direction, still on its gate.
- **Arm F, flat.** Every link re-drawn at the same length in a random direction, still on its gate.

## The arithmetic, done beforehand

- **At rest**: the block gate's margin is −7.5, a bundle gate's −3 (3 of 6 needed), so noise lights cells at about Part
  2's rate (well under one cell per sweep across the sheet at 0.3, about 10 at 0.5, 200 at 1.0).
- **A poke of 8**: only 4 of the 24 anchors give a poke inside one block (the rest straddle blocks; found in Part 2).
  Inside one block, the other 8 cells see 8 of 15 on (margin +0.5): the block lights in arms N and O. Straddling pokes,
  or arm F's scattered block gates, should rarely light anything.
- **A lit module, bundled**: every cell of each module that takes its bundle from it sees 6 of 6 on (margin +3) and
  should light, then hold through its own block gate, and pass on along its own outgoing bundles. Each module receives
  4 bundles and sends 4 on average, so the bundles form a directed web through which a lit module can reach most of the
  sheet.
- **Against that, rivalry**: a cell loses 1 for every lit cell within 4 that isn't its partner. A module next to a lit
  module sees up to 20 or more lit non-partners, far more than a bundle's +3: lit modules should hold their neighbours
  off. So spreading, if it happens, may skip adjacent modules and light distant ones, leaving a pattern.
- **Scattered (arm O)**: a bundle gate's 6 links come from 6 places; one lit module gives it 1 at most: as Part 2, no
  relay expected.

## Everything else as Part 2

Temperature 0.1 to 1.5 in steps of 0.1 (15 steps, every one reported); the same seeds, anchors and poke; t 0.5; rivalry
within 4, β 1 (partners: cells in any of its gates, or whose gates hold it); the 200-sweep limit; 3-in-a-row counting;
the unpoked control; 2 wirings × 24 pokes; the same readings and **the same band definition**.

## What counts as "something emerging" (set beforehand, in general terms)

Activity relayed between modules in one arm and not another; a band two or more steps wider or narrower in one arm;
avalanches reaching some levels and stopping at others; spreading that skips neighbours and leaves a pattern of lit
modules; lasting activity where the control is quiet; anything else organised, described as seen.

## What was given by hand (crutches, named)

Part 2's, plus: bundles of 6 at each level, one source block per receiving block per level, 39 inputs per cell, the
gates carried by each link.

## What might happen

Arm N should relay: the four-in-four-out web of bundles makes most of the sheet reachable, so at cool temperatures a poke
that lights its block may light module after module, possibly most of the sheet in a fixed pattern set by the bundles and
held in check by rivalry: an all-or-nothing outcome (fizzle or very large), not a broad spread. As temperature rises,
bundles become less reliable, which could be where a broad spread appears. Arms O and F should behave like Part 2
(modules latch in O, nothing in F). If that's what happens, the arrangement (bundled or scattered) decides whether
activity can cross between modules at all, and the band question becomes one for bundled wirings only. If N doesn't relay
either, rivalry between neighbouring modules is stronger than the arithmetic suggests, or something else is holding
activity in place, and that's the next thing to understand.
