# C320 · Forces on wiring: findings

Run: `ARMS=length,coop,table TAG=part1 node run.js` and `ARMS=table-coop0.25,table-coop0.5,table-coop1,lopsided-coop0.5 TAG=part2 node run.js` (under a minute each,
deterministic; wiring to `/tmp/c320-wiring`), then `python3 analyse.py`; Part 2 readings `python3 layout.py`, `python3 beads.py`. Design in hypothesis.md, written before
the run code; Part 2's readings added after the run (disclosed). Date: 2026-12-02. Backlog B-71. **Where it sits: exploratory.** Nothing was changed after the run.

## In short

**The main prediction failed: no repeated typed microcircuit appeared.** The typed table did set who wires to whom (the realised mix of connections follows it), but the
types never organised into modules of a recurring composition: repetition stayed near zero in every arm. What did appear was something I hadn't predicted, visible only
once the connectome was drawn in its own geometry rather than on the sheet. **With cooperation on, the wiring became beads on strings**: tight knots of about 8 cells, 9
in 10 of their connections inside the knot, chained to one or two neighbouring knots into threads, loops and branches. It looks like mycelium or a vascular network.
Without cooperation, length alone and the table alone both gave a featureless ball, every community touching nine to sixteen others. So the organic look came from the
wiring's own cooperation (returned connections and shared targets), not from the types, and the types rode along mixed. The lopsided table made no difference: once
cooperation was on, everything settled the same way.

## Numbers (3 seeds; ranges)

| arm | late accepted moves / connection / sweep | kept 150 → 200 | returned | modularity (finest) | communities, median size | repetition |
|---|---|---|---|---|---|---|
| length | 0.020 | 0.55 | 0.32 | 0.53–0.54 | 195–212, 9–10 | −0.009 to −0.005 |
| cooperation only | 0.006 | 0.88–0.89 | 0.79–0.81 | 0.90 | 283–287, 8 | −0.014 to −0.002 |
| table | 0.019–0.044 | 0.33–0.58 | 0.19–0.37 | 0.55–0.60 | 50–79, 12–20 | −0.018 to +0.037 |
| table + coop 0.25 | 0.007–0.008 | 0.81–0.83 | 0.79–0.80 | 0.70–0.83 | 300–319, 7–8 | −0.049 to −0.004 |
| table + coop 0.5 | 0.004 | 0.88–0.89 | 0.81 | 0.88–0.89 | 288–292, 8 | −0.018 to +0.039 |
| table + coop 1 | 0.003–0.004 | 0.91 | 0.77 | 0.91–0.92 | 266–269, 9 | +0.002 to +0.030 |
| lopsided + coop 0.5 | 0.004–0.005 | 0.88–0.89 | 0.80–0.82 | 0.87–0.89 | 287–294, 8 | −0.010 to +0.197 |

Beads on strings (Part 2): share of connections inside communities, and each community's number of neighbouring communities.

| arm | inside | median neighbours | share with 1 / 2 / 3–4 / 5+ |
|---|---|---|---|
| length | 0.54–0.55 | 9 | 0 / 0 / 0 / 1.00 |
| table | 0.59–0.66 | 12–16 | 0 / 0 / 0 / 1.00 |
| cooperation only | 0.90 | 2–3 | 0.15–0.20 / 0.20–0.27 / 0.30–0.38 / 0.18–0.19 |
| table + coop 0.5 | 0.88–0.90 | 3 | 0.09–0.17 / 0.15–0.26 / 0.34–0.41 / 0.20–0.30 |
| table + coop 1 | 0.91–0.92 | 2 | 0.20–0.28 / 0.25–0.32 / 0.28–0.34 / 0.06–0.12 |

Realised table, seed 1 (share of type 0's connections going to types 0 to 3; P's row 0.29, 0.16, −0.14, −0.63): table alone 0.74, 0.03, 0.23, 0.00; with cooperation 0.5
0.57, 0.14, 0.20, 0.09. Cooperation flattens the table's influence. Full tables: `out-part1.txt`, `out-part2.txt`, `out-structure.txt`, `out-beads.txt`.

## Against the predictions

- **Length: compact patches, untyped, repetition near 0**: held.
- **Table: realised table follows P**: held (strong where P is clearly positive or negative; crowding pushes some connections to disliked types where liked ones are full).
  Specificity is above length's, but specificity is dominated by small-community noise (length's own is 0.36–0.38), so it carries little.
- **Cooperation only: tighter modules, untyped**: held: reciprocity 0.8, modularity 0.9, communities of 8.
- **Table + cooperation: repetition above 0.3 in 2 of 3 seeds at c 0.5**: **failed** (−0.02 to +0.04). No repeated microcircuit.
- **More hierarchy levels than length**: **failed**: Louvain found 3 levels nearly everywhere (4 in two table + coop 0.25 seeds); levels didn't separate the arms.
- **Lopsided keeps rewiring (2× late acceptance, lower persistence)**: **failed**: identical to the mutual arm (0.004 against 0.004; 0.88 against 0.88).
- **Mutual arms settle (under 1% a sweep)**: held for every arm with cooperation (0.3% to 0.8%); length (2%) and table (2% to 4%) kept churning at T 0.1.

## What the pictures show

`layouts.png` (Part 2: every arm, seed 1, drawn in its own geometry, dots coloured by type) is the picture that matters. `wiring-<arm>.png` (wiring on the sheet; cells
coloured by community; the connection matrix ordered by community) is the planned picture: on the sheet, 13,824 connections are a tangle in every arm.

- Length and table: a dense round ball, as any short-range mesh draws.
- Cooperation (with or without the table, mutual or lopsided): a sparse net of small knots strung on threads, with loops, branches and loose ends; the coop 1 arm stretches
  into long strands. Types are scattered through it with no pattern.

## What it means

The forces-on-wiring note's main bet, that a typed table plus frustration would give repeated microcircuits, didn't come true here. The table had too little to push
against: with about 28 cells of each type within reach, every cell could satisfy its pulls, so there was no frustration among types, and cooperation (which doesn't care
about type) dominated. What did come out is still worth having: the wiring's **own** cooperative force, felt at its own preferred distance (two links), gave the most
organic-looking structure of the wiring experiments, a beaded, branching net, which length cost alone (what C302 to C305 had) never made. The look lives in the wiring's
geometry, not on the sheet, which is where the note said to look. The types need a reason to matter inside that net.
