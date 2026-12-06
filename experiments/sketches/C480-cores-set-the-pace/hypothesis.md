# C480 · Cores set the pace, the rim passes it on: hypothesis

Date: 2026-12-06. The owner said go, after C479.

## Why
C479: on C375's module tissue, each module kept its own beat only when the rim (the tissue between modules) was silent, which cut the modules apart. When the rim beat on its own, it locked everything into one rhythm, even at a quarter conduction. The reason: every cell was an oscillator with nearly the same pace, and same-pace oscillators lock even when weakly coupled.

C479's corollaries proposed two changes:
- the **core sets its module's pace** (it charges faster);
- the **rim only passes a beat on** (it fires when kicked but never on its own).

The aim is modules that keep their own rhythm yet still feel each other: waves that sometimes cross the rim and sometimes don't.

## The setup (as C479 Part 2, except the charges per role)
- Same tissue: C375 800 cells, seeds 1 and 2, held still; touch 2 spacings.
- Charge per step: `v += gain − leak·v`, leak 0.012, fire at 1, rest 40. Each cell's gain is spread at random:
  - **core:** 0.0145 ± 5%. Faster than anything else, with real differences between cells, so modules differ in pace (each module paced by its fastest core cell);
  - **middle:** 0.013 ± 2%, as before, so on its own it beats slower than its core;
  - **rim:** 0.011 ± 2%. Its charge settles at about 0.92, just below the threshold of 1, so it never fires unless kicked: it passes beats on.
- Kick 0.12 × sender's conduction × receiver's conduction. Core and middle conduct at 1; the rim at **c = 1, 0.6, 0.4, 0.25**.

## Measures (steps 2,000 to 8,000)
As C479:
- own-beat share per module;
- periods per module and their spread;
- rim firings per cell per cycle.

Added:
- **Locked pairs:** for each pair of touching modules (rim or middle cells of the two within touch), whether their core bursts keep a steady time offset. A pair counts as locked if the offset's spread over the run is under 15 steps.

## Expectations
- **c = 1:** the fastest core takes over the whole body: one beat, own-beat share low, periods all equal (the left panel of C479 again, but now paced by a core).
- **c = 0.25:** kicks through the rim are 0.03 core-to-rim and 0.0075 rim-to-rim. The rim then barely conducts, so modules beat alone: own-beat share near 1, periods differ, few locked pairs.
- **Somewhere between (0.6 or 0.4):** the in-between state. Own-beat shares are spread between 0.4 and 0.8. The rim fires often but less than once per cycle, some pairs are locked and others drift. That is the target.
- **Risk:** the change is still a switch, with no in-between, because rim conduction either carries a wave or doesn't. If so, the next thing to try is the rim's resting charge (how close to threshold it sits), not its conduction.
