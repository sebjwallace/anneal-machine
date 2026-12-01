# C242 · Stickiness at scale: findings

Run: `node run.js` (about three minutes); `node lab/test.js` first, eight tests. Deterministic. Design and expectations
in hypothesis.md, written before any code was run. Date: 2026-12-01. **Nothing was changed after the run.**

**Accepted crutches:** items formed by C239's rule, random apart from X and Y differing everywhere; the starting state
set by the code (the incumbent's cells switched on); θ, T and exclusion by hand; the end read at the free places, with
"present" meaning at least half an item's cells there are on. The substrate has no tiring yet, so C227's tiring arm
isn't repeated.

## In short

- **History still decides when the evidence doesn't, and it is much stronger than C227 found.** An incumbent held
  against evidence of three places to one, every time, where in C227 the page won. History changed the outcome in 78%
  of runs at the baseline temperature (C227: 59%).
- **The page wins only when the incumbent has no place on it at all** (four places to none), as the worked numbers
  partly missed: with only its own free cells holding each other up, the incumbent sits just over the threshold and
  falls.
- **Noise erases history far less.** At the warmest setting, history still changed 58% of outcomes (C227: 7%). But that
  warmth also lit whole items from nothing, with nothing on the page.
- **Exclusion now matters** (C227: it didn't). Weaker exclusion lets lopsided evidence win; it is the setting that moves
  the substrate between stubborn and resilient.

## Results (50 paired runs per composition, start and setting)

Baseline (temperature 0.1 s, exclusion 3 per rival cell):

| Evidence (X's places, Y's places) | from X | from Y | from nothing | history changes the outcome |
|---|---|---|---|---|
| (4, 0) | X 100% | **X 98%** | X 100% | 2% |
| (3, 1) | X 100% | **Y 100%** | X 94% | **100%** |
| (2, 2) | X 100% | Y 100% | X 44%, Y 32%, split 20% | 100% |
| (1, 3) | **X 100%** | Y 100% | Y 98% | **100%** |
| (0, 4) | **Y 100%** | Y 100% | Y 100% | 0% |
| (2, 0) | X 100% | Y 98% | X 96% | 100% |
| (1, 1) | X 100% | Y 100% | X 36%, Y 36%, other 28% | 100% |
| (0, 2) | X 100% | Y 100% | Y 98% | 100% |
| (0, 0) | X 100% | Y 100% | nothing 100% | 100% |

("Split": X holds one free place and Y the other. "Other": another stored item holds a free place.)

| Setting | history changes the outcome (average) | compositions where X holds from X and Y from Y |
|---|---|---|
| temperature 0.05 | 78% | 7 of 9 |
| **baseline (0.1)** | **78%** | 7 of 9 |
| temperature 0.2 | 76% | 7 of 9 |
| temperature 0.3 | 58% | 5 of 9 |
| exclusion 1.5 per cell | **56%** | 5 of 9 |
| exclusion 6 per cell | 78% | 7 of 9 |

C227 for comparison: 59% at baseline, 7% at the warmest, 5 of 9 compositions, and exclusion made no difference.

## Stickier, against the page

**Balanced evidence: history decides, as before.** With (2, 2), (1, 1) or (0, 0), the incumbent held 100% of the time
from either side.

**Lopsided evidence: the incumbent held against the page**, as worked out in the hypothesis. At (3, 1) started from Y,
Y held in every run. Y's cells at the free places have support from its one held place and from each other (11 against
θ = 6), and its four cells at each free place exclude X's by 12, more than X's extra support from its three held places
can overcome. C227's assembly cell couldn't do this: there, three places against one won.

**No support from the page at all: the page wins.** I worked out that the incumbent would hold even at (4, 0). It didn't:
X took over 98% of the time. With no held place of its own, Y's free cells have support only from each other, 7 against
θ = 6, just over the threshold. Noise knocks one off now and then, the rest drop below threshold, and Y collapses. So
the line on this substrate is simple: **an incumbent holds as long as the page gives it something; the page wins when it
gives it nothing.**

## Noise erases less, and lights things from nothing

At 0.2 the history effect barely moved (76%). At 0.3 the lopsided cases broke (history changed only 10% of outcomes at
(3, 1) and (1, 3)), but balanced evidence was still decided by history every time. An incumbent here is many cells
holding each other up, so noise must knock several out at once to dislodge it; in C227 a single assembly cell had to
fail.

The same warmth does something C227 didn't show: **with nothing on the page and nothing on at the start, whole stored
items came on by themselves** (90% of runs at 0.2, 100% at 0.3, against none at 0.1). That is C241's finding again: at
scale, a temperature that looks mild gives noise many chances, and gaps fill. It also shows in the "other" endings from
nothing at (1, 1) (26 to 38%).

## Exclusion sets stubborn or resilient

With exclusion halved (1.5 per rival cell), lopsided evidence won from either start: (3, 1) and (1, 3) went to the page
100% of the time, while balanced evidence was still decided by history. That is close to C227's pattern, and to what
the owner called resilience: holding on when the evidence is unclear, giving way when it is clear. At 3 and 6 per cell,
the substrate is stubborn: it holds against clear evidence too. In C227, exclusion didn't matter, probably because one assembly
cell, not a place full of cells, decided the outcome (not checked).

## What it means

- **CLM-87 stands and needs a qualification.** History in the state is real and stronger on the larger substrate. How
  stubborn it is depends on how strongly the incumbent's cells exclude rivals; with the exclusion used in C238 to C241,
  it resists evidence of three to one.
- **Pushback:** a substrate that resists clear evidence is a risk for learning. It is the same shape as C236's
  entrenchment (first impressions protected), now in the activity itself, not only in learning. Whether stubbornness or
  resilience is wanted is a design choice, and on this substrate it is set by exclusion.
- **Noise at scale** turns up again: what C241 found for false recall shows here as items lighting from nothing.
  Temperature against size is becoming the main condition to understand.

## What was given by hand (how much to trust it)

The incumbent's start (switched on by the code), the forming rule, the woken and present rules, θ, T and exclusion, and
whole-column evidence. Ten items per run, so few rivals; a fuller memory might wear incumbents down differently.

## Open

- Exclusion between 1.5 and 3: where stubborn turns into resilient.
- Tiring on this substrate (C218), which dissolved stickiness in C227.
- Temperature against size, now seen in two experiments.
