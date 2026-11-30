# C217 · Strain and its cause: findings

Run: `BETA=5 node run.js` (main; also BETA=3 and BETA=10, same conclusions). About 2 minutes. Deterministic. Design
and predictions in hypothesis.md, written before any code was run. Date: 2026-11-30.

## Disclosed changes, in order

1. **First run (pair bonds), flooded.** As designed, each sum was bonds between pairs of its digit cells, with
   exclusion 2. With 110 overlapping sums, cells held each other up through many sums at once: the middle ended with
   six digits on together, places outside the page filled in, strain was everywhere, and the heat rule fired about 5,000
   times a run and raised the strain. Kept in `pairwise/` (`out-first-run-flooded.txt`).
2. **Three fixes to the pair-bond version, then rerun** (`pairwise/out-beta3|5|10.txt`): exclusion run at 3, 5 and
   10, since overlapping sums give a cell more support than one sum does; a page marks which places are in play, and cells
   at the others stay off; "strain" counts only a completion that is called for (support enough to come on) and
   refused, as in C216, where one partner was enough to call.
3. **The pair-bond version can't add (part 1 below), so assemblies were rebuilt as wholes.** Each sum has a cell of its
   own, and there are no bonds directly between digits. This is the version all results below come from.
4. **"Who blocks whom" was added** after the first whole-assembly results, to ask the cause question directly. Its first
   count included every passing flicker (most assemblies collected dozens of partners), so only conflicts that held for
   at least half the settled sweeps of a run are counted.

**Accepted crutches:** sums, places, strengths and thresholds all set by hand; the fault placed by hand; places in play
given by the page.

## 1. Bonds between pairs can't hold a sum

In the pair-bond version, even "2+3=?" with no contradiction settled the middle on a random digit: 9 (19%), 8 (19%), 6
(17%), almost never 4. The reason is structural. The middle "9" gets one push from the "2" (through "2+7=9") and one from
the "3" (through "6+3=9"), and that is exactly as much as the "4" gets from "2+3" itself. Every middle digit is
called equally. Bonds between pairs can't tell "2 and 3 together" from "2 with something and 3 with something else".
C216 worked only because its three words barely overlapped.

**So an assembly has to be a whole, not only bonds among shared cells.** In the rebuilt version each sum has a cell of
its own. That cell comes on only when two of its digits are on together (each gives it 1, threshold 1.5), and when on it
calls each of its digits (2). Digits at the same place exclude each other (5). With that change, "2+3=?" settles to the
substrate's answer 99% of the time, and every page that never touches the fault is strain-free (0.46, the noise floor).

## 2. Where strain shows (β = 5; 200 runs each)

| Page | Substrate | Middle settles to | Total strain | Strain sits on | Assemblies called but refused |
|---|---|---|---|---|---|
| "2+3=?" | with "2+3=4" | 4 (99%) | 4.4 | first "1", second "2" | "2+2=4" 98%, "1+3=4" 98% |
| "2+3=5" | with "2+3=4" | 5 (100%) | 2.5 | middle "4" | "2+3=4" 99% |
| "2+3, then +1 = 6" | with "2+3=4" | 4 (71%), 5 (23%) | 8.6 | middle "5", end "5", third "2", second "2", first "1", middle "4" | "5+1=6" 72%, "4+2=6" 67%, "4+1=5" 67%, "1+3=4" 66%, "2+2=4" 66%, "2+3=4" 33% |
| same | correct | 5 (95%) | 1.5 | (noise) | (noise) |
| "2+4, then +1 = 6" (page mistake) | correct | 6 (49%), 5 (47%) | 7.0 | middle "5" and "6", end "7", third "0", second "3", first "1" | "5+1=6" 53%, "2+4=6" 51%, "6+1=7" 49%, "6+0=6" 49%, "2+3=5" 47%, "1+4=5" 47% |
| "4+1=5", "5+1=6" | with "2+3=4" | – | 0.46 | none | none |
| "1+3, then +1 = 5" | with "2+3=4" | 4 (96%) | 3.2 | first "2" | "2+3=4" 96% |
| "2+3, then +1 = 5" (agrees with the fault) | with "2+3=4" | 4 (93%) | 5.1 | first "1", second "2" | "2+2=4" 92%, "1+3=4" 92% |

