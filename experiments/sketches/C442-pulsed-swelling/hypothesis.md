# C442 · Pulsed swelling: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner: let pulses orchestrate expansion and contraction. **Where it sits: exploratory, on the main line** (pulses, the engine's state and blend sections, fibers). One run each (deterministic), seconds per run.

## Design
- **Swelling through the engine**: blue's push on other blue cells now lives in the gene's **blend** section (between two cells weighted by both cells' state u), so a blue cell swells only while its state is up. Orange's state stays 0. Orange still pulls together (as C439 to C441).
- **Pulses** (through the hook, as C401 to C428): a pacemaker fires every `period` steps; waves pass between cells within 0.06; a cell rests 10 steps after firing. When a wave passes a **blue** cell, its state jumps to 1 and falls back to 0 over 40 steps (it swells, then relaxes).
- **Arms** (4,000 steps):
  - **strip, steady**: C439's 3 : 3 strip (44 columns), push ×4 (1.0), blue's state held at 1 (as C439: the comparison).
  - **strip, pulsed**: the same strip, pacemaker = the left end's cells, every 120 steps.
  - **strip, pulsed fast**: every 60 steps.
  - **ring, pulsed**: C437's swelling core in an orange ring (push 1.0), pacemaker = the centre cells, every 200 steps.

## Readings
- Strip: total turn every 50 steps (does it bend and unbend with each wave?); the strip's centre (does it move along: crawling?).
- Ring: blue spread every 50 steps (does the core swell and shrink with each beat?).

## Expectations (loose)
- **strip, pulsed**: a bend travels along the strip with each wave (each stretch of blue swells as the wave passes), so the strip ripples; the total bend is less than steady (blue is only swollen part of the time); maybe the strip creeps along.
- **ring, pulsed**: the core swells and relaxes with each beat: a beating sac.
