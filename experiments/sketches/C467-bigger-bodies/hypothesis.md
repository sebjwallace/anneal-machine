# C467 · Bigger bodies: hypothesis

Date: 2026-12-05.

## The question
C466: pulses change type by a slow tally. A type that relays waves weakly turned the disc's inside type 1, cut off its centre, which turned back, leaving a ring. A strip 6 cells wide made no ring, since waves reached every row from both edges. Two questions follow: does a bigger disc make one ring or several, and does a wider strip get cut off in its middle?

## What's the same as C466
The sim, rule and genes are copied unchanged: `no-change`, `relay-only` and `both`. `forces-only` is dropped because it over-packs and collapses. The tally memory is 3,000 steps, the thresholds are 26 up and 22 down, and runs last 12,000 steps. I ran two seeds.

## What changes
- A disc of 700 cells instead of 300, about 1.5 times the radius.
- A strip 12 cells wide and 50 long (600 cells) instead of 6 by 44.

## Pilot (`pilot/`, no type changes)
The exposure profile is the same as in C466. The inside is uniform at about 24 to 26 per 1,000 steps by step 4,800, rising to 31 by the end. The rim, and the outer two rows of the strip, run lower (17 to 23). The thresholds therefore still sit between inside and rim, and they are kept unchanged. The drift upward over the run is also the same as in C466.

## Expectations (written before the runs)
**C466's own prediction:** concentric rings in the disc. Each ring would cut off the cells inside it, which revert, let waves back in, and so on.

**My doubt:** in C466 the ring stayed stable and the cut-off centre stayed type 0 without re-turning. The centre had no wave source of its own, because pacemakers are rim cells: fewer neighbours means less drain, so they fire faster. If that holds, a bigger disc gives **one ring of about the same thickness** just inside the rim, with a larger blue centre. Concentric rings would need the centre to make its own waves.

So the expectations are:
- **relay only, disc:** a single ring, about as thick as in C466. A second ring would mean the cut-off centre grows its own pacemaker.
- **relay only, strip:** the inside rows turn first. The middle rows are cut off and turn back, leaving **two bands of type 1, one along each edge**, with a blue middle. This is the strip's version of the ring.
- **both:** as relay only. In the strip, the stickier edge bands may pull the edges in and curl or thicken them.
- If no cut-off happens in the 12-wide strip, the reach of a weak wave through type 1 is more than about 3 rows.
