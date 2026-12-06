# C464 · Disclosures

## Crutches
- Carried in: C463's charge rule and bodies; C462's cohesion strength; a differential-adhesion gene of two classes.
- Added: the engine's `stateScaled` option; the charge set each step through the hook into the state array u.
- Removed: none.

## Engine change
- Optional `stateScaled: true`: the field force between a pair (pair and blend terms; not personal space) is multiplied by the mean of the two cells' states. Genes without it are unchanged (C426 and C429 checks identical). The state set by the hook in one step drives the forces of the next (a one-step lag).

## Possibly faulty or misleading
- **The mean of the two charges** was chosen to keep forces equal and opposite; the owner's description (strength in proportion to voltage) also fits the product, which would make a pair grip only when both are charged. Not tried.
- An earlier experiment numbered C464 (voltage domains) was removed at the owner's request before this one; the number was reused (it was never pushed).
- Mean charge in the logs is sampled at the end of each 500-step window, so it depends on where the window falls in a wave (from 0 to 0.77).
- The two classes stick to themselves equally, so no core or shell was expected from adhesion alone; a gene where they differ would show the charge's effect on which class goes inside.
- Size swing measured over steps 6,000 to 6,600 (about 3 waves), seed 1.

## Fit with the main line (genome → expression engine → phenotype)
On the main line: the genome's pair strengths, scaled by a cell state read by the expression engine (`stateScaled`). The charge itself is updated in the hook (as C463); it would fit as a state the engine updates.
