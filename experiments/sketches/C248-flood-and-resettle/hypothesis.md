# C248 · Flood and resettle: design and what might happen

Written before any code was run. Date: 2026-12-01. A quick exploration, the owner's idea after C247. His hunch, held
loosely ("not really aiming for it to be true"): cue a memory, let it complete and sustain itself; raise the density
(loosen the cap) so it floods; lower the density again; it may settle somewhere other than where it was before.

## Design

C247's sheet and local cap (this folder's own copies of the lab code and the sheet): 100 memories of 48 cells, gates
within radius r opening at t = 0.5, temperature 0.25, cap of k free cells per 8 × 8 tile keeping the most open gates.
Unlike C246 and C247, **nothing stays held**: the cue is let go, and everything after that is the substrate's own.

Phases, in sweeps:

1. **Cue** (20): the corner third of one memory held, at the baseline cap k.
2. **Sustain** (30): the cue let go, baseline cap. Read state A at the end.
3. **Flood** (20): the cap removed (C245's uncapped sheet).
4. **Resettle** (40): the baseline cap again. Read state B at the end.

**Control:** the same 110 sweeps with the baseline cap throughout (no flood phase), read at the same moments.

Settings: local memories at r = 4 (uncapped, floods) and r = 6 (floods a little), and r = 8 (doesn't flood); baseline
caps k = 4, 8 and 16 per tile. 30 trials each, the same trials for the flood run and its control.

Readings: in state A and state B, the share of the cued memory's cells on, the number of free cells on, and **which
memory holds the most of its cells on** (the cued one, another, or none); how much B overlaps A (shared cells on, over
cells on in either); and how often B is led by a different memory than A.

## What might happen (written down so surprises can be seen)

- If the memory sustains itself after the cue goes, the flood should spread from it into its neighbours. Tightening
  afterwards keeps the cells with the most open gates (C247: tightening prunes towards what is most strongly held). With
  no held cue, that may be the original memory, a neighbour that ended up more fully on in the flood, or a patchwork.
- The control matters: things may drift without any flood.
