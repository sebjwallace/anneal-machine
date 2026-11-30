# C194 · Weaving: findings

Run: `node run.js toy`, `node run.js <gutenberg folder> burgess-busterbrown.txt [spaces]`, the same for
`carroll-alice.txt`. Deterministic, under two seconds each. Read [the hypothesis](hypothesis.md) first, written before
the run. Nothing was changed after the run. Date: 2026-11-29.

## In short

**Weaving finds the common words as cores, fast and with no field to size, but it reads no better than C193's single
cue, and below checkpoint 13.** The rule for where a binding stops (what lies beyond gets more varied than it was one
letter shorter) is too crude on its own. It closes on real words ("the", "and", "said", "she", "alice", "little"), but
also on fused runs ("ofthe", "saidthe", "inthe") and on fragments ("ofth", "andth", "ingto"). And it misses short words
whose first letter is already followed by anything ("of").

All on the unseen last tenth, read with the yardstick's reader (the cheapest description, as C193):

| | *Buster*: C136 | C193, 1 cue | **C194** | *Alice*: C136 | C193, 1 cue | **C194** |
|---|---|---|---|---|---|---|
| words read whole | 43% | 38% | **28%** | 47% | 31% | **28%** |
| cuts at a word gap (chance) | 55% (25%) | 51% (26%) | **49%** (26%) | 54% (24%) | 49% (25%) | **50%** (25%) |
| text read into pieces | 93% | 79% | **74%** | 93% | 79% | **78%** |
| strict clean pieces | 30% | 63% | **71%** | 30% | 57% | **69%** |
| time to learn | – | ~10 s | **0.6 s** | – | ~15 s | **0.7 s** |

## What the weave holds

**The cores.** In *Alice*, 97,078 compounds recur at least twice; 2,523 of them are closed on both sides. By count,
21% of cores are single words, 56% are runs of words, and 23% are parts or fragments. By strength the words weigh most
(44%): `the`(2087), `it`, `and`, `she`, `you`, `said`, `alice`, `that`, `all`, `not`. *Buster* is the same shape (21%
words, 39% by strength: `the`, `and`, `that`, `his`, `buster`, `little`, `had`).

**The blur is there, as the owner pictured.** "the" in *Alice*: strength 2,087; what follows "th" is narrow (spread
1.83), what follows "the" is wide (4.14), and its fringe is many letters on both sides (left d439 n234 t218 e208 …,
right r354 m235 d141 y138 …). Inside it, "he" is not a core: almost everything before "he" is "t" (spread 2.02, against
3.83 before "e" alone). That is exactly the inner thread binding to the outer one.

**"of" and "the" — the owner's prediction did not hold here.** "the" is a core; "of" is not; "ofthe" is a core. "of"
fails on the right: after "o" almost anything follows (spread 3.90), and after "of" what follows is *less* varied
(3.57, mostly "t" for "the"), so by this rule the binding never closes after "of". The owner is right that "of" occurs
apart from "the" and "the" apart from "of"; this rule just doesn't see it, because it compares a compound only with
itself one letter shorter, not with how tightly its own letters hold together.

**Fragments close too.** "ofth" is a core, because what follows it ("e" mostly, a few "a" and "i") is slightly more
varied than what follows "oft" (almost always "h"). Any rise counts as closing, however small. Harris's own method
looked for clear peaks, not any rise; that refinement was not tried.

**The 14-letter limit was reached** by 2,463 compounds in *Alice*, 2,110 in *Buster* (repeated names and phrases, and
in the toy 467, since the toy repeats long runs). It caps growth; it doesn't decide the cores, which close well short of
it.

## The spaces arm (a crutch in the data, for comparison only)

With spaces kept as `_`, the cores include `_the_`, `_and_`, `_of_`, `_said_` and "of" closes as `_of_`: the space does
the work the rule couldn't. Even so, only about half the cores' strength is in whole words (49 to 50%), and there are
still endings and fragments (`ing_`, `er_`, `_ha`, `_of_th`). So even handed the edges, this rule makes plenty of
fragments: the weakness is in the rule, not only in the missing spaces.

## Against the hypothesis

1. *Toy cores mostly whole words:* **failed** by count (11% words, 68% runs), held for the strongest (`the`, `and`,
   `hides`, `rests`, `shark`, `crab`, `turtle`). The toy's runs are too regular.
2. *Books: common words, endings, some fused runs; "of" and "the" cores, "ofthe" too:* held, except "of" is not a core.
3. *Cuts at a word gap above C193's 51%, 55 to 70%:* **failed** (49 to 50%). *Words whole 35 to 50%:* **failed** (28%).
4. *Fast:* held, by a factor of about twenty.

## What this means

The owner's picture shows up in what is held: strong cores, blurry fringes, inner threads binding into outer ones,
words composing. What doesn't work yet is the single rule deciding where a core ends. Comparing each compound only with
itself one letter shorter is too local: it can't tell a fragment's small wobble from a real edge, and it can't see that
"of" holds together as a unit when its first letter on its own does not. The owner's own words point to what's missing:
"their cores get reinforced individually". That is a comparison between how tightly a core holds inside and how
loosely it holds to its neighbours, and nothing here measures that yet.

## Cautions

- The tally stands in for strength (declared). Weaving is computed as counting, which gives exactly what retrieving each
  compound's neighbours from every occurrence would give.
- The reader is the yardstick's, not part of the owner's idea; how cores would compete when reading is open. The core
  lists stand on their own and don't depend on it.
- Entropy is my choice for "how varied". The owner suggested a recurrence count as the limit; recurring at least twice is
  kept as the condition for a compound to exist at all.
