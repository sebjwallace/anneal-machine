# C295 · Modulation on a learned substrate: findings

Run: `node lab/test-gated.js` first; then `ARM=pairs node run.js` and `ARM=none node run.js` (about 5 minutes each).
Deterministic. Design in hypothesis.md, written before the code. Date: 2026-12-02. Backlog B-47, the last item of the
modulation thread, on C294's local learning. **Where it sits: exploratory. Nothing was changed after the run, and no
checks were added.** The learned substrates were rebuilt exactly (C294's numbers: 2,018, 1,983 and 642 gates; control 11,
2,386 and 1,307).

## In short

**Local inhibitory modulation on a learned substrate did three different things in the three tests. At rest it made the
substrate take turns: as the gain rose, things woke twice as often (44 to 95 activations in 3,000 sweeps) but far fewer
were active at once (2.5 to 0.7), and what woke still brought its partner (84% to 68% against 2% to 6% for other things):
replay one pair at a time, in quicker succession. In single recall it acted as a broad lowering of the brake: partner
recall rose (20.3% to 27.3%) but so did recall of everything else (0.1% to 4.5%), so recall became stronger and less
specific. And with two things cued at once, it made no choice: how often both partners, one or none came back matched
what independent recall of each would give, at every gain.**

| gain | single recall: partner / others | two cues: both / one / none (of 32) | rest: activations / things active at once / replay partner, others |
|---|---|---|---|
| 0 | 20.3% / 0.1% | 2 / 12 / 18 | 44 / 2.47 / 84%, 5.6% |
| 0.05 | 18.8% / 0.0% | 1 / 11 / 20 | 49 / 1.69 / 90%, 4.0% |
| 0.1 | 20.3% / 0.4% | 1 / 11 / 20 | 57 / 1.19 / 88%, 3.6% |
| 0.2 | 22.3% / 3.0% | 1 / 12 / 19 | 72 / 0.71 / 83%, 1.4% |
| 0.4 | **27.3% / 4.5%** | 4 / 13 / 15 | **95 / 0.67 / 68%, 2.3%** |

**Control** (learned without pairs): no partner recall at any gain (0.0% to 5.5%, the same as other things); at rest the
same pattern of more frequent waking (39 to 74) and fewer at once (2.37 to 0.94), with no replay of pairs (0% to 5%).

- **Rest: turn-taking.** More gain, more frequent and briefer waking, fewer things active together, the content still the
  learned pairs. The same turn-taking appeared in the control, without pairs: it comes from modulation, the content from
  learning (as with C287's waking and self-balancing).
- **Recall: a broad release.** With inhibition carrying direction, quiet modules send negative discomfort, which lowers the
  thresholds of the cells that listen to them. Most modules are quiet most of the time, so the net effect during a recall
  test was to make listening cells easier to light, partner and stray alike.
- **No choice between two cues.** At gain 0, 2 tests brought both partners back, 12 one, 18 none; if each partner came back
  independently about a quarter of the time, that's what to expect (2, 12, 18). At gain 0.4, 4, 13, 15: consistent with
  independent recall at about a third. Each cue's partner is reached through its own routes; modulation didn't set them
  against each other.

## Reading it

**Why rest takes turns.** At rest, a waking pair's modules become busy, their discomfort turns positive, and it raises the
thresholds of whatever listens to them, while the quiet rest of the sheet sends negative discomfort, lowering thresholds
everywhere it reaches. So a pair that has been on for a while is held back by what it touches and the quiet parts are
primed: activity moves on sooner, and fewer things overlap. It is C288's unevenness (recently used tired, long quiet
primed), now carried between modules by the wiring rather than kept inside each cell.

**Why recall loses specificity.** The same mechanism that primes quiet parts at rest lowers thresholds broadly during a
recall test, because almost everything is quiet when a single thing is cued. The partner gains (its routes are there) and
so do unrelated modules (their thresholds fall too). Modulation in this form is not selective about what it releases.

**Why no choice.** Choice would need the two partners to restrain each other. They are reached through separate learned
routes, and modulation travels only along those routes, from source to listener; nothing links one cue's partner to the
other's. Competition along the wiring (C293) happens between modules joined by bundles, and these weren't.

## What it means (observations for the table)

- **Local modulation makes a learned substrate's rest take turns**: more frequent, briefer waking, fewer things at once,
  replaying its learned pairs one at a time.
- **During recall, inhibitory modulation with direction acts as a broad release of the brake**: stronger recall, less
  specific.
- **Modulation along learned routes didn't make recall choose between two cues**: partners reached by separate routes were
  recalled independently.

## Noted, not pursued

A world where one cue has several associates that share wiring (so they can compete); modulation without direction during
recall (which may restrain rather than release); recall tested after rest with modulation; the sequence world with
modulation at rest (does turn-taking make replay step forward?).
