# C236 · Learning held back by strain: findings

Run: `RULE=plain|gate|dwell30 node run.js > out-<rule>.txt` (about a minute each). Deterministic (mulberry32). Design
and expectations in hypothesis.md, written before any code was run. Date: 2026-11-30. An exploration, as agreed with the
owner. Nothing was changed after the run. The plain rule reproduces C235 exactly.

**Accepted crutches:** as C235; the strain gate is the code reading strain (a part calling a linked partner that is off
while that partner's rival is on) and holding back the forming count.

## Results (50 runs per schedule and rule; then C234's test with forming off)

| Schedule | Rule | correct links (of 2) | wrong links (of 2) | test: swapped | both objects get 10%+ |
|---|---|---|---|---|---|
| 1 separately | all three | 2.00 | 0.00 | 0% | 50 of 50 |
| 2 together only | plain | 1.30 | 1.24 | 50% | 27 |
| | gate | 0.96 | 1.04 | 52% | 24 |
| | longer dwell | 1.04 | 1.18 | 55% | 23 |
| 3 separately, then together | plain | 2.00 | 0.66 | 13% | 46 |
| | **gate** | **2.00** | **0.00** | **1%** | **50** |
| | longer dwell | 2.00 | 0.36 | 6% | 49 |
| 4 together, then separately | plain | 2.00 | 1.16 | 18% | 45 |
| | **gate** | **1.00** | 1.00 | **47%** | 25 |
| | longer dwell | 2.00 | 1.08 | 16% | 46 |

## What it showed

**Holding learning back when strained closes the handover leak completely.** Seen separately first, then together:
with the gate, no wrong links formed at all (against 0.66 plain), and the test showed 1% swapped. At a handover, the
outgoing part still calls its partner, who is being refused, so it is strained, and the wrong pair isn't bound. Requiring
longer co-activity only halved the leak (0.36): **the gate does more than slow learning down.**

**Before anything is learned, there is no strain, so the gate can't help** (together only: still a muddle).

**The surprise: the gate also protects early mistakes.** Seen together first, then separately: with the gate, the
correct links were learned only half the time (1.00 of 2, against 2.00 plain), and the test was as bad as a muddle (47%
swapped). What happens: during the together phase, a wrong link forms (say A1 with B2). Later, object 1 is shown alone:
A1 is on with B1, as it should be, but A1 also calls its wrong partner B2, who is off while B2's rival B1 is on. So A1 is
strained, and the gate stops A1 binding to B1, its true partner. **A wrong link, through strain, blocks the right one
from forming.**

So the gate is a double edge. **Learning held back by strain protects whatever the substrate learned first:** clean,
when the first learning was right; entrenching, when it was wrong.

## For the taxonomy and the theory

No new element: forming, strain and the rhythms together. What it adds:
- strain is a good signal for "don't learn this now": it stops wrong learning in moments of transition, where the
  dynamics are ragged, better than simply waiting longer;
- but a strain-gated learner defends what it already holds, right or wrong. First impressions entrench. Undoing them
  would need something else: wrong links being outcompeted (the owner's nothing-breaks view), or a way to tell a
  strain that comes from the world changing from one that comes from a mistake. Not tested.

This came from the dynamics, not from the theory held beforehand: the expectations predicted the leak closing, and did
not predict the entrenchment.

## Against the expectations

- Together only, the gate can't help: **right.**
- Separately first: fewer wrong links than 0.66: **right**, and it reached zero.
- Longer dwell: fewer wrong links, and if it matched the gate, nothing special: **it didn't match** (0.36 against 0);
  it learned the correct ones fine.
- Possibly the gate does nothing: **wrong.**
- Not predicted: the gate blocks correct learning after an early mistake.
