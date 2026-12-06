# C481 · Growth at each module's heartbeat: hypothesis

Date: 2026-12-06. The owner said move on to the next experiment, after C480.

## Why
- **C468:** dividing where the heartbeat starts grew one long finger. There was one dominant beat and nothing to set a size.
- **C480:** on the body plan's module tissue, cores that pace their modules plus a rim that only relays gave each module its own rhythm over a range of rim conduction. Waves still crossed, and neighbours drifted.

The question now: **if each module's own beat drives growth, does the body grow one outgrowth per module (a repeated row, with some irregularity) instead of one dominant finger?**

## The tissue and the world
- **Tissue:** C375's 400-cell tissue, seeds 1 and 2 (8 and 7 modules), scaled up into the expression engine's units so the median nearest-neighbour distance is 0.037. Kinds 0 core, 1 middle, 2 rim, from C375's roles.
- **Engine:** `gene-catalogue/engine.js`, with personal space 5 over 0.035 and every pair of kinds cohesive (C462's 0.25 over 0.035 to 0.07), as in C468. The tissue is free to move; nothing else holds modules together: roles are labels each cell keeps. First 500 steps settle with no charge.
- **Growth:** unborn cells are parked out of reach, as in C468 (the engine has a fixed number of cells). Cap 800 cells.

## The beat (C480's charge)
- **Charge per step:** `v += gain − leak·v`. Leak 0.012, fire at 1, rest 40.
- **Gain:** core 0.0145 ± 5%, middle 0.013 ± 2%, rim 0.011 ± 2%. The rim is below threshold, so it fires only when kicked.
- **Kick:** 0.12 × the sender's conduction × the receiver's conduction. Core and middle conduct at 1; the rim at c.
- **Signal reach (who kicks whom):** cells within 0.085, about 2.3 nearest-neighbour distances. C480's 2 spacings gave a mean of 12.5 neighbours; the mean here is reported. Contact for room is 0.05, as in C468.

## Growth rule (one division per own beat)
- Each time a cell fires on its own (no kick in the 5 steps before), its module grows one cell.
- **Which cell:** the cell **its module's wave reached last** since that module's previous own beat, among cells with room (fewer than 5 cells in contact). A cell's module is the module whose wave it last fired in.
- If no such cell has room, nothing grows, and the skip is counted.
- The daughter is placed 0.03 away, pointing away from the parent's neighbours (±0.5 rad jitter), as in C468. It takes the parent's kind and module.
- This differs from C468, where the pacemaker itself divided. Here the pacemaker is a core cell deep inside its module, with no room. So growth goes to where its beat ends: the module's far edge, which on the body's surface is the outside.

## Arms (2 seeds each, up to 40,000 steps or 800 cells)
- **c = 0.25:** modules keep their own beat (C480).
- **c = 0.4:** partly.
- **c = 1:** one beat. The fastest core runs everything, so its wave ends decide all growth.
- **random:** c = 0.25 timing, but the dividing cell is any cell with room. Same rate, no place.

## Measures
- **Births per module** (by the module that grew the cell). How many modules took at least 10% of births.
- **Outgrowths:** births binned by direction from the starting tissue's centre into 24 sectors. A peak is a run of sectors above twice the mean; count the peaks.
- **Skips**, and the shape readings from C468 (elongation, reach over size), at 600 and 800 cells.
- Pictures and a video. Judging by eye counts here, as in C468.

## Expectations
- **c = 1:** growth from one place, or two, like C468's fingers. Few outgrowths.
- **c = 0.25:** modules on the body's surface each grow at their own far edge, giving roughly one outgrowth per surface module, spaced around the body. Inner modules grow little or not at all (no room at the end of their waves); their skips are counted.
- **c = 0.4:** in between.
- **random:** an even, roughly round growth: no peaks.
- **Risks:**
  - Without module forces, growth may smear the modules, so roles stop matching places. Watch whether outgrowths keep their module's colour.
  - Outgrowths built of rim or middle cells may not keep up the beat. A rim tip relays only, so the module's wave must reach it.

## Part 2 (added after Part 1, before it ran)
**What Part 1 showed.** The tissue came apart in every arm, the random control included. At step 0 (after settling) the scaled snapshot is a dense blob with a sparse **halo** of cells around it, and most of the modules (5 of 8 in seed 1) sit in the halo as clusters of 2 to 4 core cells. C375 held the halo on with a long-range smooth body pull. The engine's cohesion reaches only to 0.07, so the halo cells were islands from the start, and growth turned them into separate fragments (`part1/sheet-at-0.png`, `part1/sheet-at-1500.png`). No arm can be read: the outgrowth counts mix fragments with outgrowths.

**The one fix.** During the 500 settling steps only, every cell gets a gentle constant pull of 0.03 towards the centre (about 0.1 of movement over the settle), so the halo joins the body before the beat and growth start. The pull is then switched off. This is a setup crutch, disclosed. A one-seed pilot (c = 0.25, seed 1, 1,500 steps) is looked at before the full run, to check the body stays whole.

**Pilot 1 (looked at, not used):** the pull on every cell squeezed the body (mean signal neighbours 38 against 13), because the pulls add up into pressure at the centre. **Pilot 2 and the run:** the same pull, only on cells touching fewer than 3 others (loose cells), so the halo walks in until it touches and the body is not compressed.

Expectations are unchanged.
