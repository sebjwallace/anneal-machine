# C377 · Picking partners: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-96. **Where it sits: objective.**

## Question

C376: tips that climb every other unit's signal wire by geometry alone (a local mesh, or hubs at long reach); no unit can choose a partner. Here units come in **types**: each type gives off its own signal, and a unit's tips climb only the signal of the type they seek. Does that make the wiring **specific**: who connects to whom set by a rule in the genome, not by who is nearby?

## Design

C376's run (fixed C375 tissues, 3 tips per unit, same tip rules, iteration limit 600), with:
- **Types**: units shuffled and dealt types in turn (by hand, so the counts are equal; how types arise is a later question).
- **Seeking**: a tip climbs only the field of its sought type (and is pushed from its own unit, as before). Units of other types give off nothing it can sense.
- **Contact**: a tip connects to the **first** unit core it touches, of **any** type. So specificity is not built in: it must come from guidance steering tips past the wrong units.
- Schemes: **pairs** (2 types; A seeks B, B seeks A) and **cycle** (3 types; A seeks B, B seeks C, C seeks A).
- Reach 4 and 8 spacings. Two tissues. 8 runs.

## Readings

- Connected share; **specificity**: share of connections that reach the sought type; **chance**: the share of the sought type among each source's three nearest units (what geometry alone would give).
- Target rank, arrivals at the top two units (hubs), and for the cycle the share of connections that follow it (A to B, B to C, C to A).

## Predictions

- At least 70% of tips connect in every run.
- Pairs: specificity at least 80% (chance about 50%). Cycle: at least 70% (chance about 33%).
- Long reach gives higher specificity than short (more room to find the right type) but more hub-like arrivals (top two units over 40%).
- By eye: threads visibly pass neighbours of the wrong type.
