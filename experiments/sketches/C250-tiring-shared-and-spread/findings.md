# C250 · Tiring, shared and spread: findings

Run: `node run.js` (about half a minute); `node lab/test-gated.js` first (four tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. **Nothing was changed after the run.**

**Accepted crutches:** memories placed by hand; halves or corners held by the code; tiring and recovery rates,
thresholds, temperature and exclusion set by hand; random starting tiredness in Part B.

## In short

- **Two memories sharing cells fall into step; rivals take turns; unlinked memories keep an offset.** All three of the
  old one-cell results (C232, C218, C231) came back with many cells per memory, on both substrates. Sharing an eighth of
  their free cells was enough with gates (correlation 0.98); pooled needed a quarter (0.90). Rivals were on one at a
  time in 82 to 99% of sweeps (correlation −0.72 to −0.99).
- **Two memories sharing nothing ran at a steady offset, and were often on together.** Their activity matched strongly
  at a lag (0.74 pooled, 0.80 gated, at lags of about 31 and 22 sweeps) rather than at zero, and both were on at once
  in 47% (pooled) and 32% (gated) of sweeps: concurrent, at different phases. Nothing linked them; they share only
  the held input.
- **A memory spread over a sheet didn't blink as one.** With cells listening only to neighbours within r, synchrony fell
  to 0.41 to 0.70 (C249's fully connected memory: 0.97 to 0.99), the rhythm was weak (0.18 to 0.45), and the memory was
  on only 4 to 25% of the time. No wave travelled out from the held corner: where the halves' activity matched best,
  the far half ran ahead of the near half, not behind (by about 12 to 18 sweeps at r = 6 and 8).

## Part A: one memory on a sheet (10 trials)

| r | rate | on | period | rhythm | together | far half vs near half: lag · match | spill |
|---|---|---|---|---|---|---|---|
| 4 | 0.25 | 7% | 133 | 0.25 | 0.47 | +0.4 · 0.53 | 0.62 |
| 4 | 0.5 | 5% | 159 | 0.18 | 0.52 | +1.4 · 0.67 | 0.23 |
| 6 | 0.25 | 18% | 94 | 0.33 | 0.55 | −11.9 · 0.63 | 0.26 |
| 6 | 0.5 | 4% | 168 | 0.20 | 0.41 | −17.7 · 0.48 | 0.03 |
| 8 | 0.25 | 25% | 124 | 0.45 | 0.70 | −17.9 · 0.64 | 0.00 |
| 8 | 0.5 | 16% | 105 | 0.36 | 0.63 | −17.8 · 0.62 | 0.01 |
| 16 | both | 0% | – | – | – | – | 0.00 |

(Synchrony for 32 independent cells would be about 0.18. A negative lag means the far half's activity came first. At
r = 16 the corner is under every gate's threshold, C245's floor, and nothing comes on.)

The spread memory is partly together and partly not: in between C249's single blinking memory and independent cells.
Mostly off, with weak, irregular cycles. The sign of the lag was not expected and isn't explained by these readings;
one possibility is that the near cells, held up by the corner, stay on longer and switch off last, so the far half's
cycle starts and ends first. Not checked.

## Part B: two memories (10 trials, random starting tiredness)

| Substrate | Setting | correlation at lag 0 | strongest match: lag · value | both / one / neither on |
|---|---|---|---|---|
| pooled | sharing none | −0.05 | 31 · 0.74 | **47%** / 45% / 8% |
| pooled | sharing 1⁄8 | 0.61 | 9 · 0.82 | 63% / 18% / 19% |
| pooled | sharing 1⁄4 | **0.90** | 0 · 0.90 | 70% / 7% / 23% |
| pooled | sharing 1⁄2 | 0.91 | 0 · 0.91 | 80% / 1% / 19% |
| pooled | rivals, β 1 | −0.72 | 30 · 0.88 | 18% / **82%** / 0% |
| pooled | rivals, β 3 | **−0.99** | 64 · 0.91 | 0% / **99%** / 1% |
| gated | sharing none | 0.31 | 22 · 0.80 | 32% / 35% / 33% |
| gated | sharing 1⁄8 | **0.98** | 0 · 0.98 | 49% / 2% / 50% |
| gated | sharing 1⁄4, 1⁄2 | 0.99, 1.00 | 0 · 0.99, 1.00 | 49% / 1% / 50% |
| gated | rivals, β 1 and 3 | −0.92, −0.91 | 40 · 0.93 | 0% / **95%** / 5% |

**Sharing pulls into step**, and gates are more sensitive to it: an eighth of the free cells shared made two gated
memories one rhythm, where pooled memories were only partly pulled in at an eighth. **Rivalry makes turns**: with
exclusion, one memory's free cells were on while the other's were off, swapping as each tired. **Sharing nothing keeps
an offset**: the two memories, each driven by its own held half and tiring at the same rate, kept whatever offset their
random starts gave them, so both were often on together, each at its own point in its cycle.

## What it means (observations for the table)

- **The tiring family's compounds survive the move to many cells**: in step through shared cells, turn-taking through
  competition, offset when unlinked. Gates tie memories together more readily than pooled support.
- **Concurrent at different phases** appears in the plainest setting, two memories that share nothing: they run side by
  side, offset, overlapping in time. Shared cells collapse the offset to zero; rivalry pushes it to opposite phase.
- **Spreading a memory over a sheet loosens its rhythm**: partial connectivity leaves it neither one blinking whole nor
  independent cells, and mostly off.

## What was given by hand (how much to trust it)

Memories and their overlaps built by the code; held halves and corners; one tiring rate in Part B; random starting
tiredness; the "on" rule (half a memory's free cells) for the both/one/neither counts.

## Noted, not pursued

Why the far half leads on the sheet; whether an offset between unlinked memories drifts over longer runs (C231 saw
both keeping and drifting); sharing and rivalry together.
