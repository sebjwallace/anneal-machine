# C240 · Completion and waking at scale: design and expectations

Written before any code was run. Date: 2026-12-01. The second re-check of the foundations on the larger substrate,
agreed with the owner after C239.

## Where this comes from

- **C222** (one cell per symbol per place, an assembly cell per item): completion from half an item worked in sparse
  settings and crowded or flooded as symbols got fewer and items more.
- **C226** (the same substrate): **waking**, completion reaching other stored items through overlap. While an item was
  held, every item sharing 3 or more of its 6 places came on, almost none sharing fewer. Let go, waking mostly stopped
  after one step, because a woken neighbour is refused where the first item holds (**strain as a brake on spreading**),
  until a flood far up (a waking count of about 20).
- **C239**: on the larger substrate, forming with strain felt gives every item fresh cells of its own wherever columns
  have room. And because the page switches a symbol's whole column on, **it wakes every item that uses that symbol at
  once**, through the cells each item has bonded within the column. That collapsed plain forming.

So on the new substrate, "two items share a symbol" no longer means "two items share cells". In C222 and C226 it always
did. The question is whether completion and waking were dynamics of associative memory, or partly a consequence of one
cell standing for every use of a symbol.

## The question

On the larger substrate, with items formed as in C239, does completion from part of an item still work, how does it
change with load, and does waking still happen, stop after one step, and flood far up? And how much does the answer
depend on what the page switches on: a symbol's whole column, or only the cells of the item being cued?

## Setup

This folder's own copy of the lab substrate (C239's). Six places, A symbols each, each symbol at each place a column of
64 cells. M items, random strings of six symbols, formed one at a time with **strain felt** (C239), s = 4. Dynamics as
C238 and C239: θ 1.5 s, T 0.1 s, exclusion counted by cell (3 per rival cell). Forming is off during the tests.

Settings as C226, to compare: A = 12 and 6, M = 20, 80, 320. The **waking count** (other items sharing at least 3 places
with an item, on average) is reported for each, as in C226.

**Two pages** (how a written symbol reaches the substrate):

1. **Whole column**: a written symbol switches its whole column on (C238, C239). The page carries no context.
2. **Own cells**: a written symbol switches on only the cued item's own cells in that column. The page carries the
   context of which item it is about. A declared crutch: the code knows which cells belong to the item. It stands for a
   page that arrives already in context, and is here to separate the two causes, not as a proposal.

**Measure 1, completion.** Three of an item's six places written and held for 40 sweeps. At each free place: only the
item's symbol on (right), only another (wrong), more than one (blurred), none. The item is **completed cleanly** when all
three free places are right.

**Measure 2, waking, let go.** The whole item written for one sweep, then let go for 100 sweeps. An item counts as woken
if at least half its cells are on for 10 or more sweeps (C226's rule in cells). Read: how many items woke (and how many
of those share fewer than 3 places with the first, so woke through a chain), and the end state: the first item clean
(each place its symbol only), blurred somewhere, another item, or something missing.

100 trials per setting, page and measure; each trial cues a random stored item.

## Expectations (to be checked, not to steer)

- **Completion, whole-column page:** every item sharing 2 or more of the 3 written symbols gets enough support at the free
  places (2 s or more against θ = 1.5 s), so it competes with the cued item, which has 3 s. With exclusion by cell the cued
  item should usually win, but as load grows there are more rivals with 2 shared symbols: degrading roughly as C222's
  crowding did, from a lower load.
- **Completion, own-cells page:** near perfect at every load where items have their own cells. Breaks only where columns
  had to be reused (A = 6, M = 320: about 53 items per column, 4 cells each, in 64 cells).
- **Waking, whole-column page:** one sweep of six whole columns wakes every item sharing 2 or more symbols with the first
  (not 3, as in C226): earlier spreading, and a flood at lower load than C226's.
- **Waking, own-cells page:** items don't share cells, so I expect almost no waking at all, whatever they share in
  symbols, until reuse sets in. If so, waking as C226 saw it was a property of one cell per symbol, and strain's job as a
  brake on spreading has nothing to brake.
- If both of those hold, the substrate that holds memories cleanly also keeps them from touching each other, and that
  raises a question beyond this experiment: where similar memories meet at all (shared parts, kinds), which C224 found
  needs something more.
