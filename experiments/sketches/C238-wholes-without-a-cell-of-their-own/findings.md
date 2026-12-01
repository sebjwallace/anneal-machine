# C238 · Wholes without a cell of their own: findings

Run: `node run.js` (about three minutes; `node lab/test.js` first, seven tests). Deterministic. Design and expectations
in hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration, as agreed with the owner.

## In short

C217's rule, **"an assembly has to be a whole, with a cell of its own"**, was a property of small substrates. With each
digit at each place a column of many cells, and each sum stored as a few cells from each of its columns joined by plain
pair bonds, the substrate adds: 98% right with 128 cells per column, against 22% for C217's one-cell-per-digit
substrate run the same way. Every wrong answer has one cause, worked out and checked: **stray cells**, result cells that
by chance belong both to a sum "2 + something" and to a sum "something + 3", which the page alone already calls. How
many there are follows from simple counting, and it predicts the right-answer rate under the designed exclusion to within 6 points everywhere.

The price is twofold. First, **cells**: about 20 cells per sum stored for 95% right, where the assembly-cell version
needs about one. Second, a **trade-off with strain**: C217 found that a wrong sum strains the rest of the substrate
("2+2=4" and "1+3=4" called part-way on by the wrong "4"). That woven strain is carried here by the same chance sharing
that causes wrong answers, so it **fades as the substrate gets cleaner**: a substrate that holds wholes reliably barely
feels a wrong sum's clash with its neighbours. A direct contradiction on the page is felt at every size.

So the answer to the owner's hunch about scale is yes, with a sharper shape: scale didn't just show the old dynamics
bigger, it **removed an element** (the cell of its own) and showed a cost that was hidden.

## Changes after the first run (all disclosed; first-run outputs kept as `out-first-run-A|B|C.txt`)

1. **Exclusion by cell, added as a second arm.** As designed, a cell lost 3 s for every other digit at its place with
   any cell on (`byColumn`). The first run showed that this makes the result a first-come race: one stray cell locks out
   the right digit as surely as a whole sum would. A second arm was added in which a cell loses 3 for every rival
   **cell** on (`byCell`): a whole sum's s cells still weigh 3 s, but one stray weighs 3. All tables show both, the
   designed one first.
2. **The stray-cell count and the race it predicts** were added to Part A, to check the explanation of the wrong answers
   rather than just state it.
3. **Part B averaged over 10 substrates × 5 runs** instead of 50 runs on one substrate. One substrate's random draw of
   cells decided too much (for example, whether a stray "4" happened to exist).
4. **Part B reads other sums' result cells.** A first version of this reading (other sums with every cell on) could
   never fire, because a sum that disagrees with the page has its page cells refused. It now reads the share of each
   other sum's own result cells that are on. On page 2 the result is written, so every cell of that digit is held and
   this reading means nothing there (it shows 1.00 for every sum ending in 5).
5. **A check with holds ten times longer** (600 sweeps, `out-B-600-sweeps.txt`), to see whether the fading strain in
   Part B was only a matter of time.

**Accepted crutches:** which cells each sum uses is chosen at random by the code (standing in for forming, which isn't
tested here); the page holds a digit's whole column; strengths, thresholds, temperature and exclusion set by hand (in
units of s, so K = s = 1 is C217's setting); clock sums in Part C as a stand-in for a larger load.

## The new lab substrate

`lab/` holds a small substrate written to be read, with tests (`lab/test.js`): cells, columns and places; bonds as
lists of partners; support and column counts kept up to date as cells switch, checked against a full recount through
thousands of random switches; one seeded generator (mulberry32, with a check that it doesn't fall into a short cycle,
INC-18); one definition of strain. It ran 30,720 cells and about 100,000 bonds without trouble. It is meant to be copied
into later experiment folders, so each stays standalone. `arithmetic.js` lays sums on it.

## Calibration: C217 again

