# C280 · Letting repetition count: findings

Run: `node run.js` (about 35 seconds); `node lab/test-gated.js` first (four tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. Gap G-01 (second test). **Where it sits: in between**
(testing the suspected root of the gap). **Nothing was changed after the run, and no checks were added.**

**Accepted crutches:** C279's world, experience stream and forming rule; the three stops and two reaches; 4 worlds; two cue
sizes; the near/far split and the frequency bins (the 3-to-9 bin holds only 6 near pairs).

## In short

**Letting repetition add structure didn't make frequency count in any clean way. With no stop, structure exploded (40 to
90 times more gates), and what it mostly did was bind more of everything: at short reach, nearby features fused whatever
their history; at the wider reach, pairs seen together often did light each other more than rare pairs, but that was
already so with the stop, and the extra structure raised everything rather than sharpening the difference. Far pairs:
still nothing. It's the learning version of the flood: more structure everywhere, not more where it's earned.**

- **A 100% stop changed almost nothing** against 80% (gates 559 against 455 at reach 4; 298 against 285 at reach 8; every
  reading within a point or two). A cell's gate is rarely between 80% and 100% on at the moment of forming.
- **No stop: a flood of structure.** Gates rose to 41,546 at reach 4 (from 455) and 16,065 at reach 8 (from 285), and
  grew larger (9.3 and 23.2 members, from 5.2 and 13.4).
- **Reach 4, no stop: nearby features fused.** Near pairs never shown together lit each other 99% (30% cue) and 100% (60%
  cue), against 83% to 85% with the stop. Near usual partners against near never-paired: 94% against 90% (with the stop:
  90% against 77%), so the partner advantage **shrank**. Far: 74% against 73%.
- **Reach 8, no stop: frequency showed, but it already did.** With the 60% cue, near pairs shown together 10 or more times
  lit each other 56%, against 24% (never together) and 27% (once or twice); with the stop, 33% against 6% and 8%. The
  absolute gap was about the same (around 30 points); the ratio fell from about 5 to about 2. Near usual partners against
  near never-paired: 52% against 25% (with the stop: 28% against 7%). Far: 0% against 0%.
- **Features still completed** as before (rest from a 60% cue: 100% everywhere; from 30%: 96 to 97% at reach 4, 44 to 45%
  at reach 8); nothing lit outside the features.

## Results (4 worlds; near pairs by times shown together: 24 never, 38 once or twice, 6 three to nine, 24 ten or more)

| reach | stop | gates (size) | cue | rest | near: partners vs never-paired | far | near, by times together: 0 · 1–2 · 3–9 · 10+ |
|---|---|---|---|---|---|---|---|
| 4 | 80% | 455 (5.2) | 30% | 96% | 90% vs 77% | 67% vs 69% | 83% · 74% · 87% · 88% |
| 4 | 80% | | 60% | 100% | 91% vs 77% | 67% vs 69% | 85% · 74% · 86% · 89% |
| 4 | 100% | 559 (5.8) | 60% | 100% | 90% vs 78% | 67% vs 69% | 85% · 75% · 86% · 89% |
| 4 | never | 41,546 (9.3) | 30% | 97% | 94% vs 90% | 74% vs 73% | **99%** · 86% · 90% · 92% |
| 4 | never | | 60% | 100% | 97% vs 91% | 74% vs 73% | **100%** · 86% · 90% · 97% |
| 8 | 80% | 285 (13.4) | 60% | 100% | 28% vs 7% | 0% vs 0% | 6% · 8% · 0% · **33%** |
| 8 | 100% | 298 (13.5) | 60% | 100% | 28% vs 7% | 0% vs 0% | 6% · 8% · 0% · 33% |
| 8 | never | 16,065 (23.2) | 30% | 44% | 22% vs 12% | 0% vs 0% | 10% · 14% · 13% · 22% |
| 8 | never | | 60% | 100% | 52% vs 25% | 0% vs 0% | 24% · 27% · 17% · **56%** |

Every row (including reach 8 at 30% with the stops) in out.txt.

## Reading it

**More structure, but not where it's earned.** Without a stop, every showing adds a gate for every cell on, over whatever
was on: the shown cells of both features, and whatever the showing lit around them through overlap. Usual pairs, shown
more often, gain more gates, but so does everything that happens to be lit beside them. At short reach, nearby features
already overlap and light each other (83% for near pairs never shown together, even with the stop), so the extra structure
mostly cemented that, until nearby features behaved as one. The frequency signal was swamped by the spatial one.

**At the wider reach, frequency was already there.** With the stop, pairs shown together ten or more times lit each other
far more than rarer pairs (33% against 6 to 8%): a single gate binding a pair is formed more reliably, over a better
sample, when the pair is shown more often, before the stop kicks in. Removing the stop added structure to every pair and
raised the floor (never-together near pairs from 6% to 24%) about as much as the top (33% to 56%).

**So the root is subtler than one-shot binding.** Frequency does leave a mark within reach, at moderate reach. What drowns
it is that forming binds everything that's on, and what's on includes everything nearby and everything overlapping, not
only what was shown together. More forming amplifies all of it. And far pairs stay unreachable whatever the stop.

**The next chapter, as predicted: learning may need a balance of its own.** Activity, left alone, floods or dies; today a
self-balancing rule kept it in the band. Structure, left to grow with every showing, floods with binding. Something that
keeps structure growing where it's earned and not everywhere (forming that's regulated the way activity now is, or forming
that only binds what was shown, or that compares how often against how often by chance) is the obvious frontier.

## What it means (observations for the table)

- **Removing forming's stop floods the substrate with structure** (40 to 90 times more gates) and fuses nearby features,
  whatever their history.
- **Frequency leaves a mark at moderate reach even with the stop** (often-shown near pairs lit about five times more than
  rare ones); more forming raises everything rather than sharpening it.
- **Far-apart co-occurrence stays unlearned at any stop.**
- **Structure, like activity, needs a balance**: growing where it's earned, not everywhere.

## What was given by hand (how much to trust it)

C279's world (where near features overlap and light each other through shared space), the stop's three settings, two
reaches, 4 worlds, the frequency bins (the 3-to-9 bin is small), two cue sizes.

## Noted, not pursued (backlog F-03)

Forming regulated by its own balance (a cell forming more when its gates rarely open and less when they often do, as
activity's self-balancing does); forming that binds only the shown cells, not what the showing lit; forming that compares
co-occurrence against chance; a world whose features don't overlap, so the spatial signal doesn't swamp frequency.
