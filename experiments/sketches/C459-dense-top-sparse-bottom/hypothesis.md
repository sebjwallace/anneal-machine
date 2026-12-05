# C459 · Dense top, sparse bottom: hypothesis

Date: 2026-12-05.

## The question
C458 found that spacing out the contracting top layer weakens it: the expanding bottom stretches it and the strip curls less. The owner asked for the reverse: a dense contracting top over a sparse expanding bottom. If what matters is how much each layer can push or pull, a weak expanding layer against a strong contracting one should change the balance the other way.

## The set-up
C458's plain strip and settings (orange attraction reaching 0.1; blue push reaching 0.1; fibers to the 6 nearest cells, laid out at the start, set point = formation length, never breaking), 12,000 steps, deterministic so one run each. The top keeps 44 cells per row at the normal spacing; the bottom is spaced out 1.5x (29 per row) or 2x (22 per row), the same length at the start; its fibers hold that spacing. The reference is C458's equal strip (rerun here; it should match: -392 degrees).

At 2x the bottom cells sit 0.074 apart, still inside the blue push's reach (0.1), so they still push each other, though more weakly than at the normal spacing (the push fades with distance).

## Expectations (written before running)
Two ways to think about it, and they disagree:
- **By strength of each layer** (C458's lesson): a sparse bottom pushes less, so the dense top wins more of the contest. The bottom gets squeezed shorter; the orange knots form as before. If the curl comes from the mismatch between a shrinking top and a growing bottom, less growth below means **less curl**.
- **By resistance**: the sparse bottom is also softer (fewer fibers per length), so it resists the top's pull less, and the top can shorten more; that would mean **more curl**.

My expectation: the first wins. The curl drops (less than -392) because what rolls the strip is the mismatch, and the bottom is what lengthens. The bottom layer ends shorter than the reference's (under 2.22), and at 2x it may be pulled into folds or gathered under the orange knots rather than lengthening.

## Measures
As C458: total turn, folds, each layer's length at the start and end; video.
