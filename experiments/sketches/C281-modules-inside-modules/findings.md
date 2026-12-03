# C281 · Modules inside modules: findings

Run: `node lab/test-gated.js` and `node lab/test-wiring.js` first (8 and 6 tests); then `ARM=N node run.js`,
`ARM=O node run.js`, `ARM=F node run.js` (about 5 minutes each, run side by side), then `node band.js`. Deterministic.
Design in hypothesis.md, written before any code was run, including the temperature steps, the band's definition and
what would count as "something emerging". Date: 2026-12-02. Backlog B-35. **Where it sits: exploratory.**

**One check added after the first run (disclosed):** nothing ignited in any arm, so `check.js` (`out-check.txt`, about
a minute) asks why: on wiring 0, at five of the mapped temperatures, it holds either the poke (8 cells) or the anchor's
whole 4 × 4 block (16 cells) for 3 sweeps and reads how many held cells are still on 1, 5 and 20 sweeps after release.
It is a diagnostic, not a new map. The first run's outputs are unchanged (`out-N.txt`, `out-O.txt`, `out-F.txt`,
`out-band.txt`, `results-*.json`). As set in the hypothesis, no second map was run: that waits for the owner.

**Accepted crutches:** the hierarchy (blocks of 4, 8, 16, 32, 64; inputs per level 15, 4, 2, 1, 1); fully wired
level-1 blocks; 23 inputs per cell; one gate per cell; t 0.5; inhibition reach 4 and β 1; the poke; the temperature
steps; the 200-sweep limit; the 3-in-a-row rule; two wirings per arm.

**New in the lab:** `lab/wiring.js` describes a sheet's wiring on its own (a list per cell of the cells it listens to)
and builds the gated substrate from it, with the lighting rule unchanged. Arrangements are plain functions; links can be
re-drawn at the same length in a random direction. Meant as the pattern for B-30 to B-36.

## In short

**Nothing spread, in any arm, at any temperature. The band was zero steps wide on nested modules, on one level of
modules and on flat wiring alike, and the three arms were indistinguishable at every step. The arrangement never got a
chance to matter, because the sheet never left the regime where a disturbance dies where it lands. The check found the
reason, and it's the experiment's real lesson: on these rules, a module is a latch, not a relay.**

- **The map ran from frozen to flicker, never to spreading.** Up to 1.2 every poke vanished within a few sweeps, in every
  arm. From 1.6 noise kept a few cells flickering (3 cells on at the end at 1.6, 89 to 93 at 3.0, out of 4,096) and runs
  stopped going quiet. At 3.0 the poke's "avalanche" (mean 11) was the size of the unpoked control's (5 to 15 per wiring): the
  noise, not the poke. No poke anywhere reached a quarter of the sheet; the largest anything got was 23 cells.
- **The band, by the definition set beforehand: none.** No step in any arm had both a poke that mattered and a broad
  spread; the widest spread was 4 doubling bins (2.8, every arm).
- **Where it went:** nowhere in particular. Below 2.4, the few counted cells mostly sat in one 4 × 4 block; from 2.8 they were
  scattered across the whole sheet (level 5 in 45 to 48 of 48 runs, every arm): flicker, not travel. The one difference
  worth a mention: at 1.6 to 2.2 a poke on modular wiring sometimes counted up to 6 to 8 cells (largest 1 to 3 on flat
  wiring). Small, and in both modular arms equally.

## The check: a module is a latch, not a relay

Held cells still on 1, 5 and 20 sweeps after release (mean of 24 anchors, wiring 0), and cells on across the sheet after
50 sweeps:

| temperature | poke of 8, any arm | whole block of 16, arms N and O | whole block of 16, arm F |
|---|---|---|---|
| 0.6 | 0 → 0 → 0 | **16.0 → 15.9 → 15.8** (sheet 15) | 0.2 → 0 → 0 |
| 1.0 | 0 → 0 → 0 | 15.6 → 7.5 → 0 | 0.3 → 0 → 0 |
| 1.4 | 0.2 → 0 → 0 | 14.5 → 0.7 → 0 | 0.3 → 0 → 0 |
| 1.8 | 0.1 → 0 → 0 | 12.5 to 12.8 → 0 → 0 | 0.3 → 0 → 0 |
| 2.2 | 0.7 → 0.1 → 0 | 11.3 → 0.2 → 0.1 | 1.0 → 0.3 → 0.1 |

