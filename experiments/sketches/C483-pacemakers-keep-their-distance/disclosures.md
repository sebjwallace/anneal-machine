# C483 · Disclosures

## Crutches carried in
- Growth by parking unborn cells (the engine has a fixed number of cells), C468's division placement, C462's cohesion.
- C480's style of charge (a leak, a rest, a kick of 0.12 that fires a resting-level cell in one go).

## Crutches added
- **Pacemaker drive and hold-off:** p rises at 0.0005 per step and falls with h; every own firing adds 1 to h of all other cells within R (a straight-line distance, not along the tissue), and h decays at 0.002. The hold-off acts at a distance without travelling through the tissue: a signal that spreads, set in the genome as a reach.
- **Fading waves as a relay count:** a cell at relay H fires but passes nothing on. It stands for a wave that weakens by a fixed amount at each relay. A gradual version (kick strength falling) was not tried.
- **Growth target, from the pilot:** the end of the last wave that passed through the firing cell (its pacemaker region's previous wave), because the cell that starts a beat varies within a region.
- Run length 150,000 steps (from the pilot: one pacemaker beats every ~175 steps).

## Possibly faulty code or measures
- **Pacemakers counted** as cells that fired on their own at least twice in a window of 1,000 steps. Two neighbouring cells sharing one pacemaker region can both count, which would raise the count and lower the spacing. Seed 2 full's spacing of 0.24 may partly be this.
- **Skips are high** in the beat-driven arms: 414 to 1,122 own beats grew nothing, against 560 births. This happens when the last wave through a cell has no cell with room, mostly in the body's middle. Growth rate is not compared between arms for this reason.
- Elongation is a single number. Arms are judged by eye.
- In the no-hold-off arm, growth finished within 30,000 steps (many pacemakers). Its form at 600 cells is not comparable in time with the others.

## Fit with the main line (genome → expression engine → phenotype)
- It fits well. One kind of cell; every setting (rise and fall of the drive, hold-off reach R, wave reach H, charge) is a per-kind number a genome can carry. Nothing is loaded from another run.
- Not yet in the engine: the charge, drive, hold-off and growth run in the engine's external hook, and growth uses parked cells.
