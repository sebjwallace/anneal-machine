# C289 · Sequences: findings

Run: `node lab/test-gated.js` first; then `RUN=succession-ordered`, `RUN=succession-shuffled` and `RUN=coactivity-ordered
node run.js` (about 6 minutes each). Deterministic. Design in hypothesis.md, written before the code, including the new
succession rule, the target from arithmetic (0.05), the readings and what would count as "something emerging". Date:
2026-12-02. **Where it sits: in between, leaning exploratory.**

**One check added after the run (disclosed):** the recall readings showed relay running a whole chain within 0 to 2
sweeps of a cue, too fast for rest readings taken every 10 sweeps to show order. `CHECK=1` reruns each arm (deterministic:
its learning and recall output matched the first run line for line) with rest read every sweep and the next activation
counted within 5 sweeps (`out-check-*.txt`). It changed the rest numbers a little and the conclusion not at all.

**Accepted crutches:** see `disclosures.md`.

## In short

**The substrate learned order. With a timing rule (a module that turns on listens to what turned on just before it, and
a route withers when its source turns on and its receiver doesn't follow), routes pointing forward along the sequences
outnumbered routes pointing backward 194 to 11 by the end; with the same things shown in shuffled order they were even (48
and 48). Recall followed the direction: holding the second thing of a sequence brought on the third 38% of the time and the
first never; with the shuffled world, the third 25% and the first 19%. Recall ran very fast (a whole chain within 0 to 2
sweeps) and usually stopped after a step or two. What the timing rule didn't give was ordered replay at rest: left alone,
the substrate woke and wandered as before, but the next thing to wake was almost never the next in a sequence.**

| arm | routes forward / backward / skip / same / unrelated | slots full | recall from B: C on / A on | recall from A: B / C after B / D after C | rest: next activation forward / backward / skip / unrelated |
|---|---|---|---|---|---|
| succession, ordered | **194 / 11** / 20 / 14 / 38 | 0.27 | **38% / 0%** | 31% / 13% / 13% | 3 / 4 / 2 / 31 (check) |
| succession, shuffled | 48 / 48 / 99 / 15 / 72 | 0.28 | 25% / 19% | 13% / 0% / 0% | 2 / 2 / 3 / 40 (check) |
| co-activity, ordered | 142 / 115 / 247 / 144 / 32 | 0.66 | 38% / 25% | 19% / 6% / 13% | 8 / 7 / 23 / 35 (check) |

- **Direction learned early and held.** Under succession in the ordered world, forward routes reached 120 against 4
  backward within 200 episodes and stayed at 179 to 201 against 6 to 11 from 600 episodes on. Unrelated routes fell from
  85 to 38 over the run. Modules lit per episode held near 19 (the 16 shown plus a few) and the share of slots full near
  0.27: self-balancing kept the substrate quiet throughout.
- **Shuffled: within-sequence, no direction.** The same things shown in random order gave routes within sequences in both
  directions equally and many skip routes (99): the rule learned "comes close in time", and in a shuffled world that has
  no direction.
- **Co-activity: dense and nearly symmetric.** C286's rule linked everything in a sequence (skip routes 247, routes within
  a thing 144), filling two-thirds of the slots; forward and backward nearly equal (142, 115).
- **Recall is fast and short.** From the first thing, the second came on 31% of the time (usually within 0 to 2 sweeps),
  the third after the second 13%, the fourth after the third 13%. Chains stopped early, and sometimes skipped (the fourth
  without the third, through a skip route).
- **No ordered replay at rest.** Every arm woke and wandered at rest (41 to 76 activations in 3,000 sweeps), but the next
  thing to wake was the next in a sequence in at most 3 to 8 of 40 to 73 cases, about as often as backward, in every arm,
  with readings every 10 sweeps or every sweep. The longest run of forward steps was one.

## Reading it

**Why direction is learned.** The rule asks two things of time: a module listens to what turned on just before it, and a
route is kept only if its receiver turns on soon after its source does. Shown A then B, B listens to A (A turned on just
before); A doesn't listen to B (B turned on after A). And if A ever listened to B, B turning on wouldn't be followed by A
turning on (A is already lit, latched): the route withers. Order in time becomes direction in the wiring, with nothing
in the substrate pointing one way to begin with.

**Why recall is short.** Each forward link has only a few bundles (about 194 spread over 48 forward links, 4 each), and
recall runs against the brake (offsets about 2.3). The first step clears it a third of the time; each further step
multiplies the chance down. The steps also happen almost at once: relay along a bundle takes a sweep or two, so a chain is
compressed into a few sweeps where the world took six per step.

**Why rest doesn't replay in order.** At rest, the substrate wakes one or two things at a time (C287), but whatever wakes
rarely sets off its successor: its forward links are thin, and a thing woken by noise lights only part of its modules
(waking is counted at 2 of 4 modules lit, while relay from a module needs it fully lit). And C288's idea, that tiredness
would push replay forward, needs the substrate to step from one thing to the next in the first place; here it seldom
steps at all. What lights next at rest is mostly something unrelated, woken by its own lowered threshold.

## What it means (observations for the table)

- **A timing rule learns order**: "listen to what turned on just before you; drop a route whose receiver doesn't follow"
  turns the order things are shown in into one-way routes (194 forward against 11 backward), and recall follows the
  direction.
- **Order, not co-occurrence, is what the timing rule learns**: shuffled, it learns nearness in time with no direction;
  the co-activity rule learns everything in a sequence both ways.
- **Recall plays a sequence compressed and short**: a step or two, in a sweep or two.
- **Learned order didn't show at rest**: waking was too partial, and forward links too thin, for replay to step through
  sequences.

## Noted, not pursued

Stronger forward links (more repetitions, larger bundles, longer runs) and whether rest replay then steps forward; waking
of whole things at rest (a different reading or a different waking); the 8-sweep window and the 6-sweep step mapped
against each other (what counts as "just before"); longer sequences; sequences that share things (A→B→C and D→B→E: does
recall branch?); the succession rule on pairs (it should learn nothing for simultaneous pairs, or both ways).
