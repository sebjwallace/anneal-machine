# B-23 · Kinds and sorting: follow-ups

Status: **parked**. Parked by: C273.

## The question

From C273's architectural first step: what further structure appears when kinds and sorting are taken further? Several
threads: the reach-1 checkerboard formed patches shifted against each other with seams between them (regions differing
in arrangement, not kind); more than two kinds; signalling and sorting running together (does sorting feed back on which
kind a cell becomes?); connections sorting while cells can also move; and, later, activity on two interleaved networks
(do assemblies stay within one?).

## What's known

C273: kinds formed only in a band (reach 1 with a steep response gave salt-and-pepper in patches; reach 2 with the
steepest gave a regular fine maze; farther or gentler, uniform). Moving cells sorted into regions, furthest at light
stickiness, frozen at strong. Fixed cells sorted their connections up to 95% like to like while each kind stayed one
spanning network: two networks threaded through the same space.

## A starting design (a sketch, not binding)

Pick one thread at a time. For the seams: measure checkerboard phase per cell and map the patches and seams over reach,
steepness and noise. For running together: alternate signalling and swapping steps. For more kinds: a signalling rule
with three or more levels.

## Builds on

Copy `run.js`, `make-viewer.js` and `lab/random.js` from C273.

## Watch out for

Map, don't tune. Keep "architecture" to the agreed meaning (regions that differ in kind); say where a pattern differs only
in place or arrangement.
