# C220 · Leading on: findings

Run: `MODE=cell|letters|trace node run.js > out-<mode>.txt` (2 seconds each). Deterministic. Design and expectations in
hypothesis.md, written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner; "leading on"
is his name for this dynamic, for now.

**Disclosed changes after the first run.** The planned link (A's own cell supports B's own cell, `cell`) mostly failed,
for two reasons visible in the results. Two variants were then added and run on the same situations: `letters` (A's own
cell calls B's letters directly) and `trace` (cell to cell, but A's push lingers after A lets go: a trace that is 1 while A
is on and falls by 10% of itself each sweep after). The `cell` results were re-run with the changed code and came out
identical.

**Accepted crutches:** assemblies, links, strengths, tiring, recovery and the trace's fade all set by hand.

## Setup in one paragraph

C218's lab (assemblies as wholes, tiring 0.03 a sweep while on, recovery 5% a sweep while off) with five assemblies:
"cat", "cot", "dot" (overlapping in a row), "dog" (sharing "o" with "cot" and "dot") and "pig" (sharing nothing). One new
ingredient: a one-way link, at strength 1 or 2. Each run cues "cat" for one sweep, then holds nothing for 400 sweeps; 100
runs. What follows is read as spells, with gaps of up to two sweeps merged.

## Results (link strength 2; strength 1 was weaker throughout)

| Situation | No links (control) | Cell to cell (planned) | Cell to letters (added) | Lingering trace (added) |
|---|---|---|---|---|
| chain, no overlap: cat → dog → pig | "cat" then nothing 66%; "cot" 13% | nothing follows the links (1%); "pig" jumps the queue 8% | 0% follow | "cat" → "pig" 39%, skipping "dog"; 17% of steps follow a link |
| chain along overlap: cat → cot → dot | steps go back the way they came 20% | 60% of steps follow a link; going back 1% | 49%; "cat" and "cot" on together in 21 runs | "cat" → "cot" 97%; "cat → cot → dot → dog" 42%; 68% follow |
| link against overlap: cat → dog | "cot" follows 32% | "cot" still follows (41%); "dog" 2% | "dog" never | "dog" 24%, "cot" 42% |
| fork: cat → dog, cat → pig | – | mostly nothing follows | nothing | "pig" 21%, "dog" 21%, "cot" 22% |
| loop: cat → dog → pig → cat | – | "pig" jumps the queue | nothing | no cycle; 19% of steps go back |

## What each showed

**A plain one-way link doesn't give leading on.** It failed in two ways.
- **The whole chain lights at once.** With A on, B's cell is switched on by the link, and B's cell switches on C's
  straight away. Nothing waits for B to actually happen, so when A lets go, the far end can win: "cat" → "pig", skipping
  "dog". Order in time collapses into one moment.
- **The push vanishes when A lets go.** At the moment A's cell goes off, its support for B goes too. Unless B already has
  letters on, B can't take over, and the run goes quiet. "cat" then nothing was the most common outcome in nearly every
  situation.

**Links into the letters were no better.** B's letters, called while A holds the places, are refused (strain, as the
hypothesis warned). When A lets go, the call goes with it. Along the overlap, "cat" and "cot" ended up on together.

**A lingering trace carries the handover across the gap.** With A's push lasting a while after A lets go, chains went
further. Along the overlap, "cat" handed to "cot" in 97% of runs, and "cat → cot → dot → dog" (the last step by overlap)
in 42%. Against overlap, the link won a quarter of the time. At the fork, the choice was even, as a tie should be. But
the chain still lit at once: "cat" → "pig" (skipping "dog") was the most common sequence on the no-overlap chain, because
"dog"'s cell, switched on by the trace, passed its own trace on before "dog" ever happened. The loop never cycled cleanly.

**Overlap does what the links can't.** Where a chain ran along overlapping assemblies, the next assembly already had
letters on, so it could only come on once it was really happening. The link then only had to choose the direction, and
it did: going back fell from 20% to 1% to 9% across the arms.

## For the taxonomy

Leading on is **not an element**, at least not as one-way links. It came out as a compound that seems to need three
things, and the runs show what goes wrong without each:
1. **tiring**, so that A lets go (C218);
2. **something that outlasts A**, so the push survives the gap (the trace). Without it, the handover fails;
3. **a link that passes on only once B has actually happened** (B whole, not just B's cell). Without it, the chain fires
   all at once and the far end jumps the queue. Overlap gave this for free; a link from cell to cell doesn't.

The third wasn't tested. That's deliberate: breadth first.

## Against the expectations

- Control as C218: **right.**
- Strength 2 chains run in order, loops cycle, links beat overlap: **wrong** in every case for the planned link.
- Strength 1 stalls where there's no overlap and biases direction along it: **right.**
- The risk named in advance (B's letters called while A holds the places): **seen**, in the letters arm.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points; every conclusion above stands.
