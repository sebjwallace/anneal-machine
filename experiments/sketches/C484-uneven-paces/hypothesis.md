# C484 · Uneven paces: hypothesis

Date: 2026-12-06. Backlog B-132. The owner said start with the first of the three.

## Why
In C483, every pacemaker's drive saturated at 1, so all pacemakers beat at the same pace. Same-pace pacemakers don't overdrive each other; their waves meet in the middle. That is why units lived side by side even when waves never faded (spacing 0.31 either way).

Real tissue won't be so even. If units differ in pace, a faster pacemaker's waves should reach a slower one before it fires, resetting it every time (overdrive). The slow unit would stop beating on its own and its territory would be swallowed. Unless waves fade first: then a fast pacemaker can only overdrive cells within its waves' reach, and slow units further away are safe. If so, **fading waves are what protect slow units**, the real job of the wave's reach.

## The change from C483 (one)
- **Each cell carries a pace factor `f`**, which scales its drive's effect on gain: gain = 0.011 + 0.005·f·p.
- The 40 founders draw f from 1 ± s (uniform). Daughters inherit their parent's f, with ±1% noise.
- So **lineages carry their pace**: regions grown from a fast founder are fast.
- With s = 0.2, a fast pacemaker (f = 1.2) beats about every 142 steps and a slow one (f = 0.8) about every 174, roughly 20% apart.
- Everything else is C483's full arm: R = 0.3, waves fade after H relays, growth at the region's last wave end, 40 to 600 cells, 150,000 steps.
- Each cell also carries its founder's number, for lineage.

## Arms (two seeds each)
- **even, H 8:** s = 0, i.e. C483's full arm (a replicate with new seeds).
- **uneven, no fade:** s = 0.2, H unlimited.
- **uneven, H 8:** s = 0.2, H = 8.
- **uneven, H 4:** s = 0.2, H = 4.

## Measures
- Holding pacemakers at the end (pacemakers in 8 of the last 10 windows), cells per pacemaker, spacing.
- **Pace of the pacemakers:** the f of each holding pacemaker, against the spread of f over all cells. If fast ones swallow slow ones, pacemakers will all be from the top of the range.
- **Lineage:** the share of the final body descended from the fastest third of founders. Under takeover, fast lineages should dominate the body, because they grow it.
- Pictures (coloured by territory, and by pace) and a video.

## Expectations
- **Even:** as C483. 6 or 7 units, spacing about 0.3.
- **Uneven, no fade:** fewer units, perhaps 1 to 3, all fast. Fast lineages grow most of the body.
- **Uneven, H 8:** more units survive, including slower ones. Pacemakers' f spread nearly as wide as the cells'.
- **Uneven, H 4:** waves reach about 4 cells, less than the hold-off reach. Units survive at any pace, but waves may not reach the hold-off's edge, leaving silent gaps between territories.
- **Risk:** the hold-off may already protect slow units, because a fast pacemaker holds down the drive of cells within R, whatever their pace. That might leave fading little to do. If so, no-fade and H 8 will look alike, which would itself be the answer.
