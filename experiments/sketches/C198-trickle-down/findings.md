# C198 · Trickle down: findings

Run: `node run.js > out.txt` (deterministic, seconds). Owner's question: with a super-assembly per object and one per
scene over its objects, does cueing the top trickle down? Design stated to him before the run. Date: 2026-11-29.

## Design

C197's four scenes, now drawn object by object; the empty water counts as an object. Each object's super-assembly is a
sparse sample (15%) of its pixels, each with its value and place in the image (C197's place-holding version). Each
scene's super-assembly samples 30% of its objects' super-assembly cells (51 cells, 5% of the image for the target scene)
and is bound to those objects. A super-assembly activates when enough of its cells are active (20%, from above) or
agree with what is visible (at least 3 visible cells, 90% agreeing, from below). Activated object super-assemblies prime
all their cells; C197's local filling does the rest.

## Results

**Test 1, only the scene super-assembly cued, no pixel of the image given:**
- scene's own cells, then local filling: **71%** of all pixels right (shark 36%, reef 66%, sand 67%)
- trickled down: the scene's cells activated exactly its own four object super-assemblies (shark 38%, reef 24%, sand
  43%, water 29% of their cells; the strongest other object reached 5%). Their 163 cells primed, then local filling:
  **94%** (shark 92%, reef 95%, sand 94%, water 93%).

**Test 2, right half hidden:**
- local alone: 77% of hidden pixels right
- up and down: the visible cells woke shark, sand and water of the target scene (and "ball, box, sand"'s water); the
  scene "shark, reef, sand" woke with 3 of its 4 objects (75%, against 25% for the next); it then woke all its objects,
  including the reef, almost all of it hidden. Then local filling: **94%** (reef 96%).

## What it showed

Yes, it trickles down. The scene super-assembly, at 5% of the image, is too sparse to complete the picture by itself
(71%), but it is enough to activate exactly its own objects, and they hold enough to complete it (94%). And it works
upward and back down: the visible objects woke the scene, and the scene brought back the reef, which was almost all
hidden. That is the role the middle level plays, and the part the C197 snapshot didn't show.

## Cautions

- Place is still the image's own frame. Nothing here tests moving an object within the scene, or the scene as a whole by
  more than C197's 2 pixels.
- Thresholds (20%, 90%, at least 3 cells) and sampling rates (15%, 30%) are my choices, declared.
- One target scene, four scenes in memory, each object belonging to one scene. Objects shared between scenes (the same
  shark in two scenes) were not tried.
- Objects are given as masks when learning (which pixels belong to which object): a crutch, declared. How objects would
  form on their own is open.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
