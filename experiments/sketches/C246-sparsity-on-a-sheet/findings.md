# C246 · Sparsity on a sheet: findings

Run: `node run.js` (about two minutes); `node lab/test-gated.js` first (three tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration, the owner's: sparsity as a cap on how
many cells can be active, local (per 8 × 8 tile) or global, against none, across radius. **Nothing was changed after
the run.** (A first version of C246, with "sparsity" taken as cells per memory, was set aside by the owner and removed,
with its ledger entry.)

**Accepted crutches:** as C245 (memories placed by hand, gates built by the code, t 0.5, temperature 0.25); the cap
applied by the code after each sweep, keeping the cells with the most open gates (competition written as a rule); held
cells outside the cap.

## In short

- **A cap bounds a flood but doesn't pick the memory out of it.** Wherever the uncapped sheet flooded, any cap, local or
  global, filled its slots: spill grew in step with the cap (about 1, 2, 5, 10, 20 memory-sizes for the five levels),
  and in most of those settings only 1 to 4% of the cells on belonged to the memory (up to 18% for local
  memories at r = 4, where completion was also travelling). Competition kept the cells with the most open gates, and in a
  flood those are not the memory's cells.
- **Where completion travelled, a cap stopped the flood around it and starved the far side.** Local memories at r = 4:
  with no cap, the whole sheet lit (spill 17); with a cap, spill fell to 0.1 to 1.3 and precision rose from 8% to 22 to
  39%, but recall of the far half fell to 0 to 16%. The front didn't get far.
- **Local and global caps differ where memories are dense.** A memory bunched in a patch has about five cells in each
  tile it covers. A local cap of one or two per tile can't hold it, so recall collapses (r = 8: 12% and 26% near, 0% and
  7% far), while a global cap with the same total leaves it untouched (61% and 57%). Memories scattered across the sheet
  (under one cell per tile) fit a local cap and were barely affected (r = 16: 36 to 51% near against 52% uncapped).
- **The tightest caps turn floods into nothing.** One per tile or 64 across the sheet left almost nothing on in the flood
  settings: those settings read as floor.
- **Where there was no flood, caps changed little**, except the local cap on dense memories above.

## The maps

F flood · T travels · A all at once · `·` floor. Rows: cap. Columns: radius.

| Cap | Local memories: r 2 · 4 · 8 · 16 · 46 | Scattered memories: r 2 · 4 · 8 · 16 · 46 |
|---|---|---|
| none | F F A · · | F F F T · |
| local 1 per tile | · · · · · | · · · T · |
| local 2 per tile | F · T · · | F F F T · |
| local 4 / 8 per tile | F T T · · | F F F T · |
| local 16 per tile | F T A · · | F F F T · |
| global 64 | T T A · · | · · · T · |
| global 128 to 1,024 | F F A · · | F F F T · |

The full numbers (recall near and far, sweeps, spill, precision, spread cue) are in `out.txt`.

## A cap is only as good as what it ranks by

With no cap, floods came from tiny gates opened by one member (C245, and the first version of this experiment). A cap
keeps the k free cells with the most open gates in each tile or on the sheet. In a flood every lit cell has a small,
barely open gate, the memory's cells included, so ranking by gate openness doesn't single the memory out: precision
stayed at 1 to 4% at every level, local or global, in the flood settings away from the travelling band, and spill simply took the room it was given. Competition here
decided **how much** was on, not **what**.

## Travelling completion and a cap

The middle band (C245) is where competition might have helped, since the uncapped sheet travelled but leaked. Local
memories at r = 4:

| Cap | near · far | spill | precision |
|---|---|---|---|
| none | 95% · 90% | 17.2 | 8% |
| local 1 per tile | 10% · 0% | 0.1 | 36% |
| local 4 per tile | 29% · 3% | 0.2 | 33% |
| local 16 per tile | 48% · 16% | 1.3 | 22% |
| global 64 | 52% · 16% | 0.9 | 21% |
| global 128 | 67% · 50% | 2.0 | 18% |

The cap traded the leak for reach: less spill and better precision, but the far half rarely came back. Cells near the
cue win the slots first, and the ones further out never get enough of their neighbourhood on to compete.

## What it means (observations for the table)

- **Capped competition sets the amount of activity, not its identity**, when the signal it ranks by doesn't separate the
  memory from the rest. On this sheet, gate openness doesn't, in a flood.
- **A cap trades spread for precision**: where completion travels, capping stops the leak and also stops the front.
- **Local and global sparsity are different constraints**: local sparsity limits how dense a memory can be anywhere, so
  it conflicts with memories bunched in one area; global sparsity only limits the total.
- **Tight caps can silence a flood entirely**, which on the map looks like the floor.

## What was given by hand (how much to trust it)

The cap applied as a rule after each sweep, ranking by the most open gate (another ranking, such as total support,
might pick differently); tiles of 8 × 8 (the tile size wasn't varied); held cells outside the cap; memories placed by
hand without regard to the cap (memories formed under a cap would fit it by construction); 30 trials per setting.

## Noted, not pursued

Other kinds of sparsity: a cap in a sliding neighbourhood rather than fixed tiles, a cap ranked by something other than
gate openness, competition run as dynamics (inhibition) rather than a rule, and memories formed under the same cap they
are recalled with.
