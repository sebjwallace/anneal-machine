# C469 · Letting go: hypothesis

Date: 2026-12-05. Backlog B-129.

## The question
B-129 asks whether activity can carve a body: cells let go of their neighbours, making notches, holes and splits. Each new piece then has its own rim, its own heartbeat, and maybe carves further.

Earlier work:
- C418: death by age hollowed centres.
- C456, C457: fibers that tear under stress.
- C421: rhythm alone never split a body.

Nothing so far has had cells letting go **because of the waves**.

## What decides which cells let go
1. **Where waves collide.** A cell normally gets kicked from one side, by the front passing over it. If two waves meet head-on, a cell is kicked from opposite sides at about the same time.
   - Each cell keeps the directions of the kicks it got over the last 8 steps.
   - If it got at least 2 kicks and they roughly cancel (the average direction is shorter than 0.3 of one kick), that counts as a **collision**.
   - After 3 collisions the cell lets go.
   - A single pacemaker in a round body makes no collisions: its wave just reaches the far rim last. Collisions need two heartbeats, or a wave wrapping round a notch.
2. **Cells that beat on their own**, the heartbeats. A cell that has fired on its own 3 times lets go: the body loses its heartbeat, again and again.
3. **Random (control).** The same number of cells let go as in the collision arm (same seed and shape), spread evenly over the run, at random cells.
4. **None.** Nothing lets go.

## Letting go
- A cell that lets go becomes **type 1, which attracts nothing**. It keeps its personal space, so it can still be pushed, but it has no pull.
- It also leaves the charge network: it no longer relays, fires, or counts as a neighbour for draining. Electrically it is gone; physically it is loose debris that the rest can push away.
- Letting go is permanent.
- Type changes go through the engine's kind array, as in C466.

## Bodies
- A strip 6 cells wide and 60 long (360 cells). It is long enough for a second heartbeat to start at the far end before the first wave arrives (C466's strips had 2 to 3 heartbeats at times).
- A disc of 300 cells.
- C463's charge, C462 cohesion 0.25, 20,000 steps, three seeds.

## Expectations
- **collision, strip:** heartbeats at both ends; their waves meet somewhere in the middle. Cells there let go, **cutting the strip in two**. Each half then has its own heartbeat. If a half is still too long, a second heartbeat starts and it is cut again. The result is **pieces of a typical size**: a size a wave can cross before another heartbeat starts.
- **collision, disc:** few cuts at first, perhaps none, since one heartbeat makes no collisions. Any notch that does form lets the wave wrap round it, which makes collisions at the notch's far side and could deepen it into a cleft.
- **heartbeat:** the body's thinnest spot keeps leaving, so bumps are worn away (the opposite of C468). Expect a smoothed, shrinking body whose heartbeat moves around. Possibly it nibbles the body evenly from the rim: an eroding shape.
- **random:** scattered loose cells and small pits, no clean cuts and no typical piece size.

## A doubt
Waves may not collide cleanly. Wavefronts are a few cells deep and ragged, so cells near a meeting point may get kicks from oblique sides, and the threshold may catch either too few cells or a broad, fuzzy band. I'll check where collisions happen (a map) before reading too much into any cut.

## Part 2 (written after Part 1, before Part 2 ran)
**What Part 1 found:** the doubt was right. The collision test fired everywhere. With nothing letting go, the arm recorded 25,000 to 28,000 events over every row, so in the collision arm nearly every cell let go (269 to 325) and the body dissolved.

**Why:** a wavefront is a line of cells firing together. Each cell was also recording kicks from the neighbours on either side of it in the same front. Those kicks point in opposite directions, so they cancel, even though they arrive while the cell is resting and do nothing.

**The fix (one change):**
- Only kicks that actually land are recorded, meaning the cell isn't resting.
- The test is made when the cell fires, on the kicks that drove it (the last 8 steps).
- A collision means the cell was driven to fire from opposite sides.
- Everything else is unchanged. Part 1's results are kept in `part1/`.

**Expectation:** with nothing letting go, collisions should be rare. In the strip they should fall in one or two zones where the end heartbeats' waves meet. In the disc there should be almost none.
