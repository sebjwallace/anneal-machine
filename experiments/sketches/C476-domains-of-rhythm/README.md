# C476 · Domains of rhythm

Rhythm as what divides a tissue into parts, rather than what drives growth. A broad tissue of 600 cells; each firing is traced back to the heartbeat whose wave it belongs to, which gives each cell a domain.

**Result:**
- **Part 1** (charge drains through touching cells): every heartbeat is on the rim. The domains are wedges that merge into one (strong waves) or keep changing (weak waves).
- **Part 2** (a flat leak, so every cell can beat): **a stable tiling** of 12 to 23 fairly even domains with heartbeats throughout, unchanged after step 2,000.
- **Unit size:** set by how much the cells differ in pace (more alike gives more, smaller units), not by the kick.

**Files:**
- Notes: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`.
- `sim.js`: run with `node sim.js <seed>`. The environment sets `GAIN`, `KICK`, `LEAK_FLAT` and `SPREAD`.
- `sheet.py` makes the Part 1 sheets; `sheet2.py` makes `sheet-part2-domains.png`.
- `video.py` makes `video-domains-of-rhythm.mp4`.
- `part1/`, `genes/`, `logs/`, and the numbers in `out-all.txt`, `out-sizes.txt`.
