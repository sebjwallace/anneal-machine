# C285 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C284's (the cleared sheet between episodes, module-level "lit" driving learning, deletion, the world encoder).

## Crutches added

- **Growth chooses its source among co-lit modules, at random, in the experiment code** (a module-level choice, as with
  "lit").
- **A bare start only** (chosen to make the substrate quiet), stated in the hypothesis.

## Crutches removed

- **Random growth** (C283, C284): growth now follows co-activity.

## Weak spots and faults

- **The slow-growth run hadn't settled** (relay and slots still rising at 1,200 episodes); its clean result is a stage
  (C286 confirmed it faded).
- **One world and one seed per run.**
