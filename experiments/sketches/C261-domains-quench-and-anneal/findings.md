# C261 · Domains: quench and anneal: findings

Run: `node run.js` (about 150 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration from the physics list. **Nothing was
changed after the run, and no checks were added.**

**Accepted crutches:** memories placed by hand at random; the starting jumble (half the cells on at random); the
schedules; one radius; 8 trials.

## In short

**No domains and no coarsening. A jumble doesn't cool into patches. It dies, and what comes back is lit by heat and
then frozen in, as one connected spread carrying its strain with it.**

- **The jumble dies in one sweep, at every temperature.** With half the cells on at random, every cell has dozens of
  non-partners on nearby, and inhibition switches almost everything off in the first sweep (about 2,000 switches, then
  nearly nothing). So a quench here doesn't freeze a disordered pattern in place. It wipes it.
- **Cold, it stays silent.** At 0.1 nothing comes back, at either density. At the usual 0.25, a few cells flicker, and
  at 300 memories, memories very slowly light: about 1.4 holding by the end, still rising. That looks more like
  **nucleation** (waiting for a chance seed) than coarsening.
- **Warmth lights memories, and they spread.** At 0.5 with 300 memories, the number of memories with a quarter of
  their cells on climbed from nothing to 86 over the run, and almost all of them were joined into **one connected
  territory** (largest group 85, about 1.6 groups). This was growth from seeds, not walls moving between rival patches.
- **Strain grew with it and never shrank.** Strained cells went from near 0 to 430 as holders went from 0 to 86: about
  five strained cells per holding memory throughout. There was no sign of walls straightening or shortening, which is
  what coarsening would look like.
- **The anneal froze the hot state in.** Cooling from 1.0 to 0.1 lit 111 holders while hot, then switching stopped
  (13 switches in the last sweep), leaving **118 holders and 579 strained cells locked in** at 0.1. The cold quench,
  ending at the same temperature, is empty. So the slow cool didn't relax towards a cleaner state, as it would in a
  magnet. It preserved what heat had built, strain included.
- **At 100 memories almost nothing holds** under any schedule (at most about 2 memories). Memories that rarely share
  cells don't spread.

## Results (8 trials; the same memories and starting jumble for every schedule)

**300 memories** (sweep: cells on · strain · memories with ¼ on · largest territory · switches)

| schedule | sweep 1 | sweep 16 | sweep 256 | sweep 1024 |
|---|---|---|---|---|
| quench cold 0.1 | 30 · 1 · 0 · 0 · 2060 | 0 · 0 · 0 · 0 · 0 | 1 · 0 · 0 · 0 · 0 | 1 · 0 · 0 · 0 · 0 |
| quench 0.25 | 34 · 2 · 0 · 0 · 2059 | 10 · 0 · 0 · 0 · 12 | 19 · 3 · 0.3 · 0.3 · 16 | 27 · 8 · 1.4 · 1.3 · 14 |
| quench warm 0.5 | 53 · 4 · 0 · 0 · 2059 | 92 · 22 · 2.6 · 2.1 · 116 | 284 · 202 · 38 · 35 · 107 | **533 · 430 · 86 · 85** · 106 |
| anneal 1.0 → 0.1 | 150 · 27 · 0.5 · 0.5 · 2055 | 379 · 206 · 35 · 28 · 445 | 658 · 547 · 111 · 110 · 232 | **688 · 579 · 118 · 118 · 13** |

**100 memories**: cold and 0.25 end with 0 to 3 cells on; warm 0.5 ends with 40 cells on and 0.8 holders; the anneal
peaks at 135 cells on (sweep 16) and ends with 47 on, 1.8 holders, 7 strained cells, switching stopped. Full tables in
out.txt.

## Reading it

**Memories here aren't spins.** In a magnet, every site always has some direction, so a quench leaves a patchwork and
the walls have somewhere to go. Here a cell's resting choice is off. The random start isn't a disordered pattern of
memories, just noise, and inhibition clears it. What follows is a question of whether anything can ignite, and that
needs heat.

**Once lit, memories spread through the cells they share.** At 300 memories, holders joined almost entirely into one
group. A lit memory helps its overlapping neighbours over their thresholds, so activity grows outwards from seeds. This
looks like the travelling completion of C245 and C255, but started by noise rather than a cue.

**Strain travels with the spread.** Neighbouring memories that don't share cells but sit within r of each other inhibit
each other. As activity spreads, it lights memories on both sides of such conflicts, and nothing removes the conflict.
In this setup the walls are a fixed property of where the memories sit, so they don't move or shorten, and the strain
count rises in step with holders.

**Cooling locks, rather than settles.** As temperature drops, a lit memory's cells sit well above threshold and an off
cell well below, so both stay put. The anneal ends up as a snapshot of the hot state. That's the opposite of the usual
anneal story, where slow cooling lets a system find its low-strain arrangement. Here there was no lower-strain
arrangement on offer that the moves available could reach: the only moves are lighting or dimming whole memories, and
dimming one doesn't happen when cooling makes everything stickier.

## What it means (observations for the table)

- **A sheet of memories with inhibition doesn't hold a random jumble.** It clears it, so "domains from disorder"
  doesn't happen here.
- **Heat is what lights memories without a cue**, and once lit they spread along shared cells into one connected
  territory.
- **Strain grows in proportion to what's lit** (about five strained cells per holding memory here) and doesn't
  coarsen away.
- **Slow cooling freezes in what heat built, strain and all.** Cooling doesn't relax this substrate: it fixes it.
  Set against the owner's original picture (strain makes heat; heat reconfigures until things fit; cooling sets the
  fit), this sheet shows the cooling half working as a lock but no fitting happening before it.

## What was given by hand (how much to trust it)

The 50% start (a sparser random start might survive the first sweep and give a real disordered state to cool from), the
schedules and their single length, the quarter-on threshold for holding, territories defined by shared cells, two
densities, one radius, 8 trials. 1024 sweeps may be short for the 0.25 nucleation, which was still rising.

## Noted, not pursued

A sparser or structured start (a few seeds of each memory, so rival patches exist from the beginning and walls have
something to separate); a slower anneal, or one that cools and reheats in cycles; whether a frozen anneal state is
sticky when re-cued (does it behave like a memory of its own?); the 0.25 nucleation over a longer run; heat from strain
(C259) added to the anneal, so hot places stay hot while the rest cools.
