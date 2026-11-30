# C237 · Brief and lasting strain: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner.

## The question

C236: holding learning back while a part is strained closed the handover leak, but also protected early mistakes. The
two strains looked different in the runs: at a handover, strain should be brief; behind a mistake, it recurs every time
the true object is shown. Can the substrate tell a transition from a mistake by **how long the strain lasts**?

## Setup

C236 exactly, plus:
- **measure first**: under C236's gate, the lengths of strain episodes (sweeps in a row a part is strained), during the
  together phase of schedule 3 (strain from handovers) and the separate phase of schedule 4 (strain from a wrong link);
- **a duration rule**: learning is held back while a part's strain is brief (strained for fewer than D sweeps in a row);
  once strain has lasted D sweeps, learning goes through. D = 10, 30, 100, all reported (the right D isn't known in
  advance; choosing one after looking would be tuning).

50 runs per schedule and setting; the same four schedules and test.

## Expectations (guesses)

- Handover strain lasts a few sweeps; strain behind a mistake lasts as long as the true object is on, tens of sweeps.
- With D between the two, the duration rule keeps C236's clean result for schedule 3 (no wrong links) **and** learns the
  correct links after an early mistake in schedule 4. The early wrong links stay (nothing removes them), so the test after
  schedule 4 improves but isn't clean.
- Too small a D lets handover leaks back in; too large behaves like C236's gate.
