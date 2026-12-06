# C466 · Pulses change type: hypothesis

Date: 2026-12-05.

## The question
The owner: start with one class; let the waves change cells' types; the new types change the forces and so the form, which changes the waves, a loop in which things gradually unfold. Earlier pulse work (C401 to C428) drew patterns into cells with waves and froze them, but the changed cells never fed back into how waves travelled or how the body was shaped. C464 and C465 showed that a grip that flickers with every beat averages out, so here a cell's type follows a **slow** memory of the waves.

## The mechanism
- **Charge** as C463: gains 0.01 per step, drains 0.002 x charge per touching cell, fires at 1 (resets, rests 40 steps), kicks touching cells. The shape picks the pacemakers.
- **A slow tally**: each cell counts how many of its touching cells fire, averaged over about 3,000 steps, as firing neighbours per 1,000 steps.
- **Type change**: a type-0 cell whose tally rises above 26 becomes type 1; a type-1 cell whose tally falls below 22 goes back to type 0 (a gap between the two, so cells don't flicker). Changes start only after the first 3,000 steps of charge (so the tally has filled).
- **What type 1 does** (the loop): it **sticks to its own kind more** (0.4 between type-1 cells, 0.15 to type 0, against 0.25 for type 0), and/or it **relays waves weakly** (its kick 0.1 instead of 0.3), acting as insulation.

The engine reads each cell's kind every step, so a cell that changes type changes its forces from the next step (fits the main line: a cell's kind as a state the expression engine reads; changed by the hook here).

## Choosing the thresholds (a pilot, `pilot/`)
With no type changes, the tally is about 27 firing neighbours per 1,000 steps for cells inside the body (every wave reaches them through about 6 neighbours) and about 18 to 23 at the rim and the strip's edges (fewer neighbours). An earlier pilot counted only whether a cell was hit at all, which was nearly the same everywhere (13 to 19 with no pattern), so the tally counts firing neighbours. The thresholds 26 (up) and 22 (down) sit between the inside and the rim: the inside should change first.

## The arms
A disc of 300 and a strip of 6 x 44, one class at the start, 300 steps to settle, then 12,000 steps; two seeds.
- **no change**: thresholds out of reach (reference).
- **both**: type 1 sticks more and relays weakly.
- **relay only**: type 1 relays weakly; forces as type 0.
- **forces only**: type 1 sticks more; relays as type 0.

## Expectations (written before running)
- **forces only**: the inside turns type 1 and stays type 1 (waves still reach it through 6 neighbours): a tight core in a looser rim (disc); in the strip, a tight middle band with looser edges. A one-way change; the loop doesn't do much because the type doesn't change the waves.
- **relay only**: the inside turns type 1; with weak relay, waves fail to cross it; inside cells stop being fired, their tally falls, and they turn back; waves return; they turn again. An **oscillation** of the core between types, slow (thousands of steps). Or a ring: the outer part of the inside keeps getting hit from the rim and stays type 1, insulating the centre, which then goes back to type 0: a **ring** of type 1.
- **both**: the ring or oscillation of relay-only, and the type-1 cells pulling together, moving the rim: the pattern and the shape change together. The best chance for something that keeps unfolding rather than settling.

## Measures
Type-1 count and patches over time, type changes up and down per 500 steps, where type 1 sits (its distance from the centre over type 0's), size, shape, pieces, pacemakers, tally spread. Video coloured by type, brightness by charge.
