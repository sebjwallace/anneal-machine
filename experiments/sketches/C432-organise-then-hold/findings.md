# C432 · Organise, then hold: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. The bond medium (personal space; pull bonds that pull until touching; holding bonds that keep a remembered distance), 300 cells, a core-and-shell table; distant bonds pull throughout (**never hold**), hold from the start (**start**), or pull until step 1,500 and then hold (**after**). Squeeze from both sides for 800 steps, release for 1,500. Seeds 1, 2, 3. Each run takes a few seconds.

## Readings

| arm | seed | shell over core (before squeeze → end; random ≈ 1.0) | aspect: before → squeezed → released | squeezed by | kept |
|---|---|---|---|---|---|
| never hold | 1 | 1.120 → 1.133 | 0.969 → 1.228 → 0.980 | 0.259 | 0.043 |
| never hold | 2 | 1.073 → 1.071 | 1.000 → 1.239 → 1.016 | 0.239 | 0.069 |
| never hold | 3 | 1.088 → 1.096 | 1.044 → 1.336 → 1.063 | 0.292 | 0.066 |
| hold from the start | 1 | 1.013 → 1.013 | 1.028 → 1.304 → 1.033 | 0.276 | 0.018 |
| hold from the start | 2 | 1.016 → 1.016 | 0.995 → 1.238 → 1.002 | 0.243 | 0.029 |
| hold from the start | 3 | 1.012 → 1.012 | 1.054 → 1.331 → 1.058 | 0.277 | 0.015 |
| hold after | 1 | 1.105 → 1.105 | 0.980 → 1.107 → 0.986 | **0.127** | 0.049 |
| hold after | 2 | 1.062 → 1.062 | 1.003 → 1.127 → 1.008 | **0.124** | 0.038 |
| hold after | 3 | 1.075 → 1.076 | 1.036 → 1.183 → 1.040 | **0.147** | 0.028 |

## Against the predictions
- **never hold**: organises (above 1.2): **not met** (1.07 to 1.12). Keeps the squeezed shape (kept at least 0.7): **not met**, the opposite: it springs back (kept 0.04 to 0.07).
- **hold from the start**: does not organise (at most 1.1): **met** (1.01). Springs back: **met** (0.02 to 0.03).
- **hold after**: organises like never hold: **partly** (1.06 to 1.11, the same as never hold, but not above 1.2). Springs back: **met** (0.03 to 0.05). Keeps its organisation through the squeeze: **met** (unchanged to the third decimal).

## What it looks like (`video-organise-then-hold-s1.mp4`, `still-squeezed.png`, `still-released.png`)
- **Never hold and hold after** contract into a tight round body in the first few hundred steps; blue cells gather loosely at the rim with orange patches inside, a weak core and shell, not a clean one. Squeezed, they flatten; released, they round up again.
- **Hold from the start** stays a large, loose body: the holding bonds keep the cells at the spacing they started with, so the body never contracts, and the types stay mixed.
- **Hold after** squeezes about half as much as the others under the same push (0.12 to 0.15 against 0.24 to 0.29): the holding bonds made it stiffer without undoing its organisation.

## What this says
1. **The bond medium is a real liquid; the field tissue was not.** Pull bonds that pull until touching act like surface tension: a squeezed body rounds back up (kept below 0.07 in every arm). The field tissue (C429) kept whatever shape it was given. So this medium already has what C429 found missing: it flows back, it does not jam.
2. **Fixed partners limit organisation.** Each cell keeps the 6 near partners it started with, so cells cannot swap neighbours, and sorting stops short (core and shell at about 1.1). A full sort would need partners to change over time.
3. **Organise first, then hold, works as an order**: the held body keeps the organisation it reached and is twice as stiff, and still springs back. Holding from the start freezes the starting mess and keeps the body from contracting.
