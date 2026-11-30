# C233 · Weak support and timing: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. A check on C221's finding, prompted by C232. Nothing was changed after the run.

**Accepted crutches:** as C221, plus tiring and recovery rates set by hand; the context cell held on by the code.

## Results (share of the time either is whole that is "cat"; 50% = no bias; 100 runs × 600 sweeps)

| Condition | w 0 | 0.1 | 0.25 | 0.5 | 1 |
|---|---|---|---|---|---|
| no tiring, temperature 0.1 | 52% | 48% | 54% | 52% | 51% |
| no tiring, temperature 0.2 | 50% | 49% | 50% | 50% | 52% |
| tiring 0.03, temperature 0.1 | 50% | 51% | 51% | 53% | 55% |
| tiring 0.03, temperature 0.2 | 51% | 52% | 53% | 56% | **60%** |

## What it showed

**C221's finding mostly stands.** Without tiring, weak support for "cat" made no difference at either temperature, at
any strength up to 1. With tiring, it made a small difference that grew with strength (55 to 60% at w = 1), and almost
none for weak support (0.1 and 0.25). The prediction that even a weak push would show was wrong.

**Why this differs from synchronisation (C232), where even a weak link worked.** In both, weak support acts only through
timing: it changes when a cell near its threshold switches. In a rhythm, that small shift in timing **adds up**, cycle
after cycle, until the two rhythms are aligned; once aligned, the link keeps them so. In a contest like this one, the
outcome is decided each time by the race between the middle letters ("a" against "o"), which are called equally by both
assemblies; the support on "cat"'s own cell only changes how long "cat" holds before tiring out. A small shift in a
one-off race doesn't add up into anything.

So the narrower, accurate claim: **support beyond the threshold is invisible to a cell held well above it; near the
threshold it shifts timing; and timing matters where its effects accumulate (rhythms falling into step), but barely in a
single contest.**

## For the taxonomy

No new element. It refines the role of weak support: a timing effect, which needs repetition (a rhythm) to become
decisive. For context (C221), this means a weak context won't tip a contest, but it could steer which of two rhythms a
substrate settles into, over many cycles. That is untested.

## Against the expectations

- No tiring, temperature 0.1: no bias: **right.**
- No tiring, temperature 0.2: a small bias: **wrong** (none).
- Tiring: a clear bias, even at w = 0.1: **wrong in degree.** A small bias, only from w = 0.5.
- The narrowed claim: **right in part.** Timing near the threshold is shifted, but it decides contests only where it
  accumulates.
