# C226 · Waking: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. Chosen from observation:
one assembly coming on woke others that share its cells, four times without being studied (C217's wrong sum waking
correct ones, C220's chains lighting at once, C222's crowding, C225's mixtures with neighbours).

## Questions

When one assembly is on, which others does it wake, and is that anything more than completion through overlap? How far
does waking spread: one step, or chains (A wakes B, B wakes C, which shares nothing with A)? What decides how far? What
happens to what's woken: does it stay strained alongside, take places, or take over?

## Setup (by hand: accepted crutches)

C222's substrate: six places, A symbols each, cells at one place excluding each other (5), a cell on with support above
1.5, temperature 0.1. M stored items (random strings), each an assembly with its own cell (on with 3 of its 6 members,
2.5; calls each, 2). Sweep: A = 6, 12, 24 by M = 20, 80, 320.

From the stored items alone, one number per setting: **how many other items an item shares at least 3 places with**, on
average. That is how many it could wake directly (3 is an assembly's threshold). Call it the waking count.

## Measures (100 trials per setting)

1. **Who is woken by a whole item held on.** For each other item, by how many places it shares with the held one (0 to
   5): the share whose own cell comes on.
2. **How far waking spreads.** The whole item is given for one sweep, then let go, for 150 sweeps. Counted: how many
   different assemblies' cells were ever on; how many of them share fewer than 3 places with the first item (woken by
   something other than it: a chain); and what is on at the end (the first item whole, another item, a mixture, nothing).

## Expectations (to be checked, not to steer)

- Measure 1: waking is completion through overlap. Items sharing 3 or more places come on; 2 or fewer don't. Nothing
  graded below the threshold (C221: support under the threshold is invisible).
- Measure 2: spread depends on the waking count. Below 1, waking dies out after a step or two. Around 1, chains run
  some way. Well above 1, an avalanche that wakes a large share of memory: C222's flood, reached by spreading. **If so,
  there is a tipping point at a waking count of about 1, like a chain reaction**, and sparsity and load matter only
  through it.
- What is woken while the first item is held stays strained beside it. Let go, the first item may lose its places to
  what it woke and drift (C218).
