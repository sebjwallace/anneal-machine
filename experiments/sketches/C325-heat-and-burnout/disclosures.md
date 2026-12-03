# C325 · Disclosures

## Model and choices

The owner's rule, with my choices: heat = speed smoothed over about 50 steps; cool below 5% and hot above 30% of a reference speed; 100 cool steps to spawn, then a 200-step wait; die after
150 hot steps once 100 steps old; children of random kind at the preferred distance; a 1,500 safety cap (never reached); a cut through the population's centre at step 2,500. Bias 0 and 0.3
(from C323's arithmetic, not its results: C323 was stopped unread).

## After the run

Nothing changed. The films were chosen before the run (seed 1).

## Weak spots

- The "edge" reading uses the outer third by distance from the population's centre, which for a spreading colony mixes edge and recent growth.
- Recovery after the cut is measured as end size over size before the cut; with unlimited growth it can't tell repair from growth.

## A picture fault, fixed after C326 (3 December 2026)

The frames packed kind and heat into one number in a way that couldn't be unpacked, so warm particles were drawn in the wrong colour. Fixed (kind + 0.99 × heat fraction), re-run (every
printed number identical) and the pictures redrawn. The findings' descriptions of the pictures stand: the shapes were right, only some colours were wrong.
