# C287 · The learned substrate left alone: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first; `LEARN=pairs-on`, `LEARN=none-on`, `LEARN=pairs-off
node learn.js` (about 6, 6 and 11 minutes) rebuild C286's final substrates into `state-*.json`; then `STATE=pairs-on`,
`STATE=none-on`, `STATE=pairs-off node rest.js` (about 1 to 2 minutes each). Deterministic. Design in hypothesis.md,
written before the code. Date: 2026-12-02. Frontier F-02. **Where it sits: exploratory.**

**The rebuild matched C286 exactly** (learned, balanced: 217 partner, 276 same-thing, 54 other routes, recall 27.7% /
0.3%; control: 2, 315, 174, 0.0% / 0.4%; lively: 16, 23, 511, 21.5% / 18.5%).

**One fix after the first run (disclosed):** the control's rest run stopped with an error at temperature 0.5 (frozen) on
a reporting line: a thing activated only once, so there was no "next activation" to print. A guard was added to that
line only, and the control was run again; being deterministic, its output matched the first run line for line up to the
error. Nothing else was changed.

**Accepted crutches:** C286's; the temperatures (0.2 to 0.6); 3,000 sweeps; "active" as 2 of a thing's 4 modules lit;
the 20-sweep co-activation window; the labels; the regulator at rest as during learning (target 0.03, speed 0.05).

## In short

**Left alone, the learned substrate woke itself and replayed what it had learned. With its cells still regulating, it
went quiet when the world stopped, its cells slowly made themselves easier to light, and then things began lighting by
themselves, one or a few at a time, wandering across most of the 64 things over 3,000 sweeps. When a thing lit, its usual
partner came on with it 70% to 84% of the time, against 3% to 5% for any other thing: the pairs it learned, replayed with
nothing prompting them. The control substrate (same rules, no pairings learned) woke and wandered in just the same way,
but with no pairs in what it replayed. So the waking and wandering came from the regulator, and the content came from
learning. With the cells' sensitivity frozen, the learned substrate stayed dark when cool and got stuck on a few things
when warm.**

| substrate, cells | temperatures | label | things ever active (of 64) | first activation (sweep) | partner co-active / each other thing | ratio |
|---|---|---|---|---|---|---|
| learned, regulating | 0.2 to 0.6 | circulating, all five | 35 to 49 | 670, 220, 90, 30, 30 | 70% to 84% / 3.3% to 5.2% | **15 to 22** |
| control, regulating | 0.2 to 0.6 | circulating, all five | 29 to 38 | 870, 740, 420, 360, 260 | 0% to 10% / 5% to 9% | 0 to 1.1 |
| learned, frozen | 0.2, 0.3 | dark | 0 | – | – | – |
| learned, frozen | 0.4 to 0.6 | latched, circulating, latched | 2 to 6 | 330, 40, 30 | (few events) | |
| control, frozen | 0.2 to 0.4 | dark; then latched | 0 to 2 | | | |
| learned, lively (no regulator) | 0.2 to 0.4 | dark | 0 | – | – | – |
| learned, lively (no regulator) | 0.5, 0.6 | circulating | 14, 13 | 520, 20 | 4% / 19%; 17% / 15% | 0.2, 1.2 |

- **Waking by itself.** With the world gone, the regulating substrates went quiet (cells on fell to near zero), and their
  offsets drifted down (learned: from about 3.7 to 2.7 at 0.2) until things started lighting: at sweep 670 at
  temperature 0.2, sooner when warmer. Offsets then rose again as activity returned: they rose and fell through the run
  (for example 3.4, 2.9, 3.0, 3.1, 2.9, 2.7, 2.8, 3.4, 4.0, 4.0 at 0.2), with activity coming and going in step.
- **Modest, wandering activity.** About 2 to 7 things active at once (a mean share of 3.4% to 3.9% of things active), with
  activations spread over 35 to 49 different things in the learned substrate and 29 to 38 in the control: no single
  thing dominated.
- **Pairs replayed.** In the learned substrate, a thing's partner was active within 20 sweeps of its activation 70% to 84%
  of the time, at every temperature, against 3% to 5% for each other thing: 15 to 22 times as likely. In the control the
  same reading was 0 to 1.1 times (no pairs to replay).
- **Pairs light together, not one after another.** The next thing to activate after a given one was its partner only 5%
  to 13% of the time (chance 2.5% to 2.8%): partners mostly came on together, within the same few readings, and what lit
  next was usually another pair. The world had no sequences, so none were learned; the wandering from pair to pair had no
  order beyond that.
- **Frozen sensitivity: dark or stuck.** With offsets fixed at their learned values, cool rest stayed dark (no resting
  cell can clear an offset of about +3.7), and warm rest settled on a handful of things (2 to 6) that stayed lit or
  traded among themselves.
- **The lively substrate (learned without the regulator): dark, then stuck in a crowd.** Nothing until temperature 0.5;
  then about 14% to 16% of things active at once, among only 13 or 14 things, with no pair structure (ratio 0.2 and 1.2).

## Reading it

**Why it wakes.** The regulator is what learning left running. When the world stops, cells fall below their target, so
each lowers its own threshold, a little each sweep, until the substrate's own noise is enough to light something. Then
lit cells rise above target and raise their thresholds again. The substrate breathes: quiet, waking, active, quieting.
Nobody switches it on; the regulator's search for its target does.

**Why it replays pairs.** When something wakes, it lights a whole thing (its four modules are wired to hold together),
and the routes learned between partners relay it to the partner. With offsets lowered during rest, a partner bundle can
carry. What lights is not random: it follows the structure learning built. The control wakes the same way, but its
routes link a thing only to itself and to scattered others, so nothing pairs up.

**Why frozen fails.** With thresholds held where learning left them, a quiet substrate can't wake (cool) and, once warm
enough to light, can't let go: whatever lights first stays, or a few things trade among themselves. The regulator is what
lets activity both start and stop, so the substrate moves on.

**The lively substrate.** Without the regulator during learning, routes linked almost everything (511 other routes), so
at rest, once warm enough, activity spread to a crowd and stayed there. There was nothing specific to replay.

## What it means (observations for the table)

- **A learned substrate left alone wakes itself and replays its learning**: things light by themselves and pull their
  learned partners with them (15 to 22 times as often as anything else), wandering across most of what was learned.
- **The regulator makes rest alive; learning gives it content**: the control woke and wandered alike, with no pairs.
- **Rest breathes**: thresholds fall in quiet and rise in activity, so activity comes and goes on a slow cycle.
- **Without the regulator at rest, a substrate is dark or stuck**; without it during learning, rest is a crowd.

## Noted, not pursued

Learning during rest (does replay strengthen learned routes, prune stray ones, or blur them: consolidation); a world with
sequences (would rest replay them in order?); what decides which pair wakes next; whether the slow cycle has a regular
period; longer rests; rest followed by recall (is recall better or worse after rest?).
