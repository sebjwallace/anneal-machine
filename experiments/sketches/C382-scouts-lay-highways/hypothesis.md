# C382 · Scouts lay the highways: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-96, B-98, B-102. **Where it sits: exploratory.**

## Question

The owner's idea: wiring in two phases. First, each unit sends out **scouts**: short-lived explorers that search the ground (never entering other units) for the best route to the target, and leave a trace of the best route found. Then the **real connections**, possibly hundreds, do not search: they follow the trace. Biology does this with pioneer axons (later fibres follow the first), and ant colonies with trails. Does it give straighter, more accurate, more bundled wiring, for less total searching?

## Design

On C381's frozen composite tissues, the long-range task only (each inner-layer unit to the unit opposite it), with C381's highway rules (closed units, per-source signals through the ground, log steering, home push, iteration limit 600 per tip).
- **No scouts** (control): each unit sends **20 connections**, each finding its own way by the highway rules (leaving inwards, spread evenly over −40° to +40°).
- **Scouts**: phase 1, each unit sends **12 scouts** by the same rules but more exploratory (noise ±40° instead of ±10°, launch spread over −90° to +90°). Of the scouts that reach a layer unit, the one with the **shortest path** lays its trace: every cell within 1.5 sp of its path gets a value equal to how far along the path it lies (0 at home, 1 at the target), so the trace rises towards the target. Phase 2: 20 connections steer by the trace's rise where they are on it (cells within 2.5 sp carrying trace), and by the C381 signal where they are not.
- Two tissues: 4 runs.

## Readings

- For the connections (phase 2, or the control's 20): share landing on a layer unit, median angle error, median path length (sp), median steps to arrive, outer-edge share.
- **On-trace share**: share of connection path points within 1.5 sp of their unit's trace (scouts arm).
- **Search cost**: total steps taken by all tips (scouts plus connections) against the control's.
- **Bundling**: median distance between paths of connections from the same unit (sampled points), smaller is tighter.

## Predictions

- Scouts arm: connections' median path at least 20% shorter than control's; at least as accurate (on a layer unit, angle error).
- At least 80% of connection path points on the trace.
- Total search cost (scouts + connections) lower than the control's, because connections arrive in fewer steps.
- Connections from the same unit far tighter together (bundling distance at most half the control's).
- Risk named by the owner's own logic: all connections share one route, so if the best scout found a poor route, every connection inherits it.
