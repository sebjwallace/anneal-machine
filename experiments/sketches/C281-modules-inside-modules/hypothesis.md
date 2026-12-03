# C281 · Modules inside modules: design and what might happen

Written before any code was run. Date: 2026-12-02. Backlog B-35, the owner's choice as the first of the items drawn from
brain structure (B-30 to B-36). Across C262 to C277, interesting behaviour lived only in narrow bands of a setting,
found by mapping. Self-balancing (C275 to C277) held a substrate in its band through activity. This asks whether the
**shape of the wiring alone** can widen a band, with nothing regulating anything.

**Where it sits: exploratory.** It compares three arrangements of the same connections and reports what each does across
temperature. It isn't seeking a wide band: a band that is no wider, narrower, or of a different kind is as much a result.
Brain models suggest wiring of modules inside modules stretches the knife-edge between dying out and spreading into a
broad stretch of settings; that is the idea being looked at, not a result to reach.

## What's new in the substrate: wiring described on its own

The owner asked (2 December) for the structure of cells and their connections to be free to change, as long as the code
stays principled and consistent. Until now a sheet's connections came from memories (each member gets a gate holding its
fellow members within a reach). Here the **wiring is described first, on its own**, as a list per cell of the cells it
listens to, and the substrate is built from that description. How a cell decides to light is unchanged from the lab
(`lab/gated.js`, C277's copy): one gate per cell holding its inputs, open at a share t, drive = margin − rivalry −
tiring − offset, on with chance 1 / (1 + exp(−drive / temperature)).

This experiment's `lab/wiring.js` holds the wiring description and the three arrangements; `lab/test-wiring.js` checks
them before anything runs. The intent is a pattern for B-30 to B-36, most of which are different wirings: the next
experiment copies `wiring.js` and adds its own arrangement.

**There are no memories in this experiment.** Each cell has one gate, its inputs. That is a deliberate step down to
something more elemental than associative memory: what activity does on a wired substrate, by arrangement alone.

## Setup

A 64 × 64 sheet, wrapping. Every cell listens to exactly **23 other cells** in all three arms. Lengths of links are
measured on the wrapped sheet.

**The ruler (a hierarchy of blocks, the same grid in every arm):** level 1, blocks of 4 × 4 cells (256 blocks); level
2, 8 × 8 (64); level 3, 16 × 16 (16); level 4, 32 × 32 (4); level 5, the whole sheet.

**Arm N, nested modules.** Each cell listens to all 15 other cells of its level-1 block, then to 4 cells drawn at random
from its level-2 block outside its own level-1 block, 2 from its level-3 block outside its level-2 block, 1 from its
level-4 block outside its level-3 block, and 1 from the sheet outside its level-4 block: 15 + 4 + 2 + 1 + 1 = 23. Dense
inside, sparser at each level up.

**Arm O, one level of modules.** The same fully wired level-1 blocks (the same 15 inputs per cell). The other 8 inputs
keep the **same lengths** as arm N's (each of arm N's 8 longer links is replaced by a link of the same length in a random
direction). Modules, but no nesting above the first level.

**Arm F, flat.** Every one of arm N's 23 links is replaced by a link of the same length in a random direction. The same
number of inputs per cell and the same lengths of links, with no modules at all.

"The same length in a random direction": among all offsets (dx, dy) on the sheet with exactly the same dx² + dy², one at
random; if it would land on the cell itself or duplicate an input, the next nearest length that has a free offset (a
bounded search). The test reports how many links needed that fallback.

So the arms differ only in how the links cluster: N against O isolates **nesting**; N against F isolates **modules**.
One difference comes with clustering and can't be removed: in arms N and O the level-1 blocks are wired both ways
(every pair listens to each other), so two-way links and closed triangles are far commoner than in arm F. The tests
report the share of two-way links in each arm.

