# C262 · Part 2 · Avalanches along temperature: design and what might happen

Written before any code for this part was run. Date: 2026-12-01. Added to C262 in place at the owner's request
(backlog B-09), after C270, C271 and C269's Part 3 showed that interesting behaviour tends to live in a balance and is
found by mapping. Part 1 (`run.js`, `out.txt`, `results.json`) is unchanged; this part has its own script and outputs
(`temperature.js`, `out-temperature-<density>.txt`, `results-temperature-<density>.json`).

Part 1 found every density below the tipping point at temperature 0.1: pokes stayed local. C261 found a warm sheet
lighting and spreading everywhere. So the edge, if there is one, should lie along temperature. This part maps it, in
evenly spaced steps chosen here, and reports every one.

## Setup (as Part 1)

64 × 64 sheet, local memories of 48 (patch 8), gates r 4 (t 0.5), local inhibition between non-partners (β 1). A poke:
8 cells of one memory held 3 sweeps on a cleared sheet, then let go; run until 3 sweeps with no switch, or 200 sweeps.

- **temperature**: 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5;
- **density**: 300 and 400 memories (Part 1's two densest; run as separate commands to keep each under ten minutes);
- 2 sheets × 24 pokes per setting (48 avalanches).

**Noise control.** A warm sheet can light by itself, which would look like an avalanche. So size counts only cells that
stayed on for at least 3 sweeps in a row (passing flickers don't count), and each sheet also gets an **unpoked** run of
200 sweeps at the same temperature (cleared, nothing held), measured the same way: what noise alone does.

## Readings

Per setting: avalanche size (cells on 3+ sweeps in a row, not counting the poked 8) in doubling bins; share fizzled (under
8); mean and largest; share reaching a quarter of the sheet (1,024 cells); share hitting the 200-sweep limit; and the
unpoked control's size on the same sheets.

## What counts as "something emerging" (set beforehand, in general terms)

- **A broad spread**: avalanche sizes spread across six or more doubling bins with counts falling gradually and no gap
  (the edge's signature);
- **Two humps**: fizzles and sheet-wide runs with little between (past the edge);
- **A clear change between neighbouring temperatures** from local to sheet-wide (where the edge is, and whether it is
  sharp or gradual);
- anything else organised, described as seen. All of it read against the unpoked control: a setting where noise alone
  lights the sheet isn't counted as a poke's avalanche.

## What might happen

My guess: avalanches grow steadily with temperature; somewhere around 0.25 to 0.4 noise alone starts lighting the sheet
(C261 saw spreading at 0.5 with 300 memories), and the control will swamp the pokes. The edge may sit just below where
noise takes over, and might show a broad spread there, or the change may be gradual with no clear edge. The denser sheet
should reach it at a lower temperature.
