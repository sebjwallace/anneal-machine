# C362 · Expression by position: findings

Run: six processes, `ARM=… TABLE=… node run.js` (about 2 minutes each; deterministic; states to `/tmp/c362-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code. Date: 2026-12-03.
Backlogs B-89, B-88. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**One genome, expressed by position, looks coordinated where random compartments looked arbitrary.** The frozen body's core field was used as a signal (not a force), and every child read it where it stood.

- **Graded** (one child kind; the reach of its pull set by the signal: short in the core, longer at the edge): the children gathered into a **radial, evenly spaced arrangement**: small tight clusters round the core,
  a ring of medium clusters, and an outer ring of crescents hugging the body's edge, like a flower (`large-graded-t2.png`, `large-graded-t4.png`). One rule, a graded outcome, following the body's shape.
- **Flag** (each child's kind expressed from the signal level: high, middle, low; one shared table): the body became **concentric bands**: a red core, a white ring and blue outer arcs, following the signal's
  contours (`large-flag-t4.png`: a clean disc of red inside a thick white ring inside blue arcs).
- **Random** (C361's compartments, for reference): the same arbitrary mix of spots, rings and crescents as C361.

The difference is the one diagnosed after C361: structure that depends on where a particle is (read from the level above) lines up with the body; structure from independent random rules per region does not.

**The reading did not capture it.** The declared coordination number (variance in local cluster size explained by the signal) was high for flag (0.83, 0.87, largely by construction, since kinds follow the
bands), mixed for graded (0.15 and 0.84; in table 2 the clusters are similar in size and differ in spacing and arrangement, which cluster size cannot see) and not low for random (0.19, 0.50). The verdict above rests
on the pictures.

## Numbers

| arm · table | coordination R² | cluster size by signal, low → high | other |
|---|---|---|---|
| random · 2 | 0.19 | 1 · 5 · 9 · 10 · 12 · 14 · 13 · 10 · 13 · 4 | C361 Part 2 reproduced |
| random · 4 | 0.50 | 4 · 19 · 7 · 9 · 8 · 10 · 13 · 12 · 15 · 31 | |
| flag · 2 | 0.83 | 9 · 11 · 1 · 33 · 50 · 62 · 112 · 135 · 179 · 182 | kind matches band 88 % |
| flag · 4 | 0.87 | 77 · 61 · 53 · 185 · 213 · 213 · 198 · 70 · 70 · 70 | kind matches band 100 % |
| graded · 2 | 0.15 | 24 · 28 · 27 · 33 · 29 · 25 · 27 · 27 · 26 · 21 | |
| graded · 4 | 0.84 | 56 · 56 · 52 · 38 · 32 · 37 · — · 21 · 21 · 21 | |

No child left the body in any run. The core kind (chosen by the body) was kind 1 in both tables. Full: `out-*.txt`.

## Against the predictions

- **Graded: coordination at least 0.3 in both tables; random at most 0.15 in both**: failed by the reading (graded 0.15 and 0.84; random 0.19 and 0.50); by eye, graded is radially ordered in both tables and random is not.
- **Flag: bands following the signal (by eye)**: held (concentric bands in both).
- **No child outside the body; under 5 minutes**: held.

## What it means

A frozen level above can pass **information** down as well as walls: a smooth field read as a signal tells each child where it is, and one shared genome expressed by that signal gives structure that follows the
body (radial bands, graded clusters). This is gene expression by position in the owner's sense: the program is one genome; the body's own field decides what each part expresses. Readings for coordination need to see
arrangement (radial order, spacing, symmetry), not cluster size alone.
