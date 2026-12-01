# C257 · Tiring connections: findings

Run: `node run.js` (about 40 seconds); `node lab/test-gated.js` (five tests) and `node lab/test.js` (eight) first.
Deterministic. Design in hypothesis.md, written before any code was run. Date: 2026-12-01. An exploration, the owner's
choice: short-term changes in the connections (gates) rather than the cells.

**One check added after the first run (disclosed):** in Part C, with depressing connections, even a memory never used
was recalled only 0% (three places cued) and 19% (four) at the end of the 30 recall sweeps, against 100% with no
change in connections. Depression tires a memory's gates during the recall itself, so the memory comes back and then
switches itself off again before the end. The check adds the highest share reached at any sweep of the recall. The
end-of-recall numbers are unchanged from the first run (`out-first-run.txt`); the conclusions on depression use the
check.

**Accepted crutches:** memories placed by hand; cues held by the code; the connection rule (a used gate's factor falls
by a share, or moves towards a maximum; unused gates recover), rates, maxima, recovery, temperature, exclusion by hand.
Gated substrate only.

## In short

- **Depressing connections make a memory blink, like tiring cells did, and faster.** One memory alone: the free cells
  switched together (synchrony 0.94 to 0.97) in a regular rhythm (0.68 to 0.83), with periods of 30 to 48 sweeps
  (C249's tiring cells, gated: 47 to 107).
- **The two-memory relations come back too**: sharing an eighth of their cells, two memories moved in step (0.97);
  rivals alternated (correlation −0.43, one on at a time 57% of sweeps, neither 43%); sharing nothing, a weak offset
  (0.58 at a lag of about 56).
- **Facilitating connections keep a used memory "loaded" with nothing on.** After a memory was used and everything
  switched off, a cue of two places of six, too little to bring back any memory normally (0% for never-used memories,
  0% with no change in connections), brought it back completely for 50 sweeps (factor up to 2) or about 100 sweeps (up
  to 3: 85% at 100), then not at all by 200. With a factor up to 3, even one place brought it back right after use.
  **A trace of recent use, held in the connections, with no activity carrying it.**
- **Depressing connections make a used memory hard to reach for a while.** Cued with three places (normally enough:
  100%), a memory used 0 or 20 sweeps earlier came back 0 to 2% at best; from 50 sweeps on, 100%, like a memory never
  used. A fuller cue (four places) brought it back at once. **Recently used, temporarily out of reach.**

## Results

**Part A** · one memory alone, 3 of 6 places held, depression with recovery 0.05 (10 trials)

| rate | on | period | rhythm | together | all on / none on |
|---|---|---|---|---|---|
| 0 | 100% | – | 0.00 | – | 100% / 0% |
| 0.02 | 50% | 48 | 0.83 | 0.97 | 47% / 47% |
| 0.05 | 29% | 35 | 0.79 | 0.96 | 26% / 68% |
| 0.1 | 17% | 30 | 0.68 | 0.94 | 14% / 79% |

**Part B** · two memories, depression 0.05, random starting factors (10 trials)

| setting | each on | correlation at lag 0 | strongest: lag · value | both / one / neither |
|---|---|---|---|---|
| sharing 1⁄8 | 29% · 29% | **0.97** | 0 · 0.97 | 28% / 3% / 69% |
| sharing none | 29% · 29% | 0.24 | 56 · 0.58 | 13% / 32% / 55% |
| rivals, β 3 | 29% · 28% | **−0.43** | 23 · 0.76 | 0% / **57%** / 43% |

**Part C** · a memory used, a delay with everything off, then a partial cue (20 trials). Recall of the rest; for
depression, the highest at any sweep of the recall (the check).

| connections | cue | delay 0 | 20 | 50 | 100 | 200 | never used |
|---|---|---|---|---|---|---|---|
| none | 2 places | 0% | 0% | 0% | 0% | 0% | 0% |
| none | 3 places | 100% | 100% | 100% | 100% | 100% | 100% |
| facilitation, max 2 | 2 places | **100%** | **100%** | **100%** | 0% | 0% | 0% |
| facilitation, max 3 | 1 place | **100%** | 5% | 0% | 0% | 0% | 0% |
| facilitation, max 3 | 2 places | **100%** | **100%** | **100%** | **85%** | 0% | 0% |
| depression | 3 places (highest) | **0%** | **2%** | 100% | 100% | 100% | 100% |
| depression | 4 places (highest) | 100% | 100% | 100% | 100% | 100% | 100% |

Every row, with the end-of-recall readings, in `out.txt`.

## Reading it

**Tiring in the connections behaves much like tiring in the cells for activity**: a held memory blinks as one, shares
step with a memory it overlaps, alternates with a rival. Its beat is faster here at these rates, and the depressed
memory spends more time off.

**What it adds is a memory of use that outlasts activity.** Cell tiredness recovers while a cell is off, and with it any
trace of what was on. A connection's factor recovers on its own slower clock, whether or not anything is on. So when
everything goes quiet after a memory is used, its connections still carry where it has been: facilitated, it is easier
to bring back than any other memory, from a cue that wouldn't work for them; depressed, it is harder, for a while, than
one never touched. Both fade with the recovery rate, here over tens to a hundred or so sweeps.

## What it means (observations for the table)

- **Connections that tire depress activity into a rhythm**, like cells that tire, with the same relations between
  memories (in step when sharing, alternating when rivals).
- **Short-term changes in connections hold a trace of recent use with nothing active**: facilitation makes a recently
  used memory easier to bring back (a "loaded" memory, working memory without activity), depression makes it harder for
  a while (a memory just used steps back). Neither needs anything to stay on.
- **How long the trace lasts is set by the connections' recovery**, and how much it matters by how close the cue is to
  the threshold: a cue well above threshold doesn't notice it.

## What was given by hand (how much to trust it)

The connection rule and its parameters; the recall window (30 sweeps) and the choice of cue sizes around the threshold;
memories without shared cells in Part C; 10 or 20 trials.

## Noted, not pursued

Facilitation and depression together (fast facilitation, slow depression, as in many real synapses); a trace of use
steering which of two rivals comes back from an ambiguous cue; connection tiring on the sheet, with travelling
completion; connection and cell tiring together.
