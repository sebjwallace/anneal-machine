# C426 · Setting: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-123 (primitive 3: setting). **Where it sits: frontier primitive.** On the main line: a gene expressed by the engine; setting uses the engine's own blend section.

## Question (the owner's)

Can part of a tissue **set**: bond to its neighbours and stop flowing, while other parts keep moving? Not by freezing particles from outside (an earlier hack), but as a cell state in the genome whose relationships change. And what does a tissue that sets behind a growing, still-fluid rim turn into?

## Design

- **Gene** `genes/setting.json`: C418's one-kind type-blind cohesion (general attraction, local push), growth by birth (a living cell with room, fewer than 5 touching living neighbours, divides after 3 waves; through the hook by parking, C418/C421), pulses from escape timers (30 to 40 steps, C421's short beat), no crawl.
- **Setting, through the engine's blend section**: each cell's state `u` is 0 (fluid) or 1 (set). The blend section adds a relationship weighted by both cells' states: between two set cells (`AA`, weight u_i·u_j) a strong, short attraction (a = 2.0, eight times the cohesion, over 0.035 to 0.06, just beyond the personal radius): a **bond**. Between a set and a fluid cell, or two fluid cells, nothing changes.
- **When a cell sets**: once it has received `setAfter` waves since its birth (so cells set from the oldest, the middle, outwards); set cells stop dividing; they still pass waves on.
- **Arms** (seeds 1 and 2; 200 settling steps, 6,000 with pulses; up to 3,200 cells; box world side 8):
  - **fluid** (no setting: control), **set after 6 waves**, **set after 12 waves**.

## Readings (every 500 steps)
- Living and set cells; **movement**: mean distance moved over the last 500 steps by set cells and by fluid cells (alive at both checks); **outline**: cells on the rim (fewer than 4 touching living neighbours) divided by √(living), against the control; pieces (at least 20 cells); pictures and a video.

## Predictions
- **set arms**: set cells move at most 20% as far as fluid cells over the same 500 steps (the core holds while the rim moves).
- **set arms**: a more ragged outline than the control (outline index at least 1.3 times the control's at the end), because the rim grows against a core that cannot rearrange.
- **set after 6** more ragged than **set after 12** (less fluid tissue at the rim).

## Part 2 (added after Part 1's runs, before Part 2 was run)

**Why Part 1 failed (readings and by eye, `sheet.png`).** The bond made things worse, not stiller. **Set after 12**: every cell had set by about step 3,500, and set cells kept moving about 0.2 per 500 steps (the fluid control: 0.0007 by the end), jittering about 0.045 every 10 steps; the colony tore into dense knots and scattered cells (5 and 7 pieces). **Set after 6**: cells set after about two divisions, so growth stopped at about 300 cells; the colony broke into small separate clusters (5 and 6 pieces) and then nothing moved at all. My reading: the bond was too strong (eight times the cohesion) and reached too far (to 0.06, past the touching distance of about 0.04), so it pulled in more than the touching neighbours and crushed cells into knots, while the stiff, strong pull overshot each step and kept them vibrating. A secondary flaw: the readings compared set and fluid cells in the same window, but in these arms any cell alive at two checks 500 steps apart had already set, so there were no fluid cells to compare with; Part 2 compares set cells with the control's cells in the same window.

**The one fix: a narrow, moderate bond.** The blend `AA` relationship becomes a = 0.8 over 0.033 to 0.043 (peak at 0.038, close to the natural spacing of touching cells), so it holds only touching set neighbours at their spacing instead of pulling in further ones. Everything else unchanged.

**Arms (seeds 1 and 2):** **set after 6, bond 2**, **set after 12, bond 2** (control: Part 1's fluid arm).

**Predictions:**
- Set cells move at most 20% as far as the control's cells over the same 500 steps, in the last 2,000 steps.
- No knots: the colony stays one piece (at most 2 pieces of 20 or more).
- Outline: at least 1.3 times the control's (ragged, because the rim grows against a core that cannot rearrange).
