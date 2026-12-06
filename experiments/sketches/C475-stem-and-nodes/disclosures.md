# C475 · Disclosures

## Crutches
**Carried in:**
- C474's sim: growth at the heartbeat (C468) with parking, and each cell's own kick.
- C466's tally, unused here.

**Added:**
- The kick falling with age.
- Part 2's setting: a fully aged cell can't divide.
- The growing-point measure and the arm count.

**Removed:** none.

## Possibly faulty or misleading
- **The in-sim growing-point measure was broken in Part 1.** It counted firings after growth had stopped at the cap, giving thousands of "points", and a 3-hop threshold is too small. In Part 2 it counts only divisions that happen, but it still isn't a good measure of nodes. The arm count (`arms.py`: clusters crossing rings at 0.3, 0.45 and 0.6 round the densest point) and the sheets are the main evidence. The arm count can't see side twigs.
- **The fixed arm** wasn't rerun in Part 2, since setting never applies to it. Its files were copied from Part 1.
- **Costs:** runs took about 20 minutes each batch on 2 processors, so only two seeds.
- **Order of work:** the sim was adapted from C474 after the hypothesis was written.

## Fit with the main line (genome → expression engine → phenotype)
As C474: growth is emulated by parking cells. The ageing kick and setting are per-cell states set in the hook, with their numbers in the gene (`ownKick`, `nodes`).
