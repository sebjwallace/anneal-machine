# C388 · First pulses

The owner: run activity on an abstraction of the wiring (a connectome table, generated from the grown tissue, never edited by hand) and draw it back onto the tissue. `build-connectome.js` makes the table from C387's wiring (local links and routed fibres with weights and delays); `sim.js` runs excitable cells (fire on enough input, then rest); `video.py` draws firing cells and pulses moving along the real fibre paths. Where it sits: exploratory.

In short: at threshold 1 a pulse floods the tissue; with fibres, delayed pulses re-ignite recovered tissue and activity never stops. At threshold 2 it dies at once. Delayed fibres barely speed up a wave (9 to 19%); fast fibres do (35 to 44%). The balance between dying and running away is missing: local inhibition is the next step.

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `build-connectome.js <tissue>`: `connectome/`; `sim.js <tissue> <local|fibres|fast> <threshold>`: `out/`, `out-all.txt`; `video.py <run> [steps]`: `video-*.mp4` (not committed, rebuilt from the code)
