# C465 · Disclosures

## Crutches
- Carried in: C464's gene, sim and the engine's `stateScaled`; C463's charge rule.
- Added: kicks restricted to the firing cell's own class (own-* arms); per-class charge and packing recorded every 10 steps.
- Removed: none.

## Possibly faulty or misleading
- The correlation of the classes' mean charges is a summary of the whole body; local patches may be in step even when the whole is not.
- "Cells firing on their own" (not kicked in the 5 steps before) is higher in the own arms partly because cells are kicked less in general (only by their own class), so more reach the threshold without a kick.
- The charged arm is a rerun of C464's charged arm with the same code path (results identical).
- One gene only (equal adhesion within each class); the forces' mean-charge rule as in C464.

## Fit with the main line (genome → expression engine → phenotype)
As C464: the genome's pair strengths scaled by a cell state through the engine's `stateScaled`; the charge (now with kicks by class) is updated in the hook.