- **A fully lit module holds itself at a cool temperature, and nothing else does.** At 0.6, a whole 4 × 4 block on
  modular wiring stayed lit for as long as it was watched, and lit nothing else: the sheet held 15 cells, the block
  itself. The same 16 cells on flat wiring went dark at once: they don't listen to each other enough.
- **Half a module never gets there.** A cell needs 11.5 of its 23 inputs on. A poke of 8 gives a block's other cells at
  most 8, so it can't light its own module, let alone the next one; at every temperature it was gone within a sweep or
  two of release.
- **A lit module can't light its neighbour.** Its cells are at most 4 of a neighbouring cell's 23 inputs (the level-2
  links), far below the 11.5 needed, and its neighbours' rivalry pushes against them. Between modules there is no road.
- **Warmth unlatches before it spreads.** As temperature rises, the lit block loses its hold (half gone in 5 sweeps at
  1.0, all gone by 1.8) well before noise lights anything in numbers. There's no temperature where a module both holds
  and passes activity on.

## Reading it

**Why the arrangement didn't matter.** In brain models, wiring of modules inside modules stretches the edge between dying
out and spreading, because activity can live for a while in a module and only sometimes climb to the next level. That
needs activity to be able to climb at all. Here it can't: each cell pools all 23 inputs into one gate and needs half of
them, so the sparse links between modules (8 of 23 in arms N and O, the same lengths scattered in arm F) can never carry
activity on their own. They are outvoted by the cell's own block. The rule a cell uses to combine its inputs set the
regime, and the arrangement of the inputs couldn't move it.

**What the modules did do.** They made islands that can hold a state. Fully wired blocks are latches: on and stay on
when cool, off and stay off otherwise. That is the elemental version of what memories did on earlier sheets (C269: a
released memory latched or went dark), and it appears here from wiring alone, with no memory placed. Flat wiring with
exactly the same lengths of links has no such islands. So clustering decided **whether anything can hold**, not whether
anything can spread.

**Pooling or not pooling.** Earlier sheets gave a cell one gate per memory and took its most open gate: evidence from
different groups was never added up, so a cell could be lit by a small group of its partners while the rest of its
connections stayed quiet. Here one pooled gate makes every link a vote against the threshold, and a minority of links
from elsewhere never wins. That points straight at backlog B-36 (two places to land on a cell): links from another
module landing on a gate of their own, not diluted in the cell's local gate, may be what lets activity cross between
modules. It also suggests that "how inputs are grouped onto a cell" is a structural setting as fundamental as "who is
connected to whom".

## What it means (observations for the table)

- **On a sheet where each cell pools its inputs into one gate and needs half of them, nothing spreads at any temperature,
  whatever the arrangement**: nested modules, one level of modules and flat wiring behave alike, from frozen to flicker.
- **Modules make latches.** A fully lit module holds itself when cool, with no memory placed; the same cells wired flat
  don't hold.
- **Sparse links between modules are mute when pooled with dense local ones.** They can't carry activity alone, so
  modules stay isolated.
- **Warmth unlatches a module before it spreads anything.**
- **How a cell groups its inputs (one pooled gate, or several) may decide more than how the links are arranged.**

## What was given by hand (how much to trust it)

Everything in the crutches list. The decisive choices were the pooled single gate and t 0.5: together they set a
threshold (11.5 of 23) that the poke (8) and the links between modules (at most 4 from one neighbouring module) can't
meet. A different poke, a lower share, or several gates per cell are untested here and could change everything. Two
wirings per arm, 24 pokes each; the check ran on wiring 0 only.

## Noted, not pursued (for the owner to choose)

- **A second map along the gate's share t** (say 0.2 to 0.5 in even steps, crossed with a few temperatures), so a poke
  can light a module and modules can reach each other. This is the most direct next step, and parametrical.
