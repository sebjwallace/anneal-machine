# C244 · Gates

An exploration agreed with the owner: a change of structure. Cells get gates (one per memory, holding that memory's
other cells, opening at a share t of them), so evidence is weighed per memory instead of pooled. The same memories run
on a pooled twin and on gated twins (t = 0.25, 0.5, 0.75; full gates or 8 sampled members), with C238's sums and the
re-check battery (completion, false recall, strain on a misfit, waking).

Standalone: `lab/` (with this experiment's new `gated.js` and its tests), `experience.js` and `twins.js` are this
experiment's own; nothing is shared with other experiments.

- `hypothesis.md`: design, written before any code was run
- `findings.md`: results, the check added after the first run, what was seen
- `run.js` (`node run.js`, about two and a half minutes), `out.txt`, `results.json`, `out-first-run-A.txt` and
  `out-first-run-B.txt` (before the check; same numbers)
