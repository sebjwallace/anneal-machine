# C235 · Learning while rhythms run: findings

Run: `node run.js` (about a minute). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before
any code was run. Date: 2026-11-30. The owner's question. Nothing was changed after the run (a redundant condition was
removed from the code; the output is identical).

**Accepted crutches:** strengths, rates and noise by hand; competition between same-kind parts given (the structure of
kinds); the forming rule's 10-sweep dwell is a choice; what is shown, and when, is the code's.

## Results (50 runs; each phase 1,000 sweeps; then C234's test with forming off)

| Schedule | correct links formed (of 2) | wrong links formed (of 2) | test: object 1 clean · object 2 clean · swapped · all on | both objects get 10%+ |
|---|---|---|---|---|
| 1 separately | **2.00** | **0.00** | 51% · 48% · **0%** · 0% | 50 of 50 |
| 2 together only | 1.30 | 1.24 | 24% · 25% · **50%** · 1% | 27 of 50 |
| 3 separately first, then together | 2.00 | **0.66** | 42% · 43% · **13%** · 1% | 46 of 50 |
| 4 together first, then separately | 2.00 | 1.16 | 41% · 38% · 18% · 2% | 45 of 50 |

## What it showed

**The binding can be learned, from objects seen one at a time.** Shown separately, forming linked each object's parts
and nothing else, every time, and the learned links then did everything C234's hand-placed links did: the two objects
took turns, with no wrong pairings.

**Seen only together, there is nothing to learn from, and the substrate learns a muddle.** With both objects present
throughout, the shape and colour rhythms ran independently, so right and wrong pairs were on together equally often, and
right and wrong links formed equally (1.30 and 1.24). With links that are never removed, the result was a binding that
pairs at random (50% swapped). That is the honest answer to an ambiguous experience: nothing showed which parts belonged
together.

**Order matters, but less than expected, and the learned binding protects itself only partly.** Predicted: once the
correct links are learned, the timing they create would keep wrong pairs apart, so no wrong links would form when both
objects are then seen together. It halved them (0.66 against 1.24) but didn't stop them; the test showed 13% swapped.
Seen together first, wrong links formed early and stayed (1.16; 18% swapped).

**Where the leak is: the handover moments.** When one object tires and the other takes over, its two parts don't switch
at exactly the same moment. For a while, a part of the outgoing object is on with a part of the incoming one. If that
lasts long enough (here 10 sweeps), forming binds them. So **wrong learning happens at the switching moments**, the same
moments C230 found to be ragged.

## For the taxonomy and the theory

No new element: forming (C219) running while rhythms (C230), synchrony (C232) and turn-taking (C218) go on. What it adds:
- learning and timing feed each other: what is learned shapes the timing, and the timing shapes what is learned next;
- the order of experience matters: one thing at a time teaches cleanly; all at once teaches a muddle;
- **the handover is where the dynamics are weakest and learning goes wrong.** Learning that ignored switching moments,
  or needed longer co-activity, would leak less, at the cost of learning more slowly. Not tested.

## Against the expectations

- Separately: only correct links; test works: **right.**
- Together only: both kinds of link; binding ruined: **right.**
- Separately first: no wrong links form: **wrong in degree.** Halved, not stopped; the leak is at the handovers.
- Together first: wrong links stay: **right.**
