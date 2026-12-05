# C456 · Strips that tear: hypothesis

Date: 2026-12-05.

## The question
Since C432 fibers have never broken. The owner asked to move on to fibers that can break, starting with the layered strips: a contracting layer (orange) on top of an expanding layer (blue), fibered together, so the strip is held between pull and push. What happens when those fibers can break?

## The mechanism (no engine change)
The engine has always had breaking: a fiber breaks when its length differs from its set point by more than `breakStrain` (as a share of the set point), stretched or squashed. Broken fibers are gone; no new fibers form here (formRate 0), so the tissue can only lose fibers. Everything else is as before.

## The set-up
Two strips from earlier, 4,000 steps, two seeds each:
- **plain**: C443's curling strip, 6 rows by 44, local fibers only (about 6 per cell); it curls into a hook at each end (total turn about -115 degrees).
- **meander**: C445's strip, 6 rows by 88, half of each cell's fibers reaching across the strip; it folds into a regular meander (9 folds).

Each at five breaking strains: never (the reference), 1.2, 1.0, 0.6, 0.3.

The thresholds were chosen from the reference runs' strains at the end (measured before writing the expectations), so that they span what the fibers actually carry:
- plain: blue-blue fibers median +1.11 (stretched to about twice their set point), 95% under 1.24; orange-orange median +0.02, up to 0.67; across the layers median 0.13, up to 0.52.
- meander: blue-blue median +1.00, up to 1.56; orange-orange median +0.20, up to 2.07 (the reaching fibers in the folds); across the layers median 0.02, from -0.55 to +1.02.

So the blue layer is where the strain is: swelling stretches its fibers to about double. At 1.2 a few break; at 1.0 about half; at 0.6 and 0.3 nearly all blue fibers would be past the limit if they reached the same strain, but breaking early may relieve the strain.

## Expectations (written before running the breaking arms)
- **Blue fibers break first and most**, then fibers across the layers; orange fibers rarely.
- **Plain strip**: losing blue fibers lets the blue layer swell more freely. At mild breaking (1.2, 1.0) the strip curls **more** (the blue layer is less held back) as long as the layers stay joined. At 0.6 and 0.3 the blue layer comes apart: blue cells spill from the strip as a loose spread (blue cells only push), and with nothing swelling under it, the orange layer **straightens** or curls the other way.
- **Meander**: the folds are held by fibers across the strip. Mild breaking: the same folds, deeper. Strong breaking: the cross fibers in the folds' outer bends tear, the **layers peel apart (delaminate)** starting at the folds, and the meander is lost.
- **Breaking happens early and stops**: most breaks in the first 1,000 steps, while the swelling builds, then the count levels off as the strain is relieved.

## Measures
Fibers broken by layer pair (orange-orange, blue-blue, across the layers) and direction at the start (along or across the strip); broken over time; strain of the surviving fibers; folds and total turn as C445; pieces. Video of seed 1.

## Added before the breaking arms ran
Seeds 1 and 2 are both run, but the plain strip turned out to be fully deterministic (local fibers only and a fixed lattice, so the seed is never used): its two seeds are identical. The meander strip's seeds differ (random reaching fibers). No Part 2.
