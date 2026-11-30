# C219 · Forming: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration (novelty search), as agreed with the owner: breadth
first across the fundamental dynamics, written carefully so what's kept can be relied on.

## The question

In C216 to C218 every assembly was placed by hand. Where do assemblies come from? Starting with none, and showing the
substrate a few experiences once each, what forms, when does it recognise rather than form, and when do overlapping
experiences merge?

## Setup (by hand: accepted crutches)

C218's lab, without its assemblies and without tiring:
- three places; at each, a cell per letter (c a t o d g x y z); letters at one place exclude each other (5); a letter
  comes on with support above 1.5; one cell at a time, temperature 0.1;
- **a pool of 20 spare cells** that stand for nothing yet. A spare cell with bonds is an assembly's own cell: it comes on
  when enough of its bonded letters are on (1 each, threshold θ), and when on it calls each of them (2). Bonds are
  there or not; no strengths.

**An experience** is a word written on the page and held for 40 sweeps. **Forming happens once, at the end of each
experience**, by one rule (Hebbian: what is on together is bound together):
- every assembly cell that is on binds to every letter that is on and isn't yet bonded to it;
- if no assembly cell is on, a free spare cell (chosen at random) is recruited and bound to every letter that is on.

**One variation of the rule (arm "strain gate")**, from C216's finding that strain is a completion called and refused:
an assembly cell that is on but **strained** (one of its own letters is called and refused by a written letter) doesn't
bind; if every assembly cell that is on is strained, a fresh one is recruited. Arm "plain" has no gate.

**One variation of recognition**: θ = 1.5 (two letters of an assembly bring it on) and θ = 2.5 (all three needed).

So four arms: plain or strain gate, by θ 1.5 or 2.5.

## The experiences

Each word shown once, in this order: "cat", "cot", "cat", "dog", "cog", "dot", "cot", "cat". "cat" and "cot" share two
letters, "dog" and "cog" share two, "dot" shares two with "dog" and two with "cot", and repeats test recognition. The
order is also shuffled (100 random orders per arm) to see how much depends on it.

## What is recorded

What formed: how many assemblies, and what each one holds (letters at each place, so a merge shows as "c a/o t").
Afterwards, with forming off: for each word shown, each pair of its letters held, what fills the blank (20 tries each).

## Expectations (to be checked, not to steer)

- Plain, θ 1.5: "cot" recognises "cat" (two letters match), and the bond to "o" stretches "cat" into "c a/o t": a
  merge. Recall then can't tell "cat" from "cot". Overlapping words end in a few blurred assemblies.
- Plain, θ 2.5: only an exact repeat is recognised; every distinct word gets its own assembly; repeats don't
  duplicate. Recall from two letters then fails, because two letters can't bring on an assembly that needs three.
- Strain gate, θ 1.5: "cot" brings on "cat", but "cat" calls its "a" and the written "o" refuses it, so "cat" is
  strained, doesn't stretch, and "cot" gets its own assembly. Distinct words stay distinct and two letters recall. I
  expect this arm to look best; that is a reason to check it hardest.
- Order: plain merges depend on order; gated results shouldn't.
