# C238 · Wholes without a cell of their own: design and expectations

Written before any code was run. Date: 2026-12-01. An exploration, as agreed with the owner, who asked to go ahead with
the first of the next ideas and to improve the code and approach where possible. Overlap with earlier experiments is
welcome: a better setup may teach something the old one couldn't.

## Where this comes from

C217's most basic finding, carried into every experiment since, was that **an assembly has to be a whole, with a cell
of its own**. Bonds between pairs of digit cells couldn't hold a sum: on "2+3=?", the middle "9" got one push from the
"2" (through "2+7=9") and one from the "3" (through "6+3=9"), exactly as much as the "4" got from "2+3" itself. Pair
bonds can't tell "2 and 3 together" from "2 with something and 3 with something else".

But that substrate had **one cell per digit per place**. Every sum that used a "2" used the same cell. The owner's
earlier Hopfield work found a fix for exactly this kind of overlap that didn't need a cell per pattern: dimensionality
expansion, turning each shared cell into a small column of cells, so patterns that share a symbol use different cells of
its column and stay apart. His principles also call for sparse distributed representations, which none of C216 to C237
used. So C217's finding may be a property of small, one-cell-per-symbol substrates, not about associative memory.

## The question

With each digit at each place a **column of K cells**, and each sum stored as **a few cells (s) from each of its
columns, bonded pair by pair** (no cell of its own), can the substrate hold sums as wholes? How does that depend on the
number of cells per column? Where does it break as the load (the number of sums held) rises?

And a second question, because the answer to the first changes it: C217 found that a wrong sum **strains the rest of the
substrate even when the page doesn't contradict it** ("2+2=4" and "1+3=4" called part-way on by the wrong "4"). Does a
distributed substrate still feel its own inconsistency that way?

## A new lab substrate (the code improvement, declared)

C216 to C237 each rebuilt a small network in dense one-line code, with rules that varied between experiments and every
cell checking every other. This experiment starts a small **lab substrate** (`lab/`), written to be read, with tests,
copied into each experiment folder that uses it so each stays standalone:

- **cells** with bonds held as lists of partners (sparse), so the substrate can grow to thousands of cells;
- **support kept up to date as cells switch**, not recomputed by scanning every cell (tested against a full recount);
- **one seeded random generator** (mulberry32), in one place;
- **one definition of strain**, as in C216 and C217: a free cell that is **called** (its support from bonds reaches the
  threshold) and **refused** (another digit holds its place).

The dynamics are C216's: a cell comes on with a chance that rises smoothly with its support above the threshold θ, at a
temperature T, cells updated one at a time in a random order each sweep. Two choices are new and declared:

- **Units.** Support is counted in cells. With s cells per column in each sum, θ = 1.5 s: a result cell needs more than
  one operand's worth of support. T is scaled the same way (0.1 s). At K = s = 1 this is exactly C217's setting.
- **Exclusion between digits works by column**: a cell loses β = 3 s for every other digit at its place that has any
  cell on. Cells in the same column don't compete (several sums' cells in one column may be on at once).

## Setup (by hand: accepted crutches)

- **Places:** first, second, result. Digits 0 to 9 at each. Each digit at each place is a column of K cells.
- **Sums:** the 55 one-step sums a + b = c with c at most 9 (C217's set). Each sum is given **s cells, chosen at random,
  from each of its three columns**, and every pair of its 3s cells is bonded (a bond exists or doesn't; a pair shared by
  two sums is still one bond). Random choice of cells is a crutch standing in for forming, declared.
- **The page:** a written digit holds **its whole column** on (every cell of it). The page says "2"; nothing on the page
  says which sum it belongs to.
- K = 1, 2, 4, 8, 16, 32, 64, 128 cells per column, and s = 1, 2, 4, 8 cells per column in each sum (s at most K).
  **K = s = 1 is C217's pair-bond substrate**, the calibration.

## Part A: can it add? (no learning)

For each of the 55 sums, the page "a + b = ?" held, 10 runs of 60 sweeps each. Read over the last 30 sweeps, then at the
end: which digit has cells on at the result place. **Right** (only the right digit), **wrong** (only another digit),
**blurred** (more than one), **nothing**. Also: the share of the right sum's own result cells that are on.

## Part B: strain

With the sum "2+3=5" replaced by "2+3=4" (the miscalibrated substrate) and, as a control, the correct substrate:

1. "2+3=?" on the miscalibrated substrate: where does strain sit, and how much is there? (C217: on the first "1" and the
   second "2", from "1+3=4" and "2+2=4".)
2. "2+3=5" held on the miscalibrated substrate: strain on the result "4"? (C217: yes, 99%.)
3. "2+3=?" on the correct substrate: the noise floor.

Strain is counted in sums' worth (called-and-refused cells divided by s), averaged over the last 30 sweeps, 50 runs.

## Part C: load

Sums modulo B (clock arithmetic: all B × B sums a + b, with the result wrapping round), B = 10, 20, 40, so the number of
sums held goes 100, 400, 1600 and each column is shared by B sums. K = 1, 4, 16, 64, 256 with s = 4 (s = 1 at K = 1).
100 sums sampled, 3 runs each. Modular sums are a declared stand-in for a larger load; ordinary sums would run out.

## Expectations (to be checked, not to steer)

- **Calibration:** at K = s = 1, C217's failure: "2+3=?" answers almost anything, often blurred.
- **Part A:** as K grows with s fixed, the chance that two sums sharing a digit picked the same cell falls (about s/K),
  so a wrong result cell rarely collects support from both operands. I expect right answers to climb from near chance at
  K = 1 to above 90% somewhere around K = 16 to 32 for s = 4. Larger s should need larger K. If so, **a whole doesn't
  need a cell of its own: it needs enough cells per column**, and the assembly cell of C217 was a stand-in for scale.
- **Part B:** the direct contradiction ("2+3=5" held) should strain the "4" at every K, since the "2" and "3" columns
  fully call "2+3=4"'s cells. But the **woven strain** of C217 (on "2+3=?", from "2+2=4" and "1+3=4") should fade as K
  grows, because the "4" cells on belong to "2+3=4" alone and don't call the other sums' cells. If so, the distributed
  substrate holds wholes cleanly **and stops feeling its own inconsistency**: a trade-off, not a free win.
- **Part C:** with more sums per column, more chance sharing; the K needed should rise with B, roughly in proportion. At
  some load every setting floods, as in C222.

## Not tested here (known in advance)

Chaining ("2+3, then +1 = ?") is left out. The "5" that "2+3" brings back is that sum's own cells, not the cells that
"5+1=6" uses, so nothing passes from one sum to the next. That is the other side of the same coin (separation against
reuse) and is the obvious next question if Part A works.
