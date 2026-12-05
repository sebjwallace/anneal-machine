# C422 · Rhythm competition: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. Six runs (three arms × seeds 1, 2), 5,000 steps of pulses each, 1,000 cells of each kind.

## Readings

| arm | seed | share of own-firing by the fast kind (last 1,000 steps) | centre distance at end (start = 1) | mixing |
|---|---|---|---|---|
| fast vs slow, attend | 1 | 1.00 | 0.351 | 0.050 |
| fast vs slow, attend | 2 | 1.00 | 0.388 | 0.044 |
| equal, attend | 1 | 0.48 | 0.984 | 0.002 |
| equal, attend | 2 | 0.52 | 1.013 | 0.006 |
| fast vs slow, ignore | 1 | 1.00 | 0.986 | 0.003 |
| fast vs slow, ignore | 2 | 1.00 | 0.985 | 0.003 |

## Against the predictions
- **Fast vs slow, attend**: predicted at least 90% of own-firing by the fast kind and the centres closing by at least 30%. **Met**: 100% in both seeds (the slow kind stopped firing on its own within the first 1,000 steps: 54 and 56 own-firings in the first window, then none), and the centres closed to 0.35 and 0.39 of their start distance.
- **Equal**: predicted both kinds keep pacemakers (each at least 20%) and centres within 10%. **Met**: 48% and 52%; distance 0.98 and 1.01.
- **Ignore**: predicted the fast body still leads (at least 90%) and nothing moves (within 10%). **Met**: 100%; distance 0.99 in both.

## What it looks like (by eye, `sheet.png`, `strip-fast-slow-s1.png`, the video)
- **The fast beat takes over the slow body at once.** From the first few hundred steps, flat waves enter the blue body from the contact line and sweep across it; its own pacemaker never fires again (the slow cells are always reset before their timers run out).
- **The slow body is pulled in and flattens against the fast one, without mixing.** Attending blue cells crawl towards where each wave comes from (the contact line), so the whole blue body presses up against the orange one: two layers joined along a sharp, straight boundary (mixing stayed at 0.05). Measured by kind, the slow body's centre moved about 0.9 towards the fast one; the fast body was also pushed back by about 0.2. The pair ended as one joined body, fast half and slow half, travelling slowly in the direction of the fast half.
- **Equal rhythms: each body keeps its own beat and they stay apart.** The bodies' own pacemakers fire inside each, waves collide at the contact, nothing gains; the bodies wobble and grow ragged lobes (some small pieces broke off in seed 1).
- **Ignoring: the fast beat still takes over** (100% of own-firing), but with no crawl the two bodies stay two round discs, side by side.

## What this says
1. **The fastest rhythm rules every body it touches**, as in excitable media; the slower body loses its pacemaker immediately. This holds whether or not cells attend.
2. **With attending, a beat becomes a pull**: the body that has lost its beat follows the one that leads it. Two separate bodies became **one body with a leading half and a following half**, keeping their identities (no mixing) because cohesion is type-blind but nothing drives the kinds through each other.
3. Together with C421 (rhythm gathers a growing body round one centre) this gives a picture: **on the core mechanics, rhythm is an organiser of where bodies go and whom they follow, not of where they divide.**
