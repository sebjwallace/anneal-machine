# C420 · Local pacemakers: findings

C417's random-state tissue (one kind; each cell a fixed random state; different states push, so the tissue sorts and splits), engine-expressed, with pulses started **only** by cells whose own inner timer (80 to 120 steps) runs out before a wave reaches them (escape, as in the heart). Attending cells crawl towards where each wave came from; ignoring cells do not react (they still relay). 6,000 steps; seeds 1 and 2. Readings in `out-all.txt` (every 500 steps: pieces of at least 20 cells / those with their own pacemaker). Picture: `sheet.png` (all attend s1, half attend s1, none attend s1; darker cells ignore; white rings: cells that fired on their own). Videos (not committed): `video-all-s1.mp4`, `video-none-s1.mp4`.

## Readings

| Arm | Pieces ≥ 20 at the end (s1, s2) | …with their own pacemaker | Over the run (pieces / with pacemaker, every 500 steps, s1) |
|---|---|---|---|
| all attend | 5, 6 | 4, 6 | 1/1 4/4 3/3 3/3 3/3 4/4 5/5 6/6 5/5 6/6 4/4 5/4 |
| half attend | 7, 9 | 7, 9 | 1/1 2/2 3/3 2/2 2/2 3/3 3/3 3/3 4/4 5/5 7/7 7/7 |
| none attend | 21, 24 | 21, 24 | 1/1 6/6 8/8 11/10 14/14 15/15 17/17 16/16 19/19 19/19 19/19 21/21 |

## Predictions
- **Global to local, at least 80% of pieces with their own pacemaker at the end: yes** (all but one piece in all six runs: 4 of 5, 6 of 6, 7 of 7, 9 of 9, 21 of 21, 24 of 24), and at every check during the run, nearly every piece had one. As the tissue came apart, each new piece started beating on its own, from its own cells.
- **At the start, 1 to 3 pacemaker cells: no as measured** (234 to 256 cells fired on their own in the first 500 steps): every timer starts at zero, so many cells run out together before the first waves sort out who leads. After that start the count measures something else (cells firing on their own in a window, several per piece); the fair reading is pieces with a pacemaker.
- **all attend: pieces round and compact round their pacemakers: partly.** Attending changes the splitting itself: the tissue breaks into **few large bodies** (5, 6) that gather round their own beats, mixing the two states inside them, with small fragments shed round them. **none attend**: the states sort into a labyrinth of strips that splits into many pieces (21, 24). **half attend**: the attending cells gather into a central body; the ignoring cells are left as scattered fragments outside (7, 9).

## By eye
- In every arm, pulses that once crossed the whole tissue become local: each body beats on its own rhythm.
- Attending to pulses holds the tissue together (cells pulled towards a shared beat); ignoring them lets the push between states carve it up.
