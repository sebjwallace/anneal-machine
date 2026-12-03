# C284 · The world prunes: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C283; gap G-01
(co-occurrence never learned) and frontier F-03. (Before writing, the candidate sources per level were counted from the
wiring: 3, 12, 48 and 192 at levels 2 to 5.)

**Where it sits: in between.** It asks whether a rule that already balances structure (C283) also keeps the routes a
world uses. It isn't tuned towards learning; controls are built in to show if it doesn't happen, or happens for another
reason.

## The question

C283: routes between modules sprout at random and wither when their sender lights and their receiver doesn't; the number
of routes settles at a balance. There, activity came from random pokes. **If activity comes from a world where certain
things reliably go together, do the routes between those things survive more than routes between things that don't, so
that lighting one thing brings back its usual partner?** Every learning rule in the project so far has associated by place
and spread, never by what goes together (C252, C272, C279, C280).

## The world

**64 things, each assigned to 4 modules scattered at random over the sheet** (every one of the 256 modules belongs to
exactly one thing), so the world covers the sheet and every module's routes get tried. Things are paired: **32 usual
pairs**, fixed. An **episode shows two things**: with chance 0.8 a usual pair, otherwise two things chosen at random that
aren't partners. Showing = holding the 8 modules of the two things on a cleared sheet for 3 sweeps, then letting go and
running until 3 sweeps pass with no switch or 60 sweeps (the iteration limit). A module counts as lit if 12 of its 16
cells were on at once at some sweep.

Why every module belongs to a thing: the rule only judges a route when its sender lights. If some modules were never
shown, their routes would never be judged and would sit fixed forever, so the world would have to cover them.

## The rules (C283's, unchanged)

After each episode: a bundle whose source module lit and whose receiving module didn't withers with chance **w = 0.1**;
each empty slot sprouts a new bundle with chance **s = 0.005** (C283's slowest broad setting but one). Bundles of 6 links
from one source module onto one gate needing 3; block gates of 15; t 0.5; most open gate; rivalry within 4 at β 1;
temperature 0.2. Deletion, not going cold.

## Arms and controls (chosen beforehand)

- **Pairs:** the world as above.
- **No pairs (control):** the same things and the same number of episodes, but every episode shows two things chosen at
  random. The 32 "usual pairs" of the pairs arm are still used as labels for reading, but here they have no special
  status. Any difference between the arms is what the pairings did.
- **Two starts each:** overgrown (every slot full, random sources) and bare (every slot empty).
- 1,200 episodes per run, one world (the same things, modules and pairs in every arm).

## The arithmetic, done beforehand

- In a shown pair, the 8 held modules are all lit, so any route between two modules of the shown things gets answered:
  routes within a thing and between partners should survive whenever they're tried. Routes from a shown module to a
  module of some other thing fail unless that module happens to light, so they should be pruned.
- A source lights in about 2 of every 64 episodes (shown) plus however often relay lights it. With w = 0.1, an unused
  route survives on the order of a few hundred episodes; s = 0.005 refills a slot about every 200. 1,200 episodes gives
  each slot several turnovers.
- **The main risk, from C283:** a route that relays successfully lights its own receiver, so it is answered by its own
  doing and survives whatever the world does. C283's settled substrate lit about 20 to 30 modules per poke by relay. If
  relay is common, routes will survive because they carry activity, not because the world pairs their ends, and the
  world's signal may be swamped. The no-pairs control and the chance baseline are there to show it.
- **Chance:** a sprouted bundle picks its source among the candidates at its level (3, 12, 48, 192). For each full slot,
  the chance its source belongs to a given class (same thing, usual partner, other) is that class's share of the slot's
  candidates. Summed over slots, that gives the count expected by chance, against which observed counts are read.

## Readings

Every 100 episodes: share of slots full, modules lit per episode, share of tried bundles that failed. At the end: bundles
into each module whose source is (a) of the same thing, (b) of its usual partner, (c) anything else, each as observed and
as expected by chance; the **enrichment** (observed ÷ expected) for (a) and (b). **Recall**, on the final wiring frozen:
for each of the 64 things, hold its 4 modules 3 sweeps on a cleared sheet, run 30 sweeps, and read the share of its
partner's modules that lit, against the share of all other things' modules that lit.

## What counts as "something emerging" (set beforehand, in general terms)

Partner routes enriched well above chance in the pairs arm and not in the control; recall of the partner above recall of
other things in the pairs arm and not in the control; the same from both starts. Also: no enrichment beyond the control
(the world's signal swamped by relay), or enrichment of routes within a thing only; anything else organised.

## What was given by hand

C283's crutches; the world (64 things, 4 modules each, scattered; 32 pairs; 80% pairs); showing by holding; s and w;
1,200 episodes; one world; recall's 30 sweeps.

## What might happen

My guess: routes within a thing are enriched strongly in both arms (always shown together). Partner routes are enriched
in the pairs arm, perhaps two to five times chance, and close to chance in the control. Recall of partners will be weaker
than the enrichment suggests, because relay also lights unrelated modules. The real chance is that relay swamps
everything: every route that relays survives, enrichment is modest in both arms, and the world's pairings barely show. I'd
put that at about one in three.
