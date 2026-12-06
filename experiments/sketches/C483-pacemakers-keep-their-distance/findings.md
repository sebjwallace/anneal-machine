# C483 · Pacemakers keep their distance: findings

Date: 2026-12-06. Data: `out-all.txt` (pacemakers every 5,000 steps), `out-units.txt` (cells per pacemaker as each body grows), `sheet.png` (end, all runs), `sheet-at-40000.png`, `video-pacemakers-keep-their-distance.mp4` (seed 1, all four arms, to step 90,000).

Every body grew from 40 to 600 cells, from one dynamic in one run, with nothing loaded.

## Units appear as the body grows, and keep their size
| arm | pacemakers as the body grows (seed 1; seed 2) | cells per pacemaker | spacing at the end | holding pacemakers at the end |
|---|---|---|---|---|
| full (R 0.3, H 8) | 1, 2, 2, 3, 4, 5, 6 at 600 cells; 1, 1, 1, 3, 5, 4, 6 | 52 to 100 (s1), 61 to 133 (s2) from the second pacemaker on | 0.30, 0.24 | 7, 7 |
| no fade | 2, 1, 2, 2, 5, 4, 8, 7; 2 rising to 10 | 40 to 114; 38 to 66 | 0.31, 0.31 | 7, 9 |
| no hold-off | 24 to 30; 21 to 25 | 9 to 24 | 0.05, 0.08 | 25, 20 |
| random place | 1, 2, 3, 6; 1, 1, 1, 4, 5 | 92 to 120 (after the first) | 0.31, 0.31 | 6, 6 |

- **With the hold-off, the body starts with one pacemaker and gains new ones as it grows.** Each new one appears where the body has grown beyond the others' reach. They settle about one hold-off reach apart (0.30 against R = 0.3; 0.24 in one seed). The number of cells per pacemaker stays within a band (roughly 50 to 130) while the count of pacemakers rises from 1 to 6 or 7: **more units of the same size**, as C375's modules did, but from the beat itself.
- **The pacemakers hold.** At the end, 6 to 9 cells per run had been pacemakers in at least 8 of the last 10 windows. Each pacemaker's territory (the cells its waves reach first) is a patch, and the patches tile the body like polygons (`sheet.png`).
- **Without the hold-off,** pacemakers crowd: 20 to 30 of them, 0.05 to 0.08 apart, about 20 cells each. The body is a mosaic of small patches.
- **Fading waves were not needed for spacing.** With waves that never fade, the pacemakers still spaced at 0.31. The reason: every pacemaker's drive saturates at 1, so all beat at the same pace, and same-pace pacemakers don't overdrive each other. Their waves collide midway. The hold-off alone sets the units.

## The body's form follows where the waves end
- **Full (fading waves):** each wave stops after 8 relays, so growth goes to the edge of a ring around each pacemaker. The bodies grew **several arms**: star-like with about five arms (seed 1), four or five arms of different lengths (seed 2). The territories are spread around the body, each with its own reach of arms.
- **No fade:** while the body has one pacemaker, its wave crosses the whole body and growth goes to the far ends. The body grows as a **long strand** (elongation 3.8 and 3.1). New pacemakers then appear along it, so the strand is divided into **territories in a row**: a segmented strand.
- **Random place:** the same tiling of territories, but a round body (elongation 1.2). The tiling comes from the beat; the form comes from where growth goes.

## In short
One dynamic in one growing body:
- pacemakers that hold each other off within a reach, and growth where each wave ends;
- a body that adds units of about the same size as it grows, each unit its own beat with its own territory;
- the body's form set by how far waves travel: arms when waves fade, a segmented strand when they don't;
- without the hold-off, units crowd; with growth at random places, the form is round.

This is the first time the units, their rhythms and the form have all come from the same mechanism, with no layout loaded and nothing grafted.
