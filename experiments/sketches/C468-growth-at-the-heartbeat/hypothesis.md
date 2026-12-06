# C468 · Growth at the heartbeat: hypothesis

Date: 2026-12-05. Backlog B-128.

## The question
The owner asked for growth (B-128): cells divide where the activity is, so form and rhythm reshape each other with no fixed end.

Earlier growth runs:
- **C410:** global waves made the whole tissue double at once.
- **C411:** growth only where there was room gave round bodies. Round fronts don't amplify bumps, and branching needs tips that get more of whatever drives growth.
- **C421:** rhythm gathered the body.

None of these had pacemakers made by the shape. C463's charge does: the cells with the fewest neighbours fill fastest and fire on their own first. A bump's tip has the fewest neighbours, so if growth follows the heartbeat, tips get more growth. That is the advantage C411 said was missing.

## The mechanism
**Charge** as in C463 and C466:
- it gains 0.01 per step and drains 0.002 times the charge per touching cell;
- it fires at 1, then rests 40 steps;
- a firing cell kicks the cells it touches by 0.3.

Cells with 6 neighbours settle below the threshold and never fire on their own. Cells with 4 or fewer do fire on their own. The fastest cell's wave sets off the others, which then rest, so they rarely fire on their own.

**Growth:**
- **Timing:** every time a cell fires on its own, one cell divides. This is the same in all three arms; only where the division happens differs.
- **Room:** the dividing cell needs fewer than 5 touching cells.
- **Where the daughter goes:** 0.03 away, pointing away from the parent's neighbours, with a random turn of up to ±0.5 radians.
- **Size:** start from a small disc of 40 cells; stop at 400 cells or after 60,000 steps.

**Arms (where the division happens):**
- **pacemaker:** the cell that fired on its own divides.
- **wave-end:** the last cell the previous wave reached divides, so the body grows on the far side from its own heartbeat.
- **random:** a random cell with room divides. This is the control: same timing, no place.

## Expectations
- **pacemaker:** the daughter sits beyond the pacemaker with only one or two neighbours. That makes it the new fastest cell, so it fires next and divides again. **A finger** should grow from wherever the first pacemaker was, the tip renewing itself. The worry is a single chain one cell wide. Cohesion may round it into a thicker arm, or the tip may stall when the parent behind it loses room. Side branches would need a second pacemaker to appear along the finger: a cell on a kink with 3 neighbours, which ties branching to the finger's shape.
- **wave-end:** growth goes to the side opposite the heartbeat. The new growth adds neighbours there, and the pacemaker stays where it is, so the body should **lengthen away from its pacemaker**, like a comet with the beat at its head. Or the far side becomes thin, which makes a new pacemaker there, which flips the direction: **growth that swaps ends**.
- **random:** a round body, as in C411.
- The forms here are not expected to settle, since growth keeps going to the cap.

## Order of work
`sim.js` was written before this note. It was run only after this note.
