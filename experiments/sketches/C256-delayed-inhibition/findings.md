# C256 · Delayed inhibition: findings

Run: `node run.js` (about 40 seconds, the check included); `node lab/test-gated.js` first (seven tests). Deterministic.
Design in hypothesis.md, written before any code was run, including the rule choosing Part B's setting. Date:
2026-12-01. An exploration after the owner's question about brain rhythms: can inhibition with a delay make the
substrate produce rhythms of its own?

**One check added after the first run (disclosed):** no fast rhythm appeared, and from β = 0.5 the memory was silenced.
The held corner is always on and counted towards every nearby cell's inhibition, pinning it at a fixed level. The check
repeats Part A with held cells left out of the inhibition count, so only the loop between free activity and inhibition
remains. Parts A and B are unchanged from the first run (`out-first-run.txt`).

**Accepted crutches:** memories placed by hand; corners held; the inhibition rule (all active cells within r, with a lag
τ), β, τ, temperature set by hand; Part B's setting chosen by a rule fixed before running.

## In short

**No rhythm of its own appeared.** Delayed inhibition turned activity down and let it settle at a lower level, with only
weak, irregular fluctuations (rhythm strengths 0.11 to 0.26, where C249's blinking memory reached 0.8 to 0.9) and long,
inconsistent "periods" (40 to 130 sweeps) that didn't follow the delay τ. That held with the held cue counted and with
it left out. In this substrate, as built here, a lag on inhibition acts as a damper, not a pacemaker.

- **Counting the held cue silenced the memory** from β = 0.5 (0% on): an input that never switches off keeps inhibition
  high for good. Left out, the memory settled at 31%, 20% and 11% on for β = 0.25, 0.5 and 1, at every τ.
- **The delay made no clear difference** to the level or to the fluctuations, from τ = 1 (immediate) to τ = 8.
- **Inhibition removed the spill** entirely (2.65 memory-sizes with none, 0 with any).
- **Under the slow wave, four memories without tiring all locked to it at the same point** (locking 0.54, gap 0.06 of a
  cycle between them): with no cycles of their own, there was nothing to keep them apart (C253's result again, from the
  other side).
- **The nesting reading couldn't be trusted.** It came out at 2.18 even with no slow wave, where nothing can nest; with
  activity this low, the swings binned by slow phase are mostly noise. Not interpreted.

## Results

**Part A** (one memory, corner held; 10 trials)

| β | τ | on (cue counted) | rhythm (cue counted) | on (cue left out, check) | rhythm (check) | period (check) |
|---|---|---|---|---|---|---|
| none | – | 68% | 0.03 | – | – | – |
| 0.25 | 1, 2, 4, 8 | 9 to 23% | 0.12 to 0.17 | 31% | 0.11 to 0.16 | 69 to 130 |
| 0.5 | 1, 2, 4, 8 | **0%** | 0.02 to 0.05 | 20 to 22% | 0.16 to 0.24 | 72 to 108 |
| 1 | 1, 2, 4, 8 | **0%** | 0 | 11 to 12% | 0.13 to 0.26 | 41 to 67 |

Spill was 0 with any inhibition (2.65 memory-sizes with none). Every row in `out.txt`.

**Part B** (β 0.25, τ 4; four memories sharing no cells; 10 trials)

| | on | period | rhythm | locking to the slow wave | gap between memories |
|---|---|---|---|---|---|
| without the slow wave | 10% | 86 | 0.12 | 0.20 | (4 pairs locked) |
| with the slow wave | 16% | 86 | 0.41 | 0.54 | **0.06** (32 pairs) |

## Reading it

A rhythm from a loop needs the loop to overshoot: activity builds, inhibition catches up late and pushes it too far
down, inhibition fades late and lets it rise too far. Here, the gated memory's cells come on gradually and
stochastically, one at a time over sweeps, and inhibition follows a smoothed count of them; the two seem to meet at a
balance point rather than chase each other round it. Whatever makes brain circuits overshoot (much faster excitation
than inhibition, strong all-or-none bursts, inhibitory cells with their own dynamics) isn't in this substrate.

What delayed inhibition did do: it held activity at a level set by β, much like C247's cap that followed activity, and
cleaned away spill, like C255's inhibition, though here without sparing partners, so the memory itself was held down
too.

## What it means (observations for the table)

- **Delayed, non-choosy inhibition is a damper here**: it sets a lower, steadier level of activity and removes spill,
  but it doesn't produce rhythm at delays of 1 to 8 sweeps. The substrate's only own rhythm remains tiring's slow one.
- **A constant input feeding inhibition can silence what it cues**: the held corner, counted, shut its own memory off
  at moderate strength.
- **Without cycles of their own, memories under a slow wave share one point in it** (no tiring here; C253 needed tiring
  to keep them apart).

## What was given by hand (how much to trust it)

The inhibition rule (count of all active cells within r, smoothed with lag τ), β and τ ranges, one radius, temperature,
the held corners; the nesting measure, which proved unreliable at this level of activity. 10 trials per row.

## Noted, not pursued

Longer delays and stronger gain; inhibition as a separate set of cells with their own threshold (closer to brains'
loops); excitation made all-or-none (memories switching on as a block) so the loop can overshoot; tiring together with
delayed inhibition.
