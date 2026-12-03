# C357 · The same plan every time: findings

Run: eight processes (four tables × two kind counts), `KINDS=… TABLES=… node run.js` (about 5 minutes; deterministic; states to `/tmp/c357-pos`), then `python3 render.py`. Design in hypothesis.md, written before
the run code. Date: 2026-12-03. Backlog B-88. **Where it sits: objective.** Large pictures chosen after the sheets.

## In short

**The genome is a body plan: the same table makes the same body from different starting positions.** With smooth (exponential) forces and four kinds on a ladder of reach, three of the four tables gave
**exactly the same layer order in all four starts** (repeatability 1.00), and the fourth gave one of two closely related forms (0.87). The bodies are recognisable plans (`sheet-k4.png`, each row one table, each
column one start): table 1, a blue core in a loose green ring; table 3, a red core in a blue ring with a yellow crescent on one side; table 4, a blue core in a green ring in a red ring with a **yellow cap on one
side**, identical in every start (`large-k4-t4-s1.png`); table 2, an onion of four layers (blue, green, yellow, red) in two starts and the same onion with a side lobe in the other two. Where a cap appeared, it
was always the same kind (tables 1 to 4: kinds 2, 3, 2, 2). With **six kinds**, bodies became **segmented**: table 2 made, in every start, a blue core, a yellow lobe on one side, a green band on the other, a red
sector, a purple outer ring and a scatter of white satellites, the same arrangement rotated or mirrored each time (`large-k6-t2-s1.png`; repeatability 1.00); table 3 a yellow core half-wrapped in red inside
purple (0.97); table 1 two variants (concentric, or split with a yellow lobe; 0.89).

**Caveat, measured**: the particles are packed about three times closer than personal space should allow (spacing about 0.013 against 0.035; 40 to 106 neighbours within 0.045). The smooth forces from the whole
world add up and overwhelm the personal-space push; the bodies are evenly compressed, not stacked in heaps, but they are denser than the design intended.

## Numbers

| kinds · table | starts with the most common order | repeatability (mean Spearman) | cap (kind, when offset ≥ 0.5) | main body share | close neighbours |
|---|---|---|---|---|---|
| 4 · 1 | 4 of 4 | 1.00 | 2 in 2 starts | 52 to 53 % | 45 to 47 |
| 4 · 2 | 2 of 4 | 0.87 | 3 in 2 starts | 99 to 100 % | 80 to 81 |
| 4 · 3 | 4 of 4 | 1.00 | 2 in all | 54 to 56 % | 52 to 53 |
| 4 · 4 | 4 of 4 | 1.00 | 2 in all | 100 % | 103 to 106 |
| 6 · 1 | 2 of 4 | 0.89 | 2 in 3 starts | 65 to 83 % | 63 to 68 |
| 6 · 2 | 4 of 4 | 1.00 | 5 in all | 86 to 89 % | 76 to 77 |
| 6 · 3 | 3 of 4 | 0.97 | 4 in all | 48 to 49 % | 40 to 42 |
| 6 · 4 | 3 of 4 | 0.23 (reading artefact) | 3 in 1 start | 50 % | 49 to 51 |

Six-kind table 4 makes two equal bodies of different kinds; the "main body" reading picks either, so its repeatability is an artefact (three starts pick the same body, with the same order). Bodies with a main
share near 50 % (tables 4·1, 4·3, 6·3, 6·4) are worlds of two bodies. Full: `out-*.txt`.

## Against the predictions

- **Four kinds: repeatability at least 0.8 in 3 of 4 tables**: held (4 of 4). **Same full order in at least 3 of 4 starts in 2 of 4 tables**: held (3 tables).
- **Caps, where they appear in 2 starts, are the same kind**: held in every table.
- **Six kinds: repeatability at least 0.6 in 3 of 4 tables**: held (0.89, 1.00, 0.97; the fourth an artefact).
- **Main body at least 60 % in 12 of 16 four-kind runs**: failed (8 of 16): half the tables make two bodies.
- (Not predicted) Packing far denser than personal space.

## What it means

A random table with smooth forces is a body plan: it decides which kind is the core, which kinds ring it in what order, and which kind forms a cap on one side, and it makes the same body from any start. More kinds
give more parts: lobes, bands and sectors, segmenting the body. This is the owner's original experiment from a year ago, now with the readings that show it is a plan and not a lucky shape. Next steps: let later
generations fill this scaffold (the owner's growth idea, now with a body worth growing into); fix the packing (a stronger personal space, or forces normalised by count); and search tables for particular plans.
