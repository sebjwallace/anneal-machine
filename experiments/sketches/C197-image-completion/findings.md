# C197 · Completing an image: local association alone, and with super-assemblies — findings

Run: `node run.js > out.txt` (deterministic, seconds). Written after the run, in a sparring session with the owner; the
design was stated to him before the run (below). Date: 2026-11-29.

## Design

Four 32x32 black and white scenes are learnt: "shark, reef, sand", "ball, box, sand", "fish, ledge", "bar, triangle,
pebble". Scene 1 is cued with part of it hidden, and the hidden pixels are filled one ring at a time from the edge
inwards.

- **Local association alone**: each pixel is related to its neighbours at relative positions (a 5x5 window). A hidden
  pixel takes the value of the learnt pixel, from any scene, whose neighbourhood best matches its known neighbours
  (classic texture synthesis).
- **Super-assembly, position-free** (the idea under test): each scene binds a sparse sample (15%) of its local patterns,
  with no place attached, into one super-assembly. The cue activates the super-assembly whose sampled patterns it
  agrees with most; only that scene's patterns are then used by the same local filling.
- **Super-assembly with place** (comparison, added after the first two results): the same, but the sample is 15% of
  the scene's pixels *with their place in the image*. The activated one's cells are primed, then local filling as above.

## Results (hidden pixels filled correctly)

| Cue | Local alone | Position-free super-assembly | Super-assembly with place |
|---|---|---|---|
| right half hidden | 77% | 80% (activated the **wrong** scene, "ball, box, sand") | 95% |
| bottom half hidden | 68% | 63% | 95% |
| 70% of pixels hidden at random | 92% | 93% (the choice was a tie among all four; scene 1 won only by coming first) | 96% |
| scene moved 2 pixels right, right half hidden | 70% | 66% (wrong scene again) | 90% |

## What it showed

**Position-free super-assemblies did not help.** They picked the wrong scene twice in four cues, and where they picked
the right one, filling with only that scene's local patterns was no better, and once worse, than local association
alone. Knowing which local patterns belong, without where, does not hold the whole together: the reef, the shark's tail
and the sand's dashes are made of edges and fills that every scene shares.

**Local association alone shows the owner's old ceiling.** It extends what's at the cue's edge plausibly (the sand
continues, the reef's edge continues) and then loses the structure further in: the shark's body runs on across the
right half, and the reef below the hidden line becomes ragged blobs.

**Super-assemblies with place recover the scene (90 to 96%)**, even with the scene moved 2 pixels (90%): the 2-pixel
misplacement of the primed cells is repaired by the local filling. How far that tolerance goes was not tested.

## What this means

My claim to the owner before the run, that a super-assembly can be position-free because local joins will arrange the
parts, is **not supported** here. In this image test, what made completion hold the whole was place in the super-
assembly. That brings back the owner's worry, fragility to position, though a 2-pixel shift did little harm. The open
questions are how large a shift the anchored version tolerates, and whether place could be relative to something in the
scene rather than the image's frame.

## Cautions

- The super-assembly's choice of scene uses a crude agreement score; a better one might pick the right scene more often.
  That would not change the main result: even with the right scene, the position-free version was no better.
- 15% sampling, the 5x5 window and the onion-peel fill order are my choices, declared.
- One target scene, four learnt scenes: a sketch, not a measurement.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
