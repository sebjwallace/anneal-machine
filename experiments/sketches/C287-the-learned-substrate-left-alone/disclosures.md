# C287 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

C286's substrates, rebuilt exactly (checked against C286's numbers), with their crutches.

## Crutches added

- **Readings by hand:** "active" as 2 of a thing's 4 modules lit; replay within a 20-sweep window; the run labels.

## Crutches removed

- **The cleared sheet between episodes** doesn't apply at rest: activity runs continuously for 3,000 sweeps.

## Weak spots and faults

- **A reporting bug** (no next activation after a single one) stopped the control's first run; a guard was added to that
  line, and the rerun matched line for line. Any similar summary should guard empty cases.
- **The pairs-off rest ran after the guard was added** (its state finished building later); it would not have hit the
  bug's condition differently, but strictly it ran on the guarded file.
- **Succession** is read as "the next activation by another thing", which treats things lighting in the same reading as
  simultaneous.
