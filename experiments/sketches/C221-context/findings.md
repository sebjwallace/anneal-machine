# C221 · Context: findings

Run: `node run.js` (about a second). Deterministic. Design and expectations in hypothesis.md, written before any code
was run. Date: 2026-11-30. An exploration, as agreed with the owner; "context" is his name for this dynamic.

**Disclosed change after the first run.** The first run counted an assembly as on when all its letters were on. On the
page "c o t" those letters are written, so "cot" looked on even when the substrate hadn't recognised it. From the second
run, an assembly counts as on only when **its own cell** is on as well, and written letters count as explained only
inside such an assembly. Only situation 5 changed (push mode, from "cot" 100% to nothing recognised). The first run is
kept as `out-first-run-letters-only.txt`.

**Accepted crutches:** the context cells are held on or off by the code (how contexts arise isn't asked here); all
strengths and thresholds are set by hand.

## Setup in one paragraph

Three places, letters c a t o d g, letters at one place excluding each other; assemblies "cat" and "cot" as wholes,
each with its own cell (on with two of its letters, 1.5) calling its letters (2); temperature 0.1, no tiring. Two
context cells: **farm**, which goes with "cat", and **sea**, which goes with "cot". Three ways for a context to act,
compared side by side: **member** (the context supports its assembly's own cell like one more letter, 1), **push-off**
(the context pushes the rival assembly's own cell off, 2), **threshold** (an assembly needs all three letters, 2.5,
unless its context is on, then two are enough, 1.5). 100 runs per situation.

## Results

| Situation | member | push-off | threshold |
|---|---|---|---|
| 1 "c _ t", no context | tie: "cat" 54%, "cot" 45% | tie: 52%, 48% | **nothing** 53% (two letters aren't enough) |
| 2 "c _ t", farm | **still a tie**: "cot" 55%, "cat" 45% | "cat" 99%, no strain | "cat" 99%, no strain |
| 3 "c _ t", sea | still a tie | "cot" 99% | "cot" 100% |
| 4 "c a t", farm (agrees) | "cat" 100% | "cat" 100% | "cat" 100% |
| 5 "c o t", farm (disagrees) | "cot" recognised; strain 2.0 | **nothing recognised**; written letters 0% explained; strain 2.0 | **"cot" recognised; strain 2.0** |
| 6 "c _ _", farm (little evidence) | tie: "cat" 55%, "cot" 45% | "cat" 74%, nothing 26% | "cat" 68%, nothing 31% |
| 7 farm, then switch to sea | never tipped, so nothing to follow | followed in 100% of runs, after 1.2 sweeps | followed in 89%, after 73 sweeps |

## What each showed

**A context as an extra member does nothing (not expected).** Predicted: it would tip the tie. It didn't, in any
situation. The reason is basic to the substrate. With "c" and "t" written, both "cat"'s and "cot"'s own cells are
already over their threshold. A cell is on or off, and when on it calls its letters at the same strength however much
support it has. Extra support for a cell that is already on changes nothing. **In an all-or-none substrate, support
beyond the threshold is invisible.** A context only matters if it changes *whether* a cell is on. (With "c _ _" the
context did switch "cat" on from one letter, but "cat" then brought in "t", which brought "cot" on too, and the tie
came back.)

**Push-off decides cleanly, and overrides the page.** It tipped every tie (99%), left no strain, and followed a switch in
about one sweep. But when the context disagreed with what was written, it held "cot" off despite all three of its
letters being on the page: nothing was recognised, none of the written letters were explained, and "cat" strained against
the written "o". **A context that pushes rivals off refuses to see what is there.**

**Threshold decides, and respects the page.** It tipped every tie (99 to 100%). When the context disagreed with the page,
the page won: "cot" was recognised from its three written letters, and the context's own "cat" came on in thought and
strained against the "o". **The disagreement shows up as strain, not as a wrong reading.** Without any context it shut
down: two letters weren't enough (nothing whole in 53% of runs). And it followed a switch slowly (73 sweeps, 89% of
runs): the incumbent "cat" held on until noise let it go, because removing its context doesn't remove the letters
already on.

## For the taxonomy (corrected after discussion with the owner, same day)

The first version of this section called pushing-off and changing the threshold "two candidate elements". That
overstated it. The owner pointed out that both are familiar, and he is right:
- **pushing another assembly off is competition**, acting between whole assemblies and coming from a third party (the
  context) rather than between letters at a place. It is the same element, one level up;
- **changing how much evidence an assembly needs is bias**, already in the theory (heat lowering the bar, the tilting
  landscape). This is the first time it has been shown working in this line.

So **context is not an element**. It is one assembly applying bias, or competition, to another. What this experiment
adds is:
1. **Bias has to act on the threshold, not add support.** In an all-or-none substrate, support beyond the threshold is
   invisible, so a context acting as an extra member did nothing.
2. **Of the two, bias respects the evidence.** When context and page disagree, bias lets the page win and the
   disagreement becomes strain. Competition from the context overrides the page.

## Against the expectations

- No context: a tie, nothing under threshold: **right.**
- Farm tips "c _ t" in all three modes: **wrong** for member; right for the other two.
- Context agreeing, all quiet: **right** for push-off and threshold. Member carries the background strain of the tie it
  never breaks.
- Disagreeing: strain for member and threshold; push-off overrides evidence: **right.**
- Little evidence: member completes "cat" from "c": **wrong** (it completed, then the tie came back). Threshold and
  push-off "don't": **wrong**. Noise lit a second letter in most runs, and then their bias decided.
- Switch: the incumbent holds on: **right** for threshold, wrong for push-off (which switches at once).

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points (with "c _ _" and push-off, "cat" now 58% rather than 74%); every conclusion above stands.
