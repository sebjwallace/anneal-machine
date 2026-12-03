# C282 · Bundles that sometimes fail: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-38, the owner's choice after C281.
(The lab was copied from C281 and given one addition, bundle presence, checked before this was written: with presence 1
it builds exactly C281's wiring; mean bundle gates per cell 4.00, 1.97 and 1.02 at presence 1, 0.5 and 0.25.)

**Where it sits: exploratory.** It maps one structural setting across its range and reports every step. It isn't
seeking a broad spread; a sharp switch at every setting would be as much a result.

## The question

C281 Part 3: modules joined by bundles relay activity, but all or nothing, because every bundle carries almost surely
and every module receives four. In brain models, the stretched edge between dying out and spreading comes from links
between modules that are sparse or unreliable. **When some bundles are simply missing, so a lit module reaches fewer
others, do avalanches of every size appear, and over how wide a range of the setting?**

## How "sometimes fail" is done, and why this way

Three ways were weighed. Smaller bundles change the bundle gate's size and with it how easily noise lights a cell (a gate
of 2 needing 1 lights from noise all the time), mixing two effects. A higher share needed only delays relay, since a lit
module keeps offering its bundle sweep after sweep. **Bundles that are present or absent** leaves every gate exactly as
it was and changes only how many routes there are between modules. So: each receiving module has its bundle at each level
with chance **p**, decided once when the wiring is built (a structural, fixed property, not a per-sweep coin). Present
bundles are C281's: 6 links from one source module on one gate needing 3.

## Setup

C281 Part 3's arm N, unchanged apart from presence: 64 × 64 wrapping; block gate of 15 and up to four bundle gates of 6;
t 0.5; most open gate; rivalry between non-partners within 4, β 1; 200-sweep limit; 3-in-a-row counting.

**One change to the poke, and why (disclosed here):** in C281 a poke of the 8 nearest cells fell inside one module for
only 4 of 24 anchors, so whether a poke even lit its own module added its own chance to every result. Here **a poke is
the anchor's whole 4 × 4 module, held 3 sweeps**, so every avalanche starts from one lit module and its size reflects
what spreads from there. The counted size excludes the poked 16 cells.

**Mapped (chosen beforehand):** p = 1, 0.8, 0.6, 0.5, 0.4, 0.35, 0.3, 0.25, 0.2, 0.1, 0 (finer near the expected
threshold, below); temperature 0.2 and 0.5 (both quiet in C281's control). 3 wirings × 32 pokes = 96 avalanches per
setting, plus an unpoked control per wiring.

## The arithmetic, done beforehand

- A held module sees 15 of 15 on its block gate (margin +7.5): it holds after release when cool (C281's check).
- A module receiving a bundle from a lit module sees 6 of 6 on (margin +3): it lights, then holds on its block gate.
  Relay along a present bundle is near certain, **except** into modules next to the lit one, where rivalry from the lit
  module's other cells (up to 20 or so within reach, against +3) should block it. Level-2 bundles often come from an
  adjacent module, so many level-2 relays should fail; higher levels are farther away and should carry.
- **Structure alone:** each module sends on average 4p bundles. A web of random one-way links like this has a giant
  reachable part when the average number sent is above 1 and only small reachable clusters below, so p ≈ 0.25 is where
  structure alone would put the switch. Rivalry blocking adjacent relays lowers the effective number sent, which should
  push the switch to higher p (perhaps 0.35 to 0.5). Near the switch, reachable clusters come in every size.
- **Readings for comparison:** for every poke, the number of modules reachable from it through present bundles (from the
  wiring alone, no dynamics), next to the number that actually lit.

## Readings

Per setting: size (cells, not the poked 16) in doubling bins; fizzled (under 16, i.e. no other module); mean, largest;
a quarter of the sheet; length; modules lit at the end (12+ of 16 on); the reachable count from the wiring; the control.

**The band (C281's definition, unchanged):** the poke matters (mean ≥ 2 × control, control under 1,024) and a broad
spread (6+ doubling bins, no gap). Band width counted in steps of p, at each temperature. **What counts as "something
emerging"** (general terms, set beforehand): a band in p where C281 had none; sizes spread smoothly across many bins at
some p; actual spread tracking or departing from the reachable count (what rivalry does to relay); anything organised.

## What was given by hand

C281's crutches; presence decided once per module and level; the whole-module poke; p's steps; two temperatures; three
wirings.

## What might happen

My guess: at p = 1 and 0.8, all or nothing as in C281 (every poke runs to the spaced pattern); at low p (0.2 and under),
pokes stay in their module or light a handful; somewhere between, sizes spread widely, which would meet the band's mark at
one or two steps of p. Whether rivalry makes that stretch wider (by making relay patchy) or narrower is the open part. The
chance that the band in p is three or more steps wide I'd put at about one in three.
