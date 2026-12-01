# B-22 · Wiring cost and modules

Status: **parked**. Parked by: the owner's architectural direction (after C272), alongside C273.

## The question

If connections cost in proportion to their length, and cells (or their links) can rearrange to lower the cost, does the
substrate break into modules (areas), as one explanation for brain areas suggests?

## What's known

Nothing yet in this project. Related: C273's cells sorting by stickiness (regions from a preference to stay near your own
kind); B-21 (connection growth rules).

## A starting design (a sketch, not binding)

Cells with a fixed set of partners (for example, assigned at random, or from a world's co-occurrence), placed on a sheet;
cells swap places to shorten total link length; read whether groups of densely linked cells gather into compact areas,
and how sharp the borders are. Map the cost's weight and the temperature of the swaps.

## Builds on

C273's swapping machinery.

## Watch out for

Map, don't tune. Say what was given by hand (the partner lists especially).
