# C468 · Growth at the heartbeat

Backlog B-128. Cells divide where the activity is. C463's charge makes pacemakers at the cells with the fewest neighbours. Every time a cell fires on its own, one cell divides. The arms differ in which cell:
- **pacemaker:** the cell that fired on its own;
- **wave-end:** the last cell the previous wave reached;
- **random:** a random cell (the control).

**Result:**
- **Dividing at the pacemaker grows a long, meandering finger from a tip that renews itself.** The daughter is the next thinnest cell, so it beats next. Now and then the heartbeat jumps to another thin spot and a new finger starts, which gives branches.
- **Dividing where the wave ends, or at random, gives compact round bodies.**

C411 said branching needs tips that get more of whatever drives growth. A shape-made heartbeat gives tips exactly that.

**Files:**
- Notes: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`.
- `sim.js`: run with `node sim.js <pacemaker|wave-end|random> <seed>`.
- `genes/`, `logs/`, and the numbers in `out-all.txt`, `out-lineage.txt`, `out-jumps.txt`.
- `sheet.py` makes `sheet-end.png`.
- `video.py` makes `video-growth-at-the-heartbeat.mp4` and `still-step20000.png`.
