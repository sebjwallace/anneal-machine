# B-32 · Inhibition made of cells

Status: **parked**. Parked by: proposed by Claude at the owner's request (2 December 2026), from examples of how
structure in brains changes collective dynamics. Category: **architectural** (and **dynamical**). Where it sits:
**exploratory**.

## The question

So far inhibition has been a rule (rivalry between non-partners; C256's delayed inhibition counting active cells within
a reach). In brains it's made of cells of other kinds, with their own thresholds, their own speed and their own wiring,
and some of them inhibit the inhibitors. **What does the substrate do when inhibition is a population of cells rather
than a rule?** Does a loop between ordinary cells and inhibiting cells make a rhythm where C256's rule only damped? And
when a second kind switches off the first, does a local gate open?

## Where the idea comes from

Fast inhibitory cells wrapped around excitatory cells form a loop: activity lights the inhibitors, which shut it down,
which frees it again; the loop's delay sets the fast (gamma) rhythm. Separately, a chain of three kinds (one inhibitory
kind silencing another, which normally silences the excitatory cells' branches) works as a gate: lighting the first kind
releases a region rather than suppressing it. Same excitatory cells, different inhibitory wiring: one wiring oscillates,
the other gates. In a simple model (a ring with global inhibition arriving 25 steps late, drawn for the owner on 2
December), the delay made a clear rhythm.

## What's known

C256: inhibition as a rule with a lag τ damped activity and made no rhythm of its own at any τ from 1 to 8; counting the
held cue silenced the memory. This contradicts the textbook picture and the simple model above, which is what makes it
worth understanding: is the difference that the inhibition was a rule, that it was local, that the lag was short, or
something about gates and temperature? C249: a memory of tiring cells blinks as one. C273: identical cells can become two
kinds by local signalling, so inhibiting cells could be grown rather than placed.

## A starting design (a sketch, not binding)

Part 1: a share of cells (scattered by hand at first, later C273's kinds) become inhibiting cells. They hold no memories;
each lights when enough cells within its reach are on (its own threshold), and while lit it pushes down cells within its
reach. Map, in steps chosen beforehand: their share, their threshold, their speed relative to ordinary cells (how many
sweeps they take to respond and to let go), and their reach. Readings as C249 and C256 (rhythm strength, period), plus
recall and spill. Part 2: a second inhibiting kind that pushes down the first; flash it in one region and read whether
that region opens up (more completion, more spill, faster fronts) while the rest doesn't.

## Builds on

C256 (lab, sheet and its rhythm readings), C249 (blinking), C273 (kinds); copied into the new experiment's own folder.

## Watch out for

Count held cues or not, and say which (C256's lesson); flash and release as well. Map, don't tune: don't adjust the loop
until it rings. Placing inhibiting cells by hand is a crutch; say so, and try grown kinds when Part 1 shows anything.
