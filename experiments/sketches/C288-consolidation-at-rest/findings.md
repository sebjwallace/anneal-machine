# C288 · Consolidation at rest: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first; `STATE=pairs-on node rest.js` and `STATE=none-on
node rest.js` (about 3 minutes each, side by side). The substrates are C287's rebuilt states, copied (`learn.js` rebuilds
them). Deterministic. Design in hypothesis.md, written before the code. Date: 2026-12-02. Frontier F-02, gap G-01.
**Where it sits: in between. Nothing was changed after the run.** One check was added after it (disclosed): `check.js`
(`out-check.txt`) reran one rest condition to read how the offsets were spread across cells, because recall rose during
rest even at the same mean offset.

**Accepted crutches:** C286's and C287's; learning during rest applied to 30-sweep windows; s = 0.1 during rest; two
temperatures; probes every 500 sweeps on a copy.

## In short

**Two answers, one expected and one not. Consolidation didn't happen: with learning left on during rest, the learned
substrate's routes blurred a little rather than sharpened (partner routes 217 → 206 to 208; routes to unrelated things
54 → 78 to 84), because pairs that happened to wake in the same window got linked. But rest itself, with or without
learning, made recall much stronger: holding one thing brought back its partner at 41% to 51% after rest, against 28%
before, while recall of unrelated things stayed at 1% to 4%. That wasn't the average brake falling (the mean offset at the
end was about where it began). The check found what it was: rest pulled the cells' sensitivity apart. The many cells
that stayed quiet became much easier to light, and the few that had just been replaying became much harder.**

| learned substrate | partner routes | other routes | recall before rest | recall at 2,000 sweeps | recall at 3,000 |
|---|---|---|---|---|---|
| 0.2, learning off | 217 | 54 | 28.1% / 0.3% | 50.4% / 3.8% | 45.7% / 3.2% |
| 0.2, learning on | 208 | 78 | 28.1% / 0.3% | 51.2% / 2.7% | 41.4% / 2.5% |
| 0.4, learning off | 217 | 54 | 28.1% / 0.3% | 43.0% / 0.7% | 41.0% / 1.4% |
| 0.4, learning on | 206 | 84 | 28.1% / 0.3% | 41.4% / 0.8% | 37.5% / 1.4% |

(recall: partner / each other thing; probes on a copy, offsets as they stood at that moment)

- **No consolidation.** Learning during rest removed a few partner and same-thing routes and added routes to unrelated
  things (24 to 30 more), at both temperatures. Replay during rest stayed strong (72% to 85% partner co-activation against
  4% to 5%).
- **The control learned nothing at rest.** Its partner routes stayed at 2 or 3; growth during rest added a handful of
  routes to unrelated things (179 and 187 from 174).
- **Recall rose through rest.** In the learned substrate, partner recall climbed from 28% before rest to a peak of 43% to
  51% around sweeps 1,500 to 2,000, and stayed at 37% to 46% at the end; recall of unrelated things rose only from 0.3% to
  1% to 4%. In the control, recall of everything rose a little (0.4% to up to 9%), with no partner preference.
- **Not the mean brake.** At the start and at the end of rest at temperature 0.2 the mean offset was the same (3.68 and
  3.70), yet partner recall was 28.1% against 45.7%.
- **The check: rest spreads sensitivity apart.** Over 3,000 sweeps of rest (learned substrate, 0.2, learning off), the
  spread of offsets across cells nearly doubled (standard deviation 2.14 → 3.98). Cells below an offset of 2 more than
  doubled (817 → 1,905): the many cells that stayed quiet drifted down, becoming easy to light. Meanwhile the top tenth
  rose from 6.45 to 9.37: the cells that had just replayed made themselves hard to light.

## Reading it

**Why learning at rest blurred rather than sharpened.** Replay lights a pair at a time, but a few pairs are often awake
together, and nothing distinguishes "woke at the same time" from "go together" for growth. Pruning had little to remove
(only 54 stray routes, already few) and couldn't keep up with new links between pairs that happened to overlap in time.
At this length of rest, with this window, rest added confusion rather than removing it.

**Why recall improved.** During rest, each cell steers towards its target on its own history. Most cells, not being
replayed at a given time, fall below target and lower their thresholds; the cells of whatever was just replayed rise
above target and raise theirs. The average stays put, but the substrate becomes uneven: most of it primed, a few recently
used parts tired. A recall cue then lands on primed cells and relays easily along learned routes to a primed partner. The
same unevenness explains why rest itself wanders: whatever was just active is held off, and whatever has been quiet
longest is ready to go.

**A correction to C287's corollaries.** C287 conjectured that recall would be stronger when the regulator's brake was low.
It was stronger after rest, but not because the brake was low on average; it was because rest redistributed the brake,
lowering it where nothing had been active and raising it where something just had.

## What it means (observations for the table)

- **Learning left on during rest blurred what was learned** at this window and length: pairs waking together got linked.
- **Rest strengthened recall without any learning**: partner recall rose from 28% to about 40% to 50%, still specific.
- **Rest spreads cells' sensitivity apart**: quiet cells become primed and recently active cells tired, with the average
  unchanged. That unevenness is what improves recall, and it also explains why activity at rest moves on.

## Noted, not pursued

Learning during rest with a shorter window (so pairs awake at once are less often in the same window), or pruning only
(no growth) during rest; recall tested at intervals after rest has ended (how long the priming lasts); whether the tired
cells after replay are what decides which pair wakes next (testable from the offsets); a world of sequences, where
"recently active is held off" might make replay move forward rather than back.
