# T-03 · Growth that finds its own partners

Kind: **technical**. Status: **parked**. Raised by: C294, C296 (2 December 2026).

## The problem

Since C294, growth and pruning are local, except one step: when a cell grows a gate, **the code picks the source**, a
random cell that is on, in the slot's region, with its block gate open. A cell has no way to find another cell. It is the
last place in the learning where the code does the thinking (crutch register: "Partner search for growth").

## Candidates

Sprout to a random cell in the region and let pruning keep only what is answered (growth blind, selection by use; slower);
exploratory gates that sample sources at random and stabilise when co-active; activity spreading through existing weak
links (a cell can only "see" what already reaches it).

## Watch out for

Blind growth will be far slower; compare at matched growth budgets, not matched episodes. Disclose what it replaces.

## Also carried here (from T-02)

Tiring is the working replacement for the wipe (C296); still untried: tiring with onset learning, other tiring rates.
