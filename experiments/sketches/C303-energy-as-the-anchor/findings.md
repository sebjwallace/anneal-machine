# C303 · Energy as the anchor: findings

Run: `node lab/test-gated.js` (9 tests) first; then Part 1 `ARM=target-r8|e-low-r8|e-mid-r8|e-high-r8|e-mid-r16 node run.js`, and
Part 2 `EXCITE=15 ARM=e-low-r8|e-mid-r8|e-high-r8|e-mid-r16 node run.js` (about 2 to 2.5 minutes each). Deterministic. Design in
hypothesis.md (Part 1) and hypothesis-part2.md (written after Part 1, before Part 2 ran). Date: 2026-12-02. Backlog B-54. **Where it
sits: exploratory. Part 1 failed by design (every energy arm dark); Part 2 changed one thing, the excitability scale, disclosed.**

## In short

**With an energy budget in place of a target, the level of activity came from the supply: 0.009, 0.032 and 0.111 at low, middle and
high supply, close to proportional (each tripling of supply about tripled activity), with no target anywhere. The middle supply landed on
the old target, 0.03, by coincidence of the numbers. Wiring settled under the budget at the middle supply (3,400 to 3,600 links over the
last 25,000 sweeps) where C302's fixed target kept growing (16,089 and rising), and the amount of wiring followed the supply (1,796,
3,626, 8,415). Bundling held (gate purity 0.87 to 0.99), but the budget kept gates small: few reached 3 links from one module (21, 81,
378 working bundles against 2,047 with the target). And the look changed: sparse short segments at low and middle supply; at high supply,
**patches**, dense lattice-like territories beside sparse ones. The fair test showed something consistent but not the band: a single
nudge spread in every trial, to a footprint whose size was nearly the same each time (narrow, two doubling bins at most) and grew with
activity and reach; it never died out and never took the sheet.**

Part 2 (energy arms) and the fixed-target reference:

| arm | activity (last 5,000) | mean energy / offset | links (at 25k, 40k, 50k) | purity / working bundles | source modules per module: mean, largest | tracts, both ways | damage: mean, median, largest (cells) |
|---|---|---|---|---|---|---|---|
| fixed target, reach 8 (C302 reproduced) | 0.030 | – / 0.45 | 8,299, 13,015, **16,089** | 0.87 / **2,047** | 2.5, 6 | 464, 446 | 202, 187, 314 |
| energy, low supply 0.0005, reach 8 | **0.009** | 0.58 / −1.22 | 1,250, 1,569, 1,796 | **0.99** / 21 | 1.2, 4 | 123, 108 | 133, 133, 201 |
| energy, middle 0.0015, reach 8 | **0.032** | 0.54 / −0.62 | 3,291, 3,589, **3,626** | 0.97 / 81 | 2.6, 8 | 196, 166 | 440, 436, 555 |
| energy, high 0.0045, reach 8 | **0.111** | 0.49 / 0.15 | 6,568, 8,863, 8,415 | 0.87 / 378 | 4.7, 10 | 450, 388 | 551, 544, 655 |
| energy, middle 0.0015, reach 16 | 0.031 | 0.54 / −0.62 | 3,390, 3,445, 3,596 | 0.94 / 22 | 5.1, 11 | 175, 120 | 655, 650, 766 |

Gates by number of links (0 to 6) at the middle supply, reach 8: 5,302 / 2,273 / 511 / 94 / 11 / 1 / 0 (fixed target: 2,187 / 1,735 /
1,437 / 1,127 / 797 / 543 / 366). Damage sizes occupied 1 to 2 doubling bins in every arm; none died out (0 trials of 64 with no damage);
the band's mark (6 or more bins) was met nowhere.

Part 1 (offset 10 × (0.5 − energy)): every energy arm stayed dark for 50,000 sweeps: no links, activity 0, energy full. The fixed-target
arm reproduced C302's reach-8 run exactly (16,089 links, purity 0.87, 2,047 working bundles).

