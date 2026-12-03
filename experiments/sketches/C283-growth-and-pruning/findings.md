# C283 · Growth and pruning: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 11 tests); then `START=over node run.js` and
`START=bare node run.js` (about 14 minutes each, side by side). Deterministic. Design in hypothesis.md, written before the
run code, including the rules, the map of growth rates, the arithmetic and what would count as "something emerging"; one
difference from C282 (a bundle's 6 links shared by its whole receiving module) noted there before any run. Date:
2026-12-02. Frontier F-03, backlog B-29. **Where it sits: exploratory. Nothing was changed after the run, and no checks
were added.**

**Accepted crutches:** C282's substrate and rules; the episode protocol (clear, light one random module, up to 60 sweeps);
"lit" as 12 of 16 cells; the pruning rule (source lit, receiver never lit in the episode: withers with chance 0.1); the
growth rule (empty slots sprout with chance s); deletion rather than going cold; the five rates of s; 600 episodes; one
temperature (0.2); one wiring seed per run.

## In short

**The two local rules found a balance. From an overgrown start and from a bare one, the number of routes went to the same
place at every growth rate, and held there with little wobble. That place moved much less than the growth rate did:
sixteen times the growth moved the settled share of routes from about 0.5 to about 0.8. At the two slowest growth rates
the settled substrate gave avalanches of every size (the broad-spread mark met); at faster growth it drifted into
all-or-nothing territory. It settled just above C282's band, at its upper edge, not inside it.**

- **The same place from both sides.** Settled share of routes (mean of the last 200 episodes), overgrown against bare:
  0.503 and 0.468 at s = 0.0025; 0.547 and 0.542 at 0.005; 0.599 and 0.602 at 0.01; 0.700 and 0.691 at 0.02; 0.787 and
  0.791 at 0.04. Each held within about ±0.03 once settled (after about 100 to 450 episodes, slowest from bare at the slowest
  growth).
- **A compressed response to the rate.** As s went up sixteenfold, the settled share went from about 0.49 to 0.79. A
  balance that only reflected the rates would have moved far more (growth would simply win). What held it back is the
  pruning rule's dependence on activity: the more routes, the more bundles were tried, and the more of them failed
  (failed share of tried bundles 0.36 to 0.38 at the slowest rate, 0.57 at the fastest).
- **Every size at the slow rates.** Over the last 200 episodes, sizes spread across 7 to 8 doubling bins with no gaps at
  s = 0.0025 and 0.005, in both starts: the broad-spread mark set beforehand was met. They were weighted towards large
  avalanches (88 to 128 of 200 episodes in the 512 to 1,023 bin), with fizzles at 13% to 18% and everything between.
  From s = 0.01 the spread had gaps and leaned to all or nothing (at 0.04, 142 to 157 of 200 in the 1,024+ bin).
- **Neighbours' routes pruned first.** At the slowest rate, level-2 bundles (from a module inside the same 8 × 8 region,
  often next door) were the sparsest (0.39 in both starts, against 0.44 to 0.57 for levels 3 to 5). Rivalry blocks relay
  into a module beside a lit one, so those bundles fail when tried and wither. At faster growth the levels evened out.

| s | settled share, overgrown / bare | modules lit per episode | failed share of tried bundles | sizes broad? |
|---|---|---|---|---|
| 0.0025 | 0.503 / 0.468 | 23.0 / 22.5 | 0.38 / 0.36 | yes / yes |
| 0.005 | 0.547 / 0.542 | 30.6 / 30.3 | 0.43 / 0.41 | yes / yes |
| 0.01 | 0.599 / 0.602 | 38.8 / 41.3 | 0.45 / 0.45 | no / no |
| 0.02 | 0.700 / 0.691 | 45.0 / 46.6 | 0.53 / 0.53 | no / no |
| 0.04 | 0.787 / 0.791 | 50.0 / 50.8 | 0.57 / 0.57 | no / no |

## Reading it

**Why it balances.** A bundle is only judged when its source module lights. When routes are plentiful, most episodes
light many modules, many bundles are tried, and rivalry makes many of them fail (the receiver held off by a lit
neighbour, or the relay redundant): pruning is strong. As routes thin, fewer modules light, fewer bundles are tried, and
pruning eases off while growth carries on. The substrate's own activity sets how hard it prunes, so the number of routes
has somewhere to settle, and it finds it from either side. It's the structural counterpart of self-balancing: there,
each cell's activity tunes its own sensitivity; here, the activity running through a route decides whether the route
stays.

**Why it lands at the band's upper edge and not inside.** Pruning needs bundles to be tried, and inside the band most
pokes light only a few modules, so almost nothing is judged. Growth never stops. So the balance can't sit deep in the
band: it sits where activity is still plentiful enough to prune at the rate growth adds. At the slowest growth that was
right at the band's edge, where the substrate still gives avalanches of every size; faster growth pushed it up into
all-or-nothing. In the hypothesis's terms, the band's upper edge acted as a floor for pruning.

**What it didn't show.** It didn't find the band whatever the rates: the settled point still follows the growth rate,
just much less than proportionally. Slower growth would presumably settle closer to the band; that wasn't mapped. And
the sizes in the settled state lean heavily to large avalanches; "every size" here means no gaps, not an even spread.

## What it means (observations for the table)

- **Two local rules (routes sprout at random; a route whose sender lit and whose receiver didn't withers) give the number
  of routes a balance**: the same from overgrown and from bare, steady once reached.
- **The balance is set by activity, so it moves far less than the rates**: sixteen times the growth, about 1.6 times the
  routes.
- **It settles at the upper edge of the every-size band**, where activity is still enough to prune; at slow growth the
  settled substrate gives avalanches of every size.
- **Routes between neighbours are pruned first**, because rivalry makes them fail when tried.

## Noted, not pursued

Slower growth (s 0.001 and below) and different pruning chances, to see whether the settled point enters the band;
pruning as going cold rather than deleting (the owner's "nothing breaks"); learning that grows routes where modules are
used together (not at random), and whether the settled routes then carry what goes together (gap G-01); a world driving
the episodes instead of random pokes; memories laid on a substrate that has settled this way.
