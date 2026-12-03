# C282 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C281 Part 3's (the hierarchy, fully wired modules, bundles of 6 needing 3, t, rivalry, temperature, counting rules, the
band's definition).

## Crutches added

- **Bundle presence at random**, fixed once in the wiring (chance p per module per level).
- **The poke changed to a whole module** (16 cells), disclosed in the hypothesis: it removes the chance of a poke not
  lighting its module, so sizes here are not comparable with C281's.

## Crutches removed

None.

## Weak spots and faults

- **The control was dark at every setting**, so the band's "poke matters" condition was always met; the band rests on
  the broad-spread condition alone.
- **"Fizzled" means under 16 cells** beyond the poke, a cut chosen by hand.
- **Three wirings per setting**: the band's edges (0.2 and 0.4) could move a step with more wirings.
- **Reachability is computed from the wiring with a module-level graph**, ignoring rivalry; it is a ceiling, not a
  prediction.
