# C217 · Strain and its cause: hypothesis and design

Written before any code was run. Date: 2026-11-30. Agreed with the owner after C216.

## The questions

1. When the substrate holds one miscalibrated assembly, where does the strain show? Is it at the fault, or downstream
   where the fault meets something else?
2. Is the cause visible, either in the dynamics on one page or by comparing strain across pages?
3. If strain builds into heat and heat forms new structure where it builds (additive only: nothing is broken or
   weakened), what gets formed? A patch over the symptom, or a repair at the cause?

The owner asked that the experiment observe rather than steer. The predictions are kept short and are not used to tune
anything.

## Setup (by hand: accepted crutches)

**Places.** A two-step sum laid out on five places: first number, second number, middle (the first sum's result, and
the second sum's first number), third number, end. A single sum uses the first three places only.

**Cells.** One per digit 0 to 9 at each place (50 cells). Digits at the same place exclude each other (β = 2).

**Assemblies.** One-step sums a + b = c (c at most 9), each placed by hand twice: once over (first, second, middle) and
once over (middle, third, end). Members are bonded to each other (strength 1). **The miscalibration:** "2+3=4" is held
instead of "2+3=5", at both steps. Every other sum is correct. The control substrate has "2+3=5".

**Threshold θ = 1.5.** A cell needs two partners on to come on, so an assembly completes from two of its three members.
(In C216 one partner was enough. With 110 overlapping sums, one partner would switch on every sum that shares a digit.)
Temperature 0.1, one cell at a time, as in C216.

**Strain**, as in C216: a free cell pushed on and off at once (the smaller of the two pushes). Also read per assembly: an
assembly is **called but refused** when two of its members are on and its third is off, blocked by a rival.

## Part A: diagnosis, no learning (200 runs each, 200 sweeps, held pages)

| Page | Substrate | Why |
|---|---|---|
| "2+3=?" | miscalibrated | a fault nothing contradicts |
| "2+3=5" | miscalibrated | the fault meets the truth directly |
| "2+3 then +1 = 6", middle blank | miscalibrated | the fault upstream, the contradiction downstream |
| same | control (correct) | no fault |
| "2+4 then +1 = 6", middle blank | control | a mistake written on the page (the "4"), contradiction downstream |
| "4+1=5", "5+1=6", "1+3 then +1 = 5" | miscalibrated | pages that never use the fault |

Reported for each: where strain sits (which cells, how often), what the middle settles to, which assemblies are called
but refused. Then, across all the pages for the miscalibrated substrate, which assembly is called but refused most.

## Part B: heat forms structure (the patch version)

While a page is held, each free cell's strain is added to its heat every sweep. When a cell's heat reaches 20, it is
released by forming bonds, strength 1, among every cell that is on and connected to the strained cell (the cells
pushing it on and the cell pushing it off). Its heat then goes back to zero. Bonds that already exist are left as they
are; nothing is ever removed. The threshold of 20 is a choice.

Held pages: "2+3=5" for 400 sweeps; "2+3 then +1 = 6" for 400 sweeps (miscalibrated substrate; 200 runs each, each
from a fresh substrate). Recorded: which new bonds formed, read as sums. Afterwards, probes without learning: "2+3=?",
"4+1=?" and "2+3 then +1 = ?", and the held page again (does its strain remain?).

## Predictions (short, not used to tune anything)

On the chained page, the middle is a tie: "2+3" calls for 4, and "?+1=6" calls for 5. Whichever wins, strain should
sit somewhere: at the end if 4 wins, at the middle if 5 wins. If 5 wins, the strain lands on the fault's own output.
Part B's rule binds whatever is on at the strained place. That would form a patch ("4+1=6") when 4 wins and a
repair ("2+3=5") when 5 wins. I don't know the split. I expect additive bonds not to remove strain by themselves,
because the old assembly still calls for its refused completion.
