# C305 · Disclosures

## Crutches carried in

All of C302 to C304's (given modules; the partner search; padding cells; pruning by deletion; tiring; local inhibition; the fixed target or the
energy rule's constants).

## Crutches added

**Each cell's own supply** (Part B), drawn once from a lognormal spread with mean 1, from its own random stream (so the other draws are unchanged;
the spread-0 arm is C304's exactly). A design choice, not a mechanism.

## Changed after the run

Nothing in code or settings. **Post hoc:** the relation between the share of resting cells within 1 of firing and the nudges that died was noticed
after reading the results; the hypothesis named the spread of readiness, not its density. It is reported as an observation to test, not a finding.

## Weak spots in the code and design

- **The readiness reading** is the drive of resting cells at four moments; drive at temperature 0.2 (the running substrate) and the test's
  temperature 0 differ in what "ready" means. The threshold of 1 for "near firing" is my choice after the run.
- **Breadth** (the SD of log₂(1 + damage)) is inflated by all-or-nothing outcomes; deaths are the cleaner signal.
- Ten wirings, one seed each; a two-group pattern with two exceptions near the boundary.
- Uneven supply also changed the wiring (fewer links), so Part B changed two things at once: readiness and wiring.
