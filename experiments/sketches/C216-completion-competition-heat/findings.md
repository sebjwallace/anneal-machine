# C216 · Completion, competition and heat: findings

Run: `node run.js` (6 seconds), then `node temperature.js` (added after the first results; see below). Deterministic.
Design and predictions in hypothesis.md, written before any code was run. Date: 2026-11-30.

## What was built, in one paragraph

A stretch of ledger three places long; at each place, one cell per letter of a nine-letter alphabet (27 cells). Three
assemblies are placed by hand: "cat", "cot", "dog". Each member of an assembly is bonded to the others (strength 1). Two
cells at the same place push each other off (strength β): a place holds one letter. That's the only source of
competition, and it applies everywhere alike. A cell comes on with a chance that rises smoothly with its support above a
threshold of 0.5. Support is bonds from cells that are on, less pushes from rivals that are on, and a small temperature
(0.1) adds a little noise. Letters written on the page are held on. Each case was run 200 times, 200 sweeps each, at
seven strengths of β from 0.5 to 4.

**Accepted crutches:** assemblies, strengths, threshold and temperature all set by hand; places laid out by hand
(absolute, not relative); the page's letters held by the code.

**Disclosed changes after the first run.** (1) "Evidence explained" first counted a written letter as explained if any
one bonded partner was on. On the page "cog" that reported 100%, because "c" and "o" are partners through "cot" and "o"
and "g" through "dog". It now counts a letter as explained only when a whole assembly containing it is on. (2) A
temperature check (`temperature.js`) was added after seeing that the held misfit freezes rather than flickers.

## Three regimes, set by one balance

How strongly places exclude rivals (β), against how strongly an assembly's members support each other, decides whether
there is competition at all.

- **β 0.5 to 1: no competition.** Every reached assembly comes on together, whatever the page says: "cd | ao | tg" (all
  three assemblies at once). Nothing is ever hot, because nothing is ever refused.
- **β 1.5: the balance point.** A cell held up by two partners and pushed off by one rival has support exactly at
  threshold, so it flips at random. Everything is restless here, completion included (0.5 flips a sweep). Restlessness
  here comes from the network being balanced on a knife edge, not from any misfit.
- **β 2 and above: competition works.** The rest of these findings are about this regime, at β = 2 unless said. Results
  are the same at 2.5, 3 and 4.

## The five cases at β = 2

| Case | Page | Settled to | Energy | Restless (flips a sweep) | Pulled both ways | Evidence explained |
|---|---|---|---|---|---|---|
| 1 completion | "c a ." held | "c a t" (99%) | −1.50 | 0.01 | 2.0 | 100% |
| 2 competition | "c . t" held | "c a t" 52%, "c o t" 48% | −1.50 | 0.01 | 2.9 | 100% |
| 3 misfit, held | "c o g" held | stays "c o g" (99%) | **−0.49** | 0.03 | **5.0** | **1%** |
| 4 misfit, let go | "c o g" as a brief cue | "d o g" 48%, "c o t" 30%, "c a t" 20% | −1.43 | 0.01 | 2.9 | – |
| 5 gap | "x y z" held | stays "x y z" | **+1.50** | 0.00 | **0** | **0%** |

**Completion** works. Two written letters bring back the third and it stays. **Competition** works. "c . t" reaches
"cat" and "cot" equally, one middle letter wins and the other goes off, about half and half, chosen by the noise. Both
end at the lowest energy of any case, with all evidence explained.

## Heat from a held misfit is a stand-off, not flickering

Predicted: the held misfit would flicker. Wrong. It goes still almost at once (0.03 flips a sweep, the same as
completion) and stays still. What marks it is not motion but **strain**: free cells being pushed on and off at the same
time, at 5.0 against completion's 2.0. Its energy is also well above completion's (−0.49 against −1.50), and almost none
of the evidence is explained, because no whole assembly can come on.

**The strain sits exactly where the misfit is.** In a held "c o g", the cells pulled both ways are:
- "d" at the first place: pushed on by "o" and "g" (the "dog" assembly wants it), pushed off by the written "c";
- "t" at the third place: pushed on by "c" and "o" ("cot" wants it), pushed off by the written "g";
- "a" at the middle place: pushed on by "c" ("cat"), pushed off by the written "o".

Each strained cell is a completion that an assembly is calling for and the page refuses. So heat here is not something
worked out on the side. It is the assemblies' own unmet completions, located cell by cell, and each one names the
assembly that can't complete and the written letter that's blocking it.

