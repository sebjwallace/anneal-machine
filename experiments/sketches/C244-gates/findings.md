# C244 · Gates: findings

Run: `node run.js` (about two and a half minutes); `node lab/test.js` (eight tests) and `node lab/test-gated.js`
(three) first. Deterministic. Design in hypothesis.md, written before any code was run. Date: 2026-12-01. An
exploration: a change of structure, watched.

**One check added after the first run (disclosed):** at t = 0.75 completion fell to 0% while strain was still felt, so
completion was measured against how much of an item is written (one to five places of six). Parts A and B are unchanged
from the first run (`out-first-run-A.txt`, `out-first-run-B.txt`; every line of them appears unchanged in `out.txt`).

**Accepted crutches:** the memories' cells (chosen at random in Part A as in C238; formed with strain felt on a pooled
substrate in Part B, then given to both twins); one gate per memory per cell, built by the code; t, gate size, exclusion
and temperature set by hand; the own-cells page where used.

## In short

Giving cells gates, so each cell weighs each of its memories separately instead of adding everything up, changed almost
every dynamic seen since C238. With gates opening at half their members (t = 0.5):

- **Wholes held even with one cell per digit.** C217's substrate, where pair bonds couldn't add, answered every sum
  right. The stray cells of C238 stopped mattering at any column size.
- **Completion held up under load** far better than pooled support (92% against 25% at heavy load; 92% against 23% with
  every cell reused).
- **Gaps stopped filling from a single shared symbol.** C241's false recall (noise completing an item from one shared
  symbol) fell from 100% to 0%.
- **Waking nearly stopped.** Neighbours sharing three of six places no longer held on after the first item was let go:
  0.1 to 2.9 woken, against 0.7 to 19.3 pooled.
- **A sharp floor appeared on how much of a memory is needed.** Below half an item, nothing completed; from half, almost
  everything did. Raise t to 0.75 and the floor moves to four places of six. Pooled support has no floor: it completed
  92% from a single place, through noise.
- **Strain was felt at the misfit in every arm and setting** (100%).

Low thresholds (t = 0.25) behaved much like pooled support. Gates of 8 sampled members fell in between.

## Part A: sums with cells chosen at random

Right answers (660 questions per setting; every error was a wrong digit, never blurred or empty, except 1% empty once).

