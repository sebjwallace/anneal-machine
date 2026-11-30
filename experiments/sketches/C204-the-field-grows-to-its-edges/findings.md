# C204 · The field grows to its edges: findings

Run: `node run.js <gutenberg folder> <book> <cues>` for *Buster Brown* and *Alice*; arms `RETURN=1` (discarded pieces may
come back) and `BOTH=1` (a candidate must have an edge on both sides). Deterministic. Read [the hypothesis](hypothesis.md)
first. The two arms were added after the first runs, disclosed below; every output is kept. Date: 2026-11-29.

## Design

A cue lines up every place it occurs in the learnt ledger. From the alignment the field grows a letter at a time, right
and left, while the aligned instances all agree; where they split, each continuation held by at least two instances
grows on (iteration limit 16 letters), and the stretch up to each split is a candidate edge. Keeping: candidates join
what is held, the ledger is read as cheaply as possible (cost as surprise), every held piece that does not pay for
itself is discarded, repeated until nothing more is dropped. Pieces that pay become the next cues, most used first,
starting from the single letters. Reading the unseen tenth: C193/C194's reader at the learnt prices.

## Results on the unseen last tenth

| | *Buster* words whole | cuts at a gap | coverage | clean | *Alice* words whole | cuts at a gap | coverage | clean |
|---|---|---|---|---|---|---|---|---|
| C136 (checkpoint 13) | 43% | 55% | 93% | 30% | 47% | 54% | 93% | 30% |
| C193, one cue | 38% | 51% | 79% | 63% | 31% | 49% | 79% | 57% |
| C195, strength on associations | 45% | 59% | 91% | 47% | 47% | 59% | 92% | 48% |
| C204, one-sided edges (1,000 cues) | 33% | 45% | 68% | 75% | 33% | 45% | 71% | 71% |
| C204, one-sided, discarded may return | 30% | 44% | 67% | 81% | 30% | 44% | 69% | 81% |
| **C204, both edges** (1,000 cues) | **44%** | **59%** | **86%** | 65% | **37%** | **57%** | **87%** | 62% |

Learning time: 7 to 20 seconds (both edges); 2,706 and 4,744 candidates discarded, against 40,000 and 65,000 with
one-sided edges.

## What it showed

**Growing the field until the aligned instances split finds edges, fast.** One-sided, the 26 single-letter cues did
nearly all the work: later cues added nothing (60, 300, 1,000 cues gave identical readings), and settling took seconds.

**One-sided edges are not enough.** Grown to the right only (or left only), a candidate is closed on one side and open on
the other: `thiefthiefthief`, `farmerbrownsboy`, `ertheredsquirrel`. Common short words (`see`, `felt`, `safe`) were left
spelled out. 33% of words whole, 45% of cuts at a gap. Letting discarded pieces come back made no difference (30%, 44%):
the problem was in what was proposed, not in the order of discarding.

**Requiring an edge on both sides brings Buster to parity.** Kept only where the aligned instances fan out both just
before and just after (at least two continuations, each held by two or more instances), the candidates are far fewer
(about a fifteenth) and the readings far better: *Buster* 44% of words whole and 59% of cuts at a word gap, at or above
checkpoint 13 (43%, 55%) and level with C195 (45%, 59%); coverage 86%. *Alice* improves to 37% and 57%, still below
checkpoint 13 and C195 on words whole (47%).

**It is intercomparing, not averaging.** No tallies over the whole ledger decide anything: the edges come from comparing
the aligned instances of each cue directly, and the keeping from the one currency. That is the owner's early method on
a stream with no frame.

## Against the hypothesis

Expected close to C195 or better on cuts at a gap: **held with both edges** (57 to 59%), **failed one-sided** (45%).
Expected fast: **held** (seconds).

## Cautions

- Both arms were added after seeing the first results. Both edges is the owner's two-sided picture of a core made
  explicit; the rule "two continuations, each at least twice" is my choice, declared.
- Pieces are judged by C191's pricing; a better currency might close the *Alice* gap.
- The reader for the unseen tenth is the yardstick's, not checkpoint 13's.

## Afterwards: with spaces (the owner's request, 2026-11-30)

`SPACES=1 BOTH=1`: a space between words is kept as an ordinary character (`_`); the reading is scored on the text
without spaces, each unit with its spaces removed, so a piece crossing a word gap still counts as crossing it.

| | *Buster* words whole | cuts at a gap | coverage | *Alice* words whole | cuts at a gap | coverage |
|---|---|---|---|---|---|---|
| both edges, no spaces | 44% | 59% | 86% | 37% | 57% | 87% |
| both edges, with spaces | 39% | 54% | 84% | 33% | 52% | 85% |

**Spaces made it slightly worse.** Of the pieces held for *Buster*: 35% of uses have no space (`and`, `ed`, `the`), 22%
a space on one side (`_of`, `and_`), 15% on both (`_and_`, `_buster_`), and 28% cross a space, many of them names and
set phrases (`_farmer_brown_s_boy_`, `_little_joe_otter_`, `_he_was`) but also junk (`n_t` from "didn t", `he_wa`,
`_buster_bear_w`). The likely reason: each word now comes in four forms (`the`, `_the`, `the_`, `_the_`), so the
evidence for each form is split four ways and each pays for itself less often, while the space, the commonest
character, has to be explained too. Spaces mark the edges, but this method doesn't need the mark: it finds the edges by
comparison, and the extra character mostly dilutes it.
