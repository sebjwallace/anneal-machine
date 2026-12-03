# C316 · Size and tips: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-68 (1), continuing C315 (the owner's go-ahead). **Where it
sits: exploratory.**

## The questions

**Part A, size as a target.** C315's closed loop grew lobed bodies that stopped by themselves. Cut a piece off: does the body regrow to about the
same size and stop again? If so, its size behaves like a set point of the loop, not an accident of its history.

**Part B, tips.** C315 found no branching: spots didn't stay at the growing edge, and its chemistry (Schnakenberg) has a fuel, not an inhibitor,
so edge exchange starved or ran away. With a chemistry that has a true inhibitor (Gierer–Meinhardt, activator saturating) and the inhibitor lost
into empty space at the tissue's edge, do peaks stay at tips, do fingers elongate, and do they branch?

## Part A (C315 Part 1's loop, γ 1 and γ 2, the same seeds and code)

Grow as C315 to its stop (400,000 steps). Then **cut**: remove every tissue cell further than 0.3 of the furthest reach to the right of the centre (a
slice off one side, about a third of the body). Then run another 400,000 steps under the same rules. Read: area before the cut, after the cut, and at the end;
spots before and at the end. **Size returning** = the final area within 20% of the pre-cut area.

## Part B (new chemistry on the growing tissue)

Gierer–Meinhardt: a′ = ∇²a + γ (a² / (h (1 + 0.01 a²)) − a), h′ = 30 ∇²h + γ (a² − 1.5 h): steady state a = h = 1.5 (my arithmetic: a Turing
instability exists for inhibitor diffusion above about 9; 30 chosen). γ sets the spacing; **chosen in a calibration on a fixed 64 × 64 square before the
main runs** (disclosed), for spots about 12 apart. On the tissue: activator zero flux at the edge; **inhibitor leaks** into empty space (the empty side counts as
h = 0). Growth as C315 (every 20 steps, chance 0.05, out of cells whose activator is above the tissue's mean), from a disc of radius 6, to 3,000 cells or 400,000
steps. Arms: **GM with the leak** and **GM without** (zero flux for both, the C315 situation with a true inhibitor). 5 seeds each.

## Readings

Part A: as above. Part B: as C315 (area, steps, compactness, arms, tips, spots, furthest reach) and pictures.

## The arithmetic, done beforehand

- **Part A.** C315's bodies stopped because every spot was surrounded by tissue. A cut leaves some spots at the new edge: growth restarts there, each new lobe
  carries its spot inward, and growth stops again when every spot is surrounded. The final size depends on how many spots the body holds; if the cut removes
  spots, the regrown body must form new ones in the new tissue (spacing is set by the chemistry), so **I expect regrowth to about the same size (within 20%)**,
  with the same number of spots give or take one.
- **Part B with the leak.** Near the edge the inhibitor drains, so the activator is less held back there: peaks sit at the edge. Growth out of a peak at the edge
  pushes the edge out and the peak moves with it (it prefers the edge): **a finger that elongates from its tip**. A finger is about one peak wide; peaks along its sides
  are suppressed by the tip's inhibitor within about a spacing; when the tip broadens (growth is not perfectly focused), two peaks can fit: **splitting, branching**.
  Expect arms well above C315's (several to many), tips counted in the tens, a coral-like form; growth reaching 3,000 cells.
- **Part B without the leak:** like C315 Part 1: lobes and a stop.

## What counts as "something emerging" (set beforehand, in general terms)

A size the loop returns to after damage; fingers and branches from tip growth, with a character (finger width, branch spacing) set by the chemistry, the same in kind
across seeds.

## What might happen

As above. Risks: in Part B the whole rim might light (a ring of activator along the edge, growing everywhere, a blob); and peaks at tips might detach from the edge.
