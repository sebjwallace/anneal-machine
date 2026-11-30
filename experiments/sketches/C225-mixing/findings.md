# C225 · Mixing: findings

Run: `node run.js` (6 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration, as agreed with the owner.

**Disclosed change after the first run** (kept as `out-first-run.txt`). The first run counted any state with two or more
assembly cells on, and none whole, as a "mixture". Even cues heavily weighted to one item ("5 + 1") then came out
"mixed" about a fifth of the time, which didn't fit. So the record now names which assemblies are on: X, Y (the pair
under test), Z (the third item in situation 4) or others (any of the other stored items). Nothing in the dynamics
changed; the figures below are from the second run.

**Accepted crutches:** the items are random strings; strengths, thresholds and noise are set by hand; a cue is given for
one sweep by the code (or held).

## Setup in one paragraph

C222's clean regime: six places of 12 symbols, cells at one place excluding each other, 20 stored items, each an assembly
with its own cell (on with 3 of its 6 members; calls each member). Cues were built from parts of two (or three) stored
items, X and Y. **Mixing** here means parts of more than one stored assembly on together, matching none, with no
structure changing (not merging, which is structural). 200 runs per situation, 200 sweeps each.

## Results

| Situation | What it settles to | Mixture of X and Y at the start? How long it lasts | Strain while mixed (while whole) |
|---|---|---|---|
| 1a 3 + 3, let go | X 43%, Y 34%; X or Y with others 18% | yes, every run; **44 sweeps**, then resolves to X or Y | 11.8 (0.4) |
| 1b 4 + 2, let go | X 77%; X with others 18% | no | – |
| 1c 5 + 1, let go | X 80%; X with others 16% | no | – |
| 2 3 + 3, held | **X and Y mixed, 100%** (with others 18%) | holds as long as it's held | 13.5 |
| 3 X, Y share 2 places; 2 shared + 2 + 2, let go | **X and Y mixed 58%**; X 20%; Y 16% | yes; 156 sweeps; the whole run in 57% | 9.7 (0.8) |
| 4 three-way 2 + 2 + 2, let go | nothing 41%; another stored item 26%; X 10%, Y 10%; few mixtures | rarely | – |
| 5 3 + 3, let go, temperature 0.05 | **X and Y mixed, 92%** | yes; 188 sweeps; the whole run in 91% | 12.9 |
| 5 3 + 3, let go, temperature 0.2 | scattered: one cell on 19%, another item 16%, nothing 14%, mixtures with others | short-lived (11 sweeps) | 10.0 |
| 5 3 + 3, let go, temperature 0.3 | mixtures of others 26%, nothing 23%, … | very short (7 sweeps) | 10.7 |

(The 0.1 temperature rows are 1a to 4.)

## What it showed

**A true mixture needs balanced evidence.** With half the cue from X and half from Y, both assemblies come on (three
members each), and each holds its half: at every place, the half that's there refuses the other assembly's call. A
mixture of X and Y formed in every run. With the evidence unbalanced (4 + 2, 5 + 1), the bigger part wins at once, and
no X-and-Y mixture forms.

**A mixture is strained: heat between assemblies, with nothing on the page against it.** While mixed, strain runs at 10
to 13, against under 1 once one whole assembly has won. Each half's assembly keeps calling for its symbols at the other
half's places, and is refused. When the cue is let go, there's no page at all: this is misfit purely between assemblies.
It is the "misfit between things that each fit" that the owner has described, now seen directly.

**Noise decides whether a mixture holds or resolves.**
- **Cold (0.05):** mixtures hold: 92% are still mixed after 200 sweeps. Stuck.
- **Moderate (0.1):** mixtures hold for a while (44 sweeps on average), then resolve: noise knocks one half's assembly off
  (it is only just supported, with exactly three members, C218), and the other completes over its places.
- **Warm (0.2, 0.3):** mixtures barely form, and the substrate scatters into short-lived states of other items or
  nothing.

This is C216's annealing in miniature again: too cold and a stuck mixture never resolves; too warm and nothing holds.

**Overlap makes mixtures stable.** When X and Y share two places, the shared symbols support both assemblies, so each
has four members on rather than three. The mixture is no longer only just supported, and it holds: 58% still mixed at
the end, 57% for the whole run, even at a temperature where unshared mixtures resolve.

**Mixing also comes from waking.** Lopsided cues ended as "X with others" 16 to 18% of the time: X completes and wakes
stored items that share a few of its symbols, which join it (C222's crowding). So there are two routes to a mixture:
evidence split between two items, and completion waking neighbours. Waking, the next candidate on the list, is part of
mixing.

**Three-way splits rarely mix.** Two symbols each isn't enough to bring any of the three assemblies on. 41% of runs ended
with nothing, and 26% with a different stored item that happened to fit some of the cue (false recall).

## For the taxonomy

Mixing is **not an element**. It is completion and competition with balanced evidence: each part's assembly completes
its own half, and exclusion at the places stops either from taking the other's. But it has properties of its own:
- it is a stable state only when the evidence is balanced, or when the parts overlap;
- it is always strained: **misfit between assemblies, with no page**;
- noise decides whether it is a trap (cold), a passing state (moderate) or doesn't form (warm).

It sits beside completion and separation: **completion** (one assembly takes the whole), **separation** (a new one is
made), **mixing** (parts of several hold together, strained). Whether a mixture should be resolved (by noise, as here) or
kept as something new (the owner's generative-step note suggests mixtures as new solutions) is open: here, nothing forms,
so a mixture can only be resolved or stay stuck.

## Against the expectations

- 3 + 3: a stable mixture that lasts a while, then resolves: **right** (44 sweeps).
- 4 + 2, 5 + 1: the bigger part wins, no mixture: **right** for X and Y, but mixtures with woken neighbours appeared.
- Held: stays mixed and strained: **right.**
- Strained at the meeting places: **right.**
- Overlap more stable: **right.**
- Three-way: nothing or false recall: **right.**
- Noise: shorter-lived as temperature rises; at the lowest, the whole run: **right.**

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points (an evenly split mixture now lasts 36 sweeps on average rather than 44); every conclusion above stands.
