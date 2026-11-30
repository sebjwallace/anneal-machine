# C207 · Wholes split into parts: findings

Run: `node run.js <gutenberg folder> <book> 3000`, and `STRICT=1` for the second rule. About 30 seconds each,
deterministic. The owner's question (2026-11-30): C206's assemblies settled top down into phrases; can they keep
decomposing into words without patching the mechanism? Proposed before the run: compare settled assemblies with each
other at rest (checkpoint 01's pulling apart); what two share becomes an assembly; a split stops where a part has no
life of its own outside its whole. Nothing counted. Closed out after two runs at diminishing returns. Date: 2026-11-30.

## Results (unseen last tenth; pieces all priced alike, nothing counted)

| | pieces | words | runs of words | fragments | words whole | cuts at a gap | coverage |
|---|---|---|---|---|---|---|---|
| *Buster*, first rule | 1,365 | 8% | 3% | 89% | 13% | 32% | 85% |
| *Buster*, strict | 825 | 10% | 11% | 79% | 17% | 35% | 71% |
| *Alice*, first rule | 1,360 | 9% | 4% | 87% | 14% | 31% | 82% |
| *Alice*, strict | 797 | 12% | 10% | 78% | 15% | 31% | 69% |

For comparison, C204 (comparing all the places a cue occurs): 44% / 59% (*Buster*), 37% / 57% (*Alice*).

## What it showed

**The first rule shredded everything.** "A part splits out if it is shared with another piece" let almost every two- or
three-letter stretch qualify, because among some 800 pieces nearly every short stretch is shared by some pair. Pieces
became `hec`, `oul`, `squi`, `rre`. My stopping idea before the run was wrong.

**The strict rule (leftovers must also occur elsewhere; added after the first run, disclosed) stopped some shredding but
split unevenly.** Some long phrases stayed whole (`blackythecrowandsammyjay`, `undersentenceofexecution`), some long
words came out cleanly (`altogether`, `curiosity`, `exclaimed`, `archbishop`), and much of the rest still broke into
three-letter pieces. Fragments stayed near 80%.

**Why.** Comparing a few hundred settled phrases with each other is a narrow view: two particular phrases share whatever
they happen to share, which is as often `ent` or `rea` as a word. That is the specific grain again (C206). Words came out
in C204 because a stretch was compared across every place it occurs on the page, the general grain. Decomposition among a
small set of wholes does not see enough to find general edges.

## What this suggests (not tried)

Keep the top-down start, but decompose each settled phrase against the page rather than against other phrases: each
stretch of the phrase is a cue, its places are lined up across the whole ledger, and where they fan out on both sides is
an edge (C204's rule). The phrase would then split exactly at the edges that hold everywhere, which are mostly words.

## Cautions

- The minimum leftover of 2 letters and the strict rule are my choices, declared; the strict rule was added after seeing
  the first run.
- The reader prices all pieces alike (nothing counted), unlike C193 to C204's readers; the table compares methods, not
  readers.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
