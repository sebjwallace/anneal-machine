# C264 · Resonance: findings

Run: `node run.js` (the first run, about 80 seconds); `CHECK=1 node run.js` (the check, about 2 minutes); `node
lab/test-gated.js` first (seven tests). Deterministic. Design in hypothesis.md, written before any code was run. Date:
2026-12-01. The last of the physics list.

**One check added after the first run (disclosed).** In the first run (third of the memory cued, tiring 1 and 4) the
memory was hardly ever on (6% and 1%) and had no clear rhythm of its own (autocorrelation peak 0.19 and 0.13), so there
was nothing to resonate: the push did little at any period (response at most 0.19, mostly near the floor), and nothing
entrained reliably. That run's outputs are kept (`out.txt`, `results.json`). The check changes two things to give the
memory a real blink, both taken from C249, where blinking was clean: **half the memory cued** (24 cells), and **gentler
tiring (0.25, 0.5, 1)**. Its outputs are `out-check.txt` and `results-check.json`. Everything below the first-run
paragraph is from the check.

**Accepted crutches:** memories placed at random; the cue held; tiring and its rates; the push (a sine wave added to
every free cell's drive), its strengths and periods; 6 trials (one memory per trial).

## In short

**Yes: the memory resonates.** Pushed at many rhythms, each memory answered most strongly near its own blinking rhythm,
and the peak moved with it: faster tiring, faster own rhythm, peak at a faster push. Pushes much faster or much slower
than its own rhythm got much smaller answers. Near its own rhythm it gave up its beat and took the push's
(entrainment), over a band that widened with a stronger push.

- **A peak, not a slope.** At tiring 0.25 (own rhythm about 60 sweeps) the answer peaked at pushes of 56 to 64 sweeps
  (0.69 at the weaker push, 0.83 at the stronger, where 1 is full on-to-off swinging every cycle). At 0.5 (own about
  50), at 40 to 48 (0.53, 0.74). At 1 (own about 44), at 40 (0.31, 0.54). On either side it fell away: a push of 12 got
  0.12 to 0.20, one of 192 got 0.08 to 0.32. My guess that slower pushes would simply drive it harder was wrong.
- **Entrainment in a band.** At tiring 0.25, the weaker push took over the memory's beat in most trials only at 56 to 64
  sweeps; the stronger at 48 to 80, with some takeover out to 96. Outside the band, the memory kept something like its
  own period and the push only nudged it.
- **Fast pushes are ignored.** Pushes faster than about half its own rhythm left its period near its own and got small
  answers. It doesn't blink twice as fast to follow, and no clean one-blink-per-two-pushes locking showed up.
- **The push moves timing, not amount.** How much the memory was on didn't change with the push (48%, 32%, 18% at the
  three rates, whatever the push): it rearranged when it was on, not how long.

## Results (check: half cued; 6 trials; response floor with no push in brackets)

**Own rhythm, no push** (median of 6 trials; one trial each ran much slower, so means are higher): tiring 0.25 about 62
sweeps (rhythm 0.74, on 48%); 0.5 about 50 (0.63, 32%); 1 about 44 (0.43, 18%).

**Response at each push period** (weaker push A 0.5 / stronger A 1; entrained trials of 6 in brackets)

