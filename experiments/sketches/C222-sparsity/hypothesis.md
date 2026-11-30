# C222 · Sparsity: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner.

## The question

The owner: sparsity is probably not a dynamic but a property, and it affects competition. In the periodic-table
picture it plays the part of temperature or pressure: a condition the elements sit in. Sweeping it may surface a family
of behaviours, where the same elements change character rather than just getting better or worse. Crowding (more
assemblies stored) is the same property from the other side: the overlap rises as more is stored.

## Setup (by hand: accepted crutches)

The same mechanics as C216 to C221, scaled so that sparsity can vary:
- **six places**; at each, **A cells**, one per symbol; cells at one place exclude each other (5); a cell comes on with
  support above 1.5; temperature 0.1; one cell at a time; 60 sweeps per trial. So a stored item has one cell on in A at
  each place: **A sets the sparsity**. A = 3 is dense (any two items share about a third of their places by chance);
  A = 24 is sparse (they share almost none);
- **M stored items**, random strings of six symbols, each an assembly with a cell of its own: on when 3 of its 6 members
  are on (2.5), calling each member (2). **M sets the load.**

Sweep: A = 3, 6, 12, 24 by M = 5, 20, 80. Every random choice is seeded; 50 trials per measure and setting.

## Measures (each element run under each condition)

1. **Completion.** Hold 3 of a stored item's 6 symbols; leave the rest blank. Outcomes: the item comes back whole (its
   cell on and all six on); another stored item instead; nothing whole.
2. **Spurious recall.** Hold 3 random symbols that come from no stored item. Does a stored item come back anyway (false
   recall), or nothing?
3. **Strain locates a misfit.** Hold all six symbols of a stored item with one changed. Is the item still recognised
   (its cell on, with the changed place refusing its call)? What share of all strain sits at the changed place?
4. **Forming** (C219's rule with the strain gate, θ 2.5 to recognise). Show each of the M items once, from a pool of
   spare cells; afterwards, how many assemblies formed per item shown (1 = one each; less = merges), and how many hold
   two symbols at one place (merged).

## Expectations (to be checked, not to steer)

- Sparse (A 24): everything clean at every load: completion near perfect, no false recall, strain entirely at the
  changed place, one assembly per item.
- Dense (A 3) and heavily loaded (M 80): random cues bring back stored items (false recall); completion goes to the
  wrong item; strain spreads; forming merges.
- **What I'm watching for**: whether the change from clean to broken is gradual or sudden (a threshold, like a phase
  change), and whether different elements break at different densities. If so, sparsity sets regimes, not just quality.
