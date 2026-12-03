# C355 · Birth in the genome: findings

Run: ten genomes in parallel, `GENOME=… node run.js` (0 to 2 seconds each; deterministic; states and snapshots to `/tmp/c355-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-72, B-87. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**With birth in the genome, the genome shapes growth, and the hand-written forms grew as written.** Ring genomes grew hexagonal rings, one per seed (95 % of lineages round, `large-ring.png`). Cell genomes
grew clean hexagonal cells, six walls round each core, spread evenly by the cores' long push (95 % filled and round, `large-cell.png`): C352's cells, grown rather than gathered. Branch genomes grew fern- or
feather-like fronds of aligned particles, branches pushing apart, many fronds breaking off as separate pieces (lineage spread 0.238 against the halo control's 0.063, `large-branch.png`). The halo control repeated C354.

**Two honest qualifications.** First, the ring and cell forms are close to tautological: the birth genes (turn 60° each step; six children 60° apart, facing round) write the geometry directly, and the relationships
merely hold it. What they show is that growth can lay out a form and frozen structure keeps it; not that the form was discovered. The fronds are less scripted: the branching angle was written, but the frond shape,
the alignment and the breaking into pieces came from the relationships. Second, **random birth genomes mostly failed to grow**: in two, the founders' kind had no children (12 particles, nothing grew); in two more,
growth stopped early (36 and 45 particles); only two grew to the cap, into bushy tangles and small knots. Random birth genes are mostly not viable.

## Numbers

| genome | steps | particles | overlap | mean lineage spread | rings (of lineages with 6+ walls) | filled |
|---|---|---|---|---|---|---|
| halo (control) | 1,623 | 420 | yes | 0.063 | — | — |
| ring | 3,781 | 140 | yes | 0.047 | 95 % | — |
| cell | 2,145 | 140 | yes | 0.027 | 100 % | 95 % |
| branch | 1,289 | 378 | no | **0.238** | — | — |
| random 1 | 2,005 | 12 | no | 0 | — | — |
| random 2 | cap | 45 | yes | 0.031 | — | — |
| random 3 | 352 | 12 | no | 0 | — | — |
| random 4 | 960 | 420 | yes | 0.084 | — | — |
| random 5 | 965 | 420 | yes | 0.133 | — | — |
| random 6 | cap | 36 | yes | 0.039 | — | — |

Birth genes per genome in `out-*.txt`.

## Against the predictions

- **Ring: at least 50 % round**: held (95 %).
- **Cell: at least 50 % filled and round**: held (95 %).
- **Branch: spread at least 2 × halo**: held (3.8 ×), helped by fronds breaking off.
- **Random: at least 4 of 6 grow something other than halos**: **failed**: two grew nothing, two stopped early, two grew to the cap (tangles and small knots).
- **Under 1 minute**: held (seconds).

## What it means

Growth from the genome is possible and cheap: lay out by birth, hold by relationships, freeze into scaffold. But writing forms into birth genes risks building what was imagined (the owner's warning); the more
interesting cases are where relationships and frozen structure shape what birth starts (the fronds). Random birth genomes are mostly unviable, so a search over growth genomes would need viability first (founders
that have children; lineages that continue), or selection, rather than a blind survey.
