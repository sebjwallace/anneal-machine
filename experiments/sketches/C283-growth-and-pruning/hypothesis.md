# C283 · Growth and pruning: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C282; frontier F-03
(a balance for structure) and backlog B-29 (pruning as the counterforce), on C282's substrate.

**Where it sits: exploratory.** It gives the substrate two local rules for its routes and maps their rates. It doesn't
aim the substrate at C282's band; where the number of routes settles, if it settles, is the result, wherever it is.

## The question

C282 found that the number of routes between modules sets the regime: with each bundle present with chance p, p from
0.2 to 0.4 gave avalanches of every size, p near 1 gave all or nothing, p near 0 kept activity home. But p was set by
hand. **Can the substrate arrive at a number of routes by itself, from two local rules, one that adds routes and one
that removes them? Where does it settle, does it reach the same place from overgrown and from bare, and how much does
that place depend on the rules' rates?**

## The rules (local; nothing knows the whole)

The substrate is C282's: modules of 16 fully wired cells, and a slot for one bundle per module per level (2 to 5), each
either empty or holding a bundle of 6 links from one source module onto its own gate (needing 3). Activity comes in
**episodes**: the sheet is cleared, one module chosen at random is lit (held 3 sweeps), and the sheet runs until 3 sweeps
pass with no switch or 60 sweeps (the iteration limit). A module counts as lit in an episode if 12 or more of its 16
cells were on at once at some sweep.

- **Pruning: a bundle that's tried and fails withers.** After each episode, every bundle whose **source** module was lit
  but whose **receiving** module wasn't lit at any point in the episode is removed with chance **w**. A bundle whose source
  never lit isn't judged; one whose receiving module also lit is kept. (In plain terms: the sender spoke and the receiver
  never joined in. It's the familiar rule of a connection weakening when the sending side is active and the receiving side
  isn't.)
- **Growth: empty slots sprout.** After each episode, every empty slot gains a new bundle with chance **s**: a source
  module drawn as in C281 (inside the module's block at that level, outside its block one level down) and 6 of its cells.

One difference from C282, decided while writing the code (before any run): a bundle's 6 links are the same 6 source
cells for every cell of the receiving module (in C282 each cell drew its own 6), so a bundle sprouts and withers as one
thing. Relay should be little affected (a lit source module has all 16 cells on either way), but C282's band is a guide
here, not an exact reference.

Removal here deletes structure. The owner's "nothing breaks" view keeps bonds and lets them go cold instead; this
experiment deletes for simplicity, and says so (B-29 asked that it be stated).

## The arithmetic, done beforehand

Write a(p) for the share of modules lit in an episode and f(p) for the share of tried bundles that fail. Routes settle
where growth balances pruning: s × (1 − p) = w × p × a(p) × f(p). From C282 at temperature 0.2 (modules lit at the end,
a rough stand-in for a): a ≈ 0.21 at p = 1, 0.13 at 0.5, 0.07 at 0.4, 0.03 at 0.3, 0.01 at 0.2. f should be high when
routes are plentiful (rivalry holds most receivers off: activity reached about a fifth of what it could) and lower when
they're few.

- With w = 0.1 and s = 0.01: at p = 0.5, growth ≈ 0.005 against pruning ≈ 0.1 × 0.5 × 0.13 × f ≈ 0.005 if f ≈ 0.75, so
  routes should settle near 0.5. With s = 0.0025: near 0.4.
- **The key point:** a(p) falls steeply through C282's band, because below it a lit module rarely sets off others. So
  pruning should all but stop as routes approach the band from above (bundles are only judged when their source lights),
  while growth carries on. That makes the band's upper edge a natural floor for pruning: across a wide range of s the
  routes may settle just above or inside the band, moving much less than s does. If instead the settling point simply
  tracks s/w, the rules carry no balance of their own.

## Setup and map (chosen beforehand)

C282's substrate and rules (t 0.5, most open gate, rivalry within 4 at β 1), temperature 0.2. **w = 0.1** fixed; **s =
0.0025, 0.005, 0.01, 0.02, 0.04** (each double the last); **two starts**: overgrown (every slot full, p = 1) and bare
(every slot empty, p = 0). **600 episodes** per run. One wiring seed per run. 10 runs.

## Readings

Every 25 episodes: p (share of slots full), modules lit per episode, the share of tried bundles that failed. Over the
last 200 episodes: p's mean and range; avalanche sizes (cells on 3+ sweeps in a row, not the poked 16) in doubling bins,
judged by C281's broad-spread mark (6+ bins, no gap; the control is dark at 0.2, so the poke always matters). And the
settled p set beside C282's band (0.2 to 0.4).

## What counts as "something emerging" (set beforehand, in general terms)

The two starts arriving at the same p; p settling in or at the edge of C282's band across most of the s range while s
varies sixteenfold; broad spreads of avalanches in the settled state; or anything else organised, such as p swinging
rather than settling, or a pattern in which bundles survive (levels, distances).

## What was given by hand

C282's crutches; the episode protocol (clear, light one module, 60 sweeps); "lit" as 12 of 16; the pruning rule's
"never lit in the episode"; w; the steps of s; deletion rather than going cold; 600 episodes; one temperature.

## What might happen

My guess: from overgrown, routes are pruned quickly (most tried bundles fail under rivalry) and slow down as activity
thins; from bare, routes grow freely until episodes start igniting and pruning begins. I expect both starts to meet,
and the settled p to lie between about 0.35 and 0.6 across the s range, moving less than s does. Whether it lands inside
the band (p 0.4 or under) or just above it I'd put at even odds. The other possibility is that p simply follows s/w, in
which case the rules hold no balance, only a rate.
