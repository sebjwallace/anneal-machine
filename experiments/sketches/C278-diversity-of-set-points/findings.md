# C278 · Diversity of set points: findings

Run: `RIVALRY=0 node run.js` (about 20 seconds) and `RIVALRY=0.5 node run.js` (about 3.5 minutes); `node
lab/test-gated.js` first (eight tests). Deterministic. Design in hypothesis.md, written before any code was run,
including the spreads and the run labels (C277's). Date: 2026-12-01. Backlog B-27. **Nothing was changed after the runs,
and no checks were added.**

**Accepted crutches:** C277's sheet, flashes and self-balancing around its working setting (mean target 0.2, mean speed
0.05); the spreads (evenly at random within a range, drawn once per sheet); rivalry 0 or 0.5; tiring 0 or 0.02; 3 sheets;
C277's labels.

**A reading that means nothing in two arms:** the correlation between how often a memory was lit and its cells' mean target
is only meaningful when targets differ. In the "none" and "wide speeds" arms every target is 0.2, so the printed values
(1.00 or 0.00) are artefacts of dividing by zero spread; ignore them there.

## In short

**Cells that want different things didn't do what rivalry did. Without rivalry, every spread of set points or speeds still
swung as a whole sheet between flood and darkness. With rivalry, every run circulated, whatever the spread, and diversity
changed little: memories made of cells that wanted more activity were lit a little more often, but nothing was always on
or never on. In this substrate, what keeps self-regulating parts in the balance is how they're connected (some
connections pulling together, some pushing apart), not what they each want.**

- **Without rivalry: the swing survived every spread.** Narrow targets (0.15 to 0.25), wide targets (0.05 to 0.35) and
  wide speeds (0.01 to 0.09) all ended swinging (about 100 memories switching on or off together) or, for wide speeds
  without tiring, dark. One wide-target run was labelled circulating (81 lit, +115 −34 in the last 1,000 sweeps); with
  over a hundred switching on in that time it reads as a swing that stayed just under the 90-at-once threshold.
- **With rivalry: circulating in all 24 runs**, for every spread and both tiring settings: 1 to 62 memories lit at the end,
  63 to 124 switching on in the last 1,000 sweeps, 56 to 93 different memories lit in that time. The "none" arm reproduced
  C277 exactly.
- **Diversity's effect with rivalry was small.** With spread targets, memories whose cells had higher targets were lit
  somewhat more often (correlation −0.06 to 0.29, mostly 0.05 to 0.18), but no memory was lit at every check from sweep
  1,000, and only 0 to 8 were never lit. Wide speeds gave slightly more variety without tiring (89 to 93 different memories
  in the last 1,000 sweeps, against 72 to 88 for none).

## Results (3 sheets; per sheet, label, with memories lit at the end)

| spread | rivalry 0, tiring 0 | rivalry 0, tiring 0.02 | rivalry 0.5, tiring 0 | rivalry 0.5, tiring 0.02 |
|---|---|---|---|---|
| none | swinging ×3 | swinging ×3 | circulating ×3 (22, 30, 11) | circulating ×3 (35, 17, 33) |
| narrow targets | swinging ×3 | swinging ×3 | circulating ×3 (16, 1, 12) | circulating ×3 (18, 20, 19) |
| wide targets | swinging ×3 | swinging ×2, one near-swing labelled circulating | circulating ×3 (33, 33, 26) | circulating ×3 (23, 10, 31) |
| wide speeds | dark ×3 | swinging ×3 | circulating ×3 (27, 33, 25) | circulating ×3 (29, 62, 3) |

Switching counts, different memories lit, lit memories every 500 sweeps, and the target correlations for every run in
out-rivalry-0.txt and out-rivalry-0.5.txt.

## Reading it

**Different wants don't break unison when every connection pulls the same way.** Without rivalry, every connection on the
memory sheet is a helping one: lighting spreads through shared cells until the sheet floods. Once it floods, every cell is
far above its target, whatever that target is, so every cell pushes the same way at once. Spreading the targets changes
how far above target each cell is, not which way it pushes. The same in the dark. So the cells still cross together, and
the sheet still swings.

**Rivalry makes the pushes differ, which is what matters.** With rivalry, at any moment some regions are lit and holding
their rivals down, so neighbouring cells sit on opposite sides of their targets and push opposite ways. That opposition,
not a difference in what the cells want, is what lets the sheet hand activity around.

**Against the owner's homeostatic picture.** He described three outcomes for interconnected parts each seeking its own
stasis: a collective stasis, rivals that keep the dynamics going, or blowing out. Here: parts that only help each other,
whether alike or diverse in what they want, didn't reach a collective calm; they blew out, swinging between flood and
darkness. Parts wired as rivals kept going, alike or diverse. So in this substrate the "rivals" in his picture are best read
as rivalry in the wiring, not different set points. Different set points mattered only a little, and only once rivalry was
there.

## What it means (observations for the table)

- **Diversity of set points or of response speeds doesn't stop self-regulating parts moving in unison** when every
  connection between them helps.
- **Rivalry in the wiring does**, with or without diversity: every rivalry run circulated.
- **With rivalry, diversity slightly favours the eager**: memories of cells with higher targets are lit a little more often,
  without any being locked on or off.
- **What keeps the balance is how parts are connected, not what they want**, in this substrate.

## What was given by hand (how much to trust it)

The spreads' ranges (evenly random, centred on C277's working setting), one rivalry strength, two tiring settings, 3
sheets, the labels and their threshold (one near-swing sits just under it). Spreads wider than 0.05 to 0.35, or set
points that differ by region rather than cell by cell, weren't tried.

## Noted, not pursued

Set points that differ by region (whole areas wanting more or less), which might act more like rivalry than cell-to-cell
noise does; diversity with weaker rivalry (0.25, where C277 circulated with surges), to see whether diversity steadies a
marginal sheet; the slight favour to eager memories, measured over longer runs.
