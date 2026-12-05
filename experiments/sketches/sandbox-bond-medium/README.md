# Sandbox · bond medium (not a numbered experiment)

Date: 2026-12-04. The owner's idea, tried quick and dirty: no fields between cells, only personal space plus a fixed set of bonds per cell (to its 6 nearest cells, and in some scenarios to random distant cells), each pulling (until the two cells touch, no rest length, never breaking) or pushing (fading with distance), with strength from a type-pair table. About 300 cells; runs take seconds. Standalone code (not the engine), with the engine's integrator conventions.

## What happened (seed 1; `video-bond-medium.mp4`, not committed; `node sim.js <sort|coreshell|stripNear|stripFar> 1`, then `python3 video.py`)
- **Sorting** (same types pull 0.3, different types push 0.15): two clean blobs; same-type neighbour share 0.99. Self-organisation like the particle-world physics, from bonds alone.
- **Core and shell** (orange pulls orange 0.4, orange-blue 0.2, blue-blue 0.05): orange core, blue shell (mean distance from own centre 0.094 against 0.150), with some blue cells trapped inside: fixed partners limit how far sorting can go.
- **Strip, near bonds only, bent from outside** (C430 Part 2's load): bends into a clean U without tearing, no thresholds; the pulled arms thin out; after release it stays bent, relaxing a little. Pull-to-touch bonds resist being pulled apart but not bending or squashing, like chain mail.
- **Strip, near and distant bonds**: collapses into a ball straight away, before any load. A distant bond that pulls until the two cells touch pulls the whole strip together; distant bonds as stated cannot carry stress across a shape without crumpling it.

## Honest read
The idea holds up for self-organisation (sorting, core and shell) and gives a flexible material that bends without tearing, with no breaking thresholds. It fails as stated for distant bonds: to spread stress without collapsing, a distant bond has to remember a distance (a rest length) rather than pull until touching. Not tested: more seeds, timing, comparison side by side with the field version.

## Step 2: distant bonds that hold a length (`node sim.js <stripHoldNear|stripHoldAny|sortHold> <seed>`, `python3 video.py 2` → `video-bond-medium-step2.mp4`, not committed)
Near bonds still pull until touching; each cell's distant bonds (3 per cell in the strips, 4 in the sort) now remember the distance they were made at and hold it like a spring (strength 1.0 per unit strain, never breaking). Seeds 1 and 2 for the strips (same picture both seeds), seed 1 for the sort.
- **Holding bonds within 0.25**: the strip bends into a U without tearing, and the stress is spread: the pushed ends no longer stretch away into thin arms; the U is thicker and tighter. After release it stays bent (no visible spring back in 2,000 steps).
- **Holding bonds anywhere in the strip**: the strip becomes stiff, like a plate: the same push only dishes it into a shallow bowl, and after release it flattens partly back. The first clear springiness seen today.
- **Sorting with holding distant bonds**: sorting is **blocked**: the mix stays mixed (same-type share 0.77, against 0.99 without holding bonds). Bonds that hold length freeze whatever arrangement exists when they are made.

## Honest read after step 2
The medium gives a dial: near pull bonds only (flexible, chain mail), local holding bonds (bends with stress spread, no tearing), long-range holding bonds (stiff and springy). But holding bonds fight self-organisation, so the order matters: organise first with pull and push bonds, then make holding bonds (which is today's settling or setting again, now as a kind of bond). Not checked: why the locally held U doesn't spring back (weak springs and strong damping, or new geometry being an equilibrium), more seeds for the sort, or a side-by-side with the field physics.
