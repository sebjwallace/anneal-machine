# C472 · Budding: hypothesis

Date: 2026-12-05. Backlogs B-128 and B-129. When the owner asked which direction pointed at novelty, I proposed this, and he agreed.

## The question
Two of today's findings point at each other:
- **C468:** growth at the heartbeat grows a finger from a tip that keeps renewing itself.
- **C469:** a body's wave meets itself on a seam; cells that let go there open a cut, and then the cut stops.

Put together, the finger grows until it is long enough for a second heartbeat to start at its other end (the old knob), before the tip's wave arrives there. The two waves then meet somewhere along the finger, and cutting there pinches a piece off. Each piece has its own heartbeat, so it keeps growing and budding in turn.

**Question:** does growth at the heartbeat plus cutting at the meeting line give budding: pieces of a typical size coming off, each carrying on?

## The mechanism
- **Charge** as C463, kick 0.3.
- **Growth** as C468: each firing on its own makes the heartbeat cell divide, if it has room (fewer than 5 touching). The daughter sits 0.03 away, pointing out, with a turn of ±0.5 radians.
- **Cut** as C469 Part 2: a cell driven to fire from opposite sides (the kicks that drove it, over the last 8 steps, cancel: their sum is under 0.3 of their count) 3 times is removed. It is taken out of the world, leaving no debris, as in C470.
- Start from a disc of 60 cells, with room for up to 500 living cells. At 500, growth pauses until cuts make room.
- 60,000 steps, three seeds.

**Arms:**
- **bud:** growth plus the cut.
- **grow-only:** growth, no cut (C468 at this setup).
- **grow-random-cut:** growth plus the same number of removals as the bud arm's run with the same seed, spread evenly over the run, at random cells. Does it matter where the cuts are?

## Measures
- Pieces over time (5 or more cells, by touching) and their sizes.
- Births and cuts.
- Whether pieces keep growing after they separate.

## Expectations
- **bud:** a finger grows as in C468; once it is several times the body's width, a second heartbeat appears at the knob, cells on the meeting line are removed, and the finger is cut. The tip piece carries on as a finger (its heartbeat is at its tip); the old knob, now shorter, gets a new heartbeat at its thinnest point and grows a new finger. Repeating: **a growing number of pieces of a typical size**, set by how far a wave travels before another heartbeat starts. A rough figure is a finger of about 20 to 40 cells.
- **grow-only:** long fingers as in C468, one piece, up to the cap.
- **grow-random-cut:** holes here and there, fingers broken at random points, pieces of every size.

## Doubts
- In a thin finger, cells have few neighbours, so many of them could become heartbeats. Meeting lines could then be everywhere, and the finger could be cut into crumbs (like C470's dust).
- Or the knob may never beat before the tip's wave arrives, so no second heartbeat starts, nothing meets, and no cut happens.

## Part 2 (written after Part 1 and a pilot, before Part 2 ran)
**What Part 1 found.** No budding. The bud arm grew long fingers just like grow-only (one piece in all seeds), and cuts were rare: 4 to 55 by step 60,000, most of them late. The second doubt was right: the tip's wave reaches the whole finger before any other cell fires, so the tip stays the only heartbeat and nothing meets. Part 1's results are kept in `part1/`.

**Pilot** (`pilot/`, grow-only, seed 1, 30,000 steps): a weaker kick between cells slows the waves, so the far end can fire on its own before a wave arrives.

| kick | firings on its own | collisions |
|---|---|---|
| 0.3 | 233 | 48 |
| 0.2 | 413 | 119 |
| 0.15 | 1,601 | 450 |
| 0.1 | 3,258 | 364 |

At 0.1 nearly every firing is a cell's own: the waves barely carry. 0.15 is chosen: many heartbeats, and waves that still travel and meet.

**The one change:** kick 0.3 → 0.15, in all arms (in the gene as `kick`). Everything else is unchanged.

**Expectation:** as in Part 1's bud expectation, with more meeting lines.
- **bud:** pieces cut off along them.
- **grow-only:** still one piece.
- **grow-random-cut:** pieces of all sizes.

The doubt now is the other one: too many heartbeats could cut the body into crumbs.
