# C268 · Between hum and break: findings

Run: `node run.js` (about 2 minutes), then `node make-viewer.js` to build `viewer.html`; `node lab/test-gated.js` first
(seven tests). Deterministic. Design in hypothesis.md, written before any code was run, including the three strengths
the viewer records. Date: 2026-12-01. **Nothing in the run was changed after it.** The viewer's colours were adjusted
after looking at it (held cue cells dimmed, so they don't drown the rest; uncued cells given a colour apart from the
regions'); that changes only the picture, not the data. Published as an artifact:
https://claude.ai/artifact/TY12qGSnMgTtYFXZqBhm19

**Accepted crutches:** 40 memories cued at half; tiring the same for every cell; one radius; inhibition's reach; the 0.5
threshold for joining a region; 6 sheets.

## In short

**Rivalry breaks regions up gradually, and very early. Even at a tenth of full strength, the largest region halves; by
about a third, regions are down to two or three memories and most memories blink alone. There's no sudden jump and no
clean middle setting where regions hold with neat borders. Looking closer at no rivalry also corrects C267's picture:
even then, it's a patchwork of several regions, some keeping different beats, not one hum.**

- **No rivalry is already a patchwork.** The largest region per sheet was 9 to 25 of 40 memories, with 1 to 6 groups of
  3 or more per sheet, and those groups' own rhythms differed: on one sheet 28.5, 41, 45, 48, 52 sweeps; on another 38,
  40.5, 58.5. C267's 33-of-40 sheet was the high end. Separate regions are by definition not in step; some share a pace
  at different moments, others keep their own pace.
- **A little rivalry breaks it fast.** At β 0.1, the largest region dropped to 5 to 12 and memories alone rose from 1 to
  8 per sheet to 6 to 18. At 0.2, largest 3 to 8, alone 15 to 31. From 0.35 on, regions were two to four memories and
  21 to 31 of the 40 were alone.
- **Bridges are the first to go.** Memories close by that share no cells were in step at 0.22 with no rivalry, 0.11 at
  β 0.1, and 0.00 by 0.2. Memories that share cells held on longer (0.55, 0.40, 0.20, then under 0.1 from 0.35). So
  rivalry cuts the indirect pull through bridges first, then the direct one.
- **Taking turns never took over.** Close pairs clearly alternating rose from 1% to at most 7% (at β 0.5). The neat
  alternation of two rivals (C266) never became the sheet's pattern.
- **Rhythms slow and spread as rivalry grows.** Middle half of periods: 38–55 with none, 35–66 at 0.2, 37–85 at 0.5,
  42–147 at 0.75. The fastest median was at weak rivalry (42 at β 0.2); from 0.5 on, slower and much more varied. Share
  on fell steadily, 69% to 37%.

## Results (6 sheets of 40 active memories)

| β | periods: median (middle half) | on | largest region per sheet | groups of 3+ | alone (of 40) | in step: sharing, close | sharing, 8–16 | not sharing, 8–16 | far 24+ | taking turns |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 47 (38–55) | 69% | 13, 12, 22, 9, 9, 25 | 4, 3, 2, 5, 6, 1 | 1, 8, 8, 5, 8, 3 | 0.55 | 0.34 | 0.22 | 0.03 | 1% |
| 0.1 | 44 (36–57) | 66% | 12, 6, 5, 7, 5, 9 | 3, 5, 4, 6, 7, 3 | 6, 16, 18, 13, 10, 10 | 0.40 | 0.22 | 0.11 | 0.00 | 1% |
| 0.2 | 42 (35–66) | 62% | 8, 6, 3, 5, 4, 6 | 3, 3, 1, 2, 6, 3 | 18, 20, 31, 20, 15, 21 | 0.20 | 0.11 | 0.00 | 0.00 | 3% |
| 0.35 | 43 (34–68) | 56% | 3, 3, 3, 4, 3, 4 | 1, 1, 1, 2, 3, 1 | 27, 25, 31, 21, 23, 30 | 0.07 | 0.04 | −0.03 | 0.00 | 6% |
| 0.5 | 48.5 (37–85) | 50% | 3, 3, 3, 4, 3, 3 | 1, 2, 1, 1, 2, 1 | 29, 24, 29, 24, 24, 29 | 0.04 | 0.03 | −0.04 | 0.00 | 7% |
| 0.75 | 61 (42–147) | 42% | 3, 3, 2, 3, 3, 3 | 2, 1, 0, 1, 1, 2 | 24, 25, 28, 25, 25, 22 | 0.08 | 0.04 | −0.04 | 0.00 | 5% |
| 1 | 63 (38–136) | 37% | 3, 5, 5, 4, 3, 5 | 1, 3, 1, 1, 2, 2 | 23, 21, 19, 28, 24, 22 | 0.13 | 0.05 | −0.03 | 0.00 | 5% |

Each group's own rhythm, per sheet, in out.txt.

## The viewer

Three strengths recorded on the first sheet (chosen before running): no rivalry, 0.35, 1. Regions there: no rivalry
13 (40 sweeps), 11 (40), 9 (48), 4 (73.5), 2 (160), 1 alone; at 0.35 six pairs or threes, 27 alone; at 1 eight pairs or
threes, 23 alone. The page plays 300 sweeps with a walkthrough. Something visible in it that the numbers don't show:
with no rivalry, many cells of memories that nobody cued light up between the regions. Activity spills over into the
background. With rivalry, that mostly stops.

## Reading it

**Rivalry cuts the long reach first.** With no rivalry, rhythm spreads through bridges (C267), which are partly lit by
neighbours. Partly lit memories are exactly the ones most easily held down by rivals, so even weak rivalry silences the
bridges, and the indirect pull goes. Direct sharing survives a little longer because the shared cells themselves carry
it. Once both go, each memory is on its own.

**No sweet spot here.** I'd hoped the middle might hold regions with clean borders between them. It didn't, at least by
these readings: regions shrank smoothly towards pairs as rivalry rose, and nothing new appeared at any middle strength.

**C267 overstated the hum.** With no rivalry, the sheet looked like one shared rhythm in C267's strongest sheet. Over six
sheets it's usually several regions, sometimes at the same pace and sometimes not.

## What it means (observations for the table)

- **Without rivalry, a sheet of active memories forms a patchwork of in-step regions**, of different sizes and sometimes
  different beats, with activity spilling into uncued memories between them.
- **Rivalry dissolves the patchwork gradually and early**, cutting indirect links through bridges before direct ones.
- **No middle strength gave neat regions with clean borders**, and taking turns never became the pattern.
- **More rivalry: less on, slower and more varied rhythms.**

## What was given by hand (how much to trust it)

The cue (half of 40 memories), one radius, inhibition's reach (4), uniform tiring, the in-step threshold of 0.5 for
regions (a lower one would show bigger regions everywhere), six sheets.

## Noted, not pursued

The spill into uncued memories between regions (how much, and does it carry rhythm too?); rivalry with a longer reach,
so rivals are farther apart than partners; fewer active memories (sparser sheets might keep cleaner regions); an
outside push (C264) on a sheet at middle rivalry, to see whether a rhythm can pull it back together.
