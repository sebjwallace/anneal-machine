# C332 · A medium: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-76, after C331. **Where it sits: exploratory.**

## Question

C331: longer sticks knotted into fans, not membranes; real membranes form because water drives tails together and holds heads at a flat face. Add a medium: free particles of a fourth kind
(solvent) filling the space, liked by heads and avoided by tails. Do bilayers and closed vesicles appear?

## The model

C331's rigid sticks and force; plus **solvent**: single free particles (no turning), kind 3, filling the box. Table (mutual), C331's designed amphiphile plus the solvent's row:

| | head | middle | tail | solvent |
|---|---|---|---|---|
| head | −0.2 | 0 | −0.6 | **+0.5** |
| middle | 0 | m | 0.5 | **−0.4** |
| tail | −0.6 | 0.5 | 1 | **−0.8** |
| solvent | +0.5 | −0.4 | −0.8 | **+0.3** |

Solvent attracts itself mildly (a cohesive liquid), heads like it, middles and tails avoid it. **m**, the middles' attraction to each other, mapped: 0.5 (C331's design) and 0 (neutral middles: C331's
conjecture that it flattens fans).

Sticks of length 2, 3, 4 (300 stick particles: 150, 100, 75 sticks) plus **300 solvent particles**; wrapped box; settling as C330 (cap 3,000). Seeds 1 to 4. 24 runs.

## Arithmetic

- 600 particles at spacing about 0.04 to 0.065 fill a unit box: the solvent forms a continuous liquid round the sticks.
- A tail touching solvent costs (−0.8 pull is a push), touching tails gains (+1); a head touching solvent gains (+0.5). So the lowest-energy arrangement hides tails from solvent and shows heads to
  it: for sticks, a layer whose heads face solvent on both sides (a bilayer) or round a hollow core of solvent (a vesicle), or a micelle (heads out, tails in). For short sticks, micelles pack fine;
  for longer ones, micelles leave gaps at the centre or heads crowded outside, so strips and vesicles should win at length 3 and 4.
- Cost as C331, a little more for the solvent: about a minute.

## Readings

1. Steps to settle.
2. **Tails buried**: share of tails with no solvent particle within 0.05.
3. **Heads wet**: share of heads with a solvent particle within 0.05.
4. Neighbour alignment between touching sticks (as C331).
5. Pictures (solvent drawn faint). By eye: micelles with heads out, bilayer strips, vesicles (closed double rings with solvent inside).

## Predictions

- Tails buried and heads wet both above 70% in most runs (the medium sorts them).
- Length 2: micelles with heads outward (the reverse of C330's, which had the self-attracting ends inward and nothing outside).
- Length 3 and 4: bilayer strips or vesicles in at least 2 of 4 seeds for at least one m; more with m 0 than m 0.5.
- Settles in at least 18 of 24.
