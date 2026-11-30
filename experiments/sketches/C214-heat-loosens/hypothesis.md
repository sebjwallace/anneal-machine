# C214 · Heat loosens: hypothesis and design

Written before the run. Date: 2026-11-30. The owner chose this after C213.

## What C213 left

Heat used only to steer seeds did nothing, because a seed's starting place is forgotten as soon as its cue is lined up
across the page. The unexplained letters are mostly misfit, not missing words: a held piece grabbed part of a word
("en | ought | o | g | i | v | e"). And early mistakes freeze: "them | arch | hare" for "the march hare". The rules only
form pieces; nothing breaks a held piece at the place where it fits badly. In annealing, heat does two jobs: it chooses
where the material moves, and it loosens it there so it can re-form. This gives heat the second job.

## Design

Base: C213's best arm, unchanged: one continuous run over the re-read page (kept pieces and loose letters are one symbol
each), random seeds, both-edges growth, the energy rule, phases 2 to 7 then four more at 7, three batches of 200 seeds a
phase.

**Loosening, after every batch, at 200 places.** Heat at a letter is what the cheapest reading charges for it (as in
C213). A hot place is a run of hot letters. At each chosen hot place:
1. The held pieces on either side are let go there: the window is the hot run plus the whole symbol on each side, back
   in its letters. Held cuts inside the window are ignored.
2. That window is compared again, keeping the hot place in the comparison: small cues taken from the hot letters are
   lined up at every place they occur on the page, in letters, and grown to their edges (the same both-edges rule).
   Grown pieces are kept as candidates only if, at this place, they cover at least one hot letter and stay near the
   window. Each such piece is grown once more from itself (so it can grow on the side it didn't grow first).
3. The candidates join the seeds' candidates, and the energy rule decides as always. Nothing else is forced: if a better
   cut is kept, the next re-reading of the page uses it, and the old piece is let go at that place because the cheapest
   reading no longer picks it there. A held piece disappears only if, everywhere, it no longer pays.

**What counts as hot (two arms):** *unexplained*: letters no kept piece covers. *Warm*: letters costing at least half a
letter's worth, which also takes in letters inside rare, costly pieces ("arch" in "them | arch | hare"). The threshold of
half is a choice, not derived; disclosed.

**Control:** the same loosening at 200 *random* places. If this does as well as the hot arms, the gain comes from comparing
in letters again, not from heat.

## Measures

As C213 (unseen last tenth): words whole, cuts at a word gap, coverage, read in whole phrases, cuts inside noun phrases
against at punctuation; unexplained share of the learnt page. Also how a few known trouble spots are read at the end:
"the march hare", "dormouse", "temper", "floor", "give", "neighbors", "whole".

## Predictions

Unexplained arm: the unexplained share falls (9% towards 5 to 6%) and words whole rises a few points; "temper" and
"floor" mend. It can't touch "them | arch | hare", because no letter there is unexplained. Warm arm: also mends some
frozen mistakes like that one, but it may also break good rare pieces (names) and churn. Random control: some gain too,
since any re-comparison in letters can find missed pieces, but less than the hot arms. If the control matches the hot
arms, I'll say heat is not what helped. Whether the run climbs past its stall: I expect a little, not much. The stall
comes from the energy rule's pricing of rare long pieces, and loosening doesn't change that.
