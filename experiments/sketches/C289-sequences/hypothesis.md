# C289 · Sequences: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C288. Gap G-01 (in a
new form: what follows what), frontier F-02.

**Where it sits: in between, leaning exploratory.** It changes one learning rule to see whether order can be learned and
replayed, compares it with the old rule and a shuffled world, and watches rest without steering it.

## The question

C285 to C288 learned pairs: things shown together. C288 conjectured that a rested substrate's unevenness (just-used parts
tired, long-quiet parts primed) could push replay forward through a sequence. **Can the substrate learn what follows
what, recall it in order from a cue, and replay it in order at rest?**

## Why the learning rule has to change (the arithmetic)

C285's growth links modules lit in the same episode, in both directions. And a shown thing's modules, once lit, hold
themselves on (a fully wired module latches when cool, C281). So with a sequence shown one thing after another, the
first thing is still lit when the last is shown: co-activity growth would link every thing in a sequence to every other,
both ways, and order would be lost. Order needs a rule about **timing**.

**The succession rule (new):** what matters is when a module **turns on** (its onset: the sweep at which it reaches 12 of
its 16 cells on, having been below). When a module turns on, each empty slot of it may sprout (chance s) a bundle from a
module whose onset came **within the previous 8 sweeps** (and not the same sweep), among that slot's candidates: the
receiver listens to what turned on just before it. **Pruning by succession:** when a module turns on, every bundle it
sends (it is the source) to a receiver that doesn't turn on within the next 8 sweeps withers with chance 0.1: the sender
spoke and the receiver didn't follow. A latched module has no new onsets, so it neither grows nor prunes routes by
staying lit. This is the timing version of C285's rules, and a known pattern in brains (connections strengthen when the
sender fires just before the receiver).

Routes are one-way (a bundle's receiver listens to its source), so succession can lay down direction: B listening to A
means A can light B, not B light A.

## The world

C284's things, modules and seeds, but **16 sequences of 4 things** (A, B, C, D) instead of 32 pairs: the 64 things in a
fixed random order, cut into fours. **An episode shows one sequence:** the sheet is cleared (C283's crutch, carried); A's
modules are held for sweeps 0 to 5, B's for 6 to 11, C's for 12 to 17, D's for 18 to 23 (each released when the next is
held; they may stay lit by latching); the episode runs to sweep 40 (fixed length, the iteration bound).

**Shuffled world (control):** the same sequences' things, but shown in a fresh random order each episode, so which thing
follows which means nothing.

## The rules (arms, chosen beforehand)

- **Succession rule** (above) with the ordered world, and with the shuffled world.
- **Co-activity rule** (C286's, unchanged: per episode, growth among modules lit in the episode, pruning when a lit
  source's receiver never lit) with the ordered world.

All with self-balancing (C286's: rate 0.01, speed 0.05, bound ±10). **Target: 0.05**, from arithmetic: each sequence is
shown in 1 of 16 episodes, and a thing shown at step k stays lit from its showing to the end of the 40-sweep episode by
latching (on average about 31 of 40 sweeps across the four steps), so a cell is on in about 1/16 × 0.78 ≈ 0.05 of sweeps.
Growth s = 0.1, pruning 0.1, temperature 0.2, bare start, **2,400 episodes**.

## Readings

- **Routes by kind:** for each bundle, whether its source and receiver are the same thing; consecutive in a sequence
  **forward** (receiver is the next thing after the source: B listening to A); consecutive **backward** (A listening to B);
  **skip** (two or three steps apart, either way); or unrelated.
- **Recall in order:** on the final substrate (offsets as they stand, frozen), for each sequence hold A for 3 sweeps on
  a cleared sheet and run 40 sweeps; record the first sweep at which B, C and D become active (2 of 4 modules lit). Read:
  how often B comes on, then C after B, then D after C; and the same holding B (does it go forward to C, or back to A?).
- **Rest:** cleared, no input, 3,000 sweeps, cells regulating (C287); for each activation of a thing, which thing
  activates next: the next in its sequence (forward), the previous (backward), another in the same sequence (skip), or
  unrelated; and the longest run of forward steps.

## What counts as "something emerging" (set beforehand, in general terms)

Forward routes outnumbering backward ones under succession in the ordered world and not in the shuffled one; recall from
A running B then C then D; rest replay stepping forward more than backward; chains of several forward steps at rest. Also
replay moving forward under the co-activity rule (symmetric routes, so any forward bias would come from tiring, as C288
conjectured). Anything else organised.

## What was given by hand (crutches)

C288's carried crutches (module-level "lit" and onsets computed by the code, the cleared sheet between episodes, the
world encoder, deletion, the regulator's settings); new: the succession rule's 8-sweep window; step lengths of 6 sweeps;
40-sweep episodes; sequences of 4; the target 0.05 from arithmetic.

## What might happen

My guess: under succession in the ordered world, forward routes clearly outnumber backward ones and recall from A lights
B, and often C after it, more weakly D. Skip routes will appear when a module turns on late (a slow onset can fall within
8 sweeps of two earlier onsets). Rest replay will step forward more than backward, but chains longer than two steps will be
rare. The shuffled world will learn routes within sequences with no direction. Under co-activity, routes within a sequence
will be symmetric and dense; replay may still drift forward a little from tiring, or not at all.