| push period | tiring 0.25 (own ≈ 62) | tiring 0.5 (own ≈ 50) | tiring 1 (own ≈ 44) |
|---|---|---|---|
| 12 | 0.12 / 0.17 | 0.15 / 0.19 | 0.13 / 0.20 |
| 18 | 0.20 / 0.28 | 0.14 / 0.23 | 0.27 / 0.38 |
| 24 | 0.16 / 0.25 | 0.26 / 0.33 | 0.27 / 0.36 |
| 32 | 0.13 / 0.24 | 0.23 / 0.47 (2) | 0.25 / 0.41 (1/2) |
| 40 | 0.18 / 0.42 (1) | **0.53 (3) / 0.72 (5)** | **0.31 (4) / 0.54 (4)** |
| 48 | 0.46 (2) / 0.74 (5) | **0.51 (3) / 0.74 (5)** | 0.31 (2) / 0.41 (4) |
| 56 | **0.65 (5) / 0.78 (5)** | 0.47 (3) / 0.63 (4) | 0.21 (1) / 0.35 (3) |
| 64 | **0.69 (4) / 0.83 (4)** | 0.27 / 0.49 (3) | 0.16 (1) / 0.25 (1) |
| 80 | 0.31 / 0.70 (4) | 0.20 (1) / 0.32 (2) | 0.10 / 0.21 (2) |
| 96 | 0.35 (1) / 0.54 (3) | 0.20 (2) / 0.32 (2) | 0.09 / 0.19 (3) |
| 128 | 0.25 (2) / 0.37 (3) | 0.16 (1) / 0.23 (2) | 0.08 (2) / 0.14 (1) |
| 192 | 0.22 (1) / 0.32 (2) | 0.12 (1) / 0.21 (1) | 0.08 (1) / 0.12 (1) |

With no push the floor is 0.02 to 0.31 (highest where the period happens to sit on the memory's own rhythm). Every row,
with the memory's period under each push, in out-check.txt.

**First run (third cued, tiring 1 and 4):** on 6% and 1%, own rhythm weak (0.19, 0.13); responses 0.01 to 0.19, flat
across periods; entrained at most 4 of 6, scattered. No resonance to see, because no oscillator.

## Reading it

**The tiring memory is a real oscillator, and it behaves like one.** Its swing builds when the push arrives in step
with its own cycle, so each push helps the next blink. Push at the wrong rhythm and the push arrives at odd points in
its cycle, sometimes helping, sometimes not, and mostly cancels out. That's the swing in the playground. My guess was
that a blinking memory, being a charge-and-snap kind of oscillator, would follow slow pushes freely and show no peak. It
didn't: slow pushes were followed poorly too, presumably because the memory blinks several times per slow push and only
some of the blinks line up.

**Entrainment widening with strength is the textbook picture.** A weak push can only capture a memory whose own rhythm is
close to it; a stronger one reaches further. With several memories of different rhythms on one sheet, this would let a
background rhythm **pick out** the ones tuned near it: a way of selecting by rhythm rather than by content. Not tested here.

**It needs an oscillator first.** The first run's failure is part of the finding: a memory that tires too fast for its
cue to relight it just goes dark, and a dark memory answers nothing. What made it an oscillator was enough cue to keep
relighting it and tiring gentle enough to let it stay on a while.

**Set against C253:** C253 found a weak, slow rhythm locked tiring memories and fast rhythms hardly did. This says why,
at least partly: the rhythm that worked (period 60) sat near those memories' own beat.

## What it means (observations for the table)

- **A tiring memory resonates**: its answer to a rhythmic push peaks near its own rhythm and falls away on both sides.
- **The peak follows the tiring rate.** Faster tiring, faster own rhythm, a peak at faster pushes.
- **Near its own rhythm it takes the push's beat**, over a band that widens with the push's strength.
- **The push changes when a memory is on, not how much.**
- **It needs a real oscillator first.** Too much tiring for the cue left nothing to resonate.

## What was given by hand (how much to trust it)

The tiring rates and recovery, the cue (half held, changed after the first run, disclosed), the push's form, strengths
and periods, temperature, 6 trials (one memory each; one trial per rate had a much slower own rhythm, which spreads the
results), one memory at a time.

## Noted, not pursued

Several memories with different rhythms on one sheet under one push: does the push pick out the one tuned to it
(selecting by rhythm)? Two memories pushing each other instead of a background push. Different tiring per memory (it's
the same for all cells here). Whether one-blink-per-two-pushes locking appears at stronger pushes.
