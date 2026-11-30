# C216 · Completion, competition and heat: hypothesis and design

Written before any code was run. Date: 2026-11-30.

## The question

Do the owner's three dynamics (completion, competition, and heat from not settling) come out of assemblies' own
dynamics, with nothing worked out on the side? And do the two sources of heat (a **misfit**, where assemblies are
reached but clash with what is there, and a **gap**, where nothing is reached) look different in those dynamics?

## The setup (all by hand: accepted crutches)

**Cells.** A short stretch of ledger, three places long. Each place has one cell per letter of a small alphabet. A cell
being on means "this letter, at this place". (Absolute places, laid out by hand.)

**Assemblies**, placed by hand as sets of cells: "cat", "cot", "dog". Members of an assembly are bonded to each other
(each bond the same strength, 1). "cat" and "cot" share "c" and "t", and differ at the middle place.

**Exclusion.** Two cells at the same place, holding different letters, push each other off, with strength β. A place
can hold one letter. This is the only source of competition, and it is not added for any particular case: it applies
to every pair at every place.

**Threshold.** A cell needs support of at least θ = 0.5 to come on (one bonded partner on is enough).

**Dynamics.** One cell at a time, in random order, takes in its support (bonds from cells that are on, minus exclusion
from rivals that are on) and comes on with a chance that rises smoothly with support above the threshold. A small
temperature T = 0.1 sets how smooth the rise is: a little noise, so ties can break and so restlessness can show. Each
run is 200 sweeps (every cell updated once per sweep); fixed, so every run halts.

**Held evidence.** Letters written on the page are held on: they can't be switched off, whatever the assemblies want.
The page can't be un-written. In one case the evidence is only a brief cue (on at the start, then free), to see what
holding it changes.

## The cases

1. **Completion.** Held: "c", "a", nothing at the third place. Expect "cat" to complete ("t" comes on) and stay.
2. **Competition.** Held: "c", nothing, "t". Both "cat" and "cot" are equally reached. Expect one middle letter to win
   and the other to go off; which one is chance (run 200 times with different noise).
3. **Misfit, held.** Held: "c", "o", "g". "c" reaches "cat"; "o" and "g" reach "dog" (and "o" reaches "cot"). No
   assembly fits the whole page, and the page can't change.
4. **Misfit, let go.** "c", "o", "g" given as a brief cue only, then free.
5. **Gap.** Held: "x", "y", "z", letters no assembly has.

## What is measured, all read off the network's state (no bookkeeping)

- **Energy**, the standard quantity for networks like this: bonds between cells that are on lower it, exclusions between
  cells that are on raise it, and every cell that is on pays the threshold. A settled, coherent state is low.
- **Restlessness**: how many cells change state per sweep over the last half of the run. Settled means near zero.
- **Pulled both ways**: for each free cell, how much it is being pushed on and pushed off at the same time (the smaller
  of its support and its exclusion), summed. This is meant to catch a cell that is held still by a stand-off, which
  energy and restlessness could miss.
- **Explained evidence**: how many held letters have at least one of their assembly's other members on.
- What it settled to.

**Sweep.** Every case is also run across exclusion strengths β from 0.5 to 4, because the balance between bonding and
exclusion decides whether competition happens at all. One value is not chosen to make the story work; the whole range
is reported.

## Predictions

1. Completion: settles within a few sweeps, quiet, lowest energy, all evidence explained.
2. Competition: with weak exclusion (β below about 1.5) both middle letters stay on together, a blend, not competition.
   With stronger exclusion one wins, about half the time each, and it goes quiet.
3. Misfit, held: this is the uncertain one. I expect a band of β where the held page and the assemblies pull about
   equally and the network flickers (restless: heat as not settling). Outside it the assemblies give up and the network
   goes quiet with the evidence unexplained. If so, restlessness alone is not a reliable sign of misfit, and "pulled both
   ways" (cells held in a stand-off) should be the more dependable one.
4. Misfit, let go: settles into "dog", with "c" dropped: quiet and low energy. The heat disappears when the evidence
   isn't held. This is the main thing to show.
5. Gap: quiet, nothing pulled either way, evidence unexplained. It looks different from misfit: nothing is in tension,
   things are simply missing.
