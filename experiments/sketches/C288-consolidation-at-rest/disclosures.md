# C288 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C287's, and for learning during rest, C286's module-level "lit" and co-lit growth and deletion.

## Crutches added

- **Learning during rest on 30-sweep windows** in place of episodes; the window length decides what counts as "together".
- **Rebuilding the substrate mid-rest** when routes change: cells on are carried over by setting them, but tiredness and
  held flags reset. Tiring isn't used here, so this shouldn't matter, but it is a seam.
- **Recall probes on copies, always at temperature 0.2**, whatever the rest's temperature.

## Crutches removed

None.

## Weak spots and faults

- **The spread of offsets was read in one condition only** (learned substrate, 0.2, learning off); the explanation for
  recall rising is shown there, not in every condition.
- **Probes use one generator seed for every probe;** differences between probes come from the substrate's state, but
  the same random stream is reused, which could mask or exaggerate small differences.