- **Links between modules on a gate of their own** (B-36's two places to land): the same three arrangements, each cell
  with a local gate and a gate for its longer links, lit by its most open gate as on earlier sheets.
- **Modules as latches:** how many can be held at once, whether neighbours' rivalry lets them coexist, and how long one
  holds at each temperature; a substrate of latches is a memory of a kind.

---

## Part 2 · Near and far on gates of their own (added 2026-12-02)

Added in place after the owner's challenge: the cell's structure was always free to change, and Part 1 had changed it
in the wrong direction (pooling every input into one gate). Design in `hypothesis-part2.md`, written before this part
ran, with the arithmetic done beforehand this time. Run: `ARM=N|O|F node run-part2.js` (about 10 minutes each, side by
side), `PART=2 node band.js`. **Part 1 above is unchanged. Nothing was changed after this part's run; one reading was added
after it (disclosed): how many of the 24 pokes fall inside a single 4 × 4 block (4).** The only change: each cell's inputs land on a **near gate** (within 4.5) and a **far gate** (the rest), each
opening at half its own members, the cell driven by its most open gate. Gate sizes are identical in every arm (near 15 to
20, far 3 to 8). Temperature 0.1 to 1.5 in steps of 0.1.

### In short

**Still no band in any arm (zero steps wide in all three), but the change did something, and it sharpened the picture.
On modular wiring a poke now lit its own module about one time in four and the module held, at every cool temperature;
on flat wiring it never did. But no lit module ever passed activity to another. From 0.6 up, noise warmed the whole sheet
smoothly and pokes stopped mattering, in every arm alike.**

- **Modules light and hold, then stop.** At 0.1 to 0.4, in arms N and O, 10 or 11 of 48 pokes counted 8 to 15 cells: the
  rest of the poked block lighting and staying on to the 200-sweep limit; the other 37 or so counted nothing. The lit
  ones stayed inside one block (smallest level 1 in nearly all). In arm F, at most 2 cells, almost always none.
- **Why only one in four:** a poke of the 8 cells nearest an anchor falls inside one 4 × 4 block for only 4 of the 24
  anchors; the rest straddle blocks and give no block enough of its own cells. (The reading added after the run.)
  The arithmetic in the hypothesis assumed the poke sat inside a block; it mostly doesn't.
- **No crossing.** A lit module's cells reach a neighbouring module's cells through about 2 near links and 1 or 2 far
  links each, against far gates of 3 to 8 needing half: never enough. Rivalry from the lit module's cells pushes the
  neighbours down as well.
- **Noise takes over smoothly.** From 0.6, the control grew as fast as the pokes (mean 15 against control 14 at 0.6 in
  arm N; 652 against 654 at 1.5), with no step where a poke set off more than noise did. Nothing reached a quarter of the
  sheet; on at the end rose smoothly from about 25 cells at 0.5 to about 300 at 1.5 in every arm.

| temperature | arm N: poke mean / control mean | arm O | arm F |
|---|---|---|---|
| 0.1 to 0.4 | 2 / 0 (10 to 11 modules lit of 48) | 2 / 0 (11 of 48) | 0 / 0 |
| 0.5 | 5 / 2 | 5 / 2 | 2 / 2 |
| 0.6 | 15 / 14 | 14 / 14 | 12 / 12 |
| 0.8 | 71 / 67 | 73 / 69 | 83 / 89 |
| 1.0 | 185 / 186 | 190 / 191 | 239 / 248 |
| 1.5 | 652 / 654 | 655 / 697 | 808 / 839 |

### Reading it

Separating near from far inputs did what pooling prevented: a module could be lit by part of itself. What it couldn't do
was hand activity on, because the links between modules were **scattered**: a cell's few links from outside its block
came from several places, so one lit module could offer any far gate only one or two of the several it needed. This is
the pattern network science calls complex contagion: where catching something needs several lit inputs at once (a
threshold, as here), it crosses between clusters only over wide bridges, several links from the same source arriving
together; sparse long links, however many levels they climb, don't carry it. Brains wire between areas in bundles. That
became Part 3.

### What it means (observations for the table)

- **Giving near and far inputs gates of their own lets a module be lit from part of itself and hold**, at every cool
  temperature, on modular wiring only.
- **Scattered links between modules still don't carry activity**, nested or not: crossing needs several links from one
  source on one gate.
- **Above about 0.5, noise warms every arm smoothly and pokes stop mattering**: no edge between.

---

## Part 3 · Bundled or scattered links between modules (added 2026-12-02)

Added in place after Part 2. Design in `hypothesis-part3.md`, written before this part ran. **Where it sits: in
between** (it tests the mechanism Parts 1 and 2 pointed to). Run: `ARM=N|O|F node run-part3.js` (about 15 minutes each,
side by side), `PART=3 node band.js`. **Parts 1 and 2 are unchanged. Nothing was changed after this part's run; one
check was added after it (disclosed):** `check-part3.js` (`out-check-part3.txt`, about 20 seconds) reads the pattern of
lit modules in arm N at the end of runs.

The change: every link now carries the gate it lands on. Each cell has a block gate (the other 15 cells of its 4 × 4
block) and, for each level 2 to 5, a bundle gate of 6 links. In **arm N** each module takes each level's bundle from
**one** source module (bundled); in **arm O** the same bundle links are re-drawn at the same lengths in random
directions (scattered), the block gates kept; in **arm F** everything is re-drawn (flat). Every cell has the same five
gates of the same sizes in every arm. 39 inputs per cell. `lab/wiring.js` gained the functions for this; Parts 1 and 2's
wirings were checked to be identical after the change (the same fingerprints).

### In short

**Bundling decided whether activity can cross between modules at all. With bundled links (arm N), a poke that lit its
module set off a chain reaction along the bundles that lit about a third of the sheet; with the same links scattered
(arm O) or everything flat (arm F), it never did. But nothing was in between: in arm N a poke either fizzled or lit about
1,300 cells, never anything between 16 and 1,000, so there was still no broad spread and no band in any arm (zero steps
wide in all three). What the chain reaction left behind was unexpected: about 53 lit modules out of 256, spread across
the sheet with not one touching another, in a different arrangement every run.**

- **Arm N, cool (0.1 to 0.6): all or nothing.** 14 of 48 pokes ran to 1,024+ cells at 0.1, rising to 22 at 0.5 and 0.6
  (largest 1,263 to 1,403); the rest counted under 16 (the poked block or less). Not one avalanche fell between 16 and
  1,023 cells. The unpoked control stayed dark up to 0.5 (a few cells at 0.6): the poke mattered completely, but the spread
  was two humps, not broad (the band's mark fails on gaps: 4 or 5 bins with 6 empty between). In C262's terms this is past
  the edge, not at it.
- **Arm N, warm (0.7 up): the sheet ignites itself.** At 0.7 one wiring's control lit itself (1,260) and the other didn't
  (37); from 0.8 both did, and pokes stopped mattering. The jump from "a poke can ignite it" to "noise ignites it" came in
  one step.
- **A ceiling.** Once ignited, arm N held about 1,030 to 1,050 cells on at the end at every warm temperature: it didn't
  keep filling as it warmed.
- **Arm O (scattered): modules light and hold, as in Part 2, and don't relay.** Cool: mean 3, largest 17 to 23. Its
  nearest approach to a band was at 0.6 (poke 13 against control 5, 6 bins with one gap); at 0.7 to 0.9 pokes ran about 1.5
  times the control (largest up to 715), below the band's factor of 2; from 1.0, noise.
- **Arm F (flat): nothing.** A poke never did more than the control, at any step.

| temperature | arm N: poke mean / control (runs reaching 1,024+) | arm O | arm F |
|---|---|---|---|
| 0.1 | 344 / 0 (14 of 48) | 3 / 0 | 0 / 0 |
| 0.3 | 437 / 0 (17) | 3 / 0 | 0 / 0 |
| 0.5 | 592 / 0 (22) | 6 / 0 | 0 / 0 |
| 0.6 | 606 / 3 (22) | 13 / 5 | 3 / 3 |
| 0.7 | 1,126 / 649 (39) | 39 / 20 | 32 / 30 |
| 0.9 | 1,452 / 1,382 | 283 / 190 | 280 / 267 |
| 1.2 | 1,581 / 1,498 | 1,325 / 1,357 | 933 / 922 |

### The check: a spaced pattern of lit modules

At the end of 200 sweeps on arm N's wiring 0 (blocks counted lit at 12+ of 16 cells on):

- **About 50 to 56 modules lit of 256, and not one touching another lit module**, in all 7 ignited pokes at 0.3 and all 4
  unpoked runs at 1.0. Most 8 × 8 regions held exactly one lit module (38 to 47 of 64), a few held two, none more.
- **A different arrangement every time.** Lit sets shared about 22% of their modules between runs, and 18% between cool
  pokes and warm unpoked runs: about what two random picks of 53 from 256 would share (21%). The pattern isn't laid down
  by the bundles; it forms anew each time.
- **Why the spacing:** rivalry reaches 4 cells, one module's width, so a lit module holds off every module around it,
  diagonals included. The densest such packing is one module in every 2 × 2 group, 64 of 256; the sheet settled at 50 to
  56, close to full packing. That also explains the ceiling of about 1,040 cells.

### Reading it

**Bundles are what let activity cross.** Parts 1 to 3 together make a clean sequence: one pooled gate, nothing (a module
can't even be lit by part of itself); near and far gates, modules light and hold but never relay (scattered links can't
open a far gate); bundled links, modules relay. For cells that need a share of a gate's members to light, the arrangement
that matters isn't nesting as such but **whether links from one source arrive together on one gate**. Arm O has the
same modules and the same link lengths as arm N and never relayed.

**Relay plus rivalry made a pattern nobody placed.** The chain reaction didn't flood: each lit module lit its bundle
targets, rivalry held every neighbour of a lit module off, and the sheet settled into a spaced layout of active modules,
different every time. It's the same kind of thing as C271's spots (spacing set by rivalry's reach), now one level up:
the units being spaced are modules, and the spreading runs along long-range bundles rather than through neighbours.

**Still no band, and why.** Relay along bundles is nearly certain once a module is lit (6 of 6 on gives a large margin),
so there's nothing to make some chains stop early and others run on: all or nothing. Brain models get a stretched edge
when links between modules are weak or unreliable, so activity sometimes crosses and sometimes doesn't. Here a bundle is
either fully on or not. Between "a poke can ignite the web" (0.6) and "noise ignites it" (0.7) there was one step, and a
finer map there is the obvious place a narrow edge would be.

### What it means (observations for the table)

- **For cells that light on a share of a gate, activity crosses between modules only over bundles**: several links from
  one source module on one gate. The same links scattered don't carry it, nested or not.
- **Bundled relay is all or nothing**: a poke fizzles in its module or lights about a third of the sheet, nothing between;
  past the edge, not at it.
- **Relay plus rivalry leaves a spaced pattern of active modules**, close to the densest packing rivalry allows, different
  every run: self-organised layout at the level of modules.
- **Nesting itself didn't show its hand**: what mattered was bundled or scattered. Whether the hierarchy of the bundles
  matters (against bundles of the same lengths from random sources) is untested.

### What was given by hand (how much to trust it)

Part 2's choices, plus bundles of 6 at each of four levels, one source per receiving module per level, 39 inputs per cell.
Bundles of 6 needing 3 make relay almost certain; smaller or less reliable bundles weren't tried. The check ran on one
wiring, at two temperatures.

### Noted, not pursued (for the owner)

- **A finer map between 0.6 and 0.7 on arm N**, where a poke-ignited web turns into a self-igniting one: the only place a
  narrow edge could sit.
- **Bundles that sometimes fail**: smaller bundles, or bundle gates needing more of their members, mapped in even steps,
  so relay becomes chancy; the brain models' stretched edge needs exactly that.
- **Does the hierarchy matter?** Bundles of the same lengths from random sources (not climbing levels), against arm N.
- **The spaced pattern itself**: how it depends on rivalry's reach, whether it moves over time when warm, and what it does
  to memories laid on top. It may be a useful substrate in its own right: a sheet that keeps a sparse, spaced set of
  modules active.