- **Supply sets the level.** Activity ≈ 20 to 25 × supply in all three. I predicted 7.5 × supply (cells hovering near E = 0.85); they sat
  lower (mean energy 0.49 to 0.58), spending more of the time with partial energy, so the factor was larger. The proportionality held.
- **Wiring settles and follows supply.** Upkeep is paid from the same supply as firing, so heavily wired cells hold less energy and grow
  less. At the middle supply the link count changed by under 10% over the last 25,000 sweeps; at high supply it peaked and dipped (8,863,
  8,415); at low it was still creeping up.
- **Pure but small gates.** Most gates held 0 or 1 link; links that survived came from one module (purity 0.97 to 0.99 at low and middle
  supply), but few gates reached the 3 needed to open by themselves. The budget favours a few clean links over many.
- **Territories at high supply.** At reach 8 and high supply, the picture shows regions of dense, grid-like wiring (modules linked to all
  four neighbours) next to regions of sparse links: the wiring is no longer uniform in density across the sheet.
- **Damage spread everywhere, narrowly.** From the running state, switching one module on spread differences to a few hundred cells in
  every trial, the size nearly the same trial to trial; larger with more activity (133 to 551 at reach 8) and longer reach (655).

## Reading it

**Why Part 1 was dark.** With offset 10 × (0.5 − E), a full cell's offset was −5, just short of where a silent module can ignite (about
−5.3 to −5.5): single cells fired now and then, never enough to light their module, so energy stayed full and nothing grew. A
miscalculation on my part; Part 2 set a full cell's offset at −7.5 (a silent module's gate margin), so a rested module is ready to fire.

**The anchor.** A cell spends energy firing and keeping links, and refills at a rate set by supply; as energy falls it becomes harder to
light. The level of activity is then wherever spending meets supply, and nobody chose it. This is the first time in the project that the
substrate's activity level has come out of something physical rather than a number we picked. It also removes C299's absorbing silence:
a silent cell refills and becomes excitable; there is no way for it to become content with silence.

**Why the budget changes form.** Upkeep makes every link a cost, so wiring is only what the supply can carry. Firing and wiring compete
for the same energy, and links that aren't used enough to justify themselves are pruned by use as before. The result is sparser,
cleaner wiring that settles. At high supply, where there's energy to spare, wiring grew densely where activity was, and the territories
suggest that busy regions wire themselves up and wiring keeps them busy: a local loop of form and function. (A reading from the picture,
not measured.)

**What the damage test says.** On every grown wiring here, a small nudge neither died out nor took over the sheet; it spread to a bounded
footprint, much the same each time. That is neither the ordered regime nor the chaotic one as C282 saw them, but it isn't the band either:
the band would show nudges of every size, some dying at once, some spreading far. With the same random numbers in both runs, a nudge also
spreads through the noise itself (a cell's chance of firing differs slightly, so the same random number can tip it differently), and
through local inhibition; the test can't separate those channels from relay along wiring. So I read it as: these substrates are sensitive
everywhere, to a bounded extent set by activity and reach.

## What it means (observations for the table)

- **An energy budget anchors activity with no target**: the level follows supply, nearly in proportion.
- **A budget makes grown wiring settle**, at an amount set by supply, and keeps it sparse and pure.
- **Spare energy lets wiring form territories**: dense, grid-like regions beside sparse ones.
- **Damage spreading on these substrates is bounded and narrow**: never dying, never flooding, not the band; the test is confounded by noise
  and inhibition channels.
- **Excitability must reach the ignition point at full energy**, or a budgeted substrate stays dark forever (Part 1).

## Noted, not pursued

A damage test that separates relay from noise (perturbing without shared random numbers, or with temperature off for the test); upkeep
and supply mapped together; territories measured (density by region, how they form); energy shared between neighbours (a common supply);
energy with a world; longer runs at low supply; more seeds.
