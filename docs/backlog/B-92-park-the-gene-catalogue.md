# B-92 · Technical: park the gene catalogue folder (thread: organic form)

Kind: **technical**. Status: **open, parked**. Raised by: the owner (3 December 2026).

The `gene-catalogue/` folder (B-91) is parked so it does not distract from the continuous-development line (C368 on). Its compositions froze a body and ran genes inside its regions; C368 showed one continuous run composes far better. Decide later whether to:
- delete the folder, or
- rework it for continuous development: a gene entry would need a **strength** against the level above as well as a scale (C368), and compositions would run in one population, not frozen levels.

What is worth keeping either way: the deterministic engine, the property/quality split (properties measured, qualities judged by eye), `scaleGene`, and the lesson that a refactor check must rerun the engine, not rescore saved runs.
- **C413 (4 December 2026)**: engine gained an opt-in `noSettle` flag; a gene with a proposed `signal` section was expressed through the engine's `external` hook. Experiments C401 to C412 carry notes on their fit with the main line.
- **C417 (4 December 2026)**: the engine's `external` hook now also receives the state array `u` (a layer can drive the blend section).
- **C429 (4 December 2026)**: engine gained an optional `bonds` section (per-pair bonds to specific partners: stiffness, breakStrain, formRate, formWithin, maxPerCell), agreed with the owner as a new category; genes without it are unchanged (identical positions on a test gene).
- **C430 (4 December 2026)**: the `external` hook also receives the bond map (read only, for recording); genes without bonds unchanged.
- **C435 (4 December 2026)**: the bond section renamed `fibers` (the owner's word; `bonds` still read), with an optional `density[a][b]` (share of touching pairs of two kinds allowed a fiber); earlier genes unchanged (checked).
- **C436 (4 December 2026)**: fibers gain an optional `stiffnessBy[a][b]`; earlier genes unchanged (checked).
- **C443 (5 December 2026)**: fibers gain an optional `layout = { count, spread, reach }` (fibers laid out at the start, a share reaching beyond the nearest cells; no cell above `count`); earlier genes unchanged (checked).
- **C444 (5 December 2026)**: `fibers.layout` gains optional `axis` and `window` (far fibers only within the window of an axis); earlier genes unchanged (checked).
- **C446 (5 December 2026)**: `fibers.layout` gains optional `axisBy[kind]` (grain by kind); earlier genes unchanged (checked).
- **C447 (5 December 2026)**: fibers gain optional `restScale` (set point as a share of formation distance); earlier genes unchanged (checked).
- **C451 (5 December 2026)**: fibers gain optional `stiffnessByAxis = { axis, window, along, across }` (stiffness by direction at formation); earlier genes unchanged (checked).
- **C452 (5 December 2026)**: fibers gain optional `gradient = { of: stiffness | restScale | axis, from, to }` (linear along x); earlier genes unchanged (checked).
- **C454 (5 December 2026)**: optional `forceGrain = { axis, along, across }`: field force (not personal space) scaled by direction; no longer from one energy (disclosed); earlier genes unchanged (checked).
- **C455 (5 December 2026)**: optional `layout.eligibleOnly` (partners only among cells density allows); the local-fiber loop stops at the end of the partner list; earlier genes unchanged (checked).
- **C457 (5 December 2026)**: optional `fibers.weaken = { at, width }` (strength falls with worst stretch so far; stretch only; no recovery); strength passed to opts.external and returned; earlier genes unchanged (checked).
- **C458 (5 December 2026)**: optional `fibers.restScaleBy[a][b]` (set point share by kind pair); earlier genes unchanged (checked).
- **C464 (5 December 2026)**: optional `stateScaled: true` (field force scaled by the pair's mean state u); earlier genes unchanged (checked).
