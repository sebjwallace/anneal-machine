# C272 · Grown assemblies meet a world: findings

Run: `ARM=blank node run.js` (about 10 seconds), `ARM=encouragement node run.js` (about 3 minutes), `ARM=grown node
run.js` (about 4 minutes); `node lab/test-gated.js` first (seven tests). Deterministic. Design in hypothesis.md, written
before any code was run. Date: 2026-12-01. Backlog B-19. **Nothing was changed after the runs, and no checks were
added.**

**Accepted crutches:** C252's world (features, usual pairs, partial showings) made by the code; C271's growth (reach 8,
β 0.15); one set of dynamics for all three sheets (t 0.25, temperature 0.3, rivalry within 8 at β 0.15), chosen because
the grown sheet needs it; C252's forming rule at r 4; 300 experiences; 3 trials.

## In short

**The ready-made assemblies neither helped nor hurt. They were simply absorbed where the world happened to land on
them and left alone everywhere else, and the substrate learned almost exactly what it learned without them. The big
difference came from the plain local encouragement underneath them: with it, every feature shown spread far into its
surroundings, and learning bound all of that in.**

- **Grown and encouragement-only sheets learned almost the same thing.** After 300 experiences (means of 3 trials): world
  gates formed 1,394 against 1,397; gates outside every feature 749 against 783; a feature from 30% brought back 70%
  against 73% of the rest; usual partners 49% against 53%; other features 49% against 54%; cells lit outside every
  feature 15.7 against 16.4 times a feature's size. Within the trial-to-trial spread, no difference.
- **The grown assemblies the world landed on were used; the rest were untouched.** About 7 of 22 to 24 grown assemblies
  sat under a feature, and those (and only about one more) gained gates from the world. Every grown assembly still
  completed 100% from a third after the world, as before it.
- **The world and the grown assemblies became bound where they overlapped, in both directions.** Cueing a feature lit
  about half of the overlapping grown assemblies' other cells (36% to 68%, rising with experience in two trials). Cueing a
  grown assembly lit 18% to 49% of the overlapping features' other cells, rising from 50 to 300 experiences in every
  trial. So the world's memories and the ready-made ones joined up, but only where they physically overlapped.
- **Encouragement was the big effect.** Compared with the blank sheet, both sheets with encouragement spread far beyond
  what was shown: about 750 to 820 world gates on cells outside every feature (none on the blank sheet), and a cued feature
  lit 13 to 19 times its own size outside features. The blank sheet, where only shown cells can ever come on, kept learning
  confined to the features.
- **None of the sheets learned which features go together.** Usual partners came on about as much as features never
  paired with them, on every sheet (blank 81% against 79%; encouragement 53% against 54%; grown 49% against 49%). As in
  C252, what got associated followed where features were and how far activity spread, not how often they were shown
  together.
- **On the blank sheet at these dynamics, everything fused.** With gates opening at a quarter, cueing any feature lit
  most of every other feature (about 80%): the twelve features behaved like one memory. (C252, at t 0.5, kept them much
  more separate; this arm is not a copy of C252.)

## Results (after 300 experiences; per trial, then the mean)

| sheet | world gates (outside features) | feature from 30%: rest | usual partners | other features | lit outside features (× feature size) |
|---|---|---|---|---|---|
| blank | 689, 657, 732 (0) | 86%, 85%, 79% → 83% | 81% | 79% | 0 |
| encouragement | 1449, 1351, 1391 (820, 771, 757) | 75%, 71%, 73% → 73% | 53% | 54% | 16.4 |
| grown | 1323, 1454, 1404 (724, 783, 739) | 70%, 68%, 71% → 70% | 49% | 49% | 15.7 |

**The grown assemblies** (per trial, after 50 → 300 experiences)

| trial | grown (sizes) | under a feature | used by the world | feature cued: overlapping grown lit | grown cued: overlapping features lit | grown completion before → after |
|---|---|---|---|---|---|---|
| 0 | 22 (25 to 27) | 6 | 6 → 6 | 36% → 39% | 18% → 29% | 100% → 100% |
| 1 | 24 (25 to 27) | 7 | 7 → 8 | 41% → 68% | 31% → 49% | 100% → 100% |
| 2 | 22 (25 to 28) | 7 | 8 → 9 | 47% → 48% | 34% → 43% | 100% → 100% |

After 50 experiences the pattern was the same, at lower levels (out-*.txt).

## Reading it

**Ready-made structure is just more structure.** The world's experiences are cued on a cleared sheet, so a grown
assembly matters only if a shown feature lands on it. Where one does, cueing the feature lights the assembly (its gates
open from the overlap) and the two get bound by the forming rule. Where none does, the assembly is never lit and nothing
touches it. Nothing in the substrate moves the world's memories towards the ready-made assemblies, or the reverse. In the
embryo analogy, the tissue was laid out, but nothing in this setup makes experience prefer to use it.

**The encouragement is a substrate-wide lean towards spreading.** Every cell's starting gate (its neighbours within 2,
opening at a quarter) means any lit patch lights its edges, so a shown feature spreads, and forming binds whatever is
lit, far beyond the feature. That swamped everything else, including whatever the grown assemblies might have done.
It's the kind of effect that's easy to miss if a grown sheet is compared only with a blank one, which is why the middle
arm was there.

**Co-occurrence still leaves no trace.** Three different substrates, and none learned which features are usually seen
together. The association that did form was by place and by spread.

## What it means (observations for the table)

- **Assemblies a substrate lays out for itself before any experience were absorbed where experience overlapped them, and
  ignored elsewhere; they didn't change what was learned.**
- **Where they overlapped, world memories and ready-made ones became bound in both directions**, more so with experience,
  and the ready-made ones stayed intact.
- **Plain local encouragement under every cell made learning spread far beyond what was shown**: the main effect here.
- **No substrate here learned co-occurrence**; association followed place and spread.

## What was given by hand (how much to trust it)

One set of dynamics for all three sheets (t 0.25 made the blank sheet fuse features, and gave the encouragement sheets
their spread; other thresholds might change both); C252's world (features placed at random, so only about a third of
grown assemblies were ever touched); the forming rule; experiences on a cleared sheet (so grown assemblies are never
active unless a feature lands on them); 3 trials.

## Noted, not pursued

A world laid out to match the grown spacing, or features larger than the spots, so most grown assemblies are touched;
experiences shown onto a sheet that is still active (not cleared), so grown assemblies are lit when the world arrives;
the encouragement's threshold mapped (t 0.25 to 0.5), since it drove the main effect; a world where co-occurring features
sit within reach of each other (B-17), on these sheets.
