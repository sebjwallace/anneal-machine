# C465 · Own rhythms: hypothesis

Date: 2026-12-05.

## The question
C464: with the genome's forces multiplied by the cells' charge, sweeping waves recruited every cell, so both classes fired together and the charge was the same everywhere on average: just a weaker gene. The owner asked to run C464's open idea: a firing cell kicks only touching cells of its **own** class. Each class should then keep its own rhythm, the two classes' forces should pulse out of step, and the charge (and so the grip) should differ across the body at any moment.

## The set-up
C464's gene (two classes, own 0.25, cross 0.05; forces x the pair's mean charge), disc of 300 mixed at random, 300 steps to settle, 8,000 steps, two seeds. C464's sim with one change: in the own-* arms, kicks go only to touching cells of the firing cell's class.
- **charged**: C464's charged arm (kicks to everyone; reference).
- **own**: kicks within a class only; both classes charge at the same rate.
- **own, A faster**: kicks within a class only; class A charges twice as fast.

## Expectations (written before running)
- **charged**: as C464: classes' charges move together (correlation near 1).
- **own**: each class runs its own waves through its own cells; with equal rates their waves drift in and out of step (correlation well below 1, maybe near 0). Mixed cells make each class's wave patchy: a class's waves can only travel through touching cells of that class, so they break where the class is thin. That favours sorting: a class's patches charge and grip together. Expect faster sorting than charged (above 0.72), perhaps above constant (0.79), and larger patches.
- **own, A faster**: A beats twice as fast as B: out of step (correlation near 0 or negative); A grips in short bursts, B in long ones. Packing of A and B swings at different moments. A's patches loosen and tighten often; B's less. B, gripping longer on average, may take the core.

## Measures
As C464 (sorting, A over B distance from centre, size, firings, pacemakers by class), plus how in step the classes' mean charges are (correlation from step 2,000), and how much each class's packing swings.
