# C479 · Do modules keep their own beat? Hypothesis

Date: 2026-12-06. The owner asked to run it, after a look back at the body-plan work (C356 to C375) and the heartbeat work (C463 to C478).

## Why
The body-plan work gave regular, resilient structure. Its forces and signals had a built-in reach, so it set where units go and how big they are. C375's modules carry their own size: a bigger tissue gets more modules, not bigger ones.

The heartbeat work gave life and novelty: growth, budding, travel. But the heartbeat has no built-in size, so one strong beat takes over. C476's rhythm units turned out to be one synchronous beat crossing the whole tissue (the correction in C476's findings).

The idea: **put the body plan in charge of the layout, and run the heartbeat inside it.** If the tissue between modules carries the beat poorly, each module could keep a beat of its own, with its size set by the body plan. This is the first test, before anything grows.

## The tissue
C375's settled tissue (800 cells, seeds 1 and 2), as it ended: 13 and 9 modules. Each cell has a role: core (0), middle ring (1) or rim (2).
- The tissue is held still. It is a snapshot; nothing moves.
- Neighbours are cells closer than 2 spacings (C375's spacing, 0.0082). (First run used 1.5: 56 cells had no neighbour at all, because the tissue packed tighter and looser after C375 measured its spacing; rerun at 2, where every cell has neighbours, mean 12.5. That run is kept in `bug-touch1.5/`.)

## The beat (C476 Part 2's charge, so every cell can beat)
- Per step: `v += gain − leak·v`, with gain 0.013 (each cell spread ±2%) and leak 0.012. Fire at 1, then rest 40 steps.
- Firing kicks each touching, non-resting cell. The kick is 0.12 × the sender's conduction × the receiver's conduction.
- **Conduction per role is the one genome setting changed.** Core and middle conduct at 1. The rim conducts at `c`: 1 (the control, a uniform tissue), 0.5, 0.25, 0.
- The rim also charges itself at `c` times the normal gain. A rim that carries no beat starts none either. (The other choice, a rim that beats on its own, is a separate question.)

## Measures (from step 2,000 to 8,000; the first 2,000 steps are left out)
- **Own-beat share:** each firing is traced back to the cell that started its wave. A cell started a wave if it fired without a kick in the 5 steps before. For each module's core and middle cells: the share of firings whose wave started in that same module. Each cell's module is the nearest core cluster, as in C375.
- **Waves per cycle:** how many separate waves start per ~250 steps. Expect 1 if the tissue beats as one, and about the module count if each module beats alone.
- **Pace spread:** the period of each module's core (mean time between bursts), and how far periods differ across modules. Modules with their own beat should drift apart in phase, not lock.

## Expectations
- **c = 1 (control):** one beat crosses the whole tissue. Own-beat share is low for every module but one or two; about 1 wave per cycle. This repeats the C476 correction on this tissue.
- **c = 0.5:** partial. Kicks through the rim are a quarter as strong, about 0.03. A rim cell needs several kicks or its own charge to fire, so some waves cross and some don't.
- **c = 0.25 and 0:** each module keeps its own beat. Own-beat share is above 0.8 and there are about as many waves per cycle as modules.
- **The risk:** at c = 0, the rim is dead tissue. "Each module beats alone" is then trivially true, because the modules are cut apart. The interesting setting is the **lowest coupling that still lets some waves cross**. There, modules keep their own pace yet still hear each other, which is what wiring would later need.

## Video
Seed 1, all four rim settings side by side. Cells are coloured by the module that started the wave they last fired in, and brighten when they fire.

## Part 2 (added after Part 1, before it ran)
**What Part 1 showed.** At rim conduction 1, the tissue locks to one beat: every module's period is 236 and the own-beat share is low (0.37 and 0.16). At 0.5, 0.25 and 0, each module keeps its own beat (own-beat share 0.8 to 0.95). But the rim never fires at all at those settings (0 to 0.01 firings per cell per cycle). Scaling the rim's charge by its conduction put the rim's charge below its leak (0.0065 against 0.012 at c = 0.5), so it could never reach threshold. The kicks it gets (0.03 to 0.06) are too small and leak away. The modules were simply cut apart, which was the risk named above. There is no in-between setting.

**The one fix.** The rim keeps the normal charge (gain 0.013 ± 2%), so every cell can beat again, as in C476. Only its conduction is lowered. Settings: c = 1, 0.75, 0.5, 0.35, 0.25.

**Expectations.**
- The rim now beats too, and it is 57% of the tissue. At low c, the rim beats as its own loosely joined tissue, and the modules keep their beat.
- Somewhere in between, some waves cross and some don't. Look for own-beat shares between 0.4 and 0.8 there, with rim cells firing.
- A risk: the rim's own beats kick into the modules (core and middle receive 0.12·c from a rim cell) and drive them, so the rim, not the modules, sets the rhythm.
