# C479 · Do modules keep their own beat?

The owner: put the body plan in charge of the layout and run the heartbeat inside it. First test: on C375's settled module tissue (800 cells, held still), does each module keep a beat of its own if the rim between modules carries the beat poorly? Where it sits: exploratory.

In short: only if the rim is silent. With full conduction one beat runs everything. In Part 1 the rim's charge was lowered along with its conduction. The rim then never fired, and each module kept its own beat and phase, but only because the modules were cut apart. In Part 2 the rim keeps its charge (it beats like every other cell). Then everything locks into one rhythm at every conduction tried, down to a quarter: the rim, 57% of the tissue, drives the modules. Same-pace oscillators lock even when weakly coupled. What's missing is real pace differences (cores that set their module's pace) and in-between tissue that passes beats on without making its own.

- `hypothesis.md` (Part 2 added before it ran), `findings.md`, `corollaries.md`, `disclosures.md`
- `tissue/` (C375's N800 w1 seeds 1 and 2), `genes/module-beat.json`, `part1/`, `bug-touch1.5/`
- `sim.js <rim conduction> <seed>` (env `PART=1` for Part 1): `out/`, `out-all.txt`; `video.py`: `video-modules-keep-their-beat.mp4` (not committed)
