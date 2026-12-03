# C343 · Capacity by kind: findings

Run: five arms in parallel, `CAPS=… TAG=… node run.js` (about 1 minute each; deterministic; states to `/tmp/c343-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-79. **Where it sits: exploratory.** Nothing changed after the run; large pictures chosen after the sheet.

## In short

**Giving kinds different capacities barely changed anything. The table (the seed) and the push decide the picture.** Down each column of `sheet.png` (one seed, five capacity arms) the worlds look nearly
the same: the same lattice of small knots in seeds 2 and 4, the same knots-plus-strands in seeds 1 and 3. Mean unit size grew by at most a quarter (strands 6.2 to 8.6; two branch kinds 8.2 to 10.9), far short
of the 1.5 × predicted. What extra bonds did was wire the same units more tightly inside: rings fell (strands 37 to 74; two branch kinds 5 to 15) and cycles rose (37 to 74 against 67 to 131), so units became
small nets instead of loops, not larger ones. End caps cut cycles (10 to 49) and made units slightly smaller, without a recurring make-up. The strands arm reproduced C342 exactly, a check on the code.

Reading: unit size is set by the push's range (how far apart units must sit and how many particles fit between), not by how many bonds a particle may hold. Within a unit the particles are packed to the push's
limit, so extra capacity only adds bonds among particles that were already together.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm (capacities) | mean unit | largest | rings | cycles | repetition | settled |
|---|---|---|---|---|---|---|
| strands (2,2,2,2) | 7.3 · 7.5 · 8.6 · 6.2 | 17 · 16 · 21 · 15 | 37 · 42 · 45 · 74 | 37 · 42 · 45 · 74 | 0.10 · 0.00 · 0.00 · −0.02 | 1 of 4 |
| one branch (3,2,2,2) | 7.0 · 9.0 · 9.5 · 7.8 | 18 · 19 · 26 · 20 | 32 · 22 · 30 · 20 | 38 · 46 · 78 · 90 | 0.08 · −0.01 · −0.02 · −0.01 | 3 of 4 |
| one hub (4,2,2,2) | 7.0 · 8.7 · 9.8 · 8.4 | 18 · 16 · 27 · 19 | 32 · 21 · 29 · 17 | 38 · 51 · 116 · 128 | 0.08 · 0.00 · −0.02 · −0.02 | 2 of 4 |
| two branch (3,3,2,2) | 8.9 · 8.3 · 10.9 · 8.2 | 27 · 14 · 44 · 15 | 8 · 7 · 15 · 5 | 67 · 97 · 101 · 131 | 0.18 · 0.01 · −0.02 · −0.01 | 0 of 4 |
| branch, caps (3,2,2,1) | 6.0 · 7.2 · 7.7 · 7.1 | 12 · 13 · 15 · 13 | 7 · 3 · 3 · 9 | 10 · 25 · 44 · 49 | 0.15 · 0.11 · 0.04 · −0.01 | 1 of 4 |

One branch and one hub are identical in seed 1: kind 0 never held a third bond there. Close neighbours 5 to 9 in every arm including strands: crowding inside packed units, not blobs (C341's reading is swamped).

## Against the predictions

- **Branch and hub arms: mean unit at least 1.5 × strands in 3 of 4 seeds**: failed (at most 1.3 ×).
- **Branch, strands, caps: repetition above 0.2 in 2 of 4 seeds**: failed (0.15 at best).
- **Every arm settles in at least half the runs**: failed (two branch kinds 0 of 4; strands 1 of 4; caps 1 of 4).

## What it means

Capacity sets wiring, range sets size. To get larger structured units the push's range or strength must change (or density), not the bond count. Capacity per kind is still a lever for what a unit is wired like
(loops versus nets versus capped strands), and may matter once units are larger.
