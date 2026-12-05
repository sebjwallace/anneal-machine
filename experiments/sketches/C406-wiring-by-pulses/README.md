# C406 · Wiring by pulses

The owner's idea: pulses as a code that wiring can follow. Each cell hears its arrival delays from the 7 module sources (C405); a target is named by the delays it hears; growth tips move towards matching delays. Where it sits: exploratory.

In short: with 7 sources, tips reach their targets 97% of the time by shortest paths, ring compartments (not sources) included; with 3 sources, 63% (many dead ends); a random walk, 22%. The delays are distances to the modules, so this is navigation by landmarks, and a target is just a list of numbers a genome could name.

- `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`, `tissue/`, `lab/`
- `sim.js <7|3|random>`: `out/`, `out-all.txt`; `render.py`: `sheet.png`; `video.py`: `video-*.mp4` (not committed)