At K = s = 1 (one cell per digit per place, pair bonds), the new code gives C217's result: "2+3=?" answers 8, 9, 4, 3,
6 or 7 about as often as 5; 22% right over all 55 sums. Strain sits everywhere (about 16 sums' worth on every page,
right or wrong), as in C217's first, flooded run.

## Part A: can it add? (660 questions per setting)

Share answered right. "Race" is what a first-come race between the s right cells and the stray cells would give.

| K (cells per column) | s = 1 | s = 2 | s = 4 | s = 8 |
|---|---|---|---|---|
| 1 | 22% | | | |
| 4 | 65% | 43% | 26% | |
| 16 | 90% | 74% | 50% · by cell 65% | 41% · by cell 53% |
| 32 | 93% | 86% | 71% · by cell 88% | 55% · by cell 76% |
| 64 | 95% | 93% | 82% · by cell 95% | 67% · by cell 92% |
| 128 | 100% | 97% | 91% · by cell 98% | 82% · by cell 98% |

(Where only one number is shown, the two arms agree within 4 points. Full tables in `out.txt`.)

**The cell of its own isn't needed.** With enough cells per column, pair bonds alone hold "2 and 3 together": the
result cells that collect support from both the "2" and the "3" are the right sum's, and when the answer is right, the
whole of the right sum comes on (own result cells on = right share, in every row). Wrong answers were a single wrong
digit: never a blur, and nothing at all in at most 1% of questions.

**Why it fails when it fails: stray cells.** With the page holding the whole "2" column and the whole "3" column, a
cell in the "7" column at the result is called if it happens to belong both to "2+5=7" and to "4+3=7". Each sum picks s
of the K cells, so a given cell is in both with chance (s/K)², and the column has K cells: about s²/K strays per wrong
digit, times the number of wrong digits that have such a pair of sums. The measured counts match (for example 4.3 at
K = 16, s = 4, and 0.6 at K = 128). Under exclusion by column, the first cell on wins its place, so the right answer
should come s / (s + strays) of the time. It does, within 6 points in every one of the 26 settings (for example 54%
predicted, 50% seen; 81% predicted, 82% seen). The wrong answers are fully explained by chance sharing.

**Bigger wholes are worse under the designed exclusion, better under exclusion by cell.** Strays grow with s² while the
right sum grows with s, so at a fixed K more cells per sum means more wrong answers. Weighing rivals by their cells
reverses this once strays are few: a whole sum (s cells supporting each other) outweighs a lone stray, so s = 8 reaches
98% at K = 128 where the race allows 81%. Below about K = 16, strays outnumber the right cells and neither rule helps.

## Part C: load

Clock sums (every a + b, wrapping round at B), so each column is shared by B sums. Share right:

| B (sums held) | K = 16 | K = 64 | K = 256 | cells at K = 256 |
|---|---|---|---|---|
| 10 (100) | 31% · by cell 47% | 67% · by cell 92% | 94% · by cell 99% | 7,680 |
| 20 (400) | 17% · by cell 32% | 45% · by cell 82% | 85% · by cell 98% | 15,360 |
| 40 (1,600) | 7% · by cell 18% | 34% · by cell 67% | 63% · by cell 95% | 30,720 |

Under exclusion by column, the right share follows K / (K + (B − 1) s) closely (for example 64% predicted, 67% seen at
B = 10, K = 64; 62% and 63% at B = 40, K = 256): the cells needed per column grow in step with the number of sums each
column is shared by. Under exclusion by cell, the same reliability needs about a quarter of the cells. Either way, the
total grows with the number of sums stored: around 20 cells per sum for 95% right by cell (7,680 cells for 100 sums at
99%; 30,720 for 1,600 sums at 95%). Nothing flooded at these loads: wrong answers rose smoothly, with no sudden switch
like C222's.

## Part B: strain (exclusion by cell shown; by column is the same story with more wrong answers)

