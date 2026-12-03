# C296 · Separating moments without the wipe: findings

Run: `node lab/test-gated.js` (9 tests) first; then `ARM=none|onset|tire|signal WORLD=pairs|none node run.js` (about 3.5
minutes each), and Part 2: `SIGNAL=8 ARM=signal WORLD=pairs|none node run.js`. The check: `CHECK=1 ARM=… WORLD=pairs node
run.js` (writes `check-*.txt` only). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02.
Technical item T-02. **Where it sits: in between. Part 1 ran as designed; the check and Part 2 were added after it, and are
disclosed (my arithmetic for the signal was on the wrong scale).**

## In short

**Two things a substrate could do for itself separate moments well enough to learn without the wipe. Tiring, where what
has been on for a while lets go by itself, recovered most of the wiped result: partner gates outnumbered unrelated ones
(1,463 against 903; 16 in the control), and one thing recalled its partner at 12.9% against 0.1% for anything else (wiped:
19.5% and 0.0%; no wipe and nothing else: 0.8%). A brief restraint on everything while a new input arrives matched the
wipe almost exactly when strong enough (partner 1,964, unrelated 684, recall 18.8% against 0.2%), but did almost nothing at
the strength I first chose (1, a nudge; recall 2.3%). Learning only from what has just turned on fixed *what* was learned
(the cleanest ratio of all: 291 partner gates against 63 unrelated) but not *how much*, and recall still failed (0.0%).
What decided recall was not the learning rule but whether leftovers were cleared: the mechanisms that cleared them also let
the regulator settle at lower thresholds (offsets about 2.5 to 2.8, as with the wipe, against 4.2 to 4.8), and only those
recalled.**

| run (no wipe) | gates: partner / same thing / other | control's partner gates | recall: partner / others | mean offset | modules active: as a pair arrives / after the hold, outside the pair |
|---|---|---|---|---|---|
| none (C294 reproduced) | 545 / 862 / 1,177 | 19 | 0.8% / 0.0% | 4.37 | 6.0 / 4.6 |
| onset | 291 / 449 / **63** | 2 | 0.0% / 0.1% | 4.83 | 6.5 / 5.0 |
| tire | **1,463** / 1,565 / 903 | 16 | **12.9% / 0.1%** (13 of 64) | 2.51 | 4.0 / 3.1 |
| signal, strength 1 | 645 / 853 / 1,146 | 32 | 2.3% / 0.1% | 4.17 | 6.2 / 3.6 |
| signal, strength 8 (Part 2) | **1,964** / 2,207 / 684 | 5 | **18.8% / 0.2%** (23 of 64) | 2.76 | 7.3 / **0.4** |
| *wiped (C294, for comparison)* | *2,018 / 1,983 / 642* | *11* | *19.5% / 0.0%* | *2.74* | *(cleared)* |

How evenly modules listen to sources (module–source pairs reaching 8 or more of 16 cells): none 11, onset **0**, tire 59,
signal 1 16, signal 8 113, wiped 101.

- **The baseline reproduced C294 exactly** (545 / 862 / 1,177; 0.8%), so the copied code and seeds are sound.
- **What is on as a new pair arrives (the check, episodes 201 to 1,200):** in every arm about half of it (50.5% to 51.4%)
  is the previous pair, still on; the other half is elsewhere (things relayed or left from earlier). The leftovers sit at
  the lower end of the offsets (median 0.7 to 3.2 against all cells' 2.7 to 5.2): they are the cells the regulator has
  least restrained.
- **onset:** partner routes are the large majority of what grows between things (291 against 63), but they stop growing
  early (251 at 200 episodes, 291 at 1,200) and stay thin: no module listens to any source with 8 or more of its cells, so
  nothing relays. Leftovers are untouched (6.5 modules) and offsets stay high (4.8).
- **tire:** fewer leftovers (4.0 modules as a pair arrives, 3.1 after the hold), offsets down to the wiped level, partner
  routes thick enough to relay. Unrelated routes are still many (903), more than with the wipe (642). In the control world
  tiring also brought offsets down (2.28).
- **signal:** at strength 1, leftovers drop after the hold (3.6 modules) but are not cleared, and learning is little better
  than none. At 8, leftovers after the hold are nearly gone (0.4 modules) though more is on as each pair arrives (7.3; with
  lower thresholds, things stay on longer between inputs), and every reading sits within a few per cent of the wipe.

## Reading it

**Why the first signal did nothing.** A cell's drive is its most open gate's margin counted in cells: a full block gate (15
members, needing 7.5) gives 7.5, not 0.5 as I wrote beforehand. A latched module's cells hold each other with drives of
several points, so a restraint of 1 lets most of them stay on. Sized from the corrected arithmetic (8, above the full
margin), the same signal silences every free cell for the 3 sweeps of the hold, after which a leftover module's cells
have nothing holding them and stay off. That is a wipe done through drive. Its interest is that it needs nothing but a
brief, strong, broadcast "something new" signal, and that strength matters: below the latching margin it fails.

**Why onset learned the right thing but couldn't recall.** Restricting growth to cells that have just come on kept
leftovers from being learned as partners: unrelated gates fell from 1,177 to 63. But leftovers still do two other things.
They keep the regulator's thresholds high (offsets 4.8), which brakes relay, and they still drive pruning: a partner gate
whose source module is still on from the last episode while its own cell is off looks like "spoke and wasn't answered",
and is cut. Growth limited to a fresh window against pruning at any time settles lower, so routes stay thin (a conjecture:
I did not measure which gates pruning removed).

**Why tiring worked.** It is the only mechanism here that acts on the leftovers themselves, gradually and by each cell's
own history: a shown pair lets go within the episode, so less of it is on when the next arrives, and the regulator,
facing less unwanted activity, settles at the wiped level. With both, the right routes grow thick enough to relay. It
works less cleanly than the wipe (more unrelated routes) because the letting-go is gradual, not at the moment of input.

**What this says about the wipe.** It was doing two jobs: keeping leftovers out of learning, and keeping the regulator
calm enough to let relay happen. The onset rule does the first only; tiring does the second mostly and the first partly;
the strong signal does both, because it is almost the same thing.

## What it means (observations for the table)

- **Separating moments can be done by the substrate**: tiring of what has been on (each cell's own history) recovers most of
  the wiped learning and recall; a brief strong restraint at each new input recovers all of it.
- **Strength matters for a reset signal**: below the latching margin (in cells), a broadcast restraint at input does almost
  nothing; above it, it is equivalent to the wipe.
- **Leftovers harm learning in two ways**: as false co-occurrence, and by raising the regulator's thresholds. Fixing the first
  alone (learn only from onsets) gives clean but thin routes and no recall.

## Noted, not pursued

Tiring at other rates (only one was run); tiring and onset together; a reset signal triggered locally (by the cells the
world drives) rather than broadcast by the code; which gates pruning removes under onset; pruning made onset-aware too;
more seeds.
