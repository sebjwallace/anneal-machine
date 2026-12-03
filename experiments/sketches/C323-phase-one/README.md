# C323 · Phase one: finding a body plan (paused)

Backlog B-72. Where it sits: objective. **Stopped by the owner on 3 December 2026 before it finished.** Why: it was slow and clunky (the 600-particle, four-kind, strongly attracting runs pack into one dense body, so every particle has many neighbours, and many never met the settling test and ran the full 4,000 steps), and a better idea (B-75, local heat and burnout instead of fixed phases) may make tuning phase one moot. Lesson for this thread, the owner's: structures should settle quickly; simulate just enough particles to see what falls out. The design is in
`hypothesis.md` (written before the run); `run.js` and `render.py` are ready. The first full run was cut off by a time limit at 66 of 72 runs without writing its results; a
re-run split by number of kinds was stopped at 46 of 72. No findings: nothing here has been read or reported. To resume: `K=3 node run.js` and `K=4 node run.js` in parallel
(the 600-particle, four-kind runs are slow: about a minute each), then `python3 render.py`.
