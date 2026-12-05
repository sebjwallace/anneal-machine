# Sandbox · contracting clump pulled into the expanding one (not a numbered experiment)

Date: 2026-12-04. The owner's question after C438: what if the contracting clump (orange, right) is drawn towards the expanding clump (blue, left) by a force? C438's three clumps (blue expanding, grey neutral between, orange contracting; fibers where they touch at the start), plus a pull between orange and blue reaching across the grey band (a field term reaching to 0.4). One run each (deterministic start). `node sim.js <gene> 1`; `python3 video.py 1` and `SET=2 python3 video.py 1` → `video-contract-into-expand-s1.mp4`, `video-contract-into-expand-gentle-s1.mp4` (not committed).

## What happened
| pull | push | orange spread | blue spread | grey spread | by eye |
|---|---|---|---|---|---|
| 0.003 | ×4 | 0.155 | 0.298 | 0.224 | no change from C438: grey bent into an arc between the clumps |
| 0.01 | ×4 | 0.152 | 0.287 | 0.238 | orange **presses into** the grey band, which thins to a sheet and curves further; blue slightly flattened |
| 0.03 | ×4 | 0.066 | 0.157 | 0.196 | **engulfing**: blue's swelling is overwhelmed; blue and grey fold round orange, which ends inside them; the body shrinks into a C-shaped cup round an orange core |
| 0.1, 0.3 | ×1, ×4 | 0.034 to 0.045 | 0.077 to 0.113 | 0.158 to 0.175 | the same engulfing, more compact: orange core, a blue ring round it, grey as an outer crescent |

## Honest read
- The switch from pressing to engulfing is sharp, between a pull of 0.01 and 0.03. Below it the clumps keep their places and orange leans into the grey; above it the whole body folds round the contracting clump.
- The pull reaches far (0.4), so it adds up over every orange–blue pair (about 133 × 133 pairs): a small value per pair is a large force in total, which is why it so easily overwhelms blue's short-range push. The total, not the per-pair value, decides.
- The engulfing shape (a cup folding round a core) looks like the start of invagination, but here it comes from one global pull, not from anything local in the tissue.
- Not checked: more seeds (the start is deterministic), what happens with breakable fibers, whether the cup would close into a ring with more time.
