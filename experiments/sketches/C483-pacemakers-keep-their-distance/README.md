# C483 · Pacemakers keep their distance

The owner agreed to step sideways after C482. Instead of grafting the heartbeat onto the body plan, the heartbeat gets its own reach. One growing body (40 to 600 cells), one kind of cell, nothing loaded. Any cell can become a pacemaker. A firing pacemaker holds off would-be pacemakers within a distance R, and waves can fade after H relays. Each own beat grows one cell where its region's last wave ended. Arms: full (R 0.3, H 8), no fade, no hold-off, random place; two seeds each. Where it sits: exploratory.

In short: units appear as the body grows. Pacemakers space themselves about one hold-off reach apart, and cells per pacemaker stays within a band while their number rises from 1 to 6 or 7: more units of the same size, from the beat itself. Each pacemaker's territory is a patch, and the patches tile the body. Where waves fade, the body grows several arms; where they don't, a long strand divided into territories in a row. Without the hold-off, pacemakers crowd (20 to 30). With growth at random places, the body is round. Units, rhythms and form all come from one mechanism.

- `hypothesis.md` (pilot note added before the run), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/pacemaker-reach.json`
- `sim.js <full|nofade|nohold|random> <seed>` (env RUN, default 150,000): `out/`, `out-all.txt`, `out-units.txt`; `sheet.py [step]`: `sheet.png`, `sheet-at-40000.png`; `video.py`: `video-pacemakers-keep-their-distance.mp4` (not committed)
