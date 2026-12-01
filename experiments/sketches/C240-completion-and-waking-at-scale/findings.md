# C240 · Completion and waking at scale: findings

Run: `node run.js` (about half a minute); `node lab/test.js` first, eight tests. Deterministic. Design and expectations
in hypothesis.md, written before any code was run. Date: 2026-12-01.

**One reading added after the first run (disclosed):** the share of item cells also used by another item ("reuse"), to
explain the errors of the own-cells page. Every other number is unchanged from the first run (kept as
`out-first-run.txt`).

**Accepted crutches:** items formed by C239's strain-felt rule ("the s most driven cells win", forming once per item);
random items; θ, T and exclusion set by hand (C238, C239); the woken rule (half an item's cells on for 10+ sweeps); and
the **own-cells page**, where the code knows which cells belong to the cued item. That page stands for a page arriving
already in context. It separates two causes; it is not a proposal.

## In short

Three of the old results needed correcting, and one picture came out of them.

- **Waking happens, and strain still brakes it after one step, but the flood C226 found never came.** With a symbol's
  whole column switched on, the items woken were exactly the direct neighbours (those sharing 3 or more places), with
  no chains, at every load, including the load where C226 woke all 320 items. The flood was a property of one cell per
  symbol.
- **Completion from half an item crowds much sooner when the page carries no context.** With whole columns written,
  rival items sharing two of the three written symbols win often: 31% clean at the heaviest load with 12 symbols, 3% with
  6, and the errors are wrong answers.
- **When the page carries context (only the cued item's cells), completion holds up far better and waking almost
  disappears.** Memories formed with strain felt have cells of their own, so they don't touch each other unless their
  cells were reused, and they were reused only when columns filled up.

The picture: **two memories meet through a shared symbol only when the symbol is switched on without context** (its
whole column). Lit that way, a symbol is a meeting point for everything that uses it: that connects memories, and it
also crowds them. Lit in context, memories stay clean and separate. On this substrate the context-free symbol is the
only thing that joins similar memories.

## Results (100 trials per measure, setting and page)

| Symbols | Items | Waking count | Reuse | Page | Completion: clean (wrong) | Woken (through a chain) | First item at the end: clean |
|---|---|---|---|---|---|---|---|
| 12 | 20 | 0.10 | 7% | column | 95% (1%) | 0.1 (0.0) | 93% |
| | | | | own | 98% (0%) | 0.1 (0.0) | 96% |
| 12 | 80 | 0.53 | 3% | column | 88% (8%) | 0.4 (0.0) | 99% |
| | | | | own | 93% (0%) | 0.0 (0.0) | 97% |
| 12 | 320 | 3.11 | 76% | column | **31% (38%)** | 3.5 (0.1) | 80% |
| | | | | own | 81% (0%) | 1.9 (0.0) | 77% |
| 6 | 20 | 1.50 | 17% | column | 81% (6%) | 1.4 (0.1) | 92% |
| | | | | own | 86% (0%) | 0.6 (0.1) | 79% |
| 6 | 80 | 4.95 | 32% | column | **37% (36%)** | 4.9 (0.0) | 98% |
| | | | | own | 74% (0%) | 0.8 (0.1) | 55% |
| 6 | 320 | 19.62 | 100% | column | **3% (71%)** | **20.2 (0.0)** | 100% |
| | | | | own | 39% (7%) | 15.6 (4.3) | 24% |

"Wrong" is the share of free places holding only another symbol; the rest of the errors were blurred places (two
symbols); no place was ever empty. Full table in `out.txt`.

## Waking: the brake holds, the flood is gone

With whole columns written for one sweep and then let go, the number of items woken matches the waking count almost
exactly in every setting (0.4 against 0.53, 3.5 against 3.11, 4.9 against 4.95, 20.2 against 19.62), and almost none
woke through a chain (0.1 at most). The direct neighbours wake: their cells in the shared columns hold each other on.
Their other places are refused, because the first item holds those places (strain), so they can't complete and can't
wake anything further: C226's brake, exactly. And the first item mostly survives clean (80 to 100%), more often than in
C226, where waking wore it into a mixture.

**What didn't happen: the flood.** C226 woke every one of 320 items at a waking count of about 20. Here, at 19.62, the
twenty or so direct neighbours woke and nothing else. In C226 each symbol was a single cell, so every item using it got
that cell's full support, and at high load a refused place was outvoted. Here each item's support comes only through
its own cells, and the first item's cells at a place outweigh any one neighbour's. **C226's flood belongs to one cell
per symbol, not to associative memory.**

## Completion: crowded without context

**With whole columns written**, every item sharing two of the three written symbols is called at the free places (2 s
of support against θ = 1.5 s) and competes with the cued item (3 s). The cued item usually wins at light load (95%, 88%),
but the rivals multiply with load, and they win outright, giving wrong answers rather than blurs: 38% of free places
wrong at 12 symbols and 320 items, 71% at 6 symbols and 320 items. As predicted, crowding comes earlier than it would if
"shares a symbol" didn't mean "is woken by it".

**With the item's own cells written**, the rivals get no support at all unless they share cells with the cued item, and
the errors are blurs, not wrong answers (0% wrong everywhere except at full reuse, 7%). Completion held at 93 to 98% where columns had
room and fell where they didn't: 81% at 76% reuse, 39% at full reuse (6 symbols, 320 items: about 53 items per symbol
competing for 64 cells each).

## Waking without context: almost none

With the own-cells page, waking all but disappeared where cells were rarely reused: 0.0 to 0.1 items with 12 symbols up to 80 items, under 1 with 6 symbols up to 80 items. What did wake came
from reused cells: items sharing four or more places merge by design (C239's boundary), and at heavy load cells are
shared because columns are full. Only at full reuse did chains appear (4.3). The first item ended less clean under this
page (55% and 24% at the heavier settings): with only its own four cells per place written, it holds each place less
firmly against items that share its cells.

## What it means

- **Waking (CLM-86) stands, with a correction:** completion through overlap, braked by strain after one step. The flood
  far up was a small-substrate effect. That is good news for scale: a large substrate held this way doesn't run away.
- **Completion (CAP-3) stands, but how a cue arrives matters as much as the substrate.** A context-free cue lights every
  memory that uses its symbols and the substrate has to fight them off; a cue in context goes straight to its memory.
- **The deeper point, with some pushback:** on a substrate formed with strain felt, memories share nothing but their
  symbols' columns. That keeps them clean, but it means two similar memories have no structure in common: nothing that
  says "these two are alike" except a symbol lit without context. The owner's picture of abstraction, overlap between
  memories becoming a shared part, needs some sharing to exist. Strain-felt forming, as tested, prevents it below the
  merging boundary. Where shared parts and kinds come from on this substrate is the open question C224 left, now
  sharper.

## What was given by hand (how much to trust it)

The forming rule (C239's); random items; the own-cells page (the code chooses the cells); the woken rule; one sweep then
let go. The two pages are extremes: a real page would likely bring partial context.

## Open

- A page that brings partial context (some of the item's cells, some of the column), between the two extremes.
- Where shared parts come from: memories sharing a symbol in the same place could share some cells there, if forming
  allowed it. That is the separation-against-reuse question from C238, now for completion.
- Stickiness and sparsity are next on the re-check list.