### A fault strains the substrate even when the page doesn't contradict it

Predicted: "2+3=?" would be quiet, because nothing on the page contradicts the fault. Wrong. Once "4" is in the middle,
other sums that are correct come part-way on: "2+2=4" has its "2" and its "4" and calls for a second "2"; "1+3=4" has its
"3" and its "4" and calls for a first "1". The page refuses both. So **a wrong assembly clashes with the rest of what
the substrate holds, not only with the world.** Arithmetic is tightly woven: a wrong sum's output fits other sums'
patterns that its inputs don't. The same shows on a page that only uses "1+3": "2+3=4" comes part-way on through the
shared "3" and "4" and calls for a "2" the page refuses. And even on a page that agrees with the fault ("2+3, then +1 =
5"), the substrate is strained by its own inconsistency.

### When the world contradicts it, strain falls downstream or on the fault, depending on which way the tie breaks

On "2+3, then +1 = 6", the middle is a contest: "2+3" calls for 4, and "?+1=6" calls for 5.
- **4 wins (71%).** The strain falls downstream and around: "4+1=5" calls for an end "5" (refused by the written 6);
  "4+2=6" calls for a third "2" (refused by the written 1); "5+1=6" calls for a middle "5" (refused by the 4). Plus the
  same self-inconsistency upstream ("2+2=4", "1+3=4").
- **5 wins (23%).** The strain falls **on the fault itself**: "2+3=4" is called and refused at the middle.

So which way the contest goes decides whether the symptom or the cause carries the strain. With the noise of this
network, the fault's side usually wins, because both its inputs are held while "5+1=6" also has to fight for its
middle.

### A mistake written on the page: the strain names the correction

With a correct substrate and the page "2+4, then +1 = 6" (the "4" is the mistake), the middle splits evenly between 6
(from "2+4") and 5 (from "?+1=6").
- **When 5 wins (47%)**, "2+3=5" comes on and calls for a **second "3"**, refused by the written 4. "1+4=5" calls for a
  first "1", refused by the written 2. The strain lands on the mistaken place and names the digit that would fix it.
- When 6 wins, the strain sits downstream instead ("6+1=7" wants an end "7", "6+0=6" a third "0").

This is the owner's question answered in the small: yes, the strain can show at the cause, and even show what would fit
there. But only when the contest goes the cause's way. Half the time it shows downstream.

### Finding the cause by comparing pages

Counting conflicts didn't single out the fault. In the "who blocks whom" record (distinct partners, settled conflicts
only), "4+1=5" has 28 partners and "2+3=4" has 27. "4+1=5" is correct; it is just caught downstream on every chained
page. Counting is the wrong tool here.

Comparing pages does single it out. Every correct assembly in the cluster has a page where it stands alone and is
quiet: on "4+1=5" and "5+1=6" there is no strain at all. "2+3=4" has no such page. Its own page, "2+3=?", with nothing
contradicting it, is strained by "2+2=4" and "1+3=4". So **the fault is the assembly that is never quiet, even on its
own**, and the correct ones are exonerated by the pages where they relax. That is intercomparing across situations,
not counting.

## 3. Heat forms new structure (additive only)

Rule: strain at a cell adds up as heat while the page is held; at 20 it is released by forming a new assembly. For each
assembly calling the refused cell, the new assembly binds that assembly's digits that are on with the digit that refused
it. Nothing is removed. Held 400 sweeps, 200 fresh substrates each, then probed without learning.

| Held page | Main new assembly | Strain on the held page, before → after | "2+3=?" after | "4+1=?" after | "2+3, then +1 = ?" after |
|---|---|---|---|---|---|
| "2+3=5" | **"2+3=5"** (100% of runs) | 2.5 → 2.5 | 4 51%, 5 46% | 5 95% | 5 46%, 6 43% |
| "2+3, then +1 = 6" | **"4+1=6"** (84%); "2+3=5" only 15% | 7.4 → **9.7** | 4 72%, 5 24% | 5 69%, **6 28%** | 6 50%, 5 39% |

