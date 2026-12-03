# C283 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C282's substrate and rules.

## Crutches added

- **The sheet wiped clean between episodes, by hand.** Each episode starts from a cleared sheet; activity never carries
  from one episode to the next. Carried into C284, C285 and C286 (and C287, C288's learning windows don't clear, see
  there).
- **Module-level "lit", computed by the experiment code, drives learning.** Pruning and growth act on whether a module had
  12 of its 16 cells on at once at some point in the episode. No cell knows this; the code reads it and applies the rule.
  This is a crutch of the "doing the thinking" kind: the learning rules are local to modules in spirit but computed
  centrally. Carried into C284 to C288.
- **Pruning deletes** (the owner's "nothing breaks" view would keep pruned routes cold). Carried into C284 to C288.
- **A bundle's 6 links shared by its whole receiving module** (C282 drew 6 per cell), noted in the hypothesis.

## Crutches removed

- **The number of routes set by hand** (C282's p): here it settles by growth and pruning.

## Weak spots and faults

- **One wiring seed per run.** The match between overgrown and bare starts is the main evidence of a balance; it rests on
  one seed each.
- **"Lit" at 12 of 16** decides what counts as tried and answered; a different cut could move the settled share.
