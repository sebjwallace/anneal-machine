# C253 · A background rhythm: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner: brains have slow waves that
raise and lower how easily cells fire across whole regions, and one well-known idea is that several memories held at
once each fire at their own point in the wave. The owner hopes, without engineering it in, to come across memories on
concurrently at different phases. Here a background rhythm is added as a plain ingredient, the same for every cell, and
we watch where several memories sit in it. Nothing assigns memories to phases.

## The change

A **bias** added to every free cell's drive, the same everywhere, rising and falling as a sine wave:
bias = A × sin(2π × sweep / P). Added to this folder's own copy of the gated substrate (`lab/gated.js`, tested: a bias of
0 changes nothing).

## Setup

This folder's own copies of the lab code and the sheet. 100 local memories of 48 cells, gates within r = 8 (t 0.5),
temperature 0.25, no cap. Four memories cued at once, each with its corner third held throughout. Two choices of which
four:

- **apart**: four memories whose patches share no cells (no direct coupling: C250's unlinked case);
- **neighbours**: one memory and its three nearest (sharing cells: C251, where they mostly locked in step).

Varied: rhythm amplitude A = 0 (no rhythm), 1, 2 and 4; period P = 20 and 60 sweeps; tiring 0 or 0.25 (recovery ×0.95).
1,000 sweeps, read after 200; 8 trials per setting.

## Readings

For each cued memory, from the share of its free cells on at each sweep, against the rhythm's phase:

- **locking**: how strongly its activity follows the rhythm (0: not at all, 1: on only at one point of the cycle);
- **preferred phase**: where in the cycle it tends to be on.

Then, among the memories that lock (locking 0.3 or more): **how far apart their preferred phases are** (the average
gap between pairs, as a share of a cycle: 0 all at the same point, 0.5 opposite), and the share of pairs more than a
tenth of a cycle apart. Also each memory's share on, and how many are on at once (a quarter or more of its free cells).
The 0.3 and the tenth are set here, before running.

## What might happen (written down so surprises can be seen)

- With no tiring, a rhythm might simply switch all four memories on and off together at the peak: locked, at one phase.
- With tiring, a memory that came on early in a cycle may be tired by the peak, so memories with different histories
  could settle at different points. Or they may all fall to one phase.
- Neighbours may lock to each other as well as to the rhythm; memories apart have only the rhythm in common.
