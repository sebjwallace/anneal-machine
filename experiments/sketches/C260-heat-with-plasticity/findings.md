# C260 · Heat with plasticity: findings

Run: `node run.js` (about 70 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run, including how a repair and a patch would each look. Date: 2026-12-01.
An exploration of the owner's two pictures, both held loosely: heat reconfigures structure until things fit, or heat
builds patches over the symptom. **Nothing was changed after the run.**

**Accepted crutches:** memories and the wrong memory F placed by hand; corners held; C259's heat rules; the forming rule
(where heat is 1 or more, every 10 sweeps, bind what is on within r, unless already 80% explained), its threshold and
timing set by hand; additive only.

## In short

**Neither a repair nor a patch: the structure heat built made the misfit worse.**

- **Heat alone hardly ever triggered forming.** With forming switched on but heat not raising noise, only about one gate
  formed per episode. Heat is made by strained cells, and a strained cell is one that is called **and refused**: it is
  off. Forming binds what is on. The hot places are where things are being kept off, so there was almost nothing on there
  to bind.
- **With heat also raising noise, hot cells flickered on and were bound**, about 49 gates per episode with the wrong
  memory, 25 with two rivals. In the wrong-memory scenario, that bound some of F's cells in with X's. Afterwards, recalling
  X brought F's own cells with it (17% on, against 0% in every other arm), and **strain on recall tripled** (16.5
  strained cells against 5.7). Heat during the episode didn't fall either: it rose from 62 to 163, against 46 to 69 with
  no heat effects.
- **A patch, in the owner's sense, would have lowered the heat at the time and caused trouble later.** Here the trouble
  came later (X now drags part of F, and misfits more), but the heat wasn't relieved at the time either: it climbed as the
  structure formed. The closest description is that **the conflict was built into the structure**.
- **With two rivals (no single cause), the effect was small**: 25 gates formed, strain doubled during the episode, and
  afterwards each memory alone brought only 1 to 2% of the other.

## Results (16 trials, a fresh substrate each)

**Scenario 1 · a memory X and a wrong memory F (16 of X's cells, 32 others in X's patch); episode: X cued**

| arm | episode: strain first → last | heat first → last | gates formed | test, X re-cued: X · F's own · strain | test, F cued: F · X |
|---|---|---|---|---|---|
| neither | 6.4 → 7.7 | 46 → 69 | 0 | 27% · 0% · 5.7 | 29% · 15% |
| noise only | 7.9 → 10.2 | 57 → 91 | 0 | 27% · 0% · 5.7 | 29% · 15% |
| forming only | 6.4 → 7.9 | 47 → 71 | **1** | 27% · 1% · 5.9 | 29% · 15% |
| both | 8.7 → **18.5** | 62 → **163** | **49** | 37% · **17%** · **16.5** | 32% · 21% |

**Scenario 2 · two overlapping memories A and B, cued from opposite corners; tests each alone**

| arm | episode: strain first → last | heat first → last | gates formed | A alone: A · B | B alone: B · A |
|---|---|---|---|---|---|
| neither | 4.3 → 5.1 | 31 → 46 | 0 | 27% · 0% | 25% · 0% |
| noise only | 4.3 → 5.7 | 31 → 51 | 0 | 27% · 0% | 25% · 0% |
| forming only | 4.3 → 5.0 | 31 → 45 | 1 | 27% · 0% | 25% · 0% |
| both | 4.5 → 9.2 | 32 → 78 | 25 | 29% · 2% | 25% · 1% |

(Tests run with heat effects off. "Noise only" changes no structure and uses the same random draws as "neither", so its
test rows match exactly. Recall of X at 27% is the r = 4 baseline under inhibition, as in C255.)

## Reading it

**Heat marks where things are refused, and refused things are off.** That simple fact decided most of what happened.
Forming on its own, triggered by heat, had nothing to bind where it was hot. Only when heat also made cells noisy did the
refused cells flicker on, and then forming caught them in the act: it bound the refused cells (F's) together with the
cells refusing them (X's), because both were on at that moment. The new gates joined the two sides of the conflict.

**Joining the two sides doesn't settle the conflict.** X's cells and F's cells still inhibit each other (they aren't
partners where they weren't joined), but now some gates call both. So the contest is now inside the structure: recalling
X calls part of F, F's cells are refused, strain rises. More strain made more heat, more heat made more flickering and
more forming, through the episode.

**Against the owner's two pictures:** the reconfigure-until-it-fits picture didn't appear: nothing fit better after.
The patch picture appeared in its second half (problems later) but not its first (heat relieved now). Neither was
predicted in detail; the hypothesis guessed binding across the rivals, which is what happened.

## What it means (observations for the table)

- **Heat sits where cells are refused, so plasticity triggered by heat finds little to bind** unless something brings the
  refused cells on.
- **When it does bind there, it binds the conflict in**: rival cells joined by new gates, the misfit carried into future
  recall, strain and heat higher, not lower.
- **Additive forming at the site of a misfit isn't a repair**, on this evidence. Where a repair would come from (the
  cause, F, isn't touched by anything here) remains open.

## What was given by hand (how much to trust it)

The heat rules, the forming rule (what is on within r, where heat ≥ 1, every 10 sweeps, the 80% check), the wrong memory's
make-up, held cues, one radius, 16 trials. Different forming rules (binding only one side, or what is off-and-called)
could behave differently.

## Noted, not pursued

Forming that binds what is called but refused (the strained cells themselves) rather than what is on; heat that loosens
existing gates (weakening, not only adding), which the nothing-breaks view sets aside for now; heat leading to search
elsewhere (the owner's idea that the cause may be somewhere other than the strain); cues let go, so a misfit can end.
