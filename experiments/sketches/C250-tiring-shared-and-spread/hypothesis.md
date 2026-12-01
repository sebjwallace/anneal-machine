# C250 · Tiring, shared and spread: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner after C249 (one fully connected
memory, alone, blinks as one and pulls itself into step). Two ways of breaking that most favourable case.

## Part A: a memory spread over a sheet (partial connectivity)

C245's sheet with tiring (this folder's own copies of the lab code, with C249's tiring, and of the sheet): 100 local
memories of 48 cells, gates within radius r (t 0.5), temperature 0.25, no cap, no competition. One memory's corner third
held throughout; the rest free. Radius r = 4, 6, 8 and 16; tiring rate 0.25 and 0.5 (scaled to the sheet's small
gates), recovery ×0.95. 1,000 sweeps, read after 200, 10 trials. Now cells don't all hear the same thing: each listens
only to fellow members within r.

Readings for the memory's free cells: share on; rhythm (first autocorrelation peak of the share on); synchrony (1 all
together, about 0.18 independent for 32 cells); a **wave** reading: the lag at which the far half's activity best
matches the near half's (positive: the far half follows); and spill (cells on outside the memory, in memory-sizes).

## Part B: two memories (columns substrate)

C249's layout widened: six places, each memory 16 cells per place, half of each held, both memories cued together.
Every free cell starts at a random tiredness, so nothing starts in step. Tiring rate 1, recovery ×0.95, 1,000 sweeps,
read after 200, 10 trials, pooled and gated.

- **Sharing, no competition**: at the free places both memories use the same symbols' columns, sharing a fraction f of
  their cells there (f = 0, 1⁄8, 1⁄4, 1⁄2). Nothing excludes anything.
- **Rivals**: at the free places the memories use different symbols, which exclude each other (by cell, β = 1 or 3).
  They share no cells.

Readings: each memory's share of free cells on over time; their **correlation** at lag 0 (in step near +1, opposite
near −1, unrelated near 0); the lag of the strongest cross-correlation; and the share of sweeps with both, one, or
neither on.

## What might happen (written down so surprises can be seen)

- Part A: with partial connectivity, a memory might still blink as one, break into patches with their own beats, or
  roll as a wave from the held corner.
- Part B: C231 and C232 found unlinked rhythms keep or drift their offset, and support pulls them into step; C218 found
  competition with tiring gives turn-taking. Whether shared cells (support) and rivalry (competition) do the same with
  many cells per memory is the question.
