# C328 · A survey of tables: findings

Run: `CUT=0 node run.js` (46 seconds; deterministic; frames to `/tmp/c328-frames`), then `python3 analyse.py`; `python3 band.py` was added after the run (disclosed). Design in hypothesis.md,
written before the run. Date: 2026-12-03. Backlog B-75. **Where it sits: exploratory.**

## In short

**About one table in five makes a self-limiting body, and no simple statistic of the table predicts which.** Of 60 random tables at bias 0.15: 21 unlimited, 11 self-limiting (18%), 28 collapse.
How strongly the kinds attract **each other** (mean cross-pull) orders the outcomes on average: unlimited about 0, self-limiting 0.13, collapse 0.33. Too little attraction between kinds and the
colony spreads for ever; too much and it packs tight, strains and burns out; bodies sit in between. But the groups overlap heavily: every single statistic, and even the best two-sided band on
cross-pull, does no better than always guessing "not self-limiting" when checked fairly. Self-pull, contrary to my prediction, hardly differs between unlimited and self-limiting tables. It
takes the whole table to make a body. The eleven bodies (59 to 293 particles) are loose, irregular clusters of small clumps: no two alike.

## Numbers

| statistic | unlimited (21) | self-limiting (11) | collapse (28) | best one-sided threshold: correct (always "no": 0.82) |
|---|---|---|---|---|
| mean self-pull | 0.14 | 0.16 | 0.26 | 0.80 |
| **mean cross-pull** | **−0.01** | **0.13** | **0.33** | 0.80 |
| weakest self-pull | −0.49 | −0.48 | −0.36 | 0.83 |
| strongest cross-pull | 0.78 | 0.88 | 0.92 | 0.80 |
| kinds attracting themselves | 2.3 | 2.3 | 2.8 | 0.82 |
| skin kind (repels itself, attracts others) | 48% | 64% | 79% | 0.60 |
| spread of entries | 0.50 | 0.56 | 0.53 | 0.80 |

Added after the run: the best band on cross-pull (0.06 to 0.09) holds 6 of the 11 self-limiting tables and 2 others (88% correct when fitted to all 60), but refitted with each table left out
in turn it judges 49 of 60 correctly (0.82): no better than the baseline. Full: `out-uncut.txt`, `out-analysis.txt`, `out-band.txt`.

## Against the predictions

- **Self-limiting in 15% to 35%**: held (18%).
- **Self-pull orders the outcomes (collapse highest, unlimited lowest, self-limiting between)**: **partly**: collapse highest (0.26), but unlimited and self-limiting nearly equal (0.14, 0.16);
  cross-pull is the statistic that orders all three.
- **A statistic separates self-limiting from the rest by 10 points over chance**: **failed**: the best is 1 point over the baseline.

## What the pictures show

`self-limiting-bodies.png`: all eleven self-limiting bodies at step 4,000. Loose bodies of small single- and mixed-kind clumps, some compact (seed 26), some elongated or branched (seeds 6, 53),
one large and sprawling (seed 12, 293 particles).

## What it means

The trend is the owner's balance again, between kinds this time: bodies sit between a cross-attraction too weak to hold the colony and too strong for its inside to stay unstrained. But a body is
not a property of one number in the table; it comes from the whole pattern of pulls, which is why it can't be read off and has to be found. That is the case for searching over tables, and for
letting the rule itself do the search (C329).
