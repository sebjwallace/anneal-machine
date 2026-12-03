# C286 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C285's (cleared sheet, module-level "lit" and co-lit choice driving learning, deletion, the world encoder, bare start).

## Crutches added

- **Self-balancing's settings** (rate 0.01, speed 0.05, bound ±10) and **targets** (0.03 from arithmetic; 0.015, 0.06).
- **Offsets copied into each rebuilt substrate.** The substrate object is rebuilt every episode as routes change; offsets
  and averages live outside it and are copied in. A copying slip would silently reset the regulator; the reproduction of
  C285 by the off runs checks the rest of the code, not this copying.

## Crutches removed

None.

## Weak spots and faults

- **The regulator updates every sweep, including held sweeps;** held cells count as on in their averages, so showings
  raise the cells' averages as echo does.
- **Recall is read with offsets frozen as they stand** and at temperature 0.2; a different reading could change the
  strength reported.
