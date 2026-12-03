# C315 Part 3 · The surroundings feed the edge

Written after Part 2 ran, before Part 3 ran. Date: 2026-12-02.

## Why

Part 2 drained the second chemical at the tissue's edge, calling it an inhibitor. It isn't one in this chemistry: in Schnakenberg's reaction the activator
grows by consuming it (u gains u²v, v loses u²v), so it is the activator's fuel (a substrate). Draining it starved the edge, and the tissue never grew (113
cells, the starting disc, in every seed). My error in Part 2's reasoning, disclosed.

## The one change

The surroundings **supply the fuel**: for each empty neighbour, the fuel's diffusion term counts the empty side as holding fuel at **1.8** (twice the uniform
steady state, 0.9), so the edge is fed from outside. The activator stays zero flux. Otherwise as Part 2 (loop, G 0.05, γ 1 and 2, to 3,000 cells or 400,000 steps).

## The arithmetic

Edge cells receive extra fuel, so the activator is favoured there: spots should form at the edge and stay at tips as tissue grows beneath them (each tip keeps
being fed); growth continues outward from them: **fingers**, splitting when a tip grows wide enough to host two spots (about 12 cells at γ 1): **branching**. Risk:
the whole rim lights up, giving a ring and uniform growth.
