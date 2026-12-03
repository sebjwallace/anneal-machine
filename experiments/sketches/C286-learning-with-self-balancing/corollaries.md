# C286 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C286 measured, under its rules. Conjectures are
inferences: **none has been tested**.

## What C286 established (the ground)

C285's learning (routes grow between modules lit together; routes whose receiver doesn't follow their sender wither),
with each cell also steering its own sensitivity towards a target level of activity (C275's self-balancing). With the
target at the world's own level (0.03), relay stayed at about 10 modules lit per episode across 2,400 episodes, and the
substrate learned a world's pairings cleanly at both growth rates (at fast growth, 217 partner routes against 54 others;
recall 27.7% against 0.3%), where without the regulator the signal faded or was lost. Recall was weaker than without it
but 10 to 100 times more selective. At a target of 0.015 recall vanished; at 0.06 echo and unrelated routes returned.

## Corollaries

1. **Self-balancing and learning work together.** The regulator holds the substrate in the quiet window where
   co-activity growth and use-driven pruning see mostly the world; the learning then holds over time and at fast growth.
   C285's conjecture 5 is borne out on this substrate.
2. **The world gets through a brake that stops echo.** Input that holds a whole module on is far above any offset the
   regulator reaches; echo arriving through a bundle is not. A per-cell regulator separates the two without knowing which
   is which.
3. **Recall and echo are the same mechanism.** A brake on unwanted spread is also a brake on wanted recall; one setting
   (the target) trades how clean the learning is against how strongly it can be recalled.
4. **Selectivity can matter more than strength.** With the regulator, one thing lit its partner at 20% to 28% and almost
   nothing else; without it, 37% to 48% but with more unrelated activity, or nothing usable at fast growth.

## Conjectures (untested)

5. **Recall needs a cue to lift the brake.** If recall is relay held down by the same brake as echo, then a recall cue
   should briefly lower the brake where it lands (offsets that relax while something is held, or a modulating signal
   present during a cue). The conjecture is that brains separate "learn quietly" from "recall strongly" by modulation:
   the same structure, read at a different setting.
6. **The target is a substrate's temperament.** A low target makes a careful, precise substrate that learns cleanly and
   recalls little; a high one makes a fluent, associative one that recalls readily and confuses more. Different regions
   with different targets might do different jobs (backlog B-31's gradient, with the target as the setting that varies).
7. **Learning has a natural tempo.** Recall rose steadily through the run as partner routes accumulated past the brake.
   Learning under self-balancing may be slow by nature: structure has to build up enough to clear the regulator, which
   protects the substrate from learning one-off coincidences.
8. **The substrate now has three balances.** Activity (self-balancing), structure (growth against use-driven pruning,
   C283) and learning (co-activity growth confirmed by pruning, C285) each settled by local rules, and here they work
   together. The conjecture is that these are the core of a substrate that keeps itself, learns its world, and stays
   usable, with nothing set by hand to a band.

## Predictions for experiments (untested)

- **A cue that lifts the brake:** offsets relaxing in cells being held (or a modulating signal during recall) will raise
  partner recall well above 28% without raising recall of unrelated things much (conjecture 5).
- **Longer runs:** recall will keep rising for a while and then level off as partner routes saturate their slots
  (conjecture 7).
- **A target between 0.015 and 0.03:** there will be a point where recall first appears; finer steps will show whether
  it appears sharply (a threshold in the brake) or gradually.
- **A world with chains:** with self-balancing, routes along a chain (A then B then C) will be learned cleanly, and
  recall will follow one step at a time rather than spreading down the whole chain at once.
- **A gradient of targets across the sheet (B-31):** regions with low targets will hold clean, specific routes and recall
  weakly; regions with high targets will recall strongly and mix more (conjecture 6).

## Limits

One world of pairs, one regulator speed, three targets (only at fast growth for 0.015 and 0.06), 2,400 episodes, a bare
start, showing by holding modules by hand, deletion rather than going cold, recall read as modules lit (not whether the
right cells within them came on).
