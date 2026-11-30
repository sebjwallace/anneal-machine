# C227 · Stickiness: findings

Run: `node run.js` (20 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration, as agreed with the owner.

**The first run was invalid** (kept as `out-before-rng-fix.txt`). Two settings (exclusion 3 and 10) came out identical
line for line, which led to finding that the random generator used in every experiment since C216 (and in earlier
ones) fell into a cycle of about 11 million draws: in JavaScript, seed × 1103515245 exceeds what a number holds
exactly. It was replaced (mulberry32) in C216 to C227, and all of them were re-run (see each one's findings and the
ledger's INC-18). Everything below is from the corrected run. No other change.

**Accepted crutches:** random items; strengths, thresholds, noise and tiring set by hand; the starting state set by the
code.

## Setup in one paragraph

Six places of 12 symbols, cells at one place excluding each other, ten stored items as assemblies with their own cells.
X and Y differ at every place. Evidence: some places held with X's symbol, some with Y's, the rest **free** (if every
place were held there could be no stickiness: the page would decide every letter). For each mix, three starting states
(X on, Y on, nothing on), then 100 sweeps. **History effect**: how often the X-start and Y-start runs end differently.

## Results (baseline: temperature 0.1, exclusion 5, no tiring)

| Evidence (X's places, Y's places) | from X on | from Y on | from nothing | history changes the outcome |
|---|---|---|---|---|
| (3, 1) | X 100% | X 84%, **both 16%** | X 100% | 16% |
| (2, 2) | **X 99%** | **Y 100%** | Y 39%, nothing 32%, X 24% | **99%** |
| (1, 3) | Y 83%, **both 17%** | Y 100% | Y 100% | 17% |
| (1, 1) | **X 100%** | **Y 99%** | nothing 97% | **100%** |
| (0, 0) | **X 100%** | **Y 100%** | nothing 100% | **100%** |

Across all nine mixes, history changed the outcome in 59% of runs.

| Setting | history changes the outcome (average) | mixes where X holds from X and Y from Y |
|---|---|---|
| baseline | 59% | 5 of 9 |
| temperature 0.05 | **78%** | 5 of 9 |
| temperature 0.2 | 19% | 2 of 9 |
| temperature 0.3 | **7%** | 0 of 9 |
| exclusion 3 | 59% | 5 of 9 |
| exclusion 10 | 59% | 5 of 9 |
| tiring 0.03 | 20% | 1 of 9 |

## What it showed

**When the evidence doesn't decide, history does.** With balanced evidence (2 places each, 1 each, or none), whatever
was on before wins, every time: X from X, Y from Y. Started from nothing, the same evidence gives a coin toss or nothing
at all. The same page ends in different places depending on the path: **hysteresis**.

**When the evidence is lopsided, the page wins, but the incumbent doesn't always leave cleanly.** With 3 places against
1, the majority item ends up on whatever was there before. But in about one run in six, the minority incumbent survives
alongside it ("both"): a mixture held by history.

**Noise erases history.** Cold (0.05), it is stickier: a minority incumbent holds on in a mixture almost every time. At
0.2 the history effect falls to 19%; at 0.3 it is nearly gone (7%), and outcomes are decided by the evidence and chance.

**Tiring dissolves stickiness.** The incumbent wears out and lets go; with tiring, history mattered only with no evidence
at all, and many runs ended with nothing on.

**How strongly letters exclude each other doesn't matter (not expected).** Exclusion 3, 5 and 10 gave the same history
effect (59%). Once exclusion beats an assembly's call (2), a letter on at a place blocks rivals completely, and more
exclusion adds nothing: the all-or-none substrate again (C221).

## For the taxonomy

Stickiness is **a compound**: an assembly that is on holds itself up (its cell keeps its letters on, its letters keep its
cell on: completion), and its letters block rivals at their places (competition). What it gives the substrate is
**history in the state**: when evidence is balanced or missing, what was on decides. Noise and tiring both erase that
history, by different routes (noise knocks the incumbent out by chance; tiring wears it out).

It is the counterpart of waking and drift (C218, C226): those move the substrate on; stickiness holds it in place.

## Against the expectations

- Strongly sticky; the incumbent holds unless the page gives the other at least 3 places; then mixed rather than a
  clean switch: **mostly right.** With 3 against 1 the page wins in most runs, and the incumbent survives in a mixture in
  about one in six.
- From nothing, the page decides: **right**; balanced pages give a toss-up or nothing.
- More noise, less sticky: **right.** Tiring much less sticky: **right.**
- Stronger exclusion, more sticky: **wrong.** No effect once exclusion beats the call.
