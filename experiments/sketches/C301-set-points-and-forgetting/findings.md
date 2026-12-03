# C301 · Set points and forgetting: findings

Run: `node lab/test-gated.js` (9 tests) first; then `ARM=fixed|own|shared node run.js` (about 8 minutes each). Deterministic.
Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-52. **Where it sits: in between. Nothing
was changed after the run, and no checks were added. The fixed arm's learning phase reproduced C296's tire run exactly (partner
gates 722 + 741 = 1,463; recall 12.9% over all 64 things).**

## In short

**Neglect didn't make things fade; being shown did. Through 1,200 episodes in which half the pairs were never shown, the
neglected things' cells stayed as active as they had been while shown (about 6% to 9% of them on), lighting up by themselves,
so drifting set points never followed them into silence (47 of 1,024 cells sealed in one arm, none in the others). Their recall
held or rose (fixed 19.5% → 37.5%; own 39.1% → 35.2%; shared 35.9% → 33.6%). The kept pairs, shown all through, lost recall
with fixed and own-history set points (6.3% → 0.0%; 16.4% → 3.1%), held under thresholds the regulator had raised (offsets
3.1 to 3.9 against the neglected things' 0.7 to 1.3). Only shared set points kept them (11.7% → 12.5%). Separately, adaptive set
points about doubled recall after learning (12.9% fixed; 27.8% own; 23.8% shared): the substrate runs busier than the fixed
target, and set points that drift up to its real level hold it back less.**

| | fixed | own | shared |
|---|---|---|---|
| **after learning**: recall kept / neglected (all) | 6.3% / 19.5% (12.9%) | 16.4% / 39.1% (**27.8%**) | 11.7% / 35.9% (**23.8%**) |
| partner gates kept / neglected; other gates | 722 / 741; 903 | 720 / 874; 1,098 | 719 / 772; 1,438 |
| mean target; offset kept / neglected | 0.030; 2.81 / 2.20 | 0.041 / 0.040; 1.90 / 1.61 | 0.041 / 0.040; 1.98 / 1.50 |
| **after neglect**: recall kept / neglected | **0.0%** / **37.5%** | **3.1%** / 35.2% | 12.5% / 33.6% |
| partner gates kept / neglected; other gates | 478 / 448; **2,306** | 591 / 420; **2,504** | 544 / 324; **2,598** |
| target kept / neglected; offset kept / neglected | 0.030; **3.86 / 1.34** | 0.049 / 0.034; **3.09 / 0.68** | 0.043 / 0.042; **3.07 / 1.07** |
| neglected things' cells on, during neglect | 5.7% to 6.1% | 6.0% to 7.3% | 8.0% to 9.0% |
| sealed cells (target below 0.001), neglected | 0 | 47 | 0 |
| recall: other things lit | 0.1% → 2.2% | 0.1% → 1.8% | 0.5% → 2.1% |

- **A split that favoured the neglected.** The split into kept and neglected pairs was made at random before the run and is the
  same in every arm. After learning, before any neglect, the neglected group was already recalled better (19.5% against 6.3%
  with fixed set points) with similar gate counts: by chance its pairs were easier for this substrate. So the comparison to read
  is each group's change through the neglect, not kept against neglected at the end.
- **The changes.** Kept pairs: fixed −6.3 points (to nothing), own −13.3, shared +0.8. Neglected: fixed +18.0, own −3.9, shared
  −2.3.
- **Neglected things never went quiet.** Their cells were on 5.7% to 9.0% of the time through the neglect, much as during learning
  (5.8% to 8.1% at the end of learning): the substrate lit them by itself. With fixed set points, their offsets fell (2.20 to 1.34);
  with own-history drift, their targets stayed near 0.03 (they never fell towards zero, because their activity didn't).
- **Wiring thinned for both, and more for the neglected**, while their recall held: neglected partner gates fell by 40% to 58%,
  kept by 18% to 34%. Gates linking unrelated things more than doubled in every arm (to 2,306 to 2,598), and recall of unrelated
  things rose from about 0.1% to about 2%.
- **Kept things were restrained.** Shown in most episodes and also lit by the substrate's own activity, kept things' cells ran above
  their targets, and the regulator raised their offsets (to 3.1 to 3.9). With own-history drift the kept things' targets rose too
  (0.041 → 0.049) but not enough to catch up.

## Reading it

**Why neglect isn't silence.** I expected neglected things to fall silent and, with drifting set points, seal. But this substrate
isn't quiet between showings: it has learned routes, and with no wipe and tiring it keeps lighting things by itself, as rest did
in C287 and C288. A learned pair, once one of its things lights, relights the other. So neglected pairs replayed themselves
through the whole neglect, and their set points saw them as active. Forgetting by neglect needs the substrate to stop replaying,
and here it didn't.

**Why being shown hurts.** It is C297's hub again, now as the main effect. The regulator answers to how much a cell is on, not
why. Kept things are driven by the world and also replay; they exceed their targets, and their thresholds climb. A cue then can't
lift their partners. Neglected things are only replaying, closer to their targets, under low thresholds: easy to wake. What the
world shows most becomes hardest to recall, and what it stops showing becomes eager.

**Why shared set points protected the kept pairs.** Under shared set points a cell's target is half its neighbourhood's level, and
on this sheet the neighbourhood is busy (things of both groups, scattered, all replaying). So kept things' targets didn't need to
follow their own excess; their offsets rose no more than in the other drifting arm (3.07 against 3.09), yet recall held. I don't
know from this run why the same offsets gave different recall; the partner gates (544 against 591) don't explain it either. An open
point, not a finding.

**Why adaptive set points doubled learning-phase recall.** The substrate runs at 6% to 8% of cells on in places, over twice the
fixed target of 3%. With a fixed target, the regulator fights that everywhere, raising thresholds (2.2 to 2.8). Set points that
drift up to the substrate's real level (0.04) fight it less (1.5 to 2.0), and recall comes through.

## What it means (observations for the table)

- **On a learning substrate, things the world stops showing don't fall silent: the substrate keeps replaying them**, so set points
  that follow their history don't seal them. Forgetting by neglect didn't happen in 1,200 episodes.
- **What the world keeps showing is what becomes hard to recall**: self-balancing restrains the frequently driven, whatever its set
  points do (fixed or own history); shared set points avoided it here.
- **Recall follows thresholds more than wiring**: neglected pairs lost up to half their partner gates and kept their recall.
- **Set points that adapt to the substrate's own level about double recall** after learning.
- **Unattended replay mislinks**: during neglect, routes between unrelated things more than doubled.

## Noted, not pursued

A neglect long enough for wiring to thin out further (does recall finally fall?); a split balanced by learned strength; tests
during neglect, not only at the ends; kept things' activity read directly; why shared set points kept kept-pair recall; reshowing
neglected pairs after neglect (relearning); more seeds.