| K (cells per column), s | pooled | gates t 0.25 | gates t 0.5 | gates t 0.75 | gates of 8, t 0.5 |
|---|---|---|---|---|---|
| 1, 1 (C217's one cell per digit) | 25% | 14% | **100%** | 99% | 100% |
| 4, 4 (every sum on the same 4 cells) | 23% | 64% | **100%** | 100% | 77% |
| 8, 4 | 42% | 57% | 97% | 100% | 77% |
| 16, 4 | 66% | 53% | 97% | 100% | 77% |
| 64, 4 | 95% | 48% | 98% | 100% | 77% |

**Wholes without size.** C217 concluded an assembly needs a cell of its own; C238 found that large columns can stand in
for it. With gates, neither is needed: one cell per digit, or every sum sharing the same four cells per digit, and sums
are held. A result cell has a separate gate for each sum it belongs to, so "2 with something" and "something with 3" sit
in different gates and never add up. The gate is the whole, held on the cell itself.

**How the threshold sets it.** At one cell per digit a gate has two members. At t = 0.5 it opens on one member, but its
margin grows with each member on, so the gate seeing both operands drives its cell far harder and wins (100%). At
t = 0.25 one member already gives a strong margin, everything that shares an operand is driven, and it does worse than
pooled. Gates of 8 sampled members did the same (77%) at every column size: sampling makes some wrong sums' gates see
enough of one operand by chance, whatever the size.

## Part B: items formed with strain felt

| Setting | Arm | Completion (column · own cells) | False recall | Misfit strain | Woken (chains) | First item clean after |
|---|---|---|---|---|---|---|
| 12 symbols, 80 items | pooled | 79% · 95% | 100% | 100% | 0.7 (0) | 93% |
| | gates t 0.5 | **97% · 100%** | **0%** | 100% | 0.1 (0) | 100% |
| | gates t 0.75 | 0% · 0% | 0% | 100% | 0.1 (0) | 100% |
| 12 symbols, 320 items | pooled | 25% · 81% | 100% | 100% | 3.4 (0) | 82% |
| | gates t 0.5 | **92% · 99%** | **0%** | 100% | **0.3** (0) | 100% |
| 6 symbols, 320 items | pooled | 2% · 23% | 100% | 100% | 19.3 (0) | 100% |
| | gates t 0.5 | **42% · 92%** | **3%** | 100% | **2.9** (0) | 100% |

(t = 0.25 and gates of 8: see `out.txt`. t = 0.25 tracked pooled closely, with somewhat better completion; gates of 8
did well in context (73 to 100%) but brought false recall back to 97 to 100%.)

**Completion under load.** Pooled, a cue lights every memory using its symbols and their support adds up (C240's
crowding). Gated, a rival memory's gate sees only what that memory shares with the cue, usually well under half, and
stays shut. Even with every cell reused (6 symbols, 320 items), half an item written in context completed 92% of the
time, against 23%.

**False recall gone.** C241 found that, pooled, an item sharing one written symbol with the cue completes into the empty
places through noise. Gated at t = 0.5, one shared symbol is 4 of 23 members, far below the 11.5 needed, and noise can't
bridge it: 0% and 3%.

**Waking nearly gone.** Pooled, a neighbour sharing three places held its shared cells on after the first item was let
go (C240, C226). Gated, those cells' gates see 11 of 23 members (three places, less the cell itself) against 11.5
needed, just short, so they fade. What remains (0.1 to 2.9) is probably neighbours sharing four or more places. Without
it, the first item ended clean 100% of the time in every setting.

## The check: a floor on how much is needed

Completion in context by places written (12 symbols, 80 items):

| Arm | 1 of 6 | 2 of 6 | 3 of 6 | 4 of 6 | 5 of 6 |
|---|---|---|---|---|---|
| pooled | 92% | 92% | 97% | 97% | 98% |
| gates t 0.5 | **0%** | **0%** | 97% | 99% | 100% |
| gates t 0.75 | 0% | 0% | **0%** | 100% | 100% |
| gates of 8, t 0.5 | 24% | 97% | 99% | 98% | 99% |

Gates make a sharp step: nothing below the threshold, nearly everything at or above it. Pooled support completed from a
single place (one place is 4 cells of support, under θ = 6, so these completions are noise, C241's warm temperature at
scale). With gates, the threshold t is the share of a memory needed to bring it back, and that is a property that can
be turned.

## What it means (observations for the table)

- **Gates are a structural change that removes three things seen since C238**: wrong wholes from cells shared by chance,
  gap-filling by noise, and waking. Whether those are losses or gains isn't this experiment's question. Waking, in
  particular, was how memories stirred their neighbours, and it nearly vanished.
- **The whole lives in the gate.** With gates, holding "this and that together" needs neither a cell per memory (C217)
  nor large columns (C238).
- **A new property: the threshold sets a minimum cue.** Pooled support degrades gradually and leans on noise; gates
  switch at a set share of a memory. Turned up, memories need more of themselves to return, but misfits are still felt.
- **Strain survives the change.** In every arm and setting a misfit strained the item's own cells at the changed place.
- **Sampled gates** (8 members) are not a smaller version of full gates here: they let chance overlaps open gates, so
  false recall and wrong sums return.

## What was given by hand (how much to trust it)

One gate per memory per cell, holding all the memory's other cells (or a random 8), built by the code rather than formed;
the memories' cells (random, or formed on a pooled substrate); t, exclusion, temperature; the own-cells page. The gated
margin (members on − t × size) is a choice that keeps C216's form; other ways of turning a gate into a drive (open or
shut only) weren't tried.

## Noted

Things seen, not pursued: what the near-loss of waking does to everything built on it; a gate that is only open or
shut, with no margin; gates formed by learning rather than built by the code.
