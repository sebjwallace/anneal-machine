# C424 · Follow your own: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-122 (per-pair responses), C423's corollaries. **Where it sits: exploratory.** On the main line (gene → engine; signal layer through the hook).

## Question (chosen by me)

C423: a kind that flees pulses sorts out of a mixed tissue but does not leave as a body, because it also flees its own kind's relays and loosens. Here the response is a **table by pair** (C409's response tables, per neighbour): when a cell fires, it looks at which neighbours passed the wave to it and crawls **towards** those of a kind it follows and **away** from those of a kind it flees. If each kind follows its own and flees the other, the push acts **between** groups and the pull **within** them. Does that finally split a tissue in two by rhythm?

## Design

- **Gene** `genes/follow-your-own.json`: C423's two kinds (identical type-blind cohesion; escape periods fast 30 to 35, slow 60 to 70; rest 8; crawl 0.1 for 6 steps); `respond[kind][neighbour's kind]`.
- **Arms** (seeds 1 and 2; 200 settling steps, then 5,000 with pulses; disc world radius 2.0):
  - **mixed, one-way**: fast follows both; slow follows slow, flees fast (`[[1,1],[-1,1]]`); C423's mixed disc.
  - **mixed, both ways**: each follows its own, flees the other (`[[1,-1],[-1,1]]`); mixed disc.
  - **pair, both ways**: the same table; C422's two touching discs.
- Comparison: C423's arms (slow flees every wave).

## Readings (every 500 steps)
- Own-firing by kind; **mixing** (random ≈ 0.5); **pieces** of at least 20 cells, their kinds and **purity**; pair arm: kind-centre distance relative to start.

## Predictions
- **mixed, one-way**: sorts (mixing below 0.2), and unlike C423 the slow cells gather into clumps of their own: at least one pure-slow piece (purity at least 0.9) of at least 200 cells.
- **mixed, both ways**: splits: at least one pure-slow and one pure-fast piece of at least 200 cells each.
- **pair, both ways**: the bodies part: centres at least 1.2 of start, and the largest piece has purity at least 0.9.

## Part 2 (added after Part 1's runs, before Part 2's code was written or run)

**Why Part 1 failed (by eye and readings).** All runs stayed one piece; the pair was pulled together (centres 0.39, 0.37 of start), as in C422; the mixed discs barely sorted (0.40 to 0.44). The fast beat still ruled the whole tissue (the slow kind's own firings went to zero), so inside the slow body the fast wave arrives **through slow neighbours**: "follow your own" sends deep slow cells back along the wave, towards the contact and the fast body. Only the slow cells on the border see fast relays. Judging by who passed the wave on cannot tell the groups apart while one beat crosses everything.

**The one fix: waves carry their source's kind, and each kind relays only its own.** A wave started by a fast cell is a fast wave all the way; a slow cell does not pass it on (and the other way round). Each kind therefore keeps its own beat (C422's equal arm showed bodies with their own beats hold). A cell touching a firing cell of the **other** kind's wave, when it is not resting, **senses** it without firing and crawls away from it (C423's away response, now aimed only at the other kind's waves); a cell firing in its own kind's wave crawls towards its source (towards, as before). Gene: `signal.relay = [[1,0],[0,1]]` (relay[kind][wave's kind]), `signal.respond = [[1,-1],[-1,1]]` (by wave's kind).

**Arms (seeds 1 and 2):** **mixed, coloured** (mixed disc), **pair, coloured** (two touching discs).

**Predictions:**
- **pair, coloured**: the bodies part: centres at least 1.2 of start; at least 2 pieces each with purity at least 0.9.
- **mixed, coloured**: sorts (mixing below 0.2) and splits: at least one pure-fast and one pure-slow piece (purity at least 0.9) of at least 200 cells each.
