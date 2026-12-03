# C284 · The world prunes: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 11 tests); then `ARM=pairs node run.js` and
`ARM=none node run.js` (about 11 minutes each, side by side; each runs both starts). Deterministic. Design in
hypothesis.md, written before the run code, including the world, the control, the chance baseline and the main risk.
Date: 2026-12-02. Gap G-01, frontier F-03. **Where it sits: in between. Nothing was changed after the run, and no checks
were added.**

**Accepted crutches:** C283's substrate and rules (s 0.005, w 0.1, temperature 0.2); the world (64 things of 4 scattered
modules covering the sheet; 32 usual pairs shown 80% of the time); showing by holding 8 modules 3 sweeps; 1,200 episodes;
one world; recall by holding one thing 30 sweeps.

## In short

**The world's pairings left no mark. Routes between usual partners were no more common than chance in the pairs arm
(0.7 and 1.5 times chance, from the two starts) than in the control with no pairings (1.4 and 1.1 times), and holding one
thing lit its partner about as often as it lit anything else, in both arms. The risk named beforehand is what happened:
showing two things set off relay that lit about 43 of the 256 modules in every episode, so most routes were answered by
the activity they carried, not by the world. On top of that, random sprouting offered partner routes so rarely that
pruning had almost nothing to select.**

- **No enrichment.** Partner routes at the end: 5 and 12 in the pairs arm (overgrown, bare), against 7.2 and 8.0 expected
  by chance; 12 and 9 in the control, against 8.6 and 8.4. Routes within a thing: 1.1 to 1.5 times chance in both arms.
  Everything else: 0.99 to 1.00 times chance.
- **No recall.** Holding one thing for 30 sweeps lit 13.7% and 15.2% of its partner's modules in the pairs arm, against
  13.4% and 12.7% of every other thing's; in the control, 12.9% and 7.8% against 11.8% and 11.3%.
- **Relay everywhere.** With 8 modules shown, 42.6 to 43.8 modules lit per episode (last 100) in every run: about 35
  lit by relay. The share of slots full settled at about 0.45 in every run (both arms, both starts, within 300 episodes),
  close to C283's balance at this growth rate; failed share of tried bundles 0.39 to 0.43.

| arm | start | partner routes (chance) | same-thing routes (chance) | recall: partner / others | modules lit per episode |
|---|---|---|---|---|---|
| pairs | overgrown | 5 (7.2) ×0.7 | 5 (4.4) ×1.1 | 13.7% / 13.4% | 42.7 |
| pairs | bare | 12 (8.0) ×1.5 | 8 (5.5) ×1.5 | 15.2% / 12.7% | 42.6 |
| none | overgrown | 12 (8.6) ×1.4 | 6 (5.2) ×1.2 | 12.9% / 11.8% | 43.8 |
| none | bare | 9 (8.4) ×1.1 | 7 (5.4) ×1.3 | 7.8% / 11.3% | 43.1 |

## Reading it

**Two reasons, both structural, neither about the world.**

**Relay answers its own routes.** The pruning rule keeps a route when its receiver lights after its sender does. A route
that relays activity lights its own receiver, so it keeps itself. At the balance C283's rules settle into, each episode's
8 shown modules set off about 35 more by relay, and every route along those cascades was answered by its own doing.
Whether the world paired its two ends didn't enter into it. The world's signal (the 8 modules it actually showed) was a
small share of what the rule saw.

**Random sprouting rarely offers the right routes.** Pruning can only choose among routes that exist. A new bundle picks
its source at random among 3 to 192 candidates, so of about 470 bundles at the balance, only about 8 would link partners
by chance. Each slot turned over a few times in 1,200 episodes. Even a perfect pruning rule could only have kept the
handful of partner routes it was offered; the counts were too small for the world's pairings to show even if pruning had
favoured them.

**What it means for the conjecture.** C283's corollaries conjectured that pruning driven by a world would keep the routes
the world uses. On this substrate, at this balance, it doesn't: the rule keeps routes that carry activity, and at the
balance most activity is relay. The conjecture may still hold where relay is rare (inside C282's band, where a lit module
seldom sets off others) and where growth offers routes near those already in use rather than at random.

## What it means (observations for the table)

- **Use-driven pruning keeps routes that carry activity, not routes the world pairs**, when relay is common: a route that
  relays answers itself.
- **At C283's balance, relay dominates**: 8 shown modules light about 43.
- **Selection needs proposals**: random sprouting offered partner routes so rarely (about 8 of 470 by chance) that no
  pruning rule could have shown the pairings at this scale.
- **The balance itself was robust**: about 0.45 of slots full in every run, whatever the world did.

## Noted, not pursued

Learning inside the band (slower growth, or growth that slows as activity rises, so relay is rare and the world's own
activity dominates what pruning sees; backlog B-40); growth that offers routes between modules that were lit together in
the same episode, rather than at random (backlog B-41); a pruning rule that only counts what the world lit, which would
need a way for a route to tell world-driven activity from relayed activity (not obviously local).
