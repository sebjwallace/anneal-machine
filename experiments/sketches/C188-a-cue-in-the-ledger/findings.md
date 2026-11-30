# C188 · A cue in the ledger: findings

Run: `node run.js <cue> <reach> > out-<cue>-<reach>.txt` for "fish" at reach 4, 8 and 16 and "coral" at 8, and, added
after those runs, `ENERGY=1 node run.js <cue> 8 > out-energy-<cue>-8.txt` for "fish" and "coral". Each takes a few
seconds. Read [the hypothesis](hypothesis.md) first, written before the run. Date: 2026-11-29.

## In short

**One cue in a ledger with no boundaries found real structure in one step.** From "fish" alone, the frames it occurs in
("the … swims", "the … rests") brought up every other animal in the grammar (shark, ray, turtle, eel, crab) as things that
stand where "fish" stands, along with runs like "bigfish" that differentiation then split ("big", "blue"). Its context
gave "the" before it and the verbs after it. Following the recursion, the other kinds came out the same way, with no
labels: the verbs (swims, hides, waits, eats, rests: all five), the prepositions (near, by, in, under: exactly these four
and nothing else) and the places (after "the": reef, coral, weed, rocks, sand). Every word of the grammar except "a" was
held as a piece, in every variant.

**But with heat measured as "what no piece covers", the recursion sprawled.** By the end, 424 of 570 pieces were
fragments across word edges ("ts", "er", "msth"), and heat fell below 1% only because fragments covered the letters.
That is masking, exactly what the system contract forbids (CON-6: energy may only fall because a misfit is resolved,
never because its measure is covered). Heat then chose fragments as the next cues, so it fed itself.

**Adding energy fixed the sprawl** (added after the first runs, so not a tested prediction). Reading the ledger by its
cheapest description, with a piece taking part only while it pays for itself, left 52 pieces taking part, of which only 4
are fragments. The reading falls at word edges: `[the][rayswims]by[thecoral][the][rayand][theshark]…`. What pays is words
and runs of whole words (collocations, as checkpoint 13 found with "inagreathurry"). Short words ("by", "in", "old",
"red") don't pay and are spelled out, and heat settles at about 7% rather than falling to nothing.

So the premise held where it was newest (a cue and its fields give both kinds of structure, from no boundaries at all),
and failed where it was oldest and most familiar: heat on its own can be cooled by fragments. **It needs energy, the
project's one rule, to tell structure from masking.** That repeats the lesson of checkpoint 13 in a new setting.

## Results

| Variant | Pieces held | Of which fragments | Grammar words held | Heat at the end | Notes |
|---|---|---|---|---|---|
| "fish", reach 8 | 570 | 424 | 27 of 28 | 4 of 1,602 letters | limit of 40 cues reached |
| "coral", reach 8 | 550 | 390 | 27 of 28 | 5 | as "fish" |
| "fish", reach 4 | 526 | 367 | 27 of 28 | 3 | slower fall early |
| "fish", reach 16 | 440 | 238 | 27 of 28 | 3 | faster fall early |
| energy, "fish", reach 8 | 250 held, 52 taking part | 4 taking part | 27 of 28 held; 8 taking part as single words | 116 (7.2%) | heat rose after cue 3 |
| energy, "coral", reach 8 | 246 held, 51 taking part | 4 taking part | 27 of 28 held; 7 taking part | 114 (7.1%) | as "fish" |

Two runs with the same cue gave byte-identical output, with and without energy.

**Categories** (from the runs at reach 8; each is the cue and everything found in its frames):

- from "fish": all six animals, plus runs of an adjective and an animal (`bigfish`, `blueray`, `redshark`) and one wrong
  member (`reefaray`, from "…the reef a ray…");
- from "swims", "hides", "eats": all five verbs, plus runs of a verb and a preposition (`swimsby`, `eatsnear`), and "and"
  (from "the ray and the shark swims", where "and" stands between the same neighbours);
