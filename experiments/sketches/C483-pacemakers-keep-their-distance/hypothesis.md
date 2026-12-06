# C483 · Pacemakers keep their distance: hypothesis

Date: 2026-12-06. The owner agreed to step sideways after C482.

## Why
C479 to C482 grafted the heartbeat onto the body plan: C375's module tissue was grown in one run, saved, loaded into the engine, labelled, and the beat run on top. It gave real results (independent modules, one outgrowth per pacemaker, three spaced lobes in one seed). But most of the trouble came from the joins between runs:
- the loose halo;
- forces that squeezed a growing body;
- small modules swallowed.

Looking back, the common thread is **centres that compete, kept apart by a reach.** The body plan's modules came from an activator–inhibitor with a reach. The number of outgrowths came from which pacemakers won their own beat.

So here the heartbeat gets **its own reach**, in one growing body from a small start, with nothing loaded:
- any cell can become a pacemaker;
- a pacemaker that fires holds off would-be pacemakers within a set distance;
- waves fade after a set number of relays, so one pacemaker can't drive the whole body.

If units, rhythms and outgrowths all come from this one dynamic, the units should space themselves out. As the body grows, new pacemakers should appear in the gaps: more units of the same size, as C375's modules did.

## The world
- The expression engine, one kind, personal space 5 over 0.035, C462's cohesion 0.25 over 0.035 to 0.07 (as C468).
- Start: 40 cells in a small disc; growth by parking cells, cap 600.
- Contact (who kicks whom, and room) within 0.05.

## The beat (per cell)
- **Charge:** `v += gain − leak·v`, leak 0.012, fire at 1, rest 40. **Gain = 0.011 + 0.005·p**, where **p is the cell's pacemaker drive**, between 0 and 1.
  - At p = 0, the charge settles at about 0.92, below threshold, so the cell fires only when kicked: a relay.
  - Above p ≈ 0.2, the cell beats on its own. At p = 1 its period is about 155 steps.
- **Drive:** p rises slowly towards 1, at rate 0.0005 per step, and falls with the cell's suppression `h`: `dp = 0.0005·(1 − p) − 0.002·h·p`.
- **Suppression (reach R):** each time a cell fires on its own, every other cell within distance R gets `h += 1`. `h` decays at 0.002 per step. So a beating pacemaker keeps the drive of cells around it low, and cells beyond R are free to become pacemakers.
- **Waves that fade (reach H relays):** a cell firing on its own starts a wave at relay 0. A cell fired by a kick is one relay further than the cell that kicked it. A cell at relay H fires but kicks no one: the wave has worn out. Kick 0.12 (one kick is enough to fire a relay cell).
- Both reaches are genome numbers. R is a distance; H is a count of cells.

## Growth (C481's rule)
- Each time a cell fires on its own, one cell divides: the cell **its wave reached last**, among cells with room (fewer than 5 in contact). If none has room, nothing grows (counted).
- The daughter is placed 0.03 away, pointing away from its neighbours (±0.5 rad), and starts with p = 0.

**Pilot (6,000 steps, full, seed 1; looked at before the run).** Two things showed up:
- **Half the own beats grew nothing.** The cell that starts a beat is not always the same cell within a pacemaker region, so "the last wave this cell started" was often empty. Growth instead goes to **the end of the last wave that passed through the firing cell**, whichever cell of its region started that wave. This is the region's previous wave.
- **Growth is slow.** One pacemaker beats about every 175 steps, so the run is lengthened to **150,000 steps**, which the engine does in about two minutes at this size.

## Arms (two seeds each, 150,000 steps)
- **full:** R = 0.3 (about 8 cell spacings), H = 8.
- **no fade:** R = 0.3, H unlimited. Waves cross the whole body, so the fastest pacemaker overdrives the rest. Expect one pacemaker and one finger, as in C468.
- **no hold-off:** R = 0, H = 8. Nothing spaces pacemakers. Expect many pacemakers crowding, small and short-lived.
- **random place:** full's beat, but the dividing cell is any cell with room. Expect round.

## Measures (every 1,000 steps)
- **Pacemakers:** cells that fired on their own in the last 1,000 steps. Count them, and their spacing: mean distance from each to its nearest other pacemaker.
- **Cells per pacemaker** as the body grows. If units carry their size, this stays steady while the count rises.
- Births, skips, elongation; outgrowths by eye; a video.

## Expectations
- **full:** one pacemaker while the body is smaller than a wave's reach. Then new pacemakers appear as the body grows past it, spaced at about the larger of R and the wave's reach. Cells per pacemaker stays roughly steady (say within a factor of 1.5) from the second pacemaker on. Growth goes to each pacemaker's wave end, giving several lobes spaced around the body.
- **no fade:** one pacemaker throughout, one long finger.
- **no hold-off:** pacemakers too many and too close, spacing well under R. Growth scattered.
- **random:** round.
- **Risk:** pacemakers may flicker, moving each time a new one appears, so territories never settle and lobes smear. Watch whether pacemakers persist (the same cell for many thousand steps).
