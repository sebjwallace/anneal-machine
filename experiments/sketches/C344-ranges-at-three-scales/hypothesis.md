# C344 · Ranges at three scales: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.**

## Question

The longest range so far is 0.2 (a fifth of the world). In C342 it reached just past the nearest unit and set the spacing: an even lattice of small units, flat, with no larger form. The owner: can the variety of
ranges give higher-order global structure mixed with local structure? The physics guess: alternate signs at widening ranges. Short pull builds units (bonds, 0.1), medium push spaces them (0.2), and a
**weak long pull (0.2 to 0.45)** should draw units into groups of units, while the medium push stops the groups collapsing.

## Design

C342's best world (capacity 2, push −0.2 over 0.03 to 0.2, N 400, 4 kinds, tables −1 to 1 plus 0.3, bonds on contact 0.05, broken beyond 0.1) plus a third term for **every pair**: a triangular pull of strength
Q in a band from 0.2 to 0.45 (zero at both ends, peak at 0.325), so it does not overlap the medium push. 0.45 stays under half the box so wrap-around does not confuse direction. All pairs computed (no grid).

Arms: Q = 0 (C342's control), 0.02, 0.05, 0.1. Seeds 1 to 4. 16 runs, cap 3,000 steps.

## Arithmetic

- Each particle feels the medium push from about 50 particles (area π · 0.2² × 400) and the long pull from about 200 (annulus between 0.2 and 0.45). Summed over many, the long pull is a mean field: a region
  with more particles than average pulls others towards it. Units at the edge of a dense region are pulled in until their medium push balances it, so units should pack into patches with empty gaps between.
- Balance: a unit at the edge of a patch feels the push from neighbours within 0.2 at up to 0.2 per particle against the long pull of at most Q per particle from four times as many. Q 0.02 (×4 = 0.08) should
  hardly group; Q 0.05 (0.2) roughly balances; Q 0.1 (0.4) may overwhelm the push and merge everything into one patch.

## Readings

1. **Empty space**: share of 5 × 5 grid cells (0.2 wide) with no particle. The lattice: near 0. Grouping: high.
2. **Groups of units**: centres of bonded components of at least 4; single-link groups with link distance 0.2; count of groups, and the share of units in the largest group.
3. Units still intact: largest bonded component, mean unit size (as C342); close neighbours per particle.
4. Settling; pictures with bonds.

## Predictions

- Q 0: empty share at most 0.1 in all seeds (C342's lattice).
- Q 0.05: empty share at least 0.3 and 2 to 6 groups of units in at least 2 of 4 seeds, with units intact (largest bonded component under 40).
- Q 0.1: one group holding more than 80 % of units in at least 2 of 4 seeds (collapse).
