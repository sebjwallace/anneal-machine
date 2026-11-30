# C237 · Brief and lasting strain: findings

Run: `RULE=gate node run.js` and `RULE=duration D=10|30|100 node run.js` (about a minute each). Deterministic
(mulberry32). Design and expectations in hypothesis.md, written before any code was run. Date: 2026-11-30. An
exploration, as agreed with the owner.

**Disclosed fix after the first run** (kept in `first-run/`). The strain check counted a part as strained whenever its
linked partner was refused, even while the part itself was off. A part calls its partner only while it is on, so it can
only be strained while on. Fixed. The learning results were unchanged (forming needs both parts on, so the gate never
saw the difference); the measured strain episodes changed from meaningless (median 133 sweeps, the whole time the other
object was on) to the figures below. C236's code has the same check and the same (harmless) flaw; its results stand.

**Accepted crutches:** as C236; the cut-off D is a choice, so three values are reported.

## How long strain lasts (under C236's gate, which leaves the dynamics closest to clean)

| Where | episodes | median | middle half | longest tenth from |
|---|---|---|---|---|
| handovers (schedule 3, objects together) | 408 | **1 sweep** | 1 to 3 | 18 |
| behind a wrong link (schedule 4, objects separately) | 1,130 | **54 sweeps** | 22 to 72 | 90 |

**The two strains really are different.** Strain at a handover is brief: usually one to three sweeps, as the outgoing
part lets go. Strain behind a mistake lasts: as long as the true object is on, tens of sweeps at a time.

## Learning with a duration rule (learning held back only while strain is brief)

| Rule | schedule 3: wrong links · swapped | schedule 4: correct links · wrong links · swapped |
|---|---|---|
| plain (C235) | 0.66 · 13% | 2.00 · 1.16 · 18% |
| gate (C236) | **0.00 · 1%** | 1.00 · 1.00 · 47% |
| duration, D 10 | 0.54 · 12% | 2.00 · 1.08 · 16% |
| **duration, D 30** | **0.18 · 4%** | **2.00 · 1.02 · 14%** |
| duration, D 100 | 0.00 · 1% | 1.12 · 1.00 · 45% |

(Schedules 1 and 2 behave as before under every rule: separately, perfect; together only, a muddle.)

## What it showed

**The substrate can tell a transition from a mistake by how long the strain lasts, mostly.** With a cut-off of 30 sweeps,
learning stayed nearly clean through handovers (0.18 wrong links, 4% swapped) and still learned the correct links after
an early mistake (2.00 of 2), which C236's gate couldn't.

**But it's a trade-off, not a clean split.** A few handover strains last long (the longest tenth from 18 sweeps), and a
few strains behind mistakes are short (the middle half starts at 22). So a short cut-off (10) lets handover leaks back in,
and a long one (100) behaves like the gate and blocks correct learning again. No cut-off gets both perfect.

**The early wrong links stay.** Nothing removes them, so after "together first" the test still swaps 14% of the time.
The duration rule lets the right links form beside the wrong ones; it doesn't undo the wrong ones. Removing a mistake's
effect would take the right links outcompeting the wrong ones (the owner's nothing-breaks view), untested.

## For the taxonomy

No new element: forming, strain and rhythms together. What it adds: **strain carries time information.** Brief strain
marks a transition, lasting strain marks a misfit that stays. A learner that holds back on brief strain but not on
lasting strain gets most of both: clean learning through transitions, and correction after mistakes.

## Against the expectations

- Handover strain brief, mistake strain tens of sweeps: **right** (median 1 against 54), with overlap in the tails.
- A D between them keeps schedule 3 clean and learns correct links in schedule 4: **mostly right** at D 30 (0.18 wrong
  links, not zero).
- Wrong links from early on stay: **right.**
- Too small a D leaks; too large behaves like the gate: **right.**
