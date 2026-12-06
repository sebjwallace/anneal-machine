# C480 · Cores set the pace, the rim passes it on: findings

Date: 2026-12-06. Data: `out-all.txt` (C375's 800-cell tissue, seeds 1 and 2, 13 and 9 modules; steps 2,000 to 8,000).

| rim c | own-beat share, s1 / s2 | locked neighbour pairs, s1 / s2 | rim firings per cell per cycle, s1 / s2 |
|---|---|---|---|
| 1 | 0.08 / 0.35 | 25 of 27 / 14 of 17 | 1.47 / 1.43 |
| 0.6 | 0.46 / 0.29 | 14 of 27 / 8 of 17 | 1.17 / 1.28 |
| 0.4 | 0.51 / 0.74 | 10 of 27 / 1 of 17 | 0.72 / 0.85 |
| 0.25 | 0.76 / 0.87 | 4 of 27 / 1 of 17 | 0.38 / 0.40 |

- **This time there is an in-between.** C479 changed in one jump, from one beat to modules cut apart. Here, as the rim's conduction drops, the share of each module's beats that start inside it rises step by step, and so does the number of neighbouring modules that drift instead of keeping a fixed offset. Meanwhile the rim keeps firing: still about once every two or three cycles at 0.25. So the modules aren't cut apart; some waves still cross.
- **c = 1:** the fastest core runs the whole body (one colour, almost every pair locked). As expected.
- **c = 0.4 and 0.25:** most modules keep their own beat, and their neighbours drift relative to them. In the video, colours spill into neighbouring modules and pull back. At 0.4 (seed 1), one strong module still claims much of the middle and the rest hold out at the edges.
- **Not every module gets its own beat.** At every setting, one or two modules have an own-beat share near 0. These are the ones that share middle cells with a neighbour (no rim between), or small edge modules with few core cells. They are driven by the neighbour. The body plan's layout decides which modules are separate.
- **Paces are still close.** Most periods sit near 169 steps, the pace of a core cell near the top of its ±5% spread: with about 6 core cells per module, each module's fastest is close to the top. The spread across modules is a few percent, enough to drift over a run but not much more. Periods well below 169 (108 to 143) come from cores fired twice per own cycle (by their own pacemaker and by a foreign wave). They show crossing, not a faster pace.

## In short
With cores pacing their modules and a rim that only passes beats on, the body plan's modules keep their own rhythm and still feel each other, over a real range of rim conduction (about 0.25 to 0.6). Neighbours spill into each other and drift apart. This is the state the earlier plan needed: separate units with their own beat, coupled enough for wiring or growth to have something to work with.
