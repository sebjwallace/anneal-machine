# C226 · Waking: findings

Run: `node run.js` (5 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration, as agreed with the owner.

**Disclosed change after the first run** (kept as `out-first-run.txt`). The spread measure first counted every assembly
whose cell was ever on, which included brief flickers of noise (an assembly with two members on flickers on now and then)
and so overstated spread even where nothing could spread. It now counts an assembly as woken only if its cell was on for
at least 10 sweeps in all. Measure 1 and the end states were unchanged.

**Accepted crutches:** random items; strengths, thresholds and noise set by hand; the cue given or held by the code.

## Setup in one paragraph

C222's substrate: six places of A symbols, cells at one place excluding each other; M stored items, each an assembly with
its own cell (on with 3 of its 6 members; calls each). Swept A = 6, 12, 24 by M = 20, 80, 320. The **waking count** is
how many other items, on average, share at least 3 places with an item (the number it could wake directly). Two
measures over 100 trials per setting: who comes on while a whole item is held; and, with the item given for one sweep
then let go for 150 sweeps, how many assemblies stay on for 10 or more sweeps, how many of those share fewer than 3
places with the first item (woken through a chain), and what is on at the end.

## Results

| A | M | waking count | woken while held, by places shared (0 / 1 / 2 / 3+) | let go: assemblies woken (share of memory) | of them through a chain | at the end |
|---|---|---|---|---|---|---|
| 24 | 20 | 0.00 | 0 / 0 / 0 / – | 1.0 (5%) | 0.0 | first item 95% |
| 24 | 80 | 0.07 | 0 / 0 / 1% / 100% | 1.1 (1%) | 0.1 | first item 85%, mixture 13% |
| 12 | 20 | 0.40 | 0 / 0 / 1% / 100% | 1.6 (8%) | 0.1 | first item 60%, mixture 27% |
| 24 | 320 | 0.56 | 0 / 0 / 0 / 100% | 1.7 (1%) | 0.3 | first item 52%, mixture 34% |
| 12 | 80 | 0.90 | 0 / 0 / 1% / 100% | 2.5 (3%) | 0.4 | **mixture 59%**, first item 20% |
| 6 | 20 | 1.40 | 0 / 0 / 1% / 99% | 3.0 (15%) | 0.5 | mixture 42%, first item 31% |
| 12 | 320 | 2.94 | 0 / 0 / 1% / 99% | 4.7 (1%) | 0.7 | first item with others on 62%, mixture 36% |
| 6 | 80 | 4.85 | 0 / 1% / 4% / 99% | 9.0 (11%) | 3.0 | first item with others on 70%, mixture 28% |
| 6 | 320 | 19.51 | **100% / 100% / 100% / 100%** | **320 (100%)** | 300 | first item with all others on |

## What it showed

**Waking is completion through overlap, with a sharp threshold.** While an item is held, every other item sharing 3 or
more of its places comes on (99 to 100%), and almost none sharing 2 or fewer do (0 to 4%, the few from noise). Nothing
graded happens below the threshold, as C221 found: support under the threshold is invisible. So waking is not a new
element. It is completion, reaching every assembly that overlaps enough.

**Waking mostly stops after one step: strain holds it back (not expected).** Predicted: chain reactions with a tipping
point at a waking count of about 1. Wrong. Up to a waking count of nearly 5, waking reaches about the direct
neighbours and little further: chains add 0 to 3 assemblies. The reason is visible in how it works. A woken neighbour has
three of its members on, and calls for its other three at places the first item already holds. There it is refused:
strained. Because it can't complete, its own other members never come on, and it can't wake anything further. **Strain
is a brake on spreading.**

**But there is a flood further up.** At a waking count of about 20 (dense, heavily loaded), everything wakes: all 320
assemblies, even those sharing nothing with the first item, through chains. Between about 5 and 20 there is a tipping
point, much higher than 1, where the brake gives way: so many neighbours call at each place that refusals are overcome
(C222's flood, now reached by spreading).

**Waking wears away what woke it.** Let go, the first item often doesn't survive intact. At moderate settings it ends as
a mixture in 27 to 59% of runs: woken neighbours took some of its places once nothing held them. Waking at low load
leaves the first item alone (95%); at higher load, the item stays whole with its neighbours on beside it, strained (62
to 70%). Holding something in mind is eroded by what it wakes, as C218 saw as drift and C225 as mixing.

## For the taxonomy

Waking is **not an element**: it is completion reaching every assembly that overlaps enough, with the same sharp
threshold. What it adds:
- **strain contains spreading**: woken neighbours are refused where the first item holds, so they can't complete and
  can't pass waking on. A second constructive job for strain, after separation (C223, C224);
- **a much higher tipping point into the flood**, where the brake fails;
- **erosion**: waking is how a held memory drifts or mixes once nothing holds it.

## Against the expectations

- A sharp threshold at 3 shared places, nothing below: **right.**
- A chain-reaction tipping point at a waking count of about 1: **wrong.** Spread stays near one step up to about 5;
  the flood comes somewhere between 5 and 20.
- Woken assemblies strained beside the held item; let go, the item may lose places and drift: **right.**

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points; every conclusion above stands.
