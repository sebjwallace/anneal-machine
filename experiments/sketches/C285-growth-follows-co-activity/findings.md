# C285 · Growth that follows co-activity: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 11 tests); then `ARM=pairs node run.js` and
`ARM=none node run.js` (about 7 and 8 minutes, side by side; each runs both growth rates). Deterministic. Design in
hypothesis.md, written before the run code, including the rule change, the bare start (and why), the arithmetic and the
risk. Date: 2026-12-02. Backlog B-41 with B-40's quieter start; gap G-01. **Where it sits: in between. Nothing was
changed after the run, and no checks were added.**

**Accepted crutches:** C284's (the world, showing by holding, pruning chance 0.1, temperature 0.2, 1,200 episodes, one
world, recall by holding one thing 30 sweeps); growth's random choice among co-lit candidates; the two growth rates; the
bare start.

## In short

**For the first time in the project, a substrate learned what goes together. With growth that only links modules lit in
the same episode, and slow growth (s = 0.02), routes between usual partners ended up 20 times as common as in the control
world with no pairings (102 against 5), and holding one thing lit 48% of its partner's modules against 3.6% of any other
thing's (control: 5.5% against 3.9%). At faster growth (s = 0.1) relay returned, as C284's risk predicted, and blurred
the signal: partner routes about 4 times the control and recall 29% against 17%. Even at slow growth, relay was still
rising when the run ended, so the clean result may be a stage on the way rather than a settled state.**

| s | arm | slots full | modules lit per episode (first → last 100) | partner routes (chance) | same-thing routes (chance) | other routes (chance) | recall: partner / others |
|---|---|---|---|---|---|---|---|
| 0.02 | pairs | 0.32 | 8.0 → 19.9 | **102** (8.4) ×12.1 | 89 (6.1) ×14.6 | 135 (312) ×0.43 | **48.0% / 3.6%** |
| 0.02 | none | 0.28 | 8.4 → 25.2 | 5 (4.8) ×1.0 | 48 (5.2) ×9.2 | 232 (275) ×0.84 | 5.5% / 3.9% |
| 0.1 | pairs | 0.53 | 8.5 → 50.8 | 19 (9.6) ×2.0 | 24 (6.7) ×3.6 | 496 (523) ×0.95 | 29.3% / 17.3% |
| 0.1 | none | 0.50 | 10.5 → 52.0 | 5 (8.8) ×0.6 | 21 (6.6) ×3.2 | 488 (499) ×0.98 | 18.0% / 18.0% |

- **Slow growth: partners learned.** 102 partner routes against 5 in the control; recall of the partner in 55 of 64
  things. Routes within a thing (always shown together) were enriched in both arms (89 and 48). Routes to unrelated
  things were below chance in the pairs arm (×0.43): growth rarely proposed them and pruning removed them.
- **Relay creeping back.** At s = 0.02, modules lit per episode rose steadily from 8 (only the shown ones) to 20 (pairs)
  and 25 (control) by the end, with the share of slots full still climbing (0.32 and 0.28). Failed share of tried bundles
  was low (0.08 and 0.17): most routes were being answered.
- **Fast growth: relay returns and blurs.** At s = 0.1, slots filled to about 0.5 within 500 episodes and modules lit per
  episode reached about 51, C284's level. Partner routes were swamped (19, against 496 others), and recall in the pairs
  arm (29% against 17%) was weaker, though still above the control's flat 18% / 18%.

## Reading it

**Why it works when it does.** Growth now proposes only routes between modules that lit together, and from a bare start
what lights is what the world showed. So the routes proposed are the world's: within a thing, between partners, and
(in the 20% of random episodes) between unrelated things. Pruning then removes routes whose receivers don't light when
their senders do: the random pairings, which don't recur, fail when their sender is shown with its real partner. Partner
routes recur and are answered. Growth proposes, pruning confirms: forming and pruning as two halves of one loop.

**Why it fades.** Every route that grows adds relay: showing a thing now also lights its partner, and the partner's routes
light whatever they reach. Growth links whatever lit, including what relay lit, so relay grows routes that make more
relay. At slow growth this is a creep; at fast growth it runs away within a few hundred episodes, back to the lively
balance of C283 and C284, where routes are kept because they carry activity. The world's signal is strongest while the
substrate is still quiet.

**What this says about the two explanations from C284.** Both were right. Random growth offered too few useful routes
(fixed here: partner routes went from about 8 to 102), and relay swamps what pruning sees (still true once relay
returns). Learning happened in the window where the substrate was quiet enough for the world's activity to dominate.

## What it means (observations for the table)

- **Growth that follows co-activity plus use-driven pruning learns co-occurrence**: from a quiet start at slow growth,
  routes between things that go together were 20 times the control's, and one thing recalled its partner (48% against
  3.6%). The project's first co-occurrence learning (gap G-01).
- **Relay is the enemy of this learning**: routes grown add relay, relay grows more routes, and at fast growth the
  substrate returns to the lively balance where the world's signal is lost.
- **The learning window is the quiet side of the band**: the result was clean while the substrate was quiet and blurred
  as it came alive.

## Noted, not pursued

Longer runs at slow growth, to see whether relay keeps creeping up and the learning fades, or whether pruning holds it;
something that keeps the substrate quiet while it learns (growth that slows as activity rises; self-balancing of the
cells, C275; a modulating signal marking what the world showed, B-13); slower growth still; going cold instead of
deleting; a world with more structure (chains of things that follow one another, rather than pairs).
