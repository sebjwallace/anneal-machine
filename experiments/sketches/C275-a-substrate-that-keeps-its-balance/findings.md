# C275 · A substrate that keeps its balance: findings

Run: `TARGET=off node run.js` (about 2 minutes), `TARGET=0.05`, `TARGET=0.1`, `TARGET=0.2` (about 4 to 5 minutes each);
then `node make-viewer.js`; `node lab/test-gated.js` first (eight tests, one new for the per-cell offset). Deterministic.
Design in hypothesis.md, written before any code was run, including the map, the wipe and flood, what would count as
"something emerging" and the viewer's recordings. Date: 2026-12-01. Backlog frontier F-01. **Nothing in the runs was
changed after them.**

**Disclosed after the runs:** one look at saved recordings (`node diag-trace.js`, `out-diag-trace.txt`): cells on every
100 sweeps through the four recorded runs, to see what happened at weak rivalry with self-balancing on. It reads saved
recordings only and changes no result. The viewer is published: https://claude.ai/artifact/2pZnSQoHJWEusgCJspDFKU

**This folder's lab change:** each cell has an offset subtracted from its drive (`gated.js`, marked C275), tested
(`test-gated.js`). Nothing else in the lab changed.

**Accepted crutches:** C271's sheet and settings; the regulation's form (a running average at rate 0.01; offset moved by
speed × (average − target)); its targets and speeds (mapped); the ±10 bound (never reached); the 20% random start at full
rivalry; one wipe and one flood; 2 sheets per setting.

## In short

**Self-balancing widened the working range from a sliver to most of the map. With each cell only nudging its own
sensitivity towards a modest level of activity, the sheet held steady spots from rivalry 0.2 to 0.45 at every target and
speed tried (without it, only at 0.2 and 0.25), and came back to the same balance after being wiped dark and after being
flooded. It failed at the weak end: with too little rivalry to make cells differ, they regulated in unison, and the whole
sheet dropped from flood to darkness together.**

- **Without self-balancing (the control):** flood at rivalry 0.05 to 0.15, steady spots at 0.2 (16% on) and 0.25 (5 to
  6%), darkness from 0.3 up. A wipe left every setting dark for good; a flood brought back only what was there.
- **With self-balancing, from rivalry 0.2 to 0.45 (six of the nine steps), every target and speed:** the sheet settled
  near the target share (target 0.05: 3 to 7% on; 0.1: 8 to 17%; 0.2: 19 to 23%), steady (spread of 0 to 4% of the sheet
  over the settled window), in spots (10 to 90 patches of about 8 to 30 cells), and came back after the wipe and after the
  flood to within a few points of where it was (target 0.2, speed 0.01, rivalry 0.35: 23% settled, 21 to 22% after the
  wipe, 21% after the flood). Rivalry 0.15 worked at some settings (target 0.1, speed 0.05: 3 to 5%, recovering) but not
  all.
- **The target set how much, not whether.** A higher target gave more spots (rivalry 0.35: about 25 at target 0.05,
  about 60 at 0.1, about 80 at 0.2) and a larger share on. But the range where it worked (0.2 to 0.45) was the same at
  every target and both speeds: the regulator didn't need tuning to work, only to set the level.
- **The weak end failed.** At rivalry 0.05 and 0.1, every self-balancing setting ended dark or swinging (target 0.2, speed
  0.05: 63 to 66% on average with swings of about half the sheet; target 0.1: dark). The trace shows why (diagnostic,
  rivalry 0.1, target 0.1, speed 0.01): fully lit until about sweep 400, then all 4,096 cells off at once, and dark through
  sweep 2,500 apart from the flood, which collapsed again within 100 sweeps. Every cell, equally busy, raised its
  threshold in step; with almost no rivalry to make neighbours differ, nothing broke the symmetry.
- **Recovery from darkness was slow but sure.** At rivalry 0.35 with self-balancing (diagnostic), the sheet went from 23
  cells on at sweep 100 to about 690 by sweep 1,300, climbing steadily as quiet cells made themselves easier to light; after
  the wipe it was back to about 480 within 300 sweeps.
- **Cells became modestly different.** The spread of offsets at sweep 1,500 was 0.3 to 0.4 (speed 0.01) and about 1.0
  (speed 0.05), with up to 15 to 18% of cells more than one above or below the middle at the faster speed. In the viewer's
  sensitivity map, the harder-to-light cells form blotches about the size of a spot, as if the spots left a trace of
  themselves in the cells' sensitivity. That wasn't measured.

## Results (2 sheets; cells on as a share of the sheet, per sheet)

**Self-balancing off**

| rivalry | settled | after wipe | after flood | patches |
|---|---|---|---|---|
| 0.05 to 0.15 | 99 to 100% | 0% | 100% | one flood |
| **0.2** | 16%, 16% | 0% | 15%, 17% | 33 of 21 |
| **0.25** | 5%, 6% | 0% | 12%, 11% | 20 of 11 |
| 0.3 to 0.45 | 0% | 0% | 0 to 4% | – |

**Self-balancing on** (settled · after wipe · after flood, per sheet; speed 0.01 / 0.05)

