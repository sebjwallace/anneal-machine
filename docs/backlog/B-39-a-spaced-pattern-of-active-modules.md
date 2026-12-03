# B-39 · A spaced pattern of active modules

Status: **parked**. Parked by: C281 Part 3 (2 December 2026). Category: **dynamical** (and architectural). Where it sits:
**exploratory**.

## The question

When the bundled web ignited (C281 Part 3), it didn't flood: about 50 to 56 of 256 modules ended up lit, not one touching
another, mostly one per 8 × 8 region, in a different arrangement every run. Rivalry holds every neighbour of a lit module
off. **What is this pattern, and what can it do?** How does its spacing follow rivalry's reach? Is it still, or does it
move when warm (modules handing over to others)? Does a poke steer which modules end up lit? And what happens to memories
laid on top of a substrate that keeps a sparse, spaced set of modules active?

## What's known

C281 Part 3's check: lit sets shared about 22% of their modules between runs (about chance for 53 of 256); the packing
was close to the densest rivalry allows (one module in every 2 × 2 group, 64). C271: a blank sheet laid out spaced spots
whose spacing followed rivalry's reach: the same kind of thing, one level down.

## A starting design (a sketch, not binding)

One thread at a time. Spacing: rivalry's reach mapped (2, 4, 6, 8), reading the number and spacing of lit modules.
Movement: long warm runs recording which modules are lit over time. Steering: a poke into a dark module partway through.
Memories on top: later, after the pattern is understood.

## Builds on

C281's `lab/`, `run-part3.js`, `check-part3.js`.

## Watch out for

Map, don't tune. The lit/unlit rule (12 of 16 cells on) is a reading choice; say so.