So, in this network, "not settling" means not settling into a basin. It is not the same as not stopping. The network
stops, but in a strained, higher-energy state.

## Let go, the heat goes; held, it stays

The same "c o g", given only as a brief cue and then free, mostly drops a letter and settles into a whole assembly: "dog"
48%, "cot" 30%, "cat" 20%. Its energy falls to about that of completion (−1.43), and the strain falls with it (2.9).
Holding the evidence is what keeps the heat. A memory left to itself gets out of a contradiction by dropping whatever it
doesn't like. On a ledger, where the page can't be un-written, it can't, and the contradiction shows up as heat.

**A wrinkle: a stuck middle state.** At stronger exclusion (β 2.5 to 4), 13 to 18% of let-go runs stay in "c o g"
anyway, with no letter held. Each letter keeps the next on through a different assembly ("c" and "o" through "cot", "o"
and "g" through "dog"), so a chain of pieces from two assemblies holds itself up. It is quiet, but its energy is higher
than any whole assembly's: a shallow basin, and the network got stuck in it.

## Temperature: a little heat lets it out (added check, β = 2)

| Temperature | completion: energy, restless | held misfit: energy, restless, pulled both ways | misfit let go: stuck in "c o g" / reached a whole assembly |
|---|---|---|---|
| 0.05 | −1.50, 0.00 | −0.50, 0.00, 5.0 | **96% stuck** / 5% |
| 0.1 | −1.50, 0.01 | −0.49, 0.02, 5.0 | 3% / 97% |
| 0.2 | −1.46, 0.15 | −0.41, 0.32, 5.1 | 1% / 95% |
| 0.3 | −1.36, 0.32 | −0.28, 0.63, 5.2 | 0% / 84% |
| 0.5 | −0.76, 0.92 | +0.12, 1.15, 5.3 | 3% / 32% |
| 0.8 | +1.20, 2.45 | +1.57, 2.19, 5.4 | 0% / 6% |

Two things show here. As the noise rises, the held misfit's strain turns partly into motion: it is about twice as
restless as completion at the same temperature (0.32 against 0.15 at 0.2, 0.63 against 0.32 at 0.3). So restlessness
does carry the misfit, but only once there is enough noise to move, and on top of a background of restlessness that
noise causes everywhere. Strain shows the misfit at any temperature.

And temperature decides whether the let-go cue escapes the stuck middle state. Too cold (0.05) and 96% stay stuck in
"c o g". A little warmer (0.1 to 0.2) and nearly all reach a whole assembly. Too hot (0.5 and up) and nothing holds at
all. That's annealing in miniature: some heat is needed to get out of a shallow basin, and too much melts everything.

## The gap is a different kind of heat

The gap ("x y z", letters no assembly has) is quiet, strain-free and unexplained, with the highest energy of all
(+1.50). Nothing is calling for anything; things are just missing. So the two sources of heat are separate in the
dynamics:
- **a misfit** is strain: unmet completions, located where an assembly is blocked, at moderate energy;
- **a gap** is cost with no strain: evidence nothing reaches, at high energy, with nothing pulled either way.

The energy alone ranks the gap as hotter than the misfit and can't tell them apart. Strain and explained evidence can.

## Against the predictions

1. Completion settles quickly, lowest energy, all explained: **right.**
2. Competition: a blend below about 1.5, one winner above, half and half: **right.** At exactly 1.5 everything flips.
3. Held misfit flickers in a band of β, otherwise goes quiet unexplained, and strain is the dependable sign: **half
   right.** It never flickers at the working temperature (the only flicker band, β 1.5, flickers for every case). It goes
   quiet, unexplained and strained, and strain is the dependable sign.
4. Let go, it settles into "dog" with "c" dropped: **mostly right.** It settles into a whole assembly, "dog" most often,
   but sometimes into "cot" or "cat", and sometimes gets stuck in a chain of pieces from two assemblies.
5. Gap is quiet with nothing pulled, unlike misfit: **right.**

## What this gives the next step

Heat from misfit came out of the assemblies' own dynamics, and it is already located: each strained cell names the
assembly that can't complete and the written letter that blocks it. The next step the owner set out, checking that heat
points to where the clash is, is largely shown here at this small scale. What hasn't been tested is a longer ledger
with many overlapping assemblies, where strain from one clash could spread through shared members. After that comes
heat driving change: bonds breaking and forming where the strain is.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points (for example, the tie at β = 2 is now 50% / 50%); every conclusion above stands.
