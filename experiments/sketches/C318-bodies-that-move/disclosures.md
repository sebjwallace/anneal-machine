# C318 · Disclosures

## Model and crutches

C317's model with three changes made together: cohesion (S's diagonal fixed), range (r 2, comfort scaled by 8 / 24), and 50% empty instead of 30%. Changing room
and range at once with cohesion means C317 and C318 can't be compared arm for arm; the λ 0 arms are the control within C318. Movement is still free (crutch register,
from C317). Wrapped sheet. T 0.2 only.

## Added after Part 1 was read

- **Part 2** (λ 3 and 4 at range 2): written into hypothesis.md with predictions before it ran, after Part 1 showed cohesion 2 frozen and motion only at the end of the
  dial. The code changed only to take λ from the environment and tag the outputs.
- The film `film-r2-c1-seed2.gif` was chosen after Part 1 was read, as the seed with the most moving bodies; `film-r2-c2-seed1.gif` was chosen beforehand (it shows a
  frozen sheet).
- Part 2's following check uses Part 1's noise scale (its own runs have no λ 0 arm).

## Readings that could mislead

- **Moving bodies** include bodies whose centroid jumped through a merge or split (the λ 0 floor, 0 to 2%). In the dissolving arms (c 1, λ 4) many bodies are tracked for
  only part of the window and drop out; the share moving is of those tracked to the end, so it flatters the arms where bodies dissolve.
- Directedness of moving bodies is computed only where any moved, and is high when few did (a single merge jump is a straight line).
- `bodies.py` has no main guard: importing it re-runs everything (harmless, deterministic).

## Changed after the run

No rule or setting was changed. Part 1 was not re-run.

## Weak spots

Four seeds and the same random matrices as C317 (first four seeds), with their diagonal overwritten: the off-diagonal mutual parts are C317's. The ratio claim rests on
range 2 and two cohesion values.