**The patch, as the owner predicted.** On the chained page the strain mostly sits downstream (because 4 usually wins),
so the heat builds there and binds what is there: "4+1=6", a second wrong sum bolted on to hold the first one's output
in place. It doesn't quiet anything. Strain on the page rises, because "4+1=5" still calls for its 5 and now "4+1=6"
competes with it. And it damages a sum that was right: afterwards "4+1=?" answers 6 in 28% of probes. The repair at the
cause ("2+3=5") forms in only 15% of runs, the runs where 5 happened to win the middle.

**Where the strain sits on the fault, the heat repairs the fault.** Holding "2+3=5" puts the strain right on "2+3=4", and
the heat forms "2+3=5" in every run. But additive structure alone doesn't settle it: "2+3=?" afterwards is a tie, 4 51%
against 5 46%. The old and the new are equally good wholes, and nothing in a bare "2+3=?" tips them. That's the
ambivalence the owner described. Downstream, the tie passes straight through: the right answer to "2+3, then +1 = ?"
is 6, and afterwards it ends 6 in 43% of probes and 5 in 46%. Before, it could only end 5, through "2+3=4" then
"4+1=5".

**The patch gets the right answer for the wrong reason.** After the chained page, "2+3, then +1 = ?" ends 6 in 50% of
probes, more than the repair managed. But it gets there through "2+3=4" then "4+1=6": two wrong sums cancelling out.
Judged only by its answers on the page it was trained on, the patched substrate looks better. Judged by "4+1=?", it is
worse.

**Prediction right:** additive bonds don't remove strain by themselves. The old assembly keeps calling for its refused
completion. Strain before and after holding "2+3=5" is the same (2.5).

**A flaw in the release rule, disclosed.** Many runs also form two-digit fragments ("?+3=5", "2+?=5", "4+1=?"): 53%
of runs on "2+3=5". The release binds whatever is on at that instant, and an assembly's own cell can still be on for a
sweep after one of its digits has flickered off. They are noise from timing, not structure anyone would want. Not fixed
here, since the change would come after seeing the results.

## What this says

1. **An assembly must be a whole.** Pair bonds among shared cells can't hold a conjunction ("2 and 3 together"). This
   is the most basic result here, and it applies to everything that follows.
2. **Strain locates trouble but not, on its own, the cause.** On one page, which assembly carries the strain depends on
   how the contest resolves. The cause carries it when the contest goes the cause's way; otherwise the symptom does.
3. **A wrong assembly is strained by what else the substrate holds**, even with nothing on the page against it. In a
   tightly woven domain, coherence with the rest of memory is itself evidence.
4. **The cause is found by comparing situations:** it is the assembly that is never quiet, even alone, while the correct
   ones relax on their own pages. Counting conflicts gave the wrong answer.
5. **Heat that builds structure where strain sits makes patches when strain sits downstream, and repairs when it sits on
   the cause.** And a repair added beside the fault only ties with it, unless context tips it.

## Open, for the next steps

Can the substrate itself do the comparing in point 4, so that heat is routed to the assembly that is never quiet rather
than to where the strain shows? Can context, not strength, make the repair win the tie? And the release rule's timing
flaw should be fixed before heat is used again.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Part A shifted by a few points and its conclusions stand. **Part B changed, and the text above overstates the patch.** With the corrected generator, on the chained page the patch "4+1=6" formed in 49% of runs and the repair "2+3=5" in 48% (β 5; at β 3, 59% and 40%; at β 10, 46% and 49%), often both in one run. The strain on the held page didn't consistently rise (β 5: 8.96 to 8.47; β 3: 9.11 to 10.79; β 10: 9.12 to 9.11). The damage stands: afterwards "4+1=?" answered 6 in 34% of probes (β 5), and "2+3, then +1 = ?" still ended 6 in 50%, partly for the wrong reason. So the patch is a common outcome, as the owner predicted, but not the dominant one: heat that builds structure where strain sits makes a patch or a repair about equally often, depending on how the contest breaks.
