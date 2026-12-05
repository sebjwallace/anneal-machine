# C435 · Fibers

The owner: keep the particle world and add **fibers** (renamed from bonds) as an extra mechanism, like pulses. Explore density: the share of touching cells joined by a fiber, within one class (0, 25, 50, 100%) and between two classes. Pull each body apart, then release. 400 cells, seconds per run.

In short: **density is a clean dial**. No fibers: the body tears into chunks. 25 to 50%: it becomes a lacy net that holds together. 100%: it stretches as one piece and springs back about halfway. The particle world still does the arranging; fibers add holding and memory on top. With two kinds mixed at random, which pairs get fibers mattered little: each kind's network runs through the whole body and they lock together, so a seam between kinds needs sorting first.

- `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`, `genes/`, `logs/`, `lab/`, `out-all.txt`
- `sim.js <arm> <seed>`; `video.py <seed>`: `video-fibers-s1.mp4`, `video-fibers-s2.mp4` (not committed); `still-pulled.png`, `still-released.png`
- Engine: the bond section is now `fibers`, with optional `density` (see B-92).
