# C269 · Cues let go: design and what might happen

Written before any code was run. Date: 2026-12-01. The owner's choice: almost every experiment so far has held its cues
on for the whole run (held cells never tire, never let go), and the cue has been doing quiet work: relighting tired
memories, setting the rhythm (C265: more cue, faster beat), anchoring regions. This flashes the cue and then lets go
completely, to see what the substrate does by itself.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet, set up as C265 to C268: 64 × 64 wrapping, 100
memories of 48 (patch 8), gates within r = 8 (t 0.5), temperature 0.25.

**A flash:** half of a memory held for F sweeps, then **released**: the held cells become ordinary cells (they stay on
or go off by their own drive from then on, and tire like any other). Nothing is held after that. 600 sweeps follow.

**What varies:**

- **tiring**: none, or 0.25 (recovery 0.95) on every free cell (held cells don't tire while held, as before);
- **rivalry**: off, or inhibition between non-partners within 4 at β 1;
- **flash length** F: 5, 20 or 100 sweeps.

## Part 1 · one memory flashed

12 trials per setting (a fresh sheet each; the same sheets, memories and draws across settings). Readings after release:

- **X's share on** (all 48 of its cells) averaged over sweeps 1–10, 11–50, 51–200 and 201–600 after release;
- **how long it lasts**: the last sweep after release with X at a quarter on or more (0 if it never was; 600 if it
  lasted to the end);
- **relightings**: times X rose from under 10% on to over 50% on after release (blinking on its own);
- **wandering**: other memories at a quarter on or more at the end (and whether they share cells with X), and cells on
  outside X at the end;
- **where it ends**: X still on, gone with nothing else on, or gone with something else on.

## Part 2 · many memories flashed

40 of 100 memories flashed together for 20 sweeps, then released. 4 sheets per tiring × rivalry setting. Readings at
sweeps 10, 50, 200 and 600 after release: how many of the 40 are at a quarter on or more; how many of the other 60
(never cued) are; cells on.

## What might happen

Without tiring, a memory once complete should hold itself on indefinitely, since its gates stay open with nothing to wear
them down (C258 found completion without stopping). With tiring, my guess is that it fades after one last blink,
because the cue was what relit it (C249, C265). A longer flash might make no difference once released, or might matter
if the memory needs time to complete before release. Rivalry might trim what's left. With many memories and no tiring,
everything might stay on, and spread into the uncued memories through bridges (C267, C268's spill). With tiring, I'd
guess the sheet goes dark, unless memories relight each other through shared cells, in which case activity could keep
circulating with no cue at all. That last one would be new.
