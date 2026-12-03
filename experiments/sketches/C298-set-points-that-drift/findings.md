# C298 · Set points that drift: findings

Run: `node lab/test-gated.js` (9 tests) first; then `DRIFT=0|0.0001|0.0003|0.001 node run.js` (about 40 seconds each).
Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-49. **Where it sits:
exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**Four things showed, two of them not where I expected. First, with a fixed set point the regulator fights the world: the
busy quarter, shown things all through the busy phase, was pushed back down to the target (activity 0.18 at first, 0.03 by
the end, offsets up to +6.2). With set points that drift, the busy quarter got used to being busy: at the fastest drift its
target rose to 0.13 and it stayed busy (0.13), with offsets barely above zero. Second, after-effects appeared in every arm,
fixed included: when the world went quiet, the busy quarter fell silent, restrained by what it had been through, and then
reignited all at once in a burst, much larger than the rest's activity. Drift changed the timing and size: the faster the
set points drift, the shorter the silence (about 7,000 sweeps fixed, 2,500 at the fastest) and the smaller the burst. Third,
the memory held in set points was short and overshot: the busy quarter's raised expectations fell to the rest's within
1,000 to 2,500 sweeps of quiet, and at the faster drifts went *below* the rest's, because the long silence that followed
the busy phase was itself learned as normal. Fourth, "normal" held without an anchor, just: the rest of the sheet's target
wandered (0.012 to 0.056 at the fastest drift) but neither fell silent for good nor climbed away; it was kept moving by a
slow boom-and-bust rhythm that was there all along, even with fixed set points.**

The busy quarter through the three phases (activity is the share of cells on, averaged over 500 sweeps):

| drift | end of busy: activity / target / offset | quiet: silent until about | burst: peak activity (window) | set-point gap at start of quiet → halved after | rest's target: range in busy+quiet, at the end |
|---|---|---|---|---|---|
| 0 (fixed) | 0.030 / 0.030 / **+6.20** | 16,000 (7,000 into quiet) | 0.125 (17,500) | – | 0.030 throughout |
| 0.0001 | 0.052 / 0.050 / +5.49 | 14,000 (5,000) | **0.154** (16,000) | 0.013 → 2,500 sweeps | 0.028 to 0.038; 0.033 |
| 0.0003 | 0.081 / 0.080 / +3.86 | 12,500 (3,500) | 0.120 (14,500) | 0.022 → 2,500; then **−0.009** | 0.023 to 0.052; 0.049 |
| 0.001 | **0.125 / 0.132 / +0.57** | 11,500 (2,500) | 0.083 (13,500) | 0.061 → 1,000; went below the rest | **0.012** to 0.056; 0.035 |

- **The regulator against the world.** With a fixed set point, self-balancing undid most of what the world did: the busy
  quarter's activity fell from 0.18 in the first 500 sweeps to 0.03 within 5,000, which is the target. The faster the drift,
  the more of the world's activity was allowed to stand (0.05, 0.08, 0.13 at the end of the busy phase).
- **Restraint, then a burst, in every arm.** The busy quarter's cells had been restrained together, so their offsets fell
  together in the quiet, and the whole quarter reached the point of firing by itself at about the same time: a synchronised
  burst. With fixed set points it came last and was still going at the end of the run. At the fastest drift the busy quarter
  then went on alternating with the rest (its activity ÷ the rest's: 3.6 near 12,500, 0.3 near 15,000, 2.3 near 16,000).
- **Expectations that overshoot.** At drift 0.001 the busy quarter's target fell from 0.13 to 0.013 during its silence, below
  the rest's 0.05; at 0.0003 it ended 0.009 below the rest. A part that was busy then silent ends up expecting less than a
  part that was never shown anything.
- **The rest's rhythm.** The untouched three-quarters of the sheet never settled: activity rose to 0.07 to 0.18, collapsed
  to near 0, and climbed again, every 2,000 to 4,000 sweeps, in all four arms. With drift its target followed: down in the
  silences, up in the bursts.
- **Nearly sealed.** At the fastest drift, while the busy quarter was shown things, the rest's target fell to 0.0116 and its
  offsets stopped falling (−5.42 at 4,000 and 4,500): the regulator had almost stopped pushing a silent part to fire.
  Activity came back (0.017, then 0.049) before the target reached 0.

## Reading it

**Why drift lets the world stand.** The regulator compares activity with the target. When the target follows activity, the
difference shrinks, so offsets need to rise less: the part becomes busy *by habit of expectation*, not because something
holds it down or lets it go. A fixed set point treats any lasting change in the world as an error to correct; a drifting one
treats it, after a while, as the new normal.

**Why there's a burst even without drift.** I expected a long, quiet restraint with a fixed set point and a rebound only
with drift. The restraint was there, but its end was a burst too, because the restraint was *shared*: every cell of the busy
quarter had the same history, so they all crossed the firing point together, and once a module's cells fire their own gate
holds them on. So an after-effect needs no adaptive set point: a shared history of restraint is enough. Drift shortens it,
because the busy quarter's expectations fall during the silence and the offsets fall faster with them.

**Why the memory is short and overshoots.** After the world went quiet, the busy quarter was silent (restrained) and its set
points drifted towards that silence. So the set points recorded the busy period only until the silence it caused overwrote
it, and then recorded the silence. The memory in expectations is a memory of the last thing that happened for long enough,
including the substrate's own response.

**What holds normal.** Nothing pulls the level back to 0.03, but silence doesn't seal itself here: a target that drifts
towards zero gets there only gradually (it follows the average a fraction at a time), and before it does the offsets have
fallen far enough for something to ignite. The boom-and-bust rhythm of the unshown sheet (ignition, then regulation, then
silence, then ignition) keeps resetting the target in both directions.

**Corrections to my arithmetic.** I put the point where a silent module fires by itself at an offset near −7.5 (its gate's
margin); it happened near −5 to −5.5, since temperature makes a single cell's firing likely enough well before that, and a
few cells on start their module's gate. So restraints ended sooner than I estimated.

## What it means (observations for the table)

- **A fixed set point fights the world; a drifting one adapts to it**: with fixed self-balancing a busy region is pushed back
  to the target (0.18 to 0.03); with drift it stays busy (0.13 at the fastest drift).
- **After-effects come from shared restraint**: a region restrained together falls silent and then reignites as one burst,
  even with fixed set points; drift makes the silence shorter and the burst smaller.
- **Set points remember the recent past, and overshoot**: a busy history fades from the set points within one or two thousand
  sweeps and is replaced by the silence it caused; the region ends up expecting less than one never shown anything.
- **Normal held without an anchor** in this substrate, kept in motion by a slow boom-and-bust rhythm already present with
  fixed set points (every 2,000 to 4,000 sweeps); at the fastest drift silence came near to sealing itself.

## Noted, not pursued

Faster drift (would silence seal?); the rest's rhythm and how its period depends on the speeds (B-51); a second busy
period after the first (is it met differently?); busy periods in two places; shared normals (B-50); set points on a
learning substrate (B-52); more seeds.
