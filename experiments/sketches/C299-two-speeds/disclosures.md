# C299 · Disclosures

## Crutches carried in

As C298: the fixed hierarchy and fully wired 4 × 4 modules; self-balancing's running average rate (0.01), bound (±10) and initial
target (0.03); tiring at 0.05 / 0.9. No input, no learning.

## Crutches removed / added

None removed beyond C298's (each cell's own drifting target, in the drift arms). None added.

## Changed after the run (disclosed)

Nothing in the code or settings. One reading taken afterwards from the saved results: when each fixed-set-point run first had a
window above 0.01 after the settle (0.025: 4,400 sweeps; 0.05: 700; 0.1: 1,450), to understand the sealing at speed 0.025.

## A design weakness (found from the results)

**The settle (3,000 sweeps without drift) was not long enough for the slow regulator to wake the sheet.** So at speed 0.025, drift
began on a sheet that had never been active, and all three drifting runs sealed before any activity. Those three cells of the
map say "drift started in silence seals", not "a slow regulator can't survive drift". At speeds 0.05 and 0.1 the sheet also first
woke after drift had started (700 and 1,450 sweeps in), so every drifting run began with some silence under drift; this favours
sealing generally. I chose the settle length before the run from C298 (speed 0.05) without working it out for other speeds.

## Weak spots in the code

- **One seed** for a map with sharp edges (live / dead). The middle speed's survival at drift 0.001 (only 2 bursts, one long
  spell) could go either way with another seed.
- **The burst detector** (above 0.01 after a window below 0.002; ends at the next window below 0.002) is coarse: a burst can
  contain long dips, and the quick restarts (intervals 450 to 800) are counted as separate bursts. Periods and regularity depend
  on it.
- "Sealed" is read two ways (target below 0.001; never on in the last 5,000 sweeps); they mostly agree.
- Quarter correlation uses 50-sweep windows; on a dead sheet it is meaningless (near 0).
