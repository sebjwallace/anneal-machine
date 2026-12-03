# C339 · Two-term relationships: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78, after C338. **Where it sits: exploratory.**

## Question

C338: a long push between the outer kind's particles spaced bodies evenly, but the bodies layered as stripes, because the outer kind couldn't both hold together and push other bodies away with one term. Give
each pair **two terms**, a short-range one and a long-range one, each with its own strength and range. With the outer kind pulling itself at short range and pushing itself at long range, do bodies become
**concentric cells at even spacing**?

## Design

C338's model and table (core 200, middle 300, outer 400; short-range layering pulls at range 0.06), with the force for each pair now: universal push inside 0.03, plus a short term (strength a_s, range 0.06) plus a
long term (strength a_l, range 0.2), each triangular from 0.03 to its range. Every pair has C338's short term and no long term, except **outer–outer**: short term **o** (range 0.06) and long term **−0.5** (range 0.2).

**Mapped**: o = 0 (C338's s −0.5: the control), 0.3, 0.6, 1. Seeds 1 to 4. 16 runs.

## Arithmetic

- At contact (about 0.045, the short term's peak), the outer–outer short pull o meets the long term's push, which there is small (the long triangle rises from 0 at 0.03 to its peak at 0.115: about −0.5 × 0.35 ≈ −0.18).
  So for o 0.3 and above, outer particles next to each other attract: they can form a continuous layer. At 0.1 to 0.2 apart, only the push acts: separate bodies' outer layers keep their distance.
- A shell round a body of about 30 particles has a radius of about 0.04 to 0.06; outer particles on opposite sides of their own body are within the long range and push each other, which favours a hollow ring (shell)
  over a solid clump: the shell should form.
- Cost as C338.

## Readings

As C338: bodies, size variation, spacing and its variation, share of bodies concentrically layered (core < middle < outer in mean distance from the centre). Pictures.

## Predictions

- o 0.6 and 1: at least half the bodies concentric in at least 3 of 4 seeds; spacing variation under 0.15.
- Layered share rises with o.
