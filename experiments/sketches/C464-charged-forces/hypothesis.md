# C464 · Charged forces: hypothesis

Date: 2026-12-05.

## The question
The owner, building on C463 (charge that fires): cells come in classes, and the genome says how strongly each pair of classes attracts or repels. What if that strength is multiplied by the cells' voltage: high voltage, full strength; no voltage, no force? Have we done that? Not quite: the engine's blend section (C364, used by C417 and C420) weighted forces by a cell state, but the state was fixed (set at the start), and it mixed identities rather than scaling strength. A live voltage scaling the genome's forces is new.

## The mechanism
- **Engine addition (opt-in)**: `stateScaled: true` multiplies the field force between two cells (the gene's pair terms; not personal space, which always keeps cells apart) by the mean of the two cells' states. The state is the cell's charge, set each step by the sim (as C463's charge, through the hook). Using the mean keeps the force equal and opposite: a charged cell still acts on an uncharged one, at half strength. Genes without it are unchanged.
- **Charge** as C463: gains on its own, drains through each touching cell, fires at 1 (resets to 0, rests 40 steps, kicks touching cells by 0.3). So each cell's grip on its neighbours builds up as it charges and drops to nothing when it fires: forces that pulse.
- **Classes**: two kinds that each stick to their own kind (0.25) much more than to the other (0.05): the classic differential-adhesion gene, which sorts a mixed body into a core and a shell.

## The arms
A disc of 300, the two classes mixed at random half and half; 300 steps to settle at full strength (charge 1 for everyone), then 8,000 steps. Two seeds.
- **constant**: no charge; forces always at full strength (the reference).
- **charged**: forces scaled by charge, both classes charging at the same rate (gain 0.01).
- **charged, A faster**: class A charges twice as fast (0.02), so it fires more often and its grip cycles faster; B as before.
- **steady**: charge never fires (no threshold): each cell settles to a level set by its number of neighbours (gain / (drain × neighbours), capped at 1), so cells with fewer neighbours grip harder. Structure sets strength, without pulses.

## Expectations (written before running)
- **constant**: the classes sort, one into a core, the other into a shell or patches (differential adhesion).
- **charged**: forces pulse. Every wave that sweeps the body drops everyone's grip at once, then they build back. Sorting still happens but slower and looser, because the forces are only near full strength just before firing. The body may loosen during each wave and tighten after it: a breathing body.
- **charged, A faster**: A cells spend more time freshly fired (weak grip); with C463's waves, the fastest cells set the rhythm, so A cells become the pacemakers. B grips harder on average, so B forms the tight core and A the loose shell, the opposite to whatever constant gives if that differs.
- **steady**: rim cells grip hardest; the rim tightens into a firmer skin; sorting as constant but with a tight rim.

## Measures
Sorting (share of a cell's touching neighbours that are its own class, against 0.5 if mixed), which class is outside (mean distance from the centre, class A over class B), size, pieces, firings and pacemakers by class, mean charge by class. Video coloured by class with brightness by charge.
