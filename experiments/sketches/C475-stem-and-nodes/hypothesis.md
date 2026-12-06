# C475 · Stem and nodes: hypothesis

Date: 2026-12-05. Backlogs B-128 and B-123.

## Why
The owner stepped back. Today's forms (fingers, lobes, hubs with tendrils, rosettes) are interesting but look arbitrary. The global aim is organic, modular structure: regular, with some irregularity. Novelty search stays, but within that direction.

My reading of why the forms are arbitrary: nothing in them had its own fixed length. Every placement depended on the whole body's shape at that moment. The earlier regular results (segments in C398 and C417, setting in C426) had a repeating cause with a set spacing; B-123 calls these growth at an edge, a set spacing, and setting.

Today gave two of those:
- **growth at an edge, driven by the body's own rhythm** (C468);
- **an intrinsic reach:** how far a beat carries before another heartbeat can take hold (C473).

## The idea
Grow a stem at its tip, and let cells pass the beat on more weakly as they age (C474's "old cells pass weakly").
- The tip is young, so the young stretch behind it carries the tip's beat strongly.
- Further back, the cells are older and carry weakly.
- Once the stem behind the tip has aged enough, the tip's beat no longer controls it. A new heartbeat should take hold there and start a side branch or bulge: a **node**.
- Then the tip carries on and the next node starts further along.

Since the tip adds about one cell per beat, and cells weaken over a fixed time, the weak zone starts a fixed number of cells behind the tip. **Node spacing should be regular, set by how fast cells age.** This is clock-and-front again, with the clock being each cell's own ageing and the front being the heartbeat's growth.

## The setup
- C474's sim: growth at the heartbeat, C463's charge, the room rule, daughters placed outward. Each firing cell's kick is 0.3 at birth, falling evenly to 0.15 over `ageSpan` steps.
- Start from 60 cells, grow to 700. 100,000 steps, two seeds.

**Arms:**
- **ageSpan 5,000, 10,000 and 20,000:** if the mechanism works, spacing grows with ageSpan.
- **fixed 0.3:** cells never weaken. One finger, C468; no nodes expected.

## Measure (computed in the sim, not by eye)
- **New growing point:** a birth whose parent is more than 3 touching-steps (hops through touching cells) from every cell born in the last 2,000 steps. It isn't continuing an existing tip.
- **Spacing:** for each new growing point, its hop distance to the nearest earlier new growing point. All cells survive here, so earlier sites stay.

**Regular** means spacings that cluster (coefficient of variation below about 0.3) and whose mean rises with ageSpan.

## Expectations
- **ageSpan arms:** stems with nodes. Spacing in hops roughly proportional to ageSpan: about ageSpan divided by the time per beat (about 190 steps), about 25 to 100 cells. Irregular in detail, regular on average.
- **fixed 0.3:** few new growing points, and those few are irregular (C468's occasional jumps).

## Doubts
- C474's "old cells pass weakly" made a hub with tendrils, not a stem with nodes. The branches came off the old core. That may happen again: the old core is the weakest region, so it may keep making the new heartbeats, not the stem.
- Growth is faster when many heartbeats run at once, so "one cell per beat" may not hold, and the spacing may not scale.

## Part 2 (written after Part 1, before Part 2 ran)
**What Part 1 found.** The first doubt was right. In every ageing arm the body became **a weak hub with 4 or 5 tendrils** (C474's form again, with more cells). There were no nodes along stems. The tendrils grow from the hub, which is the oldest and weakest region and keeps making new heartbeats. With cells that never weaken, there were long fingers with 1 to 3 arms.

The in-sim measure of new growing points didn't work. It counted firings after growth had stopped at the cap (thousands of "points"), and a 3-hop threshold is too small. It's replaced by an arm count from the final shape (`arms.py`): clusters crossing rings round the densest point. Part 1's results are in `part1/`.

**The fix (one change): setting,** B-123's third primitive. A cell that has fully weakened (age at least `ageSpan`) can no longer divide. It still fires and relays as before. The hub, being oldest, then stops sprouting. New growth can only come from young cells, at tips and along the young stretch of a stem. If the reach idea is right, nodes should now appear along stems.

The in-sim growing-point test now also requires that the division actually happens, below the cap. The arm count and the sheet are the main evidence.

**Arms:** ageSpan 5,000, 10,000 and 20,000, two seeds. The fixed arm is unchanged from Part 1 (setting never applies), so it isn't rerun.

**Expectations:**
- Stems that grow at their tips and sprout side branches at roughly even intervals behind them, the interval rising with ageSpan.
- **Doubt:** with the hub set, a stem may just grow as one finger (C468), with side branches only where the stem kinks.
