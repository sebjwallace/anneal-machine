# C281 · Disclosures

Written 2026-12-02 (retroactively, after C288). Crutches carried in, added and removed, and weak spots in the code: anything that could
mislead a result or that a future experiment should know before building on this one. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and the running list in [the crutch register](../../crutch-register.md).

## Crutches carried in

From C262 and C277's labs: the gate rule (open at a share t = 0.5 of members, most open gate), rivalry between
non-partners within 4 at β 1, the stochastic sweep with temperature, the poke (8 cells nearest an anchor, held 3 sweeps),
counting cells on 3 or more sweeps in a row, the 200-sweep limit.

## Crutches added

- **The wiring by hand:** a fixed hierarchy of blocks (4, 8, 16, 32, 64), fully wired 4 × 4 modules, inputs per level
  (15, 4, 2, 1, 1), and in Part 3 bundles of 6 from one source module per level. Structure given, not grown.
- **Gates by length (Part 2):** near within 4.5, far beyond, a split chosen by hand.
- **The band's definition:** poke mean at least twice the control's, 6 or more doubling bins with no gap. A reading, not a
  mechanism, but every band claim in C281 and C282 rests on it.

## Crutches removed

None.

## Weak spots and faults

- **Part 1 was a design error**, not a finding about modules: pooling 23 inputs into one gate needing 11.5 made spreading
  impossible, visible in one line of arithmetic. Part 1's "nothing spreads" is about that cell structure only.
- **Part 2's arithmetic assumed the poke sat inside one module;** only 4 of 24 did. Its module-lighting rate (about one in
  four) reflects poke geometry.
- **The control is 2 runs per setting**, so "the poke matters" rests on a small baseline.
- **`sameLengths` was refactored in Part 3** (into `redraw`); Parts 1 and 2's wirings were checked identical by
  fingerprint before and after. Any further change to it should repeat that check.
- **Partners for rivalry are whoever shares a gate.** With bundles, a cell's partners include its bundle's source cells
  far away, so rivalry's reach in "who is a non-partner" differs between arms. Not separated in the analysis.
