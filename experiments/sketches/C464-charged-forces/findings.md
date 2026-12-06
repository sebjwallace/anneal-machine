# C464 · Charged forces: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. Two classes that each stick to their own kind (0.25) more than to the other (0.05), mixed at random in a disc of 300; the genome's pair forces multiplied by the pair's mean charge (C463's charge: gain, drain through touching cells, fire at 1, rest, kick). 8,000 steps, two seeds. Video `video-charged-forces.mp4` (seed 1), `still-end.png`.

## Readings (step 8,000; seed 1, seed 2)

| arm | sorted (own-class share of touching neighbours; 0.5 = mixed) | sorted at step 2,000 | body size | firings per 500 steps (A, B) | cells firing on their own (A, B, last window) | size swing within a wave |
|---|---|---|---|---|---|---|
| constant (full forces) | **0.79, 0.79** | 0.74, 0.74 | 0.217, 0.220 | 0 | 0 | 0.1% |
| charged | **0.72, 0.71** | 0.64, 0.66 | **0.233, 0.231** | 450, 450 | 3 and 6; 3 and 0 | **0.5%** |
| charged, A charges twice as fast | **0.68, 0.69** | 0.62, 0.64 | 0.235, 0.234 | 750, 750 | **22 and 0; 33 and 0** | 0.3% |
| steady (charge never fires) | 0.79, 0.77 | 0.72, 0.71 | 0.221, 0.225 | 0 | 0 | 0.1% |

In every arm the classes sort into patches (neither class takes the core: class A's mean distance from the centre over B's stays 0.99 to 1.08), since the two classes stick to themselves equally.

## Against the expectations
- **constant: the classes sort into a core and a shell, or patches: met as patches.**
- **charged: forces pulse; sorting slower and looser; the body breathes: half met.** Sorting is slower (0.72 against 0.79 at the end) and the body looser (7% bigger), but it hardly breathes: its size swings by 0.5% through each wave. The waves drop everyone's grip at once, but a jammed body has nowhere to move in that moment.
- **charged, A faster: A cells become the pacemakers: met** (every cell firing on its own is A). **B forms a tight core, A a loose shell: not met.** Both classes fire in the same waves (equal counts), because waves recruit everyone; the faster charging only decides who starts them. No core or shell; sorting even slower (0.68).
- **steady: the rim grips hardest and tightens into a skin: not seen.** Charge levels off at about 0.85 almost everywhere (rim cells only a little higher), so it behaves like the constant arm with forces about 15% weaker.

## What this says
1. **Scaling the genome's forces by a firing charge mostly acts like weaker forces on average.** The body sorts more slowly and sits looser, as if its genes were turned down by about the charge's average (0.5 to 0.6). The pulsing itself leaves little mark on a jammed body: the grip drops for a moment, but cells don't move far in that moment.
2. **Waves synchronise the classes.** Even when one class charges twice as fast, both fire together in each wave; the difference shows only in who starts the waves (always the faster class).
3. **For charge to shape the body, it has to differ across the body for long enough to matter.** Here the charge is the same everywhere on average (waves sweep everything); where it differed in C463 (rim cells) was a small minority. Charge that is held differently in different places (a lasting pattern) would be needed.
