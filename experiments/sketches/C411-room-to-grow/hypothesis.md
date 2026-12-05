# C411 · Room to grow: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-120. **Where it sits: exploratory.**

## Question

C410: pulse-triggered birth grows the tissue in whole-type doublings, everywhere at once, because every pulse reaches every cell; growth is never local. Add a local condition: a cell may only divide if it has **room** (fewer than 5 touching neighbours). Does growth move to the edge, and does the tissue grow outwards into less round shapes (lobes extending, arms)?

## Design

C410's model (pulse paradigm, self movement, growth from 60 to 600 cells, birth after 6 waves of the trigger type), with **room**: a cell that reaches its count but has 5 or more touching neighbours keeps its count and waits (it divides on the next trigger wave that finds it with room). Arms (seeds 1 and 2; 2,000 steps after reaching 600; at most 25,000 steps):
- **room + own**: trigger = own type's pulses.
- **room + cycle**: A on B's, B on C's, C on A's.
- **room + random**: random birth (C410's rate), only with room.

## Readings
- **Births at the outline**: share of births by cells on the tissue's outline (a cell is on the outline if its neighbours within 2.5 leave an empty arc of at least 120°).
- **Roundness**: outline cells at the end over the number a round disc of the same cell count would have (2π√(N × 0.866 / π)); 1 for a disc, higher for lobed or armed shapes.
- Shares by type, sorting, pieces; pictures and a video.

## Predictions
- **room + own** and **room + cycle**: at least 70% of births at the outline; outline ratio at least 1.2 (lobed or armed).
- **room + random**: at least 70% of births at the outline, but outline ratio under 1.2 (random edge growth stays round).