**Rules carried over from C262 unchanged:** gate share t = 0.5 (a cell needs 11.5 of its 23 inputs on); local
inhibition between non-partners within reach 4, β = 1 (partners are cells it listens to or that listen to it); no
tiring, no offsets, no bias. 2 wirings per arm (seeds fixed; arms N, O and F at wiring k are built from the same draw
of arm N's, so they are matched link for link).

## Part 1: avalanches along temperature (C262 Part 2's protocol)

A poke: the 8 cells nearest to an anchor cell, held on for 3 sweeps on a cleared sheet, then let go; run until 3 sweeps
in a row with no cell switching, or 200 sweeps (the iteration limit). The anchors are the same cells, in the same order,
in every arm. **Size**: cells (not the poked 8) that were on for 3 or more sweeps in a row at some point. 24 pokes per
wiring, 2 wirings: 48 avalanches per arm and temperature. **Control**: each wiring also runs 200 sweeps unpoked from a
cleared sheet at the same temperature, measured the same way.

**Temperature (chosen here, before any run): 0.2 to 3.0 in steps of 0.2**, 15 steps, every step reported for every
arm. Why this range: at rest a cell's margin is −11.5, so noise alone lights a resting cell with chance about
1 / (1 + e^(11.5 / T)) per sweep: negligible at 0.2 (about e^−57), around one cell per sweep across the sheet near 1.5,
and many cells per sweep near 3. The range should run from frozen to noisy. If no arm shows anything but frozen or
noisy, that is reported, and a second map is not run without the owner.

## Readings

Per arm and temperature: size in doubling bins (0, 1, 2–3, …, 2,048+); share fizzled (under 8); mean and largest; share
reaching a quarter of the sheet (1,024 cells); share hitting the 200-sweep limit; mean length in sweeps; cells on at the
end; the unpoked control's size and cells on at the end. **Where avalanches go**, using the ruler: per avalanche, the
number of level-1 blocks touched, and the smallest level whose single block holds every counted cell (1 = one block of
4 × 4, 5 = the whole sheet); reported for all three arms, since the ruler is the same grid.

## The band (defined here, before any run)

A temperature step is **in the band** for an arm when both hold:

- **the poke matters**: the mean poke size is at least twice the mean control size, and the control's mean size is under
  a quarter of the sheet (1,024);
- **a broad spread**: avalanche sizes occupy 6 or more doubling bins, with no empty bin between the smallest and largest
  occupied ones (C262's mark).

An arm's **band width** is its count of in-band steps (and whether they are contiguous). With 0.2 steps, a difference of
one step between arms is within the map's grain; **a difference counts only if it is two steps or more**.

## What counts as "something emerging" (set beforehand, in general terms)

- one arm's band two or more steps wider (or narrower) than another's;
- avalanches that stay inside modules at some temperatures and cross them at others, with a recognisable order (level by
  level), in arm N;
- activity that lasts (hits the limit) at temperatures where the control is quiet, in one arm and not another;
- anything else organised, described as seen.

## What was given by hand (crutches, named)

The hierarchy (block sizes, the input counts per level 15, 4, 2, 1, 1), fully wired level-1 blocks, 23 inputs per cell,
t, inhibition's reach and β, the poke, the temperature steps, the 200-sweep limit, the 3-in-a-row counting rule, two
wirings per arm.

## What might happen

My guess, held loosely: arm F behaves like a smooth sheet, frozen up to some temperature and then lighting from noise
over a step or two, with a narrow band or none. Arms N and O, with tight blocks, should hold activity inside a block once
it lights (a lit block keeps itself on: 15 inputs on, margin +3.5), so avalanches may come in block-sized lumps and
fragments may linger. In arm N, spreading has to climb the levels, each sparser than the last, which is where the
stretched edge would come from: activity can live in a module without reaching the next level, across a range of
temperatures. Against that: inhibition between neighbouring blocks may stop all crossing, giving block-sized lumps and
nothing broad (no band at all in N or O), or blocks lit by noise may swamp the pokes early, since a block is easier to
light than a flat patch. I'd put the chance of a clearly wider band in arm N at about even.
