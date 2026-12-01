# C251 · Phases on a sheet: findings

Run: `node run.js` (under a minute); `node lab/test-gated.js` first (four tests). Deterministic. Design in
hypothesis.md, written before any code was run, including the rule for classing each pair. Date: 2026-12-01. An
exploration of the owner's question, not built to produce any phase relation. **Nothing was changed after the run.**

**Accepted crutches:** memories placed by hand; four neighbouring memories cued at once, corners held by the code; the
cap as a rule after each sweep (ranking by gate margin less tiredness); rates, thresholds, temperature by hand; the pair
rule's thresholds.

## In short

Putting radius, local sparsity and tiring together with four neighbouring memories on at once mostly produced **memories
locked in step**, and, where competition acted without tiring, **memories trading activity in opposite directions**.
**Memories on together at different phases** (the owner's question) appeared, but rarely: 0 to 10% of pairs, depending
on the setting.

- **Tiring with no cap or a loose cap: in step.** 54 to 73% of pairs moved together (r = 6, no cap, tiring 0.25: 73%).
  Neighbouring patches share cells, and C250 found shared cells pull memories into step.
- **A cap with no tiring: opposite.** With nothing tiring, a tile cap made neighbouring memories trade cells: when one
  gained, the other lost (17 to 40% of pairs opposite). Not rhythm, since nothing rises and falls on its own: noise
  moving the shared tiles' slots from one memory to the other.
- **Tight caps with tiring: mostly unrelated.** At 4 or 8 per tile, the memories were mostly off (8 to 30% of their
  cells on) and their activity rarely matched in any way (65 to 90% unrelated), with some opposite pairs at r = 8.
- **Offset pairs, on together at different phases: rare.** At most 10% of pairs (r = 8, no cap, tiring 0.25, at a lag of
  about 21 sweeps), usually 0 to 6%.
- **Without tiring and without a cap**, all four memories were simply on, all the time.

## Results (8 trials, 48 pairs per setting)

| r | cap | tiring | in step | opposite | offset (lag) | unrelated | on at once (of 4) | each on |
|---|---|---|---|---|---|---|---|---|
| 6 | none | 0 | 0% | 0% | 0% | 100% | 4.0 | 99% |
| 6 | none | 0.25 | **73%** | 0% | 2% (51) | 25% | 1.7 | 35% |
| 6 | none | 0.5 | 63% | 0% | 2% (5) | 35% | 1.1 | 21% |
| 6 | 16 | 0 | 2% | 17% | 0% | 81% | 4.0 | 73% |
| 6 | 16 | 0.25 | 63% | 0% | 6% (46) | 31% | 1.7 | 31% |
| 6 | 8 | 0 | 0% | **31%** | 0% | 69% | 3.1 | 50% |
| 6 | 4 | 0.5 | 10% | 0% | 0% | **90%** | 0.4 | 8% |
| 8 | none | 0.25 | 67% | 0% | **10% (21)** | 23% | 2.2 | 51% |
| 8 | 16 | 0.5 | 50% | 0% | 6% (25) | 44% | 1.3 | 27% |
| 8 | 8 | 0.25 | 8% | 27% | 0% | 65% | 1.6 | 30% |
| 8 | 8 | 0.5 | 17% | 6% | 6% (35) | 71% | 1.1 | 21% |
| 8 | 4 | 0 | 6% | **40%** | 0% | 54% | 2.8 | 34% |

Selected rows; all 24 in `out.txt`. "Unrelated" includes memories that were flat (on all the time, or off) as well as
ones whose activity didn't match.

## Reading the settings

**Shared cells win when memories tire.** The four cued memories were neighbours, so their patches overlapped. With
tiring, overlap acted as C250's sharing did: it pulled them together. On average 1.1 to 2.2 of the four were on at
once, and the ones that were on tended to rise and fall together.

**Competition without tiring makes trading, not turns.** Under a cap, neighbouring memories competed for the slots in
shared tiles. With no tiring, nothing drove a memory off on its own, so instead of taking turns they drifted: noise moved
slots between them, one up as the other went down. Adding tiring at the same caps mostly removed this (r = 6, cap 8: 31%
opposite without tiring, 2% with tiring 0.25), as tiring took the memories down together.

**Tight caps quieten everything.** With 4 per tile and tiring, each memory was on for 8 to 19% of its cells on average,
and most pairs showed nothing in common in time.

**Offsets were the exception.** C250 found that two memories sharing nothing keep an offset and are often on together.
Here the cued memories always shared something (they were chosen as neighbours), and a memory spread over a sheet has a
weak rhythm of its own (C250, Part A), so cross-correlations were mostly weak or at zero lag. The few offset pairs had
lags of 5 to 51 sweeps.

## What it means (observations for the table)

- **On a sheet with tiring, neighbours tend to lock together** through the cells they share; this is the most common
  relation in time between memories on at once.
- **A cap without tiring produces a different relation: trading**, opposite-going fluctuations between neighbours
  competing for the same tiles, driven by noise, not by any rhythm.
- **Concurrent memories at different phases are possible but rare here.** In this setup they needed memories coupled
  weakly enough not to lock together and strongly enough to keep a steady offset; neighbours on a sheet mostly fall on
  one side or the other.
- Not engineering phases in, this is where the plain ingredients landed. It doesn't say phases can't arise; it says
  these ingredients, combined this way, mostly don't produce them.

## What was given by hand (how much to trust it)

The choice of four neighbouring memories (so they interact); held corners (they never tire); the pair rule and its
thresholds (offsets need a match of 0.5 or more, strict for the sheet's weak rhythms); the cap's ranking; 8 trials per
setting.

## Noted, not pursued

Cued memories that are not neighbours (C250's unlinked case on the sheet); changing what is cued partway through (the
owner's idea of content flipping memories between phases); a weaker threshold for "offset" given the sheet's weak
rhythms; longer runs.
