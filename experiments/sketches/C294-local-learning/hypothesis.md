# C294 · Local learning: design and what might happen

Written before any code for the run was written or run (the lab's gate removal was added and tested first). Date:
2026-12-02. Technical item T-01, the owner's go-ahead. **Where it sits: in between.** It asks whether the learning results
of C283 to C289 hold when the crutches they rested on are removed; either answer is useful.

## The problem (from the disclosures)

The learning experiments' growth and pruning were decided by the experiment code from **module-level "lit"** (12 of a
module's 16 cells on at once), with **growth's source chosen among co-lit modules by the code**, and the sheet **wiped clean
between episodes** by hand. No cell knew any of this.

## The local rules (what each cell and gate can see)

Bundles become **per cell**: each cell has up to four bundle gates (one per level, 2 to 5), each holding 6 cells of one
source module, as before, but each cell's own, grown and pruned on its own.

- **Pruning, at the gate:** a bundle gate is **open** when 3 of its 6 members are on (its own count). When it opens while
  its cell is off, it starts waiting; if its cell comes on within **8 sweeps**, it was answered; if not, the gate is removed
  with chance **0.1**. (C283's "sender spoke, receiver didn't follow", now judged by each gate about its own cell.)
- **Growth, at the cell:** while a cell is on, each empty slot sprouts with chance **0.002 per sweep**, from a **source cell**
  that is on now, in the slot's region, and whose own block gate is open (8 or more of its 15 block-mates on: its module
  is active, as its own gate knows). The new gate holds 6 cells of the source cell's block, drawn at random. (C285's
  co-activity growth, now started by a cell that is on and joined to a source cell that is on, with no module-level
  reading.)
- **No wipe (one arm):** episodes run on without clearing: each episode holds the two shown things' modules for 3 sweeps,
  then runs free for 57 sweeps (60 in all), and the next episode follows on whatever is still lit. The other arm wipes, as
  before.

Self-balancing as C286 (rate 0.01, speed 0.05, bound ±10, target 0.03). C284's world (64 things of 4 scattered modules, 32
usual pairs shown 80% of the time; control: random pairs), bare start, temperature 0.2, **1,200 episodes** (compared with
C286's fast-growth run at 1,200: 212 partner routes against 95 others, recall 15.6% / 0.2%).

## What's still given by hand (crutches left, to disclose)

**The search for a partner:** the code picks a random source cell among those that are on in the slot's region with their
block gate open. A cell has no way to find another cell; growth towards activity is a crutch of a smaller kind than the
module-level reading. Also: the 6-cell bundles, windows and chances above, the world encoder, deletion.

## The arithmetic, done beforehand

- A shown module's cells are on for most of an episode (held, then latched), so each cell slot gets about 50 chances at
  0.002: about 0.1 sprouts per episode while its thing is shown, as C286's 0.1 per lit module slot. But each cell sprouts
  separately, so a module's 16 cells will hold different numbers of gates from different sources: routes become graded
  (how many of a module's cells listen to a source) rather than all or nothing.
- Pruning is judged per gate, per opening, so a gate that is open often without its cell following is removed quickly;
  one whose cell follows survives.
- **Without the wipe,** latched modules stay on into the next episode until their cells' offsets rise and release them
  (C286: offsets of +3 to +4 at target 0.03). Leftover activity from the last episode will be co-active with the next
  episode's things, which could link unrelated things (as replay did in C288). Self-balancing should keep the leftovers
  short; how short decides how much blurring.

## Readings

As C286, at the end: routes by class (same thing, partner, other), counted as gates and as module equivalents (gates ÷ 16);
**recall** (hold one thing 3 sweeps on a cleared sheet, run 30, frozen offsets; partner modules lit against others).
Every 200 episodes: gates, modules lit per episode, mean offset.

## What counts as "something emerging" (set beforehand, in general terms)

Partner routes enriched over the control and partner recall above other things, with local rules and with or without
the wipe (the learning result holds); or not (it was partly the crutch's). Also: how graded the routes become (modules
whose cells listen to a source unevenly), and what the wipe's removal does.

## What might happen

My guess: with the wipe, local rules learn pairs about as well as C286 (enrichment several times the control, recall
specific), with routes spread unevenly across a module's cells. Without the wipe, learning still works but blurs somewhat
(leftover activity linking things across episodes). The real possibility to watch for is that per-cell growth, being
independent per cell, never builds enough gates in one module from one source to relay (relay needs several cells to
answer together), so recall fails even if routes are enriched.
