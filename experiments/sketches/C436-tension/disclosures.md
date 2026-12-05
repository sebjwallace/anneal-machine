# C436 · Disclosures

## Crutches
- **Engine**: fibers gain `stiffnessBy[a][b]` (stiffness by kind pair); earlier genes unchanged (checked on a test gene without fibers and on C429's bond gene).
- **Added**: fibers forming at once (formRate 1) in a packed hexagonal start (spacing 0.037), so self-repelling cells start fibered; the start is a hexagonal grid with kinds placed at random.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **No chase**: the owner pictured classes chasing; the engine's forces are mutual (every pull or push acts on both cells equally), so a chase cannot happen. The three-class arm is a chain instead.
- **The hexagonal start** is very regular; the expanding lattice partly inherits that regularity.
- **Fibers form at formRate 1**, so new contacts also fiber at once later (up to 6 per cell and the density); in the gathering class new fibers form as cells come together.
- **Mixing** uses a neighbour reach of 0.06 (wider than touching, to suit the stretched net).
- Readings are from 2 seeds; patterns judged by eye.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: catalogue genes (two or three kinds, field forces by pair) with the engine's fiber section (density and stiffness by pair). No outside load; the starting grid is an initial condition.