| rivalry | target 0.05 | target 0.1 | target 0.2 |
|---|---|---|---|
| 0.05 | dark / dark | dark / dark | dark, 23% after flood / swinging (66%, 63%) |
| 0.1 | dark / dark | dark / dark (after wipe 89%, 50%) | dark / swinging (9%, 18%) |
| 0.15 | dark / 8%, 10% · 14%, 6% · 0% | 2%, 0% · 60%, 42% · 0% / 3%, 5% · 11%, 15% · 7%, 8% | 54%, 66% (unsteady) / 22%, 21% · 16%, 12% · 40%, 35% |
| 0.2 | 0%, 1% · 4%, 1% · 6% / 6% · 7%, 5% · 2%, 1% | 12%, 8% · 17%, 23% · 6%, 5% / 8% · 10%, 8% · 14%, 15% | 21%, 22% · 36%, 32% · 13%, 17% / 20% · 18% · 24%, 21% |
| 0.25 | 3%, 2% · 6%, 3% · 9% / 5% · 7%, 4% · 4% | 10% · 9%, 8% · 13%, 14% / 9%, 10% · 10%, 12% · 12%, 9% | 20%, 19% · 28%, 29% · 21%, 20% / 21%, 20% · 20% · 21%, 20% |
| 0.3 | 5%, 4% · 12%, 10% · 10% / 6%, 7% · 6% · 4%, 5% | 16%, 15% · 10% · 15%, 14% / 9%, 10% · 11%, 12% · 10%, 11% | 21% · 23%, 22% · 22%, 21% / 20% · 21% · 21% |
| 0.35 | 3%, 4% · 11%, 9% · 12% / 6% · 5%, 6% · 5% | 17% · 13% · 14%, 13% / 10% · 11% · 10%, 11% | 23% · 21%, 22% · 21% / 20% · 21% · 20% |
| 0.4 | 3% · 11%, 10% · 11% / 6% · 5% · 5% | 16% · 13% · 14%, 13% / 11% · 11% · 11%, 9% | 22% · 22% · 21% / 20% · 20% · 21%, 20% |
| 0.45 | 3% · 10%, 9% · 11% / 5% · 6%, 5% · 5%, 6% | 16% · 14% · 12%, 13% / 10%, 11% · 10%, 11% · 10% | 22%, 21% · 21% · 21% / 20%, 19% · 21% · 20% |

Patches, spacing, steadiness and offsets for every row in `out-<target>.txt`.

**Diagnostic** (cells on every 100 sweeps, sheet 0; wipe at 1,500, flood at 2,000): rivalry 0.1 on: 4,096 to sweep 400,
then 0 throughout apart from 4,093 just after the flood. Rivalry 0.35 on: 23, 11, 9, 10, 20, 75, 138, 252, 398, 511, 602,
666, 695, 693, 674, then 192 after the wipe climbing to 590, then about 560 to 620 after the flood. Off: 0.1 flooded
throughout except dark after the wipe; 0.35 dark from sweep 500.

## The viewer

Four recordings (chosen beforehand): rivalry 0.1 and 0.35, self-balancing off and on (target 0.1, speed 0.01), each over
the whole run with a trace of cells on, and the cells' sensitivity at sweep 1,500 for the balanced runs. The walkthrough
covers the dead states, the recovery after the wipe and flood, the failure at weak rivalry, and the sensitivity map.

## Reading it

**Each cell minding itself was enough, where there was something to make cells differ.** No cell knows the sheet's
total. Yet when the sheet is too dark, every quiet cell makes itself easier to light, and when it's too bright, busy cells
make themselves harder; rivalry then sorts which cells win locally, so the sheet lands in spots near the target share. The
balance the earlier experiments had to find by mapping, the substrate now finds by itself, across most of the range.

**Where cells are all alike, minding themselves becomes moving together.** At weak rivalry, the flood makes every cell
equally busy, so every cell raises its threshold at the same rate, and they all cross together. Self-balancing then
produces a whole-sheet swing (flood, then darkness, and presumably back again on a longer timescale than this run) rather
than balance. Rivalry is what lets neighbours diverge, and divergence is what lets regulation settle rather than swing.
That echoes C269's finding that memories lit together tire together.

**The regulator doesn't move the problem, mostly.** The target decided how much activity the sheet keeps, which is a real
choice, but it didn't decide whether the sheet worked: the same range worked at every target and speed. That's the
difference between a setting and a fragile tuning.

**A trace of the spots in the cells themselves.** Because cells in a spot are busy, they make themselves harder to light;
cells between spots make themselves easier. So the spots' layout gets written into the cells' sensitivity, a lasting
record of where activity has been, with no learning rule involved. Seen in the viewer, not measured.

## What it means (observations for the table)

- **Cells that each adjust their own sensitivity towards a modest level of activity keep a sheet in the interesting band
  across most of the range of rivalry, and bring it back after it's wiped dark or flooded.**
- **The working range didn't depend on the regulation's target or speed**; the target set how much is on.
- **Where nothing makes neighbours differ, self-balancing makes cells move together**, and the sheet swings from flood
  to darkness as one.
- **Activity's layout seems to leave a trace in the cells' sensitivity** (seen, not measured).

## What was given by hand (how much to trust it)

C271's sheet (short reach, no memories, no learning), the regulation's form, three targets and two speeds, one wipe and one
flood, 2,500 sweeps (the weak-end swing may cycle on a longer timescale than this), 2 sheets. Self-balancing was tested on
one substrate; whether it does the same on memories (C269's latch or dark, C262's avalanches) is open.

## Noted, not pursued

Self-balancing on C269's sheet of memories (does it keep activity alive after cues let go?) and on C262's avalanches (does
it find the edge by itself?); the weak-end swing over a longer run (a slow whole-sheet rhythm?); measuring the trace of the
spots in cells' sensitivity, and whether it acts as a memory (do spots return to the same places after a wipe?); whether
offsets split cells into kinds over longer runs.
