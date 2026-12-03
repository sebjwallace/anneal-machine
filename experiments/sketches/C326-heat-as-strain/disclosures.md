# C326 · Disclosures

## Model

C325 with heat as smoothed strain (sum of the sizes of the pair forces on a particle). Cool 0.3 and hot H (1.5 or 3) from the arithmetic in hypothesis.md, not tuned. Everything else as C325.

## A picture fault (also in C325), fixed

The frames packed each particle's kind and heat into one number as kind + 4 × heat fraction, which can't be unpacked: warm particles were drawn in the wrong kind's colour. Fixed to kind +
0.99 × heat fraction in both C325 and C326; both were re-run (deterministic: every printed number identical to the first runs, checked) and their pictures redrawn. A second, cosmetic
slip in C326's render script (a line lost while adapting it) was fixed at the same time.

## Weak spots

- "Young deaths" counts deaths under 300 steps old; with burn-out needing age 100 plus 150 hot steps, the window is narrow.
- Self-limiting is read from growth in the last 500 steps; a collapse also shows zero growth.
- Three seeds; the one clean self-limiting body is a single seed.
