# C403 · Cells crawl towards the waves: findings

Tissue 2, resumed on the particle world's own physics (unchanged), with C401's waves (θ 1) on top and a crawl: each firing cell pushes for 10 steps (force 0.02) towards the neighbours that fired just before it. 3,000 steps per arm, one run each. Logs in `logs/`. Picture: `sheet.png` (start left, end right; pacemakers as white rings). Videos (not committed): `video-pace1.mp4`, `video-pace2.mp4`.

## Readings

| Arm | Mean distance to the pacemaker's starting place (or centre) | Spread (radius of gyration) | Integrity |
|---|---|---|---|
| pace 1 | 0.279 → 0.224 (**−19.9%**) | 0.182 → 0.179 | 0.959 → 0.961 |
| pace 2 | 0.279 → 0.227 (**−18.6%**) | 0.182 → 0.179 | 0.959 → 0.962 |
| random | 0.166 → 0.165 (−0.9%) | 0.182 → 0.180 | 0.959 → 0.964 |
| scrambled | 0.279 → 0.279 (0.0%) | 0.182 → 0.181 | 0.959 → 0.967 |
| still | 0.279 → 0.279 (−0.2%) | 0.182 → 0.181 | 0.959 → 0.964 |

Every region's centre moved right by 0.055 to 0.07 in both pace arms, together.

## Predictions
- **pace 1: distance to the pacemaker falls by at least 20%: just short** (−19.9%). **Layout changes: no.** By eye and by the readings, the whole tissue **moves as one body** towards the pacemaker: every region shifts by about the same amount, its spread and integrity unchanged. It travels; it does not reorganise. (The pacemaker's cells move with the tissue, so the tissue chases it.)
- **pace 2: the tissue stretches or splits: no.** Of the connected cells, 479 are reached first by the left pacemaker's waves (and crawl left) and 845 by the right's (crawl right); the body holds together and moves right on balance, as pace 1 does (spread unchanged).
- **random, scrambled, still: change under 5%: yes** (−0.9%, 0.0%, −0.2%). Crawling only moves the tissue when it shares a direction.
- **Integrity within 0.1: yes** in every arm (0.961 to 0.967).

## By eye
- The resumed physics alone holds the tissue settled (still arm). In pace 1, waves sweep out from the right edge every 50 steps and the whole tissue glides right a little with each, keeping its layout: like a slug crawling towards a signal.
