# C267 · Rhythm across a sheet: findings

Run: `PART=1 node run.js` (about 70 seconds) and `PART=2 node run.js` (about 8 minutes); `node lab/test-gated.js`
first (seven tests). Deterministic. Design in hypothesis.md, written before any code was run. Date: 2026-12-01. **Nothing
was changed after the runs, and no checks were added.** (The two parts are separate commands only to keep each under
ten minutes.)

**Accepted crutches:** Part 1's pairs placed by hand; cues held (half of each memory); tiring the same for every cell;
one radius; inhibition's reach and strength; 12 trials (Part 1), 4 sheets of 40 active memories (Part 2).

## In short

**Part 1: the hidden pull between unlinked neighbours is carried by bridges**, the few other memories that share cells
with both. Remove those six to eight memories and it vanishes; keep only them and most of it stays.

**Part 2: with many memories active, rivalry decides everything.** Without rivalry, the sheet pulled itself towards one
shared rhythm, faster than any memory's own, in large regions (on one sheet, 33 of 40 memories in one group). With
rivalry, rhythms broke up: almost no regions, no shared beat even between memories that share cells, and the spread of
rhythms widened rather than narrowed.

- **Bridges carry the pull (Part 1).** With 48 and 96 cell memories: full background, in step 0.41 and pulled together in
  8 of 12 trials; without the bridges, −0.02 and 3 of 12 (the same as alone); only the bridges, 0.31 and 8 of 12; no
  background, 0.11 and 2 of 12. The alike pair showed the same pattern, weaker (0.20, −0.01, 0.12, 0.07). As expected.
- **Without rivalry, a sheet converges (Part 2).** Forty memories that alone blinked between 52 and 80 sweeps (middle
  half) blinked together between 44 and 55, around 50: tighter and faster than nearly any of them alone, and on more
  (45% to 67%). Memories that shared cells and sat close were in step (0.55); the in-step reading fell with distance but
  stayed above zero even for memories 24 or more apart that shared nothing (0.08). Regions formed: group sizes 14 (of
  40), 11, 17 and 15, and **33** on the four sheets. One rhythm can spread across most of the sheet through chains of
  shared cells.
- **With rivalry, rhythms break up.** Together, the forty blinked anywhere between 42 and 163 sweeps (middle half), wider
  than alone, and were on less (33%). In step was near zero at every distance, even for memories sharing cells (0.13 when
  close, 0.08 further). Regions were mostly pairs (largest 7); 15 to 24 of 40 joined none. Pulled to similar rhythms
  less than by chance alone (7% to 8% of separated pairs against 17%).
- **No travelling waves.** Where pairs matched best at a lag, the lag barely grew with distance (correlation 0.12
  without rivalry, 0.26 with, from only 27 pairs).
- **Pairwise taking-turns didn't scale.** C266's two rivals alternated cleanly. With many rivals at once, there was no
  clean alternation (in step around zero, not negative): each memory has several rivals pulling at different times, and
  the result is irregular.

## Results

**Part 1** (near pairs, centres 10 apart, no shared cells, no rivalry; 12 trials)

| pair | background | memories kept (bridges) | pulled together (alone → together) | in step | best match (lag) |
|---|---|---|---|---|---|
| alike | full | 100 (6) | 2 → 4 | 0.20 | 0.39 (19) |
| alike | without bridges | 94 | 2 → 2 | −0.01 | 0.25 (20) |
| alike | only bridges | 6 | 3 → 3 | 0.12 | 0.30 (18.5) |
| alike | none | 0 | 2 → 2 | 0.07 | 0.19 (21.5) |
| different | full | 100 (8.2) | 4 → **8** | **0.41** | 0.59 (14) |
| different | without bridges | 92 | 3 → 3 | **−0.02** | 0.21 (26.5) |
| different | only bridges | 8.2 | 3 → **8** | **0.31** | 0.49 (13.5) |
| different | none | 0 | 3 → 2 | 0.11 | 0.22 (29) |

With the full background or only bridges, the smaller memory was on more with the bigger active (33% to 45%; 34% to
43%); without bridges, not at all (33% to 33%).

**Part 2** (40 of 100 memories half cued; 4 sheets)

| | rivalry off | rivalry on |
|---|---|---|
| periods alone (middle half) | 65 (52–80) | 65 (52–80) |
| periods together (middle half) | **50 (44–55)** | **68.5 (42–163)** |
| on, alone → together | 45% → 67% | 45% → 33% |
| regions (groups at in step 0.5+) | 14, 4, 3, …; 11, 6, 5, …; 17, 15, …; **33**, 3 | largest 4, 6, 7, 4; mostly pairs |
| left alone (of 40) | 13, 5, 3, 4 | 24, 19, 22, 15 |

**In step by distance between centres** (sharing cells / not sharing; pulled within 10%, alone → together)

| distance | rivalry off: sharing | rivalry off: not sharing | rivalry on: sharing | rivalry on: not sharing |
|---|---|---|---|---|
| 0–8 | 0.55 (13% → 59%) | (1 pair) | 0.13 (14% → 23%) | (1 pair) |
| 8–16 | 0.37 (18% → 44%) | 0.22 (19% → 36%) | 0.08 (18% → 14%) | −0.04 (19% → 8%) |
| 16–24 | – | 0.17 (16% → 32%) | – | 0.00 (17% → 7%) |
| 24+ | – | 0.08 (16% → 28%) | – | 0.00 (17% → 7%) |

## Reading it

**Bridges carry rhythm.** A memory that shares cells with two others gets partly lit by whichever of them is on, and
passes that on to the other. Six to eight such bridges were enough to carry most of the pull in Part 1.

**Without rivalry, chains of sharing make one rhythm.** On a sheet where many memories are active, almost every memory
overlaps some other active one, which overlaps another, and so on. Each link pulls its two ends into step (C266), so the
pull runs along the chains and a common beat spreads across regions, sometimes most of the sheet. The common beat is
faster than the memories' own because each is being relit by its partners as well as its cue (C265: more relighting,
faster beat).

**With rivalry, nothing settles.** Each memory now has several rivals around it, each taking a turn at a different time,
and partners whose help is cut short by those rivals. Two rivals alternate cleanly; many rivals together don't find a
shared pattern here, and each memory's beat gets interrupted at irregular times, so rhythms spread out and fall out of
step, even across shared cells.

**Taken together:** whether a sheet hums with one rhythm or breaks into many irregular ones depends on the balance between
sharing (pulls into step) and rivalry (pushes apart). These runs saw only the two ends of that balance.

## What it means (observations for the table)

- **Rhythm passes between unlinked memories through memories that bridge them.**
- **Without rivalry, many active memories converge on a shared, faster rhythm**, spreading in regions along chains of
  shared cells, sometimes across most of the sheet.
- **With rivalry, many active memories don't settle**: rhythms spread wider than alone, fall out of step, and form only
  tiny groups. Clean alternation between two rivals doesn't scale to many.
- **No travelling waves** were seen, with or without rivalry.

## What was given by hand (how much to trust it)

Cues held at half (C265: cue strength sets rhythm, so the converged beat depends on it), 40 of 100 active, uniform
tiring, inhibition at reach 4 and β 1 (one strength: everything between none and this is untested), 4 sheets in Part 2
(regions vary a lot between sheets), the 0.5 threshold for joining a region.

## Noted, not pursued

Rivalry strength between none and β 1 (is there a point where regions give way to disorder, and anything in between, such
as patchwork rhythms with clean borders?); fewer or more active memories; an outside push (C264) on the disordered sheet
(can a rhythm pull it into order?); a visual of the sheet blinking, to look for patterns these readings can't see.
