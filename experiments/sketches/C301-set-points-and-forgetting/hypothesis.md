# C301 · Set points and forgetting: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-52, the last of the adaptive set points
thread (the owner's go-ahead). **Where it sits: in between.** Adaptive set points on a substrate that learns, asked through
forgetting: what happens to things the world stops showing?

## The substrate and learning

C296's tire arm: C294's local learning (per-cell growth with the partner search, per-gate pruning), no wipe, tiring 0.05 / 0.9,
temperature 0.2, offset speed 0.05, running average 0.01, offsets bounded ±10. C284's world of 64 things in 32 pairs.

## The set points (three arms)

- **fixed**: every target 0.03 (C296 as run).
- **own**: each cell's target drifts towards its own running average at **0.0003** a sweep (C298, C299: a speed that lived).
- **shared**: as own, but towards half its own average and half its 5 × 5-module neighbourhood's (C300, w = 0.5).

Drift is on from the first episode (the world is active from the start, so there is no silent start; C299's lesson).

## Two phases

1. **Learning** (1,200 episodes of 60 sweeps): as C296: each episode shows one of the 32 pairs (80%) or a random non-pair.
2. **Neglect** (1,200 episodes): the pairs are split at random into **kept** (16 pairs, 32 things) and **neglected** (16 pairs).
   Each episode shows a kept pair (80%) or a random non-pair of two kept things. **Neglected things are never shown.** Learning
   carries on.

## Readings

After each phase: **recall** as C296 (each thing held 3 sweeps on a cleared sheet, 30 free, offsets and targets as they stand,
no learning), partner's modules lit against others', for kept and neglected things separately; **partner gates** for kept and
neglected pairs; for kept and neglected things' cells: mean target, mean offset, **sealed** cells (target below 0.001). Every 200
episodes: gates, partner gates kept / neglected, the neglected cells' share on, mean target and offset (kept / neglected).

## The arithmetic, done beforehand

- **During learning** each thing is in about 1 episode in 20 (2 things of 64 shown per episode, partners preferred); its cells are
  on for part of those. Their average sits near the target, and with drift at 0.0003 (a timescale of about 3,300 sweeps, 55
  episodes) the targets follow each cell's typical level without falling far between showings. I expect learning much as C296
  (about 1,460 partner gates; recall about 13%) in every arm, give or take.
- **During neglect** a neglected thing's cells get no input for 72,000 sweeps. Their average falls towards 0 unless something lights
  them (spontaneous firing, relay from kept things through stray routes).
  - **fixed**: target 0.03 against average near 0, so their offsets fall steadily (0.0015 a sweep) until they fire by themselves
    (near −5, C298): **neglected things will wake spontaneously**, a kind of replay, and may relight their partners through their
    learned routes. Their wiring is mostly kept (pruning needs the source to be on and the cell not to follow).
  - **own**: the target follows the average down: over 72,000 sweeps, e^−22 of its start, effectively 0. Offsets stop falling once
    the target is 0 (C299). **Neglected things should seal**, their wiring intact but their cells never firing; recall of a neglected
    thing, held on, depends on its partner's cells answering with sealed expectations and whatever offsets they stopped at. I
    expect neglected recall near 0: **forgetting by expectation, not by wiring**.
  - **shared**: a neglected thing's 4 modules are scattered among kept and neglected things' modules; half its neighbourhood (on
    average about half the sheet is kept things) stays active, so its target is pulled up to roughly half the neighbourhood's level,
    about 0.01. **Neglected things should not seal**, and their offsets should fall slowly towards firing: they stay wakeable,
    perhaps waking by themselves now and then.

## What counts as "something emerging" (set beforehand, in general terms)

A difference between the arms in what happens to neglected things: sealed, spontaneously waking, or kept wakeable; whether their
recall survives and whether their wiring does; and what the kept things' learning does alongside (more or less recall than with
fixed set points).

## What might happen

My guess: learning similar in all arms. After neglect: fixed keeps neglected recall (wiring kept, offsets fallen low, things waking
by themselves); own seals the neglected things and their recall falls to about 0 though their routes remain; shared sits between,
neglected things unsealed and recall partly kept. The surprise to watch for: neglected things waking spontaneously and being
relearned (or mislinked) through what they wake beside.
