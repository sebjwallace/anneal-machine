# C313 · Orientation fields: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-63 (the owner's choice). **Where it sits: exploratory.**

## The question

In tissues, cells often share a direction (planar polarity: hairs on skin, scales on a fish) by aligning with their neighbours and with a cue.
Where directions can't agree, they swirl around points (defects: whorls, partings). **On the 64 × 64 sheet, what orientation fields form from
neighbour alignment alone, with a uniform cue, and with cues from the cascade's organisers? Where do the defects sit, and are they the same each
seed?**

## The model

Each cell holds a direction θ (an arrow, 0 to 2π). Each step: θ ← θ + 0.1 × (Σ over its four neighbours of sin(θ_neighbour − θ) + G × w × sin(θ_cue − θ))
+ noise (±0.05 radians, normal, each step). Random directions at the start. 5,000 steps. **Defects**: around each square of four cells, the directions'
total turning (winding) is a whole number of turns; +1 or −1 marks a defect (a whorl or a saddle-like parting).

## Arms (5 seeds each)

1. **Alignment only** (G = 0).
2. **A uniform cue** (G = 0.2): every cell's cue points left to right, down gradient A of C307 (w = 1).
3. **Cues from the organisers** (G = 0.2): each cell's cue points away from the nearest boundaries, down the organisers' combined chemical C + D of C307
   (the direction of −∇(C + D)); its weight w is the slope's size relative to its largest value (strong near boundaries, weak in cores).
4. **Organisers, weaker** (G = 0.05).

## Readings

Defects (count, + and −) over time (every 500 steps) and at the end; **order** (how aligned the whole field is: the length of the mean arrow, 0 to 1);
**reproducibility**: how alike two seeds' fields are (the mean of cos(θ − θ′) over cells, 1 identical, 0 unrelated), and defects in the same place (a defect of
the same sign within 3 cells in another seed). Pictures: direction as colour (hue round the wheel) with defects marked, one seed per arm and five seeds of arm 3.

## The arithmetic, done beforehand

- **Alignment only**: from random directions, local alignment forms domains and defects in pairs (+ and −) that drift and annihilate; their number falls slowly
  (roughly as 1 / time with a log) and some survive 5,000 steps, at random places: **tens of defects, positions random, fields unrelated between seeds (likeness
  near 0)**.
- **Uniform cue**: a cue of 0.2 against alignment of 4 neighbours × 1 gives every cell a pull to the same direction; defects annihilate quickly: **order near 1,
  few or no defects, likeness near 1** (all seeds point the same way).
- **Organiser cues**: arrows point away from boundaries, so in each region's core they point inwards towards... no: away from all four boundaries means towards the
  core's centre from every side: **a +1 defect (a sink, all arrows inward) at each core's centre**; where boundaries cross, arrows point away from the crossing in
  four directions: **a +1 source**; between them, along boundaries, arrows on the two sides point in opposite directions (a fold). With 9 cores and 4 internal
  crossings and the sheet's edges (not organisers), I expect **defects pinned at the same places in every seed, likeness high (above 0.7)**, and the total of
  windings constrained by the sheet's edges (+ and − must balance against the boundary: extra − defects will appear between sources and sinks). Weaker cues
  (0.05): the same places, held less firmly; more leftover random defects.

## What counts as "something emerging" (set beforehand, in general terms)

Orientation fields whose defects are pinned by the cascade's geometry and the same every seed (or not), against free fields; and the kinds of defect that appear
where.

## What might happen

As above; I'm least sure of the saddle (−1) defects the topology will force between the +1s, and where they settle.
