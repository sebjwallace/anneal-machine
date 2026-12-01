# C258 · A switch between learning and recall: findings

Run: `node run.js` (about 15 seconds); `node lab/test-gated.js` first (five tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration of the last of the three brain
mechanisms the owner chose: one global dial that turns completion down while learning. **Nothing was changed after the
run.**

**Calibration passed:** with the dial at 1, every number matches C252's no-cap rows exactly (same world, same stream, same
draws).

**Accepted crutches:** as C252 (the world, the forming rule and its 80% "explained" check, t, temperature); the dial's
values, and when it is turned down (during each showing) and up (forming's check and every test), set by hand.

## In short

- **With completion turned down while learning, the sheet kept learning.** Where C252's large-radius sheet stopped after
  about 240 gates, it went on forming (about 1,050 gates after 50 experiences, 4,700 to 5,200 after 300), and a feature
  then came back from 30% of itself: **93 to 100%**, against 38 to 42% with the dial at 1.
- **At the small radius it learned everything near everything.** At r = 4 the sheet formed five to six times as many
  gates, and cueing one feature then lit almost every feature in the world (91 to 98% of usual partners and of other
  features alike, against 29 to 51% with the dial at 1): the chains of neighbouring features of C252 filled in completely.
- **Half-way made no difference from fully off.** A dial of 0.5 and a dial of 0 gave nearly the same results: with gates
  needing half their members, halving what they count leaves almost nothing able to complete during a showing.
- **Association still followed position, not co-occurrence**: usual partners came on no more than other features at r = 4
  (both over 90%), and not at all at r = 8, where the usual pairs sit out of reach.
- **The price: forming never stopped.** With nothing completed during a showing, a new 60% sample rarely matches 80% of
  an old gate, so nearly every showing formed new gates, and the count rose steadily to the end of the run.

## Results

| r | dial while learning | after | gates | feature from 30%: rest · usual partners · others |
|---|---|---|---|---|
| 4 | 1 (C252) | 50 / 300 | 258 / 454 | 87% · 4% · 4% / 96% · 33% · 51% |
| 4 | 0.5 | 50 / 300 | 734 / 2,289 | 94% · 54% · 43% / **100% · 93% · 96%** |
| 4 | 0 | 50 / 300 | 874 / 2,924 | 94% · 64% · 54% / **100% · 98% · 98%** |
| 8 | 1 (C252) | 50 / 300 | 238 / **241** | 38% · 0% · 0% / **42%** · 0% · 0% |
| 8 | 0.5 | 50 / 300 | 1,049 / 4,671 | 93% · 0% · 0% / **100%** · 0% · 0% |
| 8 | 0 | 50 / 300 | 1,085 / 5,196 | 93% · 0% · 0% / **100%** · 0% · 0% |

Cells with gates: 230 to 240 in every row, all inside features. The pair-with-tiring readings and the 150 snapshot are
in `out.txt`; with tiring, a usual pair at r = 8, dial 0, matched a little more than an unpaired one (0.48 against 0.22
at their best lag), from six pairs, too few to read anything into.

## Reading it

**Turning completion down while learning took the substrate's own knowledge out of what it laid down.** With completion
on, each showing was filled out by what the sheet already held, so it looked already known and nothing new formed:
the sheet kept one early sample of each feature. With completion off, each showing was only what was shown, a fresh 60%
sample, bound as it was. Over many showings, many overlapping samples of each feature built up, and together they let
the feature come back from 30%.

**What it learned was everything that was near.** The dial changed how much was learned, not what kind of thing was
learned. At r = 4, features near each other were shown together often enough (usual or random pairs) to be bound, and
with far more binding, the chains of neighbours C252 saw filled in until one feature lit nearly the whole world. At
r = 8 the features of this world were too far apart to link at all, so features were learned well and stayed separate.

**Nothing told it when to stop.** The "explained" check that stopped C252's sheet works by what is on during a showing.
With completion off, what is on is a fresh partial sample, rarely 80% of an old gate, so the sheet kept forming for as
long as the stream went on.

## What it means (observations for the table)

- **A switch that turns completion down while learning lets a substrate keep learning** what completion would have
  covered over, and features learned that way come back from much less of themselves.
- **It learns more of everything, near things included**: on a small radius, more binding of neighbours meant cueing one
  thing lit almost everything.
- **It doesn't make co-occurrence count**: what is bound still depends on reach.
- **It removes the natural stop**: without completion during learning, nothing ever looks already known, and storage
  grows with the stream.

## What was given by hand (how much to trust it)

As C252; the dial's settings and timing (down for the whole of each showing, up for everything else); one world and one
stream.

## Noted, not pursued

A dial that is down only for part of each showing (learn first, then complete); a stop for forming that doesn't depend on
completion; the dial with a cap or with inhibition (C255), which might keep the r = 4 sheet from binding everything to
everything; a world where usual pairs are within reach.
