# C270 · Patterns that become assemblies: design and what might happen

Written before any code was run. Date: 2026-12-01. The first experiment in the owner's newly agreed **developmental**
category (alongside dynamical, structural, architectural, parametrical and environmental), drawn from developmental
biology: in an embryo, a pattern of signals forms first (spots, stripes, from local encouragement and wider-reaching
suppression, as Turing described), and then cells read the pattern and become something lasting. The question for
associative memory: **can a substrate with no memories placed in it lay out its own assemblies, from a pattern of its
own activity, and do those assemblies then behave like memories?** The owner asked that it stay within associative
memory; the test at the end is what keeps it there. No outcome is aimed at.

## The substrate

This folder's own copies of the lab and sheet. A 64 × 64 wrapping sheet with **no memories**. Instead every cell starts
with one gate holding its neighbours within 2 (12 cells), opening at a quarter (t 0.25): plain local encouragement, the
same everywhere. Rivalry: inhibition from non-partners within reach R at β 0.5 (partners start as the cells within 2,
so rivalry acts only beyond that). Temperature 0.3. 20% of cells on at random to start, nothing held, ever.

## Three stages, one run

1. **Pattern** (sweeps 1–300): activity only, no learning.
2. **Bonding** (sweeps 301–900): every 20 sweeps, each cell that is on gets a new gate holding the other cells on
   within 4, unless one of its gates is already 80% on (C252's and C260's forming rule). New gates make their members
   partners, so rivalry between them stops: the bonds change the flow, which can change the pattern.
3. **Test** (afterwards, learning off): the grown assemblies (cells joined by formed gates, groups of 8 or more) are
   tested as memories. Cue a third of one (nearest a random member), 60 sweeps, read how much of the rest comes on
   (completion) and how much comes on outside it (spill). Then pairs of neighbouring assemblies (within 8) cued together:
   does each still complete (sharing room) or does one lose (competing)? Up to 10 assemblies and 5 pairs per run.

## What varies

- **rivalry's reach R**: none (no rivalry), 4, 6, 8 (always farther than encouragement's 2);
- **tiring**: none, or 0.25 (recovery 0.95).

4 runs each.

## Readings

Stage 1 and 2, at sweeps 300 and 900: cells on; **patches** (groups of on cells touching, 8 ways) and their mean size;
**spacing** (the strongest repeat distance in the sheet's activity, from its spatial frequencies; a regular pattern
shows a clear peak); how much the pattern stayed put through bonding (overlap of what's on at 300 and 900). Gates
formed. Stage 3: assemblies grown (count, sizes); completion and spill; in pairs, each one's completion.

A viewer records one run at R 6, with and without tiring: the sheet every 3 sweeps through stages 1 and 2, with cells
coloured at the end by the assembly they joined.

## What might happen

With no rivalry, I'd expect a flood (local encouragement alone spreads) and one giant assembly: not memory-like. With
rivalry reaching farther, the classic picture is spots spaced roughly by the rivalry's reach, growing farther apart as
R grows. Without tiring they'd freeze, and bonding would turn each spot into an assembly of roughly the spot's size:
memory-like if a cued third completes its spot without spilling. With tiring, spots in physics models often wander or
pulse, so bonding might smear assemblies together. It's quite possible the balance I've picked (β 0.5, t 0.25,
temperature 0.3) gives all-dark or all-on rather than spots; if so, that's the result, and any retry is disclosed.
