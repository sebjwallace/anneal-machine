# C241 · Sparsity and load at scale: design and expectations

Written before any code was run. Date: 2026-12-01. The third re-check of the foundations on the larger substrate,
agreed with the owner after C240.

## Where this comes from

**C222** (one cell per symbol per place, an assembly cell per item) found three regimes as symbols per place (A) fell and
stored items (M) rose: clean, crowded, and flooded, with a sudden change into the flood. In the flood (A = 3, M = 80)
every place blurred, false recall was 100%, and **a misfit made no strain at all**: nothing is refused when everything is
on (CLM-79, CLM-80). Forming broke down too (0.21 assemblies per item).

C240 found that C226's flood didn't happen on the larger substrate, and that how a symbol is written (its whole column,
or only the cued item's cells) matters as much as the substrate. So C222's flood is the next result to check.

## The question

On the larger substrate, with items formed with strain felt (C239), are there still three regimes, is the change into
the flood still sudden, and does strain still vanish there?

## Setup

This folder's own copies of the lab substrate and of C240's layout, forming and pages. Six places, A symbols each,
each symbol a column of 64 cells; M random items formed one at a time with strain felt, s = 4; θ 1.5 s, T 0.1 s,
exclusion by cell. C222's grid: **A = 3, 6, 12, 24 and M = 5, 20, 80**, plus M = 320 to push further. Forming is off
during the tests. Reported per setting: the share of item cells reused by another item (columns full).

C222's four measures, with the page lighting whole columns (C222's page carried no context), 100 trials each:

1. **Completion**: half an item (three places) held 40 sweeps. Clean (the three free places right and nothing else),
   blurred (a free place with two symbols), another item's symbols, nothing.
2. **False recall**: three symbols at three places held, chosen so that no stored item has all three. Does anything
   complete at the free places?
3. **Misfit**: a whole item held with one place changed to another symbol. Strain: is any of the item's own cells at the
   changed place called and refused? And total strain in items' worth (strained cells ÷ s).
4. **Activity**: the share of all cells on at the end of completion (how dense activity gets).

Also completion with the **own-cells page** (only the cued item's cells written), for comparison, as in C240.

## Expectations (to be checked, not to steer)

- With 64 cells per symbol and fresh cells per item, A no longer sets the sparsity of the code by itself: K does. A sets
  how many items share each column, so with few symbols the columns fill and cells are reused (at A = 3, M = 80, about
  27 items per column, 107 cells' worth in 64).
- So I expect crowding where columns fill, with wrong answers and blurs as in C240, but **no sudden flood and strain
  still felt at the misfit**, because each item's support comes only through its own cells and the held item outweighs
  any one rival at a place. If strain does vanish somewhere, that is the flood surviving the change of substrate.
- False recall: with whole columns lit, three symbols drawn from different items call those items' cells at the free
  places with 1 s of support each (one shared place per item, if no item shares two). Below θ = 1.5 s, so little false
  recall until items share two of the three symbols, which happens more often with few symbols.
