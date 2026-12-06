# C489 · Commit, then the force table: hypothesis

Date: 2026-12-06. The owner, after C488: no payoff yet, only subdivision of a kind seen before. The kinds keep bubbling and never settle. Perhaps this arc has been too purist, and it should lean back on the body-plan work's particle physics (the force table). Agreed, for two reasons found in looking back:
- **The bubbling is by design.** Since C486, a cell's kind is re-read from the beat at every firing. The beat never stops and waves shift a little each cycle, so cells at the edges of units keep switching kinds. In checkpoint 19, kinds were fixed and the forces settled.
- **The forces were weakened.** After C482's squeeze, C486 to C488 used gentle short-range stickiness. So shape came almost entirely from where growth went, and forces hardly sculpted anything.

Biology does it in this order: signals decide what a cell becomes, the cell commits, then mechanics shapes the tissue.

## The changes (on C486)
C486: one growing body (40 to 600 cells), even paces, hold-off reach R 0.3, waves fade after 8 relays, growth at the region's last wave end, kind from the beat's delay (core, middle, rim).

1. **Commitment.** A cell's kind is still read from the beat's delay at each firing. Once it has given the **same kind 8 firings running**, the cell commits: its kind is fixed for good. Newborn cells start uncommitted, with the parent's kind, and read for themselves.
2. **A body-plan force table** on the kinds, as checkpoint 19 (C356, C357): smooth exponential pulls and pushes with a **ladder of reach**.
   - Reach per kind: core 0.06, middle 0.1, rim 0.16. A pair uses the geometric mean, as C356.
   - Short-reach kinds sink inward, long-reach kinds sit outside.
   - Table: core–core +1, core–middle +0.5, **core–rim −0.3**, middle–middle +0.6, middle–rim +0.3, rim–rim +0.5. Cores hold together, rings hold to cores, rim holds to rim and to rings but is pushed from cores.
   - ~~Shared out as the body grows (C368)~~: replaced after the pilot by a constant multiplier, 0.05 (see Pilot).
   - The forces are computed in the hook with the engine's own exponential shape and scale. A cutoff at 0.6 is used, where the pull has fallen below 2% of its value at contact.
   - C462's short cohesion (0.25) stays on every pair, to hold the tissue together.
   - The hope: each unit is pulled into a ball (core, ring), with rim between units pushed away from cores, so the body **bulges into lobes, one per unit**, from forces rather than growth tricks.

## Pilot (before the run; looked at)
- **At full strength the table crushes the body.** At strength 1 (with C368's sharing out), the 40-cell starting body was crushed to 21 contacts per cell (against about 5), so no cell had room and nothing grew in 12,000 steps. Every founder also committed as middle.
- **The planned sharing out (100/N) is the wrong rule here.** It suits a pull that reaches the whole body (C368's body pull). These reaches (0.06 to 0.16) are local, so the summed pull on a cell depends on how dense its neighbourhood is, not on the body's size.
- **So the table gets a constant multiplier,** chosen by density at the start: 0.1 gave 7.3 contacts, **0.05 gave 5.9 (used)** and 0.02 gave 5.1; C486's strong arm had about 6 to 7.
- At 0.05 the pilot grew normally (37 births in 12,000 steps, as C486).

## Arms (two seeds each)
- **commit:** commitment, with C486's strong stickiness and no table. Isolates commitment.
- **commit + table:** commitment, with the force table (stickiness plain).
- **table:** the force table without commitment (kinds keep being re-read). Isolates the table.

## Measures
- **Bubbling:** kind switches per cell per 10,000 steps, after step 20,000.
- **Share committed** at the end.
- Units (territories, at least 10 cells) and cells per unit.
- **Lobes:** solidity, the body's area against its convex hull's area. A lobed body has lower solidity; a round one is near 1. Also lobes counted by eye.
- Mean contacts (squeeze), elongation; sheets and a video coloured by kind.

## Expectations
- **commit:** bubbling drops near zero; units as C486; form unchanged.
- **commit + table:**
  - kinds settle;
  - each unit becomes a compact layered ball;
  - rim pushed away from cores makes the body **lobed, about one lobe per unit**, with solidity clearly below commit's;
  - contacts stay near 6 or 7.
- **table:** lobes start but keep shifting, as kinds are re-read and the forces chase them.
- **Risks:**
  - **Cores of different units may attract each other and merge,** pulling units together. Core–core pull reaches 0.06, under a unit's size (0.3), so this should be limited.
  - **Commitment may freeze the plan** (C487 Part 1's lesson). New cells are born uncommitted and can still become anything, so new units can form, and pacing doesn't depend on kind here.