- from "near": exactly near, by, in, under;
- from "thereef" (energy run): the and each of the five places.

**The first step, from "fish"** (reach 8): 11 occurrences. Context before: `the`(5), `theblue`(3), `andthe`(2). Context
after: `swims`(3), `rests`(3), `eats`(2). Alternatives: `shark`(7 frames), `ray`(5), `bigfish`(5), `turtle`(4), `eel`(4),
`crab`(1), and adjective runs. Heat fell from 100% to 30% of letters. The second cue, "the", brought it to 5%.

## Against the predictions

| | Predicted | Seen |
|---|---|---|
| 1 | from "fish": "the" before, verbs after, other animals as alternatives | **As predicted**, all five other animals in the first step |
| 2 | categories without labels, few wrong members | **Mostly**: animals, verbs, prepositions and places, with wrong members that are runs of words |
| 3 | heat well under half within 40 cues | **As predicted** in number, but **for the wrong reason** without energy: fragments covered it |
| 4 | fragments across word edges common | **As predicted**, far more than expected (424 of 570); differentiation split few |
| 5 | the start cue matters little | **As predicted** ("coral" ended much like "fish") |
| 6 | field reach matters little | **Mostly**: the same words at every reach; a longer reach cooled faster early |
| 7 | deterministic | **As predicted** |

The risk named as sprawl happened. The risk of polluted categories happened in a mild form. The frames weren't too strict:
they found alternatives everywhere.

## What this says

1. **A cue is enough to start differentiation in a ledger with no boundaries.** Nothing cut the stream into sentences or
   words, and still the first comparison found words and a kind. The encoder gave only geometry, and the cue did what the
   sentence boundary did in the earlier experiments. That supports the owner's premise directly.
2. **Both kinds of structure come out of the same comparison.** What recurs around the cue is its context; what stands in
   its frames is its kind. The categories formed with no labels, and the prepositions came out exactly.
3. **Heat as coverage is not a measure of understanding.** Anything held explains the letters it covers, so fragments
   explain a great deal. Heat alone rewards masking. This experiment shows why the contract's rule about masking exists.
4. **Energy is what separates structure from fragments.** With one currency (bits: spelling a letter against using a
   piece, priced by how surprising it is), fragments stop paying and the reading falls at word edges. The cost is that
   very short words never pay at this size, and what pays most is runs of words that recur together. Whether those runs
   are a fault or real structure (collocations) is the yardstick question checkpoint 13 already raised.
5. **The frames are exact strings, which is why categories catch runs of words.** "the … swims" admits "bigfish" as
   readily as "fish". Frames whose slots are categories rather than strings ("the", then any animal, then "swims") are
   the obvious next step, and they are the owner's recursion on abstractions: the field taken over larger units as
   structure grows.

## Givens to keep in mind

All as declared in the hypothesis. Above all: **this is the procedure, not the engine.** Every step (finding
occurrences, comparing fields, searching frames, splitting, reading, pricing, choosing the next cue) is done by code over
strings and sets, so all of it is "doing the thinking" in the crutch register's terms. The categories are lists, not
assemblies. The result says the procedure can find this structure; it says nothing yet about whether associative memory
(cells, gates, completion, competition) can carry the procedure out by itself. The corpus is clean and generated; real
text will be noisier. The energy reading was added after the first runs, so it is a finding to test, not a confirmed
prediction. Ties go to the piece formed first.

## Next

- **Energy from the start**, as a prediction, not added afterwards.
- **Frames with categories as slots**, so that a kind found once becomes part of the next comparison: the recursion on
  abstractions rather than on strings.
- **Categories as assemblies**: what recurs across a category's members, held as structure with links to each member, so
  that generalisation and specialisation can be moved between.
- **A messier ledger**: a page of a real book, to see whether it survives contact with real text.
- **Then the engine question**: what in completion and competition would do each step here without the code.
