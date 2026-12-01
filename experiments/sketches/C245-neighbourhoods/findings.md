# C245 · Neighbourhoods: findings

Run: `node run.js` (about a minute and a quarter); `node lab/test-gated.js` first (three tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration: a change of structure, watched.
**Nothing was changed after the run.**

**Accepted crutches:** memories placed by hand (random cells, anywhere or in a patch); one gate per memory per cell,
holding the memory's other cells within r, built by the code; t = 0.5 and temperature 0.25 set by hand; no competition
between cells (so strain can't be read: a declared limit).

## In short

Giving the sheet a shape and turning the radius from very local to everything showed **three regimes**, in the same
order for both shapes of memory, but at different radii:

- **Small radius: floods.** Activity spread from any cue across the whole sheet (at the heavier load, about 70
  memory-sizes of cells outside the memory: nearly every cell on). Completion looked high, but only because everything
  was on.
- **A middle band: travelling completion.** A cue held in one corner of a memory brought the rest back step by step,
  near cells before far ones, with less spill (about one memory's worth at the low end of the band, a third at the
  high end; single runs vary a lot).
- **Large radius: nothing completes from a third.** Once every gate reaches the whole memory, a third of it is below the
  gates' half-way threshold (C244's floor), and nothing comes back.

So the radius turned out to set **how much of a memory has to be present nearby**, not overall: with small
neighbourhoods, a local majority is enough, and completion can travel.

## Results (50 trials per setting)

Local memories (48 cells in a patch of radius 8), 50 stored:

| r | pieces | local cue: near · far | sweeps to 9⁄10 | spill | scattered cue |
|---|---|---|---|---|---|
| 1.5 | 16.0 | 82% · 71% | 14.3 | **24.8** | 82% |
| 2 | 8.3 | 84% · 78% | 19.1 | **25.9** | 91% |
| 3 | 1.4 | 79% · 64% | 18.9 | 6.1 | 96% |
| 4 | 1.0 | 61% · 43% | 18.5 | 1.3 | 97% |
| 6 | 1.0 | 65% · 55% | 11.5 | 0.6 | 89% |
| 8 | 1.0 | 64% · 61% | 6.6 | 0.3 | 32% |
| 12 | 1.0 | 7% · 6% | 6.2 | 0.0 | 0% |
| 16 and above | 1.0 | 0% · 0% | – | 0.0 | 0% |

Scattered memories (48 cells anywhere), 50 stored:

| r | pieces | alone | local cue: near · far | sweeps to 9⁄10 | spill | scattered cue |
|---|---|---|---|---|---|---|
| 1.5 | 45.9 | 91% | 7% · 6% | 6.4 | 2.1 | 8% |
| 4 | 37.0 | 60% | 33% · 32% | 8.8 | 10.4 | 37% |
| 8 | 12.7 | 10% | 82% · 84% | 14.4 | **29.2** | 88% |
| 12 | 1.2 | 0% | 74% · 55% | **32.1** | 6.9 | 97% |
| 16 | 1.0 | 0% | 45% · 22% | 15.9 | 0.0 | **99%** |
| 24 | 1.0 | 0% | 33% · 30% | 11.8 | 0.0 | 80% |
| 46 (whole sheet) | 1.0 | 0% | 0% · 0% | – | 0.0 | 0% |

"Pieces": connected pieces per memory. "Alone": cells with no fellow member within r. "Local cue": the third of the
memory nearest one of its cells, held; recall of the rest, near half and far half. "Spill": cells on outside the
memory, per memory cell (48 would be about half the sheet). "Scattered cue": a random third, held. At 200 memories the
same regimes appear, with the floods larger (spill 70 to 77, the whole sheet) and the middle band narrower (local
memories: r = 8 only, with some spill). Every row in `out.txt`.

## Small radius: floods

With a small radius each gate holds only one to three fellow members, and at t = 0.5 a gate that small opens on a single
member on. Memories overlap in cells (about two memories per cell at 200 stored), so a cell lit by one memory opens a
neighbour's gate in another, and activity percolates from memory to memory across the sheet. At 200 memories, any cue
lit essentially every cell (spill 70 to 77 memory-sizes on a sheet of 85). The same threshold that made sums work with
one cell per digit (C244) here makes tiny gates hair-triggers.

For scattered memories the flood comes later (it needs a larger radius for cells of different memories to be within
reach of each other), peaking around r = 8 at 50 memories and r = 12 at 200, while each memory is still in many
pieces.

## The middle band: completion travels

Between the flood and the floor, completion works and **moves through space**. Spill isn't gone in this band: at r = 4
it averaged 1.3 memory-sizes, and single runs that completed fully often lit two to six memory-sizes of neighbouring
cells along the way; at r = 8, 0.3. For local memories at r = 4, the near
half of the rest came back 61% of the time and the far half 43%, and it took about 18 sweeps to reach nine tenths of the
final recall. At r = 8 the gap between near and far nearly closes (64% and 61%) and the whole memory arrives in about 7
sweeps. For scattered memories, the same shape a little higher up: at r = 12, near 74% and far 55%, and 32 sweeps to
reach nine tenths, the slowest spread seen. A gate sees only nearby members, so a cell lights once its local
neighbourhood is half on, which lights the next ring, and so on: a front moving out from the cue.

A cue spread through the memory (a random third) did better than a corner-held one throughout this band (97% at
r = 4 for local memories, 99% at r = 16 for scattered), because every neighbourhood already holds some of the cue.

## Large radius: the floor returns

When every gate reaches the whole memory (local memories from r = 12, scattered at the whole sheet), a third of the
memory is 16 of 47 members, under the 23.5 a gate needs, and nothing completes from either cue. That is C244's floor, now
seen as the far end of the radius dial. The middle band is where the floor applies to neighbourhoods instead of the
whole memory.

## What it means (observations for the table)

- **A substrate with a shape behaves in three regimes as the radius grows**: flooding, travelling completion, and a
  floor on partial cues. The radius at which each appears depends on how spread out memories are and how many there are.
- **Completion can travel.** In the middle band, recall moves outward from where the cue is, near before far, over
  tens of sweeps. No earlier substrate had a sense of where, so nothing could travel.
- **"How much is enough" becomes local.** With gates reaching only nearby members, a memory doesn't need a share of its
  whole self to return, only of each neighbourhood, one after another.
- **Locality and memory shape go together.** Scattered memories fall into pieces at radii where local memories are
  whole, and need neighbourhoods several times larger to be held.
- **Floods come back, by a new route**: not one cell per symbol (C222, C226) but tiny gates on overlapping memories.
  The flood regime here may be as much about t = 0.5 on small gates as about locality; that wasn't separated.

## What was given by hand (how much to trust it)

Memories placed by hand; gates built by the code (one per memory per cell, within r); t, temperature; no competition,
so no strain and nothing to stop a flood except the gates themselves; a wrapped sheet; one memory size (48) and patch
size (8).

## The viewer

`viewer.html` replays one local memory (50 stored) with the same corner held at r = 1.5, 4, 8 and 12, sweep by sweep
(`make-viewer.js` writes `trace.json`, which the page carries). **The memory shown was picked for showing** from the
first 40 candidates: one that fills in by travelling at r = 4 (35 of its 48 cells in this replay) and all at once at r = 8.
Many memories don't fill in at r = 4 within 60 sweeps; the table is the measure, the viewer an illustration.

## Noted, not pursued

Competition on a sheet (local inhibition, which would also bring strain back); what a flood does with competition
present; whether a misfit's strain would travel the way completion did; gates with a minimum size.