| Page | substrate | K = 16 | K = 64 | K = 128 |
|---|---|---|---|---|
| 1 "2+3=?" | with "2+3=4" | 4.29; first "1" 0.82, second "2" 0.84 | 1.33; first "1" 0.47, second "2" 0.42 | 0.56; first "1" 0.14, second "2" 0.20 |
| 2 "2+3=5" held | with "2+3=4" | 5.05; result "4" 1.10 | 1.87; result "4" 1.08 | 1.50; result "4" 1.00 |
| 3 "2+3=?" | correct | 3.70 (noise and strays) | 0.82 | 0.27 |
| 4 "4+1=?" | with "2+3=4" | 2.78 | 0.86 | 0.26 |

Total strain in sums' worth, then where it sits. The miscalibrated substrate answers 4 (88%, 96%, 98%), as it should:
it holds "2+3=4".

**A direct contradiction is felt at every size.** With "2+3=5" on the page, the "2" and "3" columns fully call
"2+3=4"'s result cells, and the written "5" refuses them: one sum's worth of strain on the result "4", at every K.

**The woven strain is C217's, and it fades with size.** On "2+3=?", the wrong sum strains the first "1" and the second
"2", exactly where C217 found it. The reading of other sums shows why: "1+3=4" and "2+2=4" have their result cells partly
on (0.81 and 0.85 at K = 16). Those cells are in the active "4" column, where nothing competes, and they get support
from the held "3" (or "2") plus any cells they happen to share with "2+3=4". Partly on, they call their own first
operand ("1") or second ("2"), which the page refuses. A correct result never does this: in arithmetic, fixing the
result and one operand fixes the other, so no other sum ending in "5" shares an operand with "2+3". **Woven strain is a
genuine sign of a wrong sum.**

But here it travels through chance sharing, the same thing that causes wrong answers. As K grows, "1+3=4"'s result
cells come on less (0.81, 0.43, 0.14) and the strain on the first "1" fades with them (0.82, 0.47, 0.14). Holding the
page ten times longer changes nothing (0.13 and 0.19 at K = 128, 600 sweeps), so this is size, not time.

**The trade-off:** in this substrate, the cleaner the wholes, the less the substrate feels its own inconsistency. At
K = 128 a wrong sum asked about directly costs barely twice the strain of a right one (0.56 against 0.27).

## What it means

- **C217's CLM-71 needs narrowing.** An assembly needs **cells of its own**, not a cell of its own: cells in ordinary
  digit columns that belong mostly to it. In a large enough column, chance gives each sum such cells. The assembly cell
  of C216 to C237 was a small-scale stand-in for this.
- **Honest caution:** at s = 1 with large K, each sum has in effect its own cell at each place. That is close to the
  assembly cell, spread over the places instead of sitting beside them, and close to the context cells the owner found
  brittle for sequences in older work. This experiment used them for wholes, not sequences, and saw no brittleness, but
  the resemblance is real.
- **Competition counted by cells did better than by columns** in every setting where strays were few. That fits the
  owner's principle of more structure outcompeting less, and makes it more than a preference.
- **Strain's jobs, from C216 to C237, assumed a small substrate.** One of them, feeling a wrong sum through the sums
  around it, depends on chance sharing. At scale the substrate would need another way to feel it, or to accept that it
  only feels contradictions it meets.

## What was given by hand (how much to trust it)

Which cells each sum uses (random, not formed); every sum stored, correct except where stated; the page holding whole
columns; θ, T and β set by hand in units of s; the exclusion by cell arm added after the first run; clock sums. The
counting argument for strays is approximate (it ignores sums that share more than one cell) and was checked against
the measured counts, not assumed.

## Open, and the obvious next steps

- **Forming instead of random choice.** If strain-gated forming (C219, C223) picks each new sum's cells, it may steer
  away from cells already used and keep strays far below chance: the same reliability for far fewer cells. This is the
  most direct follow-up.
- **Passing a result on** ("2+3, then +1 = ?"): the "5" that "2+3" brings back is that sum's own cells, not the cells
  "5+1=6" uses. Separation against reuse, left out on purpose.
- **Feeling inconsistency at scale** without relying on chance sharing.
- The page carries no context: it holds whole columns. A page that brought its own context would change the race.
