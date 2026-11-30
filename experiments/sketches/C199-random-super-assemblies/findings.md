# C199 · Random super-assemblies: findings

Run: `THETA=<waking share> node run.js` for 0.10, 0.125, 0.15, 0.2, 0.3, 0.4, 0.5 (outputs `out-<share>.txt`,
`data-<share>.json`). Deterministic. Owner's idea: instead of a super-assembly per object, many random ones,
overlapping by chance, with no objects given; cue one and let waking spread. Date: 2026-11-29.

## Design

C197's four scenes in memory (kept so that spreading into the wrong scene can be seen). Each super-assembly is 40
random pixels of one scene, each with its value and place. Versions: 10, 40 and 160 per scene. Cue one of the shark
scene's; any super-assembly with at least a given share of its cells active wakes and adds its cells, until nothing new
wakes (iteration limit 50). Pixels where awake cells disagree take the majority (a tie stays unknown). Then C197's local
filling. Five different cued super-assemblies per version.

## Results (mean of five cues)

| waking needs | 10 per scene | 40 per scene | 160 per scene |
|---|---|---|---|
| 10% (4 cells) | 6.4 own, 18 other woke; 78% right | all 40 own, all 120 other; 81% | all; 80% |
| 12.5% (5 cells) | 4.6 own, 12 other; 78% | 32 own, 96 other; 82% | all; 80% |
| 15% (6 cells) | only the cue; 76% | 8.8 own, 24 other; 81% | 128 own, 384 other; 80% |
| 20% and above | only the cue; 76% | only the cue; 80% | only the cue; 76% |

Local filling from the cue alone (only 40 pixels, 4%) gives 66 to 86%, because most of the image is water and the
filler guesses water well. That is the floor every version sits near.

## What it showed

**The spreading is blind to which scene it is in.** Wherever it spreads, it wakes about three super-assemblies from the
other scenes for every one from the right scene (18 to 6.4, 96 to 32, 24 to 8.8, 384 to 128). With three other scenes,
three to one is exactly what chance gives. Random pixels of different scenes overlap as much as random pixels of the
same scene, because most of every scene is water in the same places, so shared water carries the spread everywhere.

**There is no middle ground.** Either a waking rule is low enough for chance overlaps to cascade, and then everything
wakes, or it is too high for any second super-assembly to wake at all. Two random 40-cell sets share about 1.6 cells, so
a single cue can rarely pass more than a few cells to any other.

**The completions are blends.** With everything awake, two thirds of the primed pixels are in conflict, and the result
is the four scenes voted together, around 80%: no better than the floor.

## What this means

What made C198 work was not super-assemblies as such but that each one was concentrated on one object: its cells
belonged together, so they overlapped strongly with each other and weakly with anything else. Random sets have no such
concentration. This is the density flooding the theory note warned of, seen directly. Some structure in what a super-
assembly samples (nearness, a shared object, or what changes together) seems to be what holds the spread inside one
scene.

## Cautions

- Super-assembly size 40 and the waking shares are my choices, declared; a finer sweep might find a narrow window.
- Waking counts water cells; counting only dark pixels would be a different design (and a crutch about what matters).
- Each result is one target scene with four in memory.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
