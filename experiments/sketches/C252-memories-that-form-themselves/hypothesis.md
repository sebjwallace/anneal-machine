# C252 · Memories that form themselves: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner: every experiment since C238
used memories placed by hand. Here nothing is placed: the sheet is shown a stream of experiences and binds whatever is
on together, and we look at what it built. No structure is being sought.

## The world

A 64 × 64 sheet (this folder's own copies of the lab code and the sheet). **Twelve features**, each a patch of 20 cells
(radius 5) at a fixed random place on the sheet. An **experience** is two features shown together: one of 18 fixed
"usual" pairs, 80% of the time, or two features at random, 20% of the time. A feature is never shown whole: each
showing lights a random 60% of its cells (12 of 20), so no two showings are the same. 300 experiences in a random order.
The world is made by the code; the substrate is told nothing about features or pairs.

## The substrate and how it forms

Gates within radius r opening at t = 0.5 (C244, C245), temperature 0.25. The sheet starts with no gates at all.

Each experience is held on the page for 15 sweeps, so the substrate can complete what it already holds, then **forming**:
every cell that is on (shown or completed) gets a new gate holding the other cells on within r, **unless it already
has a gate with 80% or more of its members on** (it already explains this, so nothing new is formed). Then the page is
cleared. That is the whole rule: bind what is on together, but not twice. It is set by hand; declared.

Varied: radius r = 4 and 8; a local cap (C246) during learning and testing, none or 8 per 8 × 8 tile.

## Readings (after 50, 150 and 300 experiences)

- **What was built**: gates, cells with any gate, mean gate size, and cells with gates that belong to no feature
  (structure reaching beyond what was ever shown).
- **Completing a feature**: 30% of a feature's cells held (6 of 20), 40 sweeps, five trials per feature. The share of
  the feature's other cells on; the share on in its usual partners; in features it was never paired with; and cells on
  outside every feature (per feature size).
- **Two features together, tiring** (C249): 30% of both features of a usual pair held, tiring 0.25 (×0.95 recovery),
  400 sweeps; the correlation of the two features' activity at lag 0, and its strongest match and lag. The same for two
  features never shown together.

## What might happen (written down so surprises can be seen)

Features are only ever seen in part, and their parts overlap between showings, so many gates per cell should form, each
holding a different 60% sample. Whether that adds up to something that completes a whole feature from 30% is open.
Usual partners may become bound, so cueing one may bring its partner. Structure might creep outward from completed
cells into places never shown. With a cap, which cells are on during learning changes, and so does what is bound.
