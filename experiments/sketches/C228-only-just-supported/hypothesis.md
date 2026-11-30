# C228 · Only just supported: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. Chosen from observation: an
assembly with exactly enough evidence behaved differently from one with plenty, three times (the tie's loser resting and
taking over, C218; each half of a mixture knocked out by noise, C225; everything flickering at the balance point, C216).

## The question

Is being only just supported a property of its own, or simply noise against the margin above the threshold? And what
does it do in the substrate: which assemblies does noise remove first?

## Setup (by hand: accepted crutches)

Six places of 12 symbols; cells at one place exclude each other (5); a cell on with support above 1.5. Ten stored items
as assemblies with their own cells (on with 3 of 6 members, 2.5; calls each, 2). An assembly X under test. Its
**margin** is the number of its members on, less 2.5.

**Part 1, completion blocked.** X's symbol held at k of its places (k = 3, 4, 5, 6); every other place held with a
different symbol, so X can't complete: it stays at margin k − 2.5 (0.5, 1.5, 2.5, 3.5) and, for k < 6, strained.
**Part 2, completion free.** X's symbol held at k places, the rest free, so X can complete.

Temperatures 0.05, 0.1, 0.2, 0.3. 100 runs × 200 sweeps each. Recorded: the share of sweeps X's own cell is on, and how
often it drops out (switches off) per 100 sweeps.

## Expectations

- Part 1: X's cell is off often at margin 0.5 (k = 3), rarely or never at 1.5 and above, at every temperature but the
  highest. The curve is noise against margin: steep, and nothing more.
- Part 2: completing moves X to all six members (margin 3.5), whatever k it started from, so it's robust: **completion
  turns an only-just-supported assembly into a fully supported one**, and strain (blocked completion) is what keeps an
  assembly fragile.
- So "only just supported" is not an element. It is where strained assemblies sit, and it makes noise remove strained
  assemblies first.
