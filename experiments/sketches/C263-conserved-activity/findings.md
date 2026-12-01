# C263 · Conserved activity: findings

Run: `node run.js` (about 20 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration from the physics list. **Nothing was
changed after the run, and no checks were added.**

**Accepted crutches:** the token-passing move and its choice rule (σ of the drive difference); one attempt per token per
sweep; scattered starting tokens; three amounts; temperature 0.25; 200 sweeps; 16 trials.

## In short

**Conserving activity mostly made the sheet slow to recall. Tokens had to find the cue, and they found it slowly. When
the sheet had to hold more activity than it would choose by itself, recall rose, but the surplus sat elsewhere as strain.
There was no shadow around the recalled memory and no winner taking all.**

- **Tokens didn't flock to the cue.** After 200 sweeps, with 16 tokens able to jump anywhere, only 18% sat near X and X
  was 9% recalled. With 64, 16% near X and 30% recalled, still rising. Without conservation, the sheet recalls X to 28%
  within 10 sweeps, because each of X's cells lights by itself the moment its gate opens. Conserved, a token has to be
  offered X's cell as a destination first: a search, not an ignition.
- **Local movement was slower still.** Tokens that could only step to neighbours mostly never reached X (5 to 8% near
  it throughout). Recall came from tokens that happened to start nearby.
- **More activity than the sheet would choose raised recall.** Left free, the sheet keeps only 14 to 27 cells on beyond
  the cues. Forced to hold 256, it recalled X to 49% (baseline 44%), and with two cues to 56% and 55% (baseline 35% and
  40%). The cost was strain: about 60 strained cells against 5. Most of the surplus (over 90%) sat away from either
  memory, in places that refuse it.
- **Local movement eased that strain over time; jumping didn't.** With 256 local tokens strain fell from 55 to 31 over
  the run; with 256 global tokens it stayed near 60. Tokens that could only step aside seemed to slide off refused
  cells into spots where they fit; tokens that jumped kept landing in fresh refused places.
- **No winner taking all.** With two cues and scarce tokens, the two memories were served about evenly (unevenness 3% to
  27%, all lower than the 37% of the ordinary sheet, where each recall goes its own way). My guess of rich-get-richer
  didn't appear.
- **No shadow.** The guessed emptying of the area around a recalled memory couldn't show: tokens never gathered there in
  the first place.

## Results (16 trials)

**Scenario 1 · X cued** (X's recall · free activity near X · strain · free cells on)

| arm | sweep 10 | sweep 50 | sweep 200 |
|---|---|---|---|
| baseline (not conserved) | 28% · 64% · 5 · 14 | 33% · 57% · 5 · 16 | 44% · 68% · 5 · 19 |
| local, 16 | 2% · 6% · 3 | 3% · 7% · 2 | 4% · 8% · 2 |
| global, 16 | 1% · 4% · 3 | 4% · 9% · 3 | 9% · 18% · 3 |
| local, 64 | 4% · 5% · 5 | 8% · 5% · 4 | 13% · 7% · 4 |
| global, 64 | 8% · 6% · 5 | 16% · 9% · 7 | 30% · 16% · 7 |
| local, 256 | 21% · 5% · 55 | 30% · 5% · 40 | 34% · 5% · **31** |
| global, 256 | 18% · 5% · 60 | 36% · 6% · 61 | **49%** · 8% · **59** |

**Scenario 2 · X and Y far apart, both cued** (at sweep 200: X · Y · unevenness · free activity near either · free cells on)

| arm | X | Y | uneven | near either | on |
|---|---|---|---|---|---|
| baseline | 35% | 40% | 37% | 86% | 27 |
| local, 16 | 2% | 3% | 3% | 12% | 16 |
| global, 16 | 6% | 9% | 7% | 30% | 16 |
| local, 64 | 11% | 9% | 7% | 12% | 64 |
| global, 64 | 20% | 27% | 21% | 25% | 64 |
| local, 256 | 37% | 38% | 19% | 11% | 256 |
| global, 256 | **56%** | **55%** | 27% | 16% | 256 |

## Reading it

**Conservation turns recall into transport.** On the ordinary sheet, a memory's cells are each ready to fire: open
the gate and the cell lights. Activity is made on the spot. Conserved, the activity has to come from somewhere, and a
token decides only between where it is and one randomly offered alternative, so a cue's pull reaches tokens only by
chance offers. Recall is set by how fast tokens can be offered the right place, not by how strongly the cue calls.
That's the physics idea showing up plainly: when the changing thing is conserved, everything goes by transport, and
transport is slow.

**The ordinary sheet is frugal.** Left to itself it keeps very little on beyond what's cued (under 30 cells). Forcing
more activity on gives each gate more chances to fill, so recall goes up, but the rest has to sit somewhere and
mostly sits where it's refused. The extra recall was paid for in strain, about ten times as much.

**Moving short distances lets surplus find a fit; jumping doesn't.** A small hint: with plenty of tokens, local moves let
strain fall by almost half over the run while global moves held it level. Small local adjustment settled things that
long jumps kept unsettling.

## What it means (observations for the table)

- **With activity conserved, recall becomes a search**, and it's slow; with movement only to neighbours it's slower still.
- **The ordinary sheet chooses to keep little on.** Holding more than it chooses raises recall at the cost of strain,
  most of the surplus sitting in refused places.
- **Local adjustment eases strain over time; global jumps don't.**
- **Scarcity didn't produce rich-get-richer** between two cued memories; they shared about evenly.

## What was given by hand (how much to trust it)

The move rule (one random alternative per attempt; a smarter rule, such as offering a cell whose gate is open, would
change the speed completely), the amounts, scattered starts, temperature 0.25, 200 sweeps (several arms were still
rising), 16 trials.

## Noted, not pursued

Longer runs to see where the slow arms end; moves offered along gates rather than at random (activity that flows along
connections, which is closer to how anything physical would travel); conservation per area rather than for the whole
sheet; whether the strain-easing of local moves continues to a settled, strain-free arrangement.
