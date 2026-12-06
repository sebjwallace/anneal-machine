# C470 · A body that travels: findings

Date: 2026-12-05. Backlogs B-128, B-129 and B-130. The hypothesis is in `hypothesis.md`.

**Setup:**
- One class with C463's charge, a disc of 150 cells, 60,000 steps, three seeds.
- Every firing on its own gives one birth and one removal. Removed cells are taken out of the world.
- The arm sets where each happens: at the heartbeat or at random for birth; where the wave ends or at random for removal.

**Outputs:**
- Video: `video-a-body-that-travels.mp4` (seeds 1 and 3), in a fixed view with the centre's path drawn.
- Stills: `still-step6000.png`, `still-step15000.png`, `still-step30000.png`.
- Numbers: `out-all.txt`, `out-early-travel.txt`, `out-breakup.txt`, `out-spread.txt`.

## What happened

**The body doesn't travel as a whole.** Growth at the heartbeat outruns the removals.

1. **Steps 0 to about 8,000.** The body pushes out a finger from its heartbeat (as in C468), while the old disc is slowly removed. The centre of all cells moves in a straight line toward the finger: straightness 0.87 and 0.97 in two of the three front-back seeds, 0.77 to 0.96 in front-random, against 0.15 to 0.55 for the random arms. That is the body stretching out, not moving. The old disc stays where it was.
2. **Steps about 8,000 to 20,000.** The finger breaks. Pieces come off its thin parts: 2 to 10 pieces by step 14,000.
3. **After that.** Each piece is thin, so each has its own heartbeat. Each grows at its own tip and loses cells, so each piece is a **tiny traveller**: a short worm of 5 to 9 cells that adds at its head and loses at its tail. Firings on its own rise from about 10 to 300 per 1,000 steps as pieces multiply. The body ends as **a swarm of 40 to 58 short pieces scattered across the field**. The cells' typical distance from the start grows from 0.14 to 1.0 to 1.9 by the end.

**Where removal happens barely matters.** Front-back and front-random both stretch, break and scatter. Front-back breaks up somewhat earlier and into smaller pieces.

**Where growth happens decides everything.** With birth at random, removal at the wave's end or at random leaves a round body that stays put: centre travel 0.003 to 0.07, size unchanged, one piece throughout.

## Against the expectations
| expectation | result |
|---|---|
| **front-back: travels toward its heartbeat, keeping its size** | **not met** for the body as a whole. It stretched and broke instead: the risk named in the hypothesis ("leave its tail behind") is what happened. But the pieces it broke into do travel, each a tiny version of the expected traveller. |
| **front-random: a finger that thins and breaks** | met |
| **random-back: round, little travel** | met |
| **random-random: jiggles in place** | met |

## What this says
1. **Growth at the heartbeat is stronger than removal at the back.** A big body's heartbeat builds faster than its far side can be cleared, because removal takes cells from a thick body, while growth adds to a thin finger that keeps renewing its own heartbeat. So the body stretches.
2. **A thin body breaks, and every piece becomes its own heartbeat.** Breaking multiplies heartbeats, which multiplies growth, which makes more thin parts that break: a cascade that ends with pieces too small to break further (5 to 9 cells).
3. **Small enough, the traveller exists.** A piece a few cells long adds at its head and loses at its tail, and moves. The size at which travelling works is the size at which the head and the back are just a few cells apart.
4. **The whole thing reads as dispersal:** a body that turns itself into a swarm of crawling bits, like spores or a slime mould breaking up. It was not designed in.
