# C345 · Layered ranges with personal space: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.**

## Question

C344: a long pull gathered units into one body, never several, and crushed the units (it bypassed capacity's bonds). The owner: drop the bonds and keep it simple, plain particles; give every particle a
**short, strong personal-space push** (his fix from his own experiment a year ago: blobs never clumped, and the gap is configurable), and see what **layered bands of pull and push at widening ranges** make.
His worry: personal space made his particles jiggle.

## Design

Plain particles, no bonds. N 400, 4 kinds, wrapped unit box, all pairs, C319's motion (friction half-life 0.04, dt 0.02, force scale 10, scale 0.1). Every pair feels, by distance d:

- **personal space**: a linear push inside RS 0.035, from strength −S at contact to 0 at RS (S 5, five times the strongest pull);
- **band 1, short pull** 0.035 to 0.1: triangular, strength from the kind table (−1 to 1 plus 0.3, C342's tables by seed);
- **band 2, medium push** 0.1 to 0.2: −0.2 for every pair;
- **band 3, long pull** 0.2 to 0.32: +0.05 for every pair;
- **band 4, far push** 0.32 to 0.45: −F for every pair.

Bands do not overlap; each is triangular (zero at both ends). Arms: **1 tier** (personal space + band 1), **2 tiers** (+ band 2), **3 tiers** (+ band 3), **4 tiers** with F 0.03 and F 0.06, and a
**control**: 4 tiers (F 0.03) with C342's weak core (S 1 inside 0.03) instead of personal space. 6 arms × seeds 1 to 4 = 24 runs, cap 3,000 steps.

## Jiggle

Personal space is a spring: stiffness S × scale × force / RS ≈ 140 per unit distance; per step dt² × 140 ≈ 0.06, well under 1, so one step never overshoots, and friction removes about 30 % of velocity each
step (heavily damped). Expected: no lasting jiggle. Reading: final mean speed over the last 50 steps against the peak, and settling.

## Arithmetic

- Counts reached: band 2 about 38 particles (annulus 0.1 to 0.2 × 400), band 3 about 78, band 4 about 126. Long pull total ≈ 78 × 0.05 × ½ ≈ 2; far push ≈ 126 × F × ½ ≈ 1.9 at F 0.03 and 3.8 at F 0.06,
  so F 0.03 roughly balances the long pull (a few bodies) and F 0.06 may scatter bodies back towards an even spread.
- Units: with personal space at 0.035, at most about 6 touching neighbours (hexagonal packing); units should be small, packed but not stacked.

## Readings

1. **Units**: single-link clusters at 0.05; count, mean size, largest. **Close neighbours** within 0.045 per particle (stacking: above 6).
2. **Empty share**: 5 × 5 cells with no particle.
3. **Bodies**: an 8 × 8 grid (cells 0.125); connected groups (side neighbours, wrapped) of occupied cells of at least 3 cells. A lattice fills nearly every cell (one group); one body is one group with empty
   space; several bodies are several groups.
4. **Jiggle**: final speed / peak speed; settled.

## Predictions

- Personal space arms: close neighbours at most 6 in every run; the control above that in at least 3 of 4 seeds.
- 2 tiers: empty share at most 0.1 (a spread of units).
- 3 tiers: one body (1 group) with empty share at least 0.3 in at least 3 of 4 seeds.
- 4 tiers, F 0.03: 2 to 6 bodies in at least 2 of 4 seeds.
- Jiggle: every personal-space arm settles in at least 3 of 4 runs, final speed under 2 % of peak.

## Part 2 (written after Part 1's results, before Part 2 was run)

Part 1: personal space kept units open (close neighbours 5 to 13 against 13 to 17 for the control) and every personal-space run but one settled; but tiers 2, 3 and 4 gave the same even spread of about 23
units, with no body. The long pull (0.05 over 0.2 to 0.32) was too weak: my arithmetic compared it with C344's pull, whose band was twice as wide (0.2 to 0.45) and reached about 2.5 × as many particles. In an
even spread, units pull each other equally from all sides; gathering needs the pull to beat the medium push between neighbouring units. Fault in the design, not the code.

Part 2 maps the long pull's strength, everything else unchanged: Q 0.1 and 0.2; for each, 3 tiers (no far push), and 4 tiers with far push F = Q / 2 and F = Q. 6 arms × 4 seeds.

Predictions:
- Q 0.2, 3 tiers: one body (1 group, empty share at least 0.3) in at least 3 of 4 seeds.
- Q 0.2, 4 tiers, F = Q / 2: 2 to 6 bodies in at least 2 of 4 seeds.
- F = Q: far push undoes the gathering (empty share under 0.1) in at least 3 of 4 seeds.
- Personal space keeps close neighbours under 14 in every run (Part 1's range), even when bodies form.
