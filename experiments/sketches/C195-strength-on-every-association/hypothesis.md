# C195 · Strength on every association: hypothesis

Written before the run. Date: 2026-11-29.

## Why

C194 wove compounds from single letters and kept a strength (a tally) on each compound as a whole, but decided where a
core ends only by whether what follows became more varied. The owner meant something else: a strength on **every
association between two cells at their relative position** ("t" to "h" one to the right, "h" to "e" one to the right,
"t" to "e" two to the right), so that a core is where those inner associations reinforce each other, and a core's
edge is where they clearly outweigh the associations reaching out to its fringe. That is how "of" and "the" can each be
cores of their own and still compose: each is held together by its own inner associations, wherever it occurs.

## What is run

- **The ledger**: continuous lowercase letters, no spaces, no buffers (spaces are a crutch in the data).
- **Associations**: for every place in the ledger and every distance d from 1 to R (the reach), the pair (letter here,
  letter d to the right) is tallied. Strength = the tally (the owner's shorthand, declared). R = 3 by default; 2 and 4
  are also run.
- **How much an association stands out**: a raw tally is mostly how common the two letters are ("e" is everywhere). So
  each association's strength is compared with what its two letters would give by chance: strength ÷ (how often the
  first letter occurs × how often the second occurs ÷ the ledger's length), on a log scale. Above zero means they hold
  together more than chance. This is my choice, declared; the raw tally is also run as an arm, to show what it does.
- **The bond across a gap**: between two neighbouring letters, the sum of every association that reaches across that
  gap, within the reach ("of|the": f–t at 1, o–t and f–h at 2, o–h and f–e at 3, …).
- **Cores**: a gap whose bond is weaker than the bonds on both sides of it is an edge. The stretches between edges are
  the cores as they occur; a core held in memory is such a stretch that recurs at least twice (the owner's limit). Its
  strength is how often it recurs.
- **Reading** two ways, both on the unseen last tenth, measured with C136's yardsticks:
  - *by bonds*: the learnt associations alone, edges where the bond dips. No list of words is used, only associations.
    This is the reading closest to the owner's picture.
  - *by cores*: the yardstick's cheapest description with the held cores (as C193 and C194), to compare like with like.
- **Worlds**: C191's toy, *Buster Brown*, *Alice*.

## What I expect

1. "of" and "the" are both cores, and "ofthe" is mostly read as two: the gap f|t is a dip, because "f" before "t"
   and "o" two before "t" are only moderately associated, while o–f and t–h–e are strongly so.
2. Reading by bonds puts more cuts at word gaps than C194 (49 to 50%): perhaps 55 to 65%, near or above checkpoint 13's
   54 to 55%. Words read whole somewhere around 30 to 45%.
3. Endings will still split off (`ing`, `ed`), since "ing" holds together strongly wherever it occurs. That is
   arguably right, and counts against "words read whole".
4. The raw tally does worse than the tally compared with chance: common letters bond to everything.

If reading by bonds is no better than C194, inner against outer strength is not enough on its own.
