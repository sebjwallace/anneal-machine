# C210 · Phases with energy: findings

Run: `node run.js <gutenberg folder> <book> 600 3000`. Deterministic. The owner asked to test it (2026-11-30): C209's
phases and assemblies-from-assemblies, with checkpoint 02's one currency added: after each phase, and after the derived
assemblies join, the learnt ledger is read as cheaply as possible with the solid assemblies, and every one that does not
pay for itself melts away, whatever its size. Disclosed: a piece's price comes from how much of that reading it explains
(C191/C204's pricing), the one place anything like a count enters. Date: 2026-11-30.

## Results (unseen last tenth)

| | *Buster* words whole · cuts at a gap | *Alice* words whole · cuts at a gap |
|---|---|---|
| C209 phase 6, no energy | 18% · 34% | 16% · 33% |
| C210 phase 1 (largest 2) | 16% · 33% | 14% · 32% |
| C210 phase 3 (4) | 23% · 37% | 19% · 35% |
| C210 phase 6 (7) | 27% · 40% | 23% · 37% |
| C210 with derived assemblies | **28% · 42%** | **24% · 38%** |
| C204 (all places of each cue, both edges) | 44% · 59% | 37% · 57% |

What pays at the end: *Buster* 243 assemblies, 58 words, 32 runs, 153 fragments; *Alice* 264: 63, 27, 174.

## What it showed

**The one currency helps, and steadily more with each phase.** With energy, the reading improves phase by phase, from
16% to 27% of words whole (*Buster*), against C209's flat 12 to 18%. Many fragments that formed now melt because they
explain too little to pay for themselves (C209 ended with 324 solid assemblies, C210 with 170 that pay).

**Assemblies from assemblies now earn a place.** Of the derived assemblies that were contiguous, 93 (*Buster*) and 109
(*Alice*) pay. Among them are words and names rebuilt from pieces that the first phases left apart: `buster`, `bear`,
`little`, `just`, `there`, `have`, `were`, `want`, `most`, `itwas`, `queen`, `very`, `what`, `when`, `well`, `tell`. A
level built from assemblies, kept by the same currency, adds to the level below.

**Still well below C204.** The random seeds compare a few hundred places per phase; C204 compared every place each cue
occurs, and proposed every both-edged stretch from that. Self-organisation from random seeds sees much less of the page
than a cue does.

## What this means

Adding the currency to the self-settling dynamic did what it did for C204: it picks the grain. With it, both of the
owner's ideas improve the reading: growing in phases (each phase better than the last) and assemblies from assemblies
(they join and pay). What separates this from C204 now is reach: how much of the page each comparison sees.

## Cautions

- As C209, plus: the currency's pricing is C204's, unchanged.
- Holey assemblies take no part in the currency (they cannot be read); they stay, and may fill and join later phases.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
