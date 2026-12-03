# C395 · Coupling sweep: findings

Tissue 2. Ring P: 29 → 24 → 27 → 29 (three units). Ring Q: 25 → 30 → 26 → 28 → 25 (four units). Bridges grown between neighbours 27 and 25, one way each. Brake β 20, 1,000 steps, 3 repeats. Readings in `out-all.txt` and `lag-readings.txt`. Videos (300 steps): `video-s2-PQ-k0-b20-r1.mp4` (no bridge), `video-s2-QP-k20-b20-r2.mp4` (Q drives P), `video-s2-PQ-k20-b20-r1.mp4` (P drives Q).

## Part 1: each ring alone

| Ring | Lap (unit periods) | In order | Lasted |
|---|---|---|---|
| P (3 units) | 38 | 100% | died at steps 79, 114 and 342 |
| Q (4 units) | 41 | 91 to 100% | all 1,000 steps, all 3 repeats |

Both carry a single burst. P is faster (38 against 41) but **does not sustain**: its link 29 → 24 is very short (the burst reaches 24 four or five steps after 29), and the burst eventually fails by chance. **Change from the plan**: the plan made the faster ring the leader; a leader that dies cannot lead, so **Q (the slower ring) leads** and the bridge 25 → 27 runs the sweep. The pre-planned check (bridge 27 → 25, P driving Q, strength 20) was run as planned.

## Part 2: Q drives P, strength swept

Locking read two ways: the planned phase locking (P's unit 27 placed in Q's cycle at unit 25), and a reading added after seeing the runs (see disclosures): whether unit 27 fires once per Q lap, and how often a 25 event is followed by a 27 event 3 to 8 steps later.

| Bridge (of 20 connections) | Events at 25 / 27, steps 200–1,000 | 25 followed by 27 within 3–8 steps | Phase locking (planned) | Notes |
|---|---|---|---|---|
| 0 | 21 / 11 to 14 | 13 to 38% | 0.76 to 0.88 | P misses about half of Q's laps; it is kept alive only by local spill from Q |
| 2 | 21 to 31 / 13 to 16 | 16 to 29% | 0.41, 0.94 | same; one repeat: the whole tissue died |
| **5** | **20 / 19 to 20** | **70 to 75%** | 0.68, 0.88 | **locked**; one repeat died at the start (step 58) |
| **10** | **20 to 21 / 22 to 23** | **65 to 76%** | 0.78 to 0.80 | **locked** in all three |
| **20** | **20 / 22 to 23** | **70 to 83%** | 0.77 to 0.86 | **locked**; one repeat died at step 667 |

Q's own lap stays at 41 throughout (in order 95 to 100%). Locked, P fires its unit 27 **about five steps after each Q burst passes 25** and carries the burst on round itself: **P's period becomes Q's 41** (from its own 38), with an occasional extra lap of its own (the slips of 32 to 46 steps in the lag series).

## The reverse check: P drives Q (bridge 27 → 25, strength 20)

No locking (25 followed by 27: 10 to 20%). Instead **Q picks up extra bursts**: its unit 25 fires 40 to 51 times in 800 steps (twice or more its single-burst count), periods of 20 or 13. Each P burst arriving off Q's beat launches a second burst that keeps circulating in Q.

## Predictions

- Part 1, each ring keeps going with a single burst: **Q yes, P no** (single burst, but dies in all 3). P faster than Q: **yes** (38, 41).
- Strength 0, own periods and phase locking < 0.3: **periods yes; phase locking no** (0.76 to 0.88). The planned measure misleads here: P only fires when Q's spill restarts it, so its events sit at a fixed phase, though it misses half the laps.
- A middle strength locks the follower to the leader, leader unchanged: **yes**, from strength 5 up (locked in 7 of 7 runs that survived; 2 of 9 died).
- No runaway at any strength: **yes** (no run with every unit at ≤ 12 steps).
- Slower driving faster gives no locking: **not tested as planned** (the main sweep became slower driving faster, and it **does** lock, because the faster ring P cannot sustain itself and is happy to be restarted). The faster ring driving the slower **does not lock**; it adds bursts.

## By eye
- No bridge: Q's green fibres pass a burst round every 41 steps; P's magenta ring fires in fits, restarted when Q's activity spills across.
- Q drives P: every Q burst passes 25, crosses the yellow bridge, and P's ring lights in step behind it: one shared beat.
- P drives Q: Q fills with two or three bursts chasing each other.
