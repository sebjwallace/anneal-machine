# C291 · Modulation from discomfort: findings

Run: `node lab/test-gated.js` first; then `PART=a node run.js` and `PART=b node run.js` (about 7 minutes each, side by
side). Deterministic. Design in hypothesis.md, written before the code, from the owner's picture of subsystems with set
points signalling their discomfort. Date: 2026-12-02. Backlog B-13. **Where it sits: exploratory. Nothing was changed
after the run, and no checks were added.**

## In short

**Letting regions broadcast their discomfort to each other changed everything, and almost never towards balance. At all
but the weakest strength, the signals overwhelmed each region's own regulation and locked the sheet into a collective
state, a different one for each kind of coupling: with inhibition that carries direction, one region took over and
silenced the other three (winner-take-all between regions); with inhibition that only says "uncomfortable", every region
went dark; with excitation, everything flooded, and in one form the sheet was bistable, dark until the flood tipped it
into flooding for good; with the mixed ring (each region exciting the next and inhibiting the one after), the regions
chased each other in large swings, regions opposite each other round the ring (0 and 2, 1 and 3) moving in opposition. Only at the weakest strength did regions stay
near their own set points, and even there, modulation mostly raised the collective discomfort rather than lowering it.**

| coupling, signal | gain 0.25 | gain 0.5 | gain 1 | gain 2 |
|---|---|---|---|---|
| none (gain 0) | settled near targets; energy 16.0 | | | |
| inhibitory, signed | uneven, regions near targets or off; 27.7 | one region takes over (region 2 at 37%), two silent; 46.7 | **region 0 takes over (55%), others silent**; 70.9 | **region 0 at 91%, others silent**; 107 |
| inhibitory, unsigned | all active, levels ordered against targets (0.116 → 0.052); 24.0 | mostly active; 27.8 | all dark; 20.0 | all dark; 20.0 |
| excitatory, signed | everything flooded; 380 | flooded; 374 | **dark, then flooded for good after the flood** (bistable) | the same |
| excitatory, unsigned | flooded; 380 | flooded | flooded | flooded |
| mixed ring, signed | active, mildly swinging; 21.9 | almost all dark until the flood; 19.1 → 44.8 | **large swings, regions opposite each other round the ring (0 and 2, 1 and 3) in opposition**; 142.7 | the same, larger; 171.5 |
| mixed ring, unsigned | active, near targets; **14.4** | regions 0, 1 dark; 14.1 | large swings; 138.9 | large swings, then all dark by the end; 166.9 → 20.0 |

(Energy: the mean of the summed |discomfort| over the four regions, in percentage points, sweeps 2,000 to 3,000. A dark
region counts its whole target as discomfort: 2, 4, 6 or 8.)

- **Without modulation** (gain 0), the four quarters settled near their targets (shares 0.013, 0.049, 0.069, 0.099 for
  targets 0.02 to 0.08) and moved together strongly (correlations 0.80 to 0.94): C290's autonomous, quiet-moves-as-one
  behaviour. Energy 16.0.
- **Winner-take-all from inhibition with direction.** A region too busy raises the others' thresholds; a region too quiet
  lowers them. Once one region gets ahead, its positive discomfort pushes the rest down, and their negative discomfort
  pushes it further up: the leader's lead feeds itself. At gains 1 and 2 the quietest-set region (region 0, target 0.02)
  ended at 55% and 91% of its cells on, far above its own set point, with the other three dark.
- **Collective silence from inhibition without direction.** "Uncomfortable" from anyone, too busy or too quiet, raises
  everyone else's thresholds; dark regions are uncomfortable (too quiet), so silence silences: at gains 1 and 2 the whole
  sheet went dark and stayed dark.
- **Floods and a switch from excitation.** Unsigned excitation lowers thresholds whenever anyone is uncomfortable: flooded
  at every gain. Signed excitation at gains 1 and 2 was bistable: quiet regions (negative discomfort) raised each other's
  thresholds and the sheet sat dark; the 200-sweep flood of region 0 turned its discomfort positive, which lowered the
  others' thresholds, they flooded, and the sheet stayed flooded to the end.
- **A chase round the ring.** With the mixed ring at gains 1 and 2, every region swung widely (spread of discomfort 26 to
  37 points) and regions opposite each other round the ring moved against each other (correlations −0.85 to −0.97 for regions 0 and 2, 1 and 3):
  a rhythm of the whole system that no region has on its own.
- **The weakest strength.** At gain 0.25 most couplings kept regions active and roughly near their targets, but
  collective discomfort was higher than without modulation (21.9 to 27.7 against 16.0), except the unsigned mixed ring
  (14.4), the only setting in the map where the regions were both active and less uncomfortable together than apart.
- **Disturbances.** At the weak gains, the flood of region 0 spread discomfort to its neighbours, most strongly through
  the mixed ring (its next region reaching 44 to 47 points, recovery 300 to 310 sweeps against 170 without modulation).
  The silence of region 0 recovered within 10 sweeps everywhere: a silenced region rebounds as soon as it's let go.

## Reading it

**Why modulation overwhelms regulation.** Each cell's own regulation is slow (0.05 per sweep) and bounded (±10). The
modulation signal acts on every cell of a region at once, is unbounded, and grows with discomfort, which itself grows
when a region is pushed away from its set point. So the signals form loops across regions (one region's discomfort pushes
another away from its set point, whose discomfort pushes back) that act faster and harder than any region can correct
itself. Wherever such a loop reinforces itself, the system runs to an extreme and stays there. Which extreme depends only
on the sign structure of the loop.

**Each coupling is a different kind of collective decision.** Inhibition with direction makes regions compete, and one
wins. Inhibition without direction makes discomfort spread as suppression. Excitation makes discomfort spread as
activation, and with direction, it turns the sheet into a switch with two states. The ring, mixing excitation and
inhibition, makes a loop that never settles: a chase. These are the familiar building blocks of circuits (competition,
switching, oscillation), here appearing at the level of whole regions, from one rule: tell others how uncomfortable you
are.

**What this says about the owner's picture.** The subsystems do signal their discomfort, and they do reshape each
other's dynamics, strongly. But in this substrate, in this range, they mostly don't fall together into a lower-energy
state: the coupling creates new collective states, often far from every region's comfort. Only one weak coupling (the
unsigned ring at 0.25) lowered the collective discomfort. The open question is the regime below that, where modulation
nudges rather than drives.

## What it means (observations for the table)

- **Broadcasting discomfort between regions can overwhelm local regulation**: unbounded, region-wide signals form loops
  faster and stronger than self-correction.
- **The sign structure of the coupling decides the collective state**: competition and a winner (inhibition with
  direction), collective silence (inhibition without), floods and a two-state switch (excitation), a chase between
  regions (a mixed ring).
- **Modulation rarely lowered collective discomfort here**; once, weakly (the unsigned ring at the weakest gain).
- **A disturbance in one region spreads as discomfort to others**, most along the ring.

## Noted, not pursued

Gains below 0.25, mapped finely (where modulation nudges rather than drives); signals that saturate (bounded discomfort,
as real signals are); signals that act on the regions' set points instead of their thresholds; slower signals (a delay
or a running average), which may change the chase; local rather than region-wide modulation; modulation on a learned
substrate (does a winner-take-all between regions select what's recalled?).
