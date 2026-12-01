# C249 · One memory, tiring: findings

Run: `node run.js` (a second); `START=scattered node run.js` for the check; `node lab/test.js` (eight tests) and
`node lab/test-gated.js` (four) first. Deterministic. Design in hypothesis.md, written before any code was run. Date:
2026-12-01. An exploration, agreed with the owner: the first step back into the tiring family on the newer substrates.

**One check added after the first run (disclosed):** every cell starts untired and the free cells come on together, so
blinking together might just be the start carrying on. The check gives each free cell a random tiredness at the start
(0 to 96) and runs the same settings (`out-scattered-start.txt`). The main table is unchanged from the first run.

**Accepted crutches:** one memory stored by hand, alone; half of it held by the code; tiring and recovery rates,
thresholds and temperature set by hand.

## In short

**Yes: a memory of 48 free cells, each tiring on its own, blinks as one.** On both substrates, the cells switched
together (synchrony 0.97 to 0.99, where 1 is all together and 0.14 independent), in a regular rhythm (autocorrelation
peaks of 0.78 to 0.90), almost always all on or all off. Faster tiring gave a faster beat (pooled: period 90, 54, 36, 27
sweeps; gated: 107, 73, 56, 47), as C230 found with one cell.

**It pulls itself into step.** Started with every cell at a different tiredness, the memory was blinking as one by the
time readings began, with the same numbers as from a clean start. Blinking together is where the dynamics go, not just
where they started.

**Gates blink slower and spend longer off.** At the same tiring rate the gated memory had longer periods and was off
more (at rate 1: off 49% of the time against 29% pooled). The held half alone only just opens a gated cell (48 against
47.5 needed), so the free cells lean almost entirely on each other; pooled, the held half alone gives them a wide margin.

## Results (10 trials, 800 sweeps read)

| Substrate | Tiring rate | On | Period | Rhythm | Together | All on / none on |
|---|---|---|---|---|---|---|
| pooled | 0 (control) | 100% | – | 0.00 | – | 100% / 0% |
| pooled | 0.5 | 82% | 90 | 0.78 | 0.98 | 81% / 17% |
| pooled | 1 | 69% | 54 | 0.86 | 0.98 | 68% / 29% |
| pooled | 2 | 54% | 36 | 0.89 | 0.98 | 51% / 43% |
| pooled | 4 | 37% | 27 | 0.90 | 0.97 | 34% / 60% |
| gated | 0 (control) | 100% | – | 0.00 | – | 100% / 0% |
| gated | 0.5 | 65% | 107 | 0.82 | 0.99 | 64% / 34% |
| gated | 1 | 49% | 73 | 0.84 | 0.99 | 48% / 49% |
| gated | 2 | 33% | 56 | 0.83 | 0.98 | 31% / 66% |
| gated | 4 | 20% | 47 | 0.78 | 0.97 | 18% / 78% |

**The check (random tiredness at the start):** with tiring, every row matched the clean start within a point or two
(for example pooled rate 1: on 70%, period 54, together 0.98; gated rate 1: on 50%, period 73, together 0.99). The rate-0
rows of the check are not meaningful: with no tiring, a cell's starting tiredness never wears off while it is on, so the
cells stay frozen wherever they started (pooled 51% on, gated 2%).

## Why it blinks as one, as far as these runs show

Every free cell gets the same input: the held half, plus the other free cells. While on, they tire together. When the
most tired ones drop out, every other cell loses their support at once, so the rest follow within a sweep or two: the
memory goes off as a whole. Off, they all recover at the same rate and come back together once the first few cross
threshold, pulling the rest on. A cell that is out of step is pulled back by the others' support each time the memory
switches. Mutual support is what keeps the memory together in time, just as it keeps it together in content.

## What it means (observations for the table)

- **The rhythm of C230 survives the move to many cells**, and the cells of one memory fall into step by themselves.
  The old one-cell-per-memory rhythm was not an artefact.
- **How a cell listens changes the beat**: gates, which leave the free cells depending on each other, give a slower beat
  and more time off.
- This is the case most favourable to blinking together: one memory, every cell connected to every other, all receiving
  the same input. It answers the first question and nothing more.

## What was given by hand (how much to trust it)

One memory alone; half of it held; rates, recovery, thresholds and temperature; full connectivity (every pair bonded or
every other cell in the gate). Nothing here tests partial connectivity, other memories, or competition.

## Noted, not pursued

Partial connectivity (the sheet, or sampled gates), where cells don't all receive the same input; two memories sharing
cells; tiring with competition between memories (C218's turn-taking, C234's binding by timing), all on the new
substrates.
