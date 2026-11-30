# C221 · Context: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. "Context" is his name for
this dynamic: one assembly changing what other assemblies are allowed to do, without being part of them. (He chose
"context" over "gating", which may mean something else later.)

## The taxonomy question

Is context an element, or a compound of completion? The obvious way to give "the farm" a say in "c_t" is to bond it to
"cat" like an extra member. That adds support, which is just completion. The substrate has no way yet for one assembly
to push another off (only letters exclude each other at a place), or to change how much evidence another needs. So three
ways a context could act are compared side by side:

- **member**: the context cell supports its assembly's own cell like one more letter (1);
- **push-off**: the context cell pushes the rival assembly's own cell off (2);
- **threshold**: assemblies that belong to a context need all three letters to come on (2.5) unless their context is on,
  when two are enough (1.5).

If all three behave alike, context is a compound of completion. If one does something the others can't, it is a
candidate element.

## Setup (by hand: accepted crutches)

C218's lab without tiring: three places; letters c a t o d g; letters at one place exclude each other (5); a letter comes
on with support above 1.5; temperature 0.1. Assemblies "cat" and "cot", each a whole with its own cell (on with two
letters, threshold 1.5, except as the threshold mode says), calling its letters (2). Two context cells, each held on or
off by the code (they stand for a context assembly; how contexts themselves arise isn't asked here): **farm**, which
belongs with "cat", and **sea**, which belongs with "cot". All strengths are choices.

## Situations (100 runs each, 200 sweeps; the switch runs 400)

1. "c _ t" held, no context (the tie).
2. "c _ t" held, farm on.
3. "c _ t" held, sea on.
4. "c a t" held, farm on (context agrees with the page).
5. "c o t" held, farm on (context disagrees with the page).
6. "c _ _" held, farm on (a context with very little evidence).
7. "c _ t" held, farm on for 200 sweeps, then sea instead (a switch).

## Recorded

What settles (which whole assembly is on, as a share of runs); strain (C216: free letters called and refused); whether
the written letters are explained (held letters inside a whole assembly that is on); and, for the switch, whether and
how fast it follows.

## Expectations (to be checked, not to steer)

- No context: a tie in all three modes, except threshold, where nothing can come on from two letters.
- Farm on with "c _ t": all three tip to "cat".
- Context agreeing: all quiet.
- Context disagreeing with the page: member and threshold bring "cat" on in thought, but the written "o" refuses its "a":
  **strain**, while "cot" still explains the page. Push-off may do something worse: it holds "cot" off despite the page,
  leaving the written letters unexplained. That would be a context overriding evidence: seeing what isn't there, or
  refusing to see what is.
- Little evidence: member completes "cat" from "c" plus the context (completion running ahead of the evidence);
  threshold and push-off don't.
- Switch: without tiring, the incumbent "cat" may hold on after the context changes, at least in member mode, where
  "cat" still has two letters.
