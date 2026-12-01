# C265 · What sets a memory's rhythm: findings

Run: `node run.js` (about 75 seconds); `node lab/test-gated.js` first (seven tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. The owner's global-selection idea was left alone, as
asked; nothing here assigns a rhythm to any memory. **Nothing was changed after the run, and no checks were added.**

**Accepted crutches:** memories placed at random; the cue held; tiring the same for every cell; one radius;
temperature; 8 trials per setting, 128 memories in Part 2.

## In short

**Yes: with tiring the same everywhere, memories still blink at different rhythms, set by their own structure and by
how strongly they're cued. Their surroundings didn't matter.**

- **Size sets it.** Bigger memories blink slower and more regularly: 24 cells about every 50 sweeps (erratic), 48
  about every 65, 96 about every 95 (tight, trials 78 to 122). Doubling the size roughly added half again to the period.
- **Compactness sets it.** A memory packed into a small patch blinked slowly and very regularly (patch 5: about 102
  sweeps, every trial between 91 and 112, rhythm 0.80). Spread out wide, it blinked weakly and erratically (patch 12:
  rhythm 0.37, trials anywhere from 39 to 237).
- **The cue sets it.** More of the memory held, faster beat: a third held about 88 (erratic), half 65, two thirds about
  43 (tight).
- **Crowding and overlap didn't.** 30, 100 or 300 other memories on the sheet gave the same rhythm (66, 65.5, 69.5),
  and across 128 of a sheet's own memories, how many others each shared cells with made no difference (thirds 70, 69,
  66.5; correlation −0.15). My guess that overlapping memories would be held up or pulled along was wrong at this
  temperature.
- **Ordinary memories on one sheet already differ.** Same size, same patch, same cue: the middle half of 128 memories
  blinked between 57 and 82 sweeps. Overlap doesn't explain that spread; what does, and whether a given memory keeps the
  same rhythm from run to run, wasn't tested.

## Results

**Part 1** (8 trials each; period is the median, with the middle half of trials)

| what changed | setting | period | middle half | rhythm | on |
|---|---|---|---|---|---|
| size | 24 | 50 | 33–203 | 0.50 | 26% |
| | **48 (base)** | **65.5** | **54–86** | **0.66** | **50%** |
| | 96 | 95 | 88–115 | 0.70 | 63% |
| spread (patch radius) | 5 | 102 | 99–107 | 0.80 | 63% |
| | 12 | 98.5 | 62–183 | 0.37 | 22% |
| cue held | a third | 88 | 66–294 | 0.36 | 23% |
| | two thirds | 42.5 | 41–49 | 0.72 | 58% |
| crowding (others) | 30 | 66 | 53–85 | 0.71 | 50% |
| | 300 | 69.5 | 55–107 | 0.59 | 52% |

**Part 2** (128 of the base sheets' own memories, each cued by half)

| overlap third | shares cells with | of its cells shared | period | middle half | rhythm | on |
|---|---|---|---|---|---|---|
| least | 3–12 others | 57% | 70 | 62–84 | 0.67 | 43% |
| middle | 12–15 | 70% | 69 | 52–86 | 0.68 | 44% |
| most | 15–22 | 77% | 66.5 | 57–76 | 0.73 | 46% |

Correlation of period with others sharing: −0.15; with share of cells shared: −0.08. A rhythm was found for 127 of 128.

## Reading it

**One picture fits all three things that mattered: how firmly the memory holds itself up, against how hard it's
relit from outside.** A memory blinks because its cells tire while on until they can't stay on, then recover while off
until they relight. A bigger or more compact memory has more fellows within each cell's reach, so each cell's gates are
held further above threshold, and it takes longer for tiring to wear them down: a slow, steady beat. A spread-out or
small memory sits closer to its threshold, so noise decides when it drops and relights: erratic. A bigger cue relights
it sooner after it drops, which shortens the off part of the cycle: a faster beat. This is a reading, not something the
run separated out.

**Neighbours didn't enter into it because they weren't on.** With one memory cued and no inhibition, the other
memories are mostly dark, so sharing cells with them gives the cued memory nothing to push against or lean on. Overlap
with memories that are themselves active is a different question.

## What it means (observations for the table)

- **A memory's rhythm is set by its own structure (size, compactness) and by how strongly it's cued**, even when every
  cell tires the same.
- **Bigger and more compact: slower and steadier. Smaller or spread out: faster or erratic. More cue: faster.**
- **Overlap with quiet neighbours, and crowding, don't change it.**
- **Ordinary memories already differ in rhythm** by about a factor of 1.4 across the middle half of a sheet, for reasons
  not identified here.
- Related to C264: since resonance peaks near a memory's own rhythm, differences like these are what a rhythmic push
  would have to act on, if it were to treat memories differently. (Noted; not pursued, as the owner asked.)

## What was given by hand (how much to trust it)

Uniform tiring, the cue held (the cue's size changes the rhythm, so everything else was compared at half held), one
radius, no inhibition, one memory active at a time, 8 trials per setting (the small and spread-out memories were erratic,
so their medians are loose).

## Noted, not pursued

The same memory run many times, to see whether its rhythm is its own or noise; what explains the spread between ordinary
memories (the exact layout of their cells within reach of each other?); rhythm when neighbours are active too
(overlapping memories cued together); rhythm with inhibition on; whether a cue's strength could be read off as a rhythm
(more cue, faster beat).
