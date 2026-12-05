# C402 · Disclosures

## Crutches carried in
C401's (settled tissues, touching neighbours within 1.5 spacing, excitable cells, random patch starts). **Added**: the tissue as a spring network (rest length = starting length, stiffness 0.5, a short push below 0.6 spacing, links form within 1.5 and break beyond 2.5), and learning on rest lengths (in step: towards 0.7; out of step: towards 1.3; rate 5% per firing; no forgetting). The genome's own forces are not used: without learning, the tissue simply holds still.

## Numerical fix (before the reported runs)
- The first run was unstable (cells flew apart). Time step cut from 0.2 to 0.05 and each cell's move per step capped at 0.05 spacing. Discarded run kept in `pilot/`.

## Places the code could be wrong
- "In step" counts a partner firing within one step either side; each in-step pair is updated from both ends (twice as fast as an out-of-step pair seen from one end).
- The shuffled control's delays (10 to 30 steps) can occasionally line up with a regular wave period and count as in step.
- Length readings use only links present at the start; links formed later are not in the medians.
- One seed per tissue and arm.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- Genome-made tissue, but the particle world's physics was replaced by springs (the owner flagged this); the learning rule is a hand-written layer outside the gene format and engine. Not compatible with the main line as it stands.
