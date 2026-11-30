# C219 · Forming: findings

Run: `node run.js` (35 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration (novelty search): nothing was tuned towards an outcome.

**Accepted crutches:** the letters, places, strengths, threshold, noise and pool size are set by hand; the forming
step's timing (once, at the end of each experience) is the code's. In the strain-gate arms, **the gate is the code
reading strain off the network's state** (an assembly cell that is on with one of its letters called and refused). The
strain is the substrate's own (C216), but the decision not to bind when strained is written in the code. Whether the
substrate could make that decision itself is open.

**Nothing was changed after the run.** One check was made after it, and it is reported below: how many recall cues fit
two of the words shown.

## The setup in one paragraph

C218's lab with no assemblies at the start and no tiring: three places, a cell per letter at each, letters at one place
excluding each other, and a pool of 20 spare cells that stand for nothing. A spare cell with bonds is an assembly's own
cell: it comes on when enough of its bonded letters are on (θ), and when on it calls them. An experience is a word held
on the page for 40 sweeps, then one forming step (Hebbian): every assembly cell that is on binds to every letter that is
on; if none is on, a free spare cell is recruited and bound to them. The words, shown once each in order: "cat", "cot",
"cat", "dog", "cog", "dot", "cot", "cat". Four arms: plain or strain gate, with θ 1.5 (two letters bring an assembly on)
or 2.5 (all three needed). Then recall with forming off: each word with one letter blanked, 20 tries. The same eight
experiences were also run in 100 shuffled orders.

## Results (100 shuffled orders; the set order gave the same picture)

| Arm | Assemblies formed | Merged (two letters at one place) | Recall: its own word | another word shown | nothing | a word never shown |
|---|---|---|---|---|---|---|
| plain, θ 1.5 | 1.7 | 100% | 52% | 33% | 0% | 15% |
| plain, θ 2.5 | 5.0 | 1% | 18% | 11% | 70% | 0% |
| strain gate, θ 1.5 | **5.0 (always)** | **0%** | **66%** | **34%** | 0% | **0%** |
| strain gate, θ 2.5 | 5.0 | 0% | 19% | 11% | 70% | 0% |

Five distinct words were shown, so five is one assembly per word.

## What each arm showed

**Plain, two letters to recognise: everything merges (as expected).** "cot" brings on "cat" through "c" and "t", and
binding what is on together stretches "cat" to take in "o". By the end, one or two assemblies hold every letter seen at
each place, for example [d/c o/a g/t]. Recall from two letters then fills the blank from the blur: 15% of answers make
words never shown (a mix of two experiences).

**Three letters to recognise: everything stays distinct, but can't be recalled (as expected).** Each word gets its own
assembly and repeats are recognised, not duplicated (in 3 of 100 orders a repeat failed to ignite and formed a
duplicate). But two letters can't bring on an assembly that needs three, so 70% of recall tries bring nothing. The other
30% come from noise lighting the assembly anyway.

**Strain gate, two letters to recognise: distinct and recallable (as expected, checked hardest).** "cot" brings on
"cat", but "cat" calls for its "a", and the written "o" refuses it: "cat" is strained, so it doesn't bind, and "cot"
gets its own assembly. In every one of the 100 orders, exactly five assemblies formed, one per word, none merged.

The check made after the run: 10 of the 15 recall cues fit two words shown ("c_t" is "cat" or "cot"; "do_" is "dog" or
"dot"). On those, the substrate gave one of the two right words, chosen by chance. On the 5 cues that fit only one word
("_at", "ca_", "d_g", "c_g", "d_t") it was right every time. 66% "own" and 34% "another shown" is exactly what ties
broken by chance give. Every recall was a word that was actually shown: no blends, no inventions, never nothing.

## What it adds to the picture

- **One showing is enough.** Every word formed an assembly the first time it was seen. Repeats were recognised, not
  copied. No strength, no repetition.
- **Recognising and forming new trade off through one setting.** Easy recognition (two letters) merges overlapping
  experiences; strict recognition (all three) keeps them apart but can't recall from a part. With plain Hebbian binding
  there is no setting that gives both.
- **Strain is what tells "the same" from "similar".** An experience that brings on an assembly *and fits it* is the same
  thing seen again. One that brings it on *but strains it* is something new that shares parts. Letting strain decide
  gave both: distinct assemblies, and recall from a part. This ties forming to C216's heat: the signal that says "this
  doesn't fit" is the one that says "this is new".
- **Merging is invention.** Merged assemblies recalled words never seen, half of one experience joined to half of
  another.

## Against the expectations

All four came out as expected, including the arm I expected to look best. That is a reason for caution, not confidence.
That arm's success rests on a decision the code makes from strain, and C216 to C218 never asked the substrate to make
decisions. The next question is whether the substrate's own dynamics can do the gating: for example, a strained
assembly cell switching itself off before the binding moment.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points (the strain-gated arm still formed exactly one assembly per word in all 100 orders, and recalled only words shown); every conclusion above stands.
