# C262 · Avalanches: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration from the physics list (the owner asked for something
from the list after C261). No goal beyond seeing what happens.

## The physics it borrows from

Drop grains one at a time onto a sandpile. Most grains do nothing, some cause small slides, a few cause huge ones. At
the pile's natural slope the sizes have no typical scale: plot how often each size happens on log axes and it's a
straight line (a power law). That's **criticality**: a system sitting on the edge between dying out and taking over.
Below it (subcritical), disturbances fizzle; above it (supercritical), they either die at once or run everywhere. Brain
tissue has been reported to show avalanches like this, which is part of why it's on the list.

## The setup

No new mechanism. This folder's own copies of the lab and C255 to C261's sheet: 64 × 64 wrapping, local memories of 48
cells in patches of radius 8, gates within r = 4 (t 0.5), local inhibition between non-partners (β 1). Temperature 0.1,
where C261 found a quiet sheet stays quiet (nothing lights by itself).

**A poke:** on a quiet (cleared) sheet, 8 cells of one memory (the 8 nearest a random member) held on for 3 sweeps,
then let go. Then sweeps run until the sheet stops changing (3 sweeps in a row with no switch) or 300 sweeps pass (an
iteration limit).

**What varies: density**, 100, 200, 300 and 400 memories, since C261 found that how much memories share cells decided
whether activity spread. 4 sheets per density, 32 pokes each (128 avalanches per density).

## Readings per avalanche

- **size**: distinct cells that came on at any point after the poke, not counting the poked 8;
- **memories reached**: memories with a quarter of their cells on at some point;
- **left on**: cells still on when it stopped (did it die out, or leave something running?);
- **length**: sweeps until it stopped (or the limit).

Per density: the share that fizzled (size under 8), the spread of sizes in doubling bins (1, 2–3, 4–7, 8–15, … up to
the whole sheet), the mean and largest, the share that left anything on, and the share that hit the limit.

A power-law spread would show as counts falling off steadily across many doubling bins. Subcritical: everything in the
first few bins. Supercritical: two humps, fizzles and huge ones, with little between.

## What might happen

My guess: at 100 memories, everything fizzles or completes one memory and stops (C261 found nothing spread there). At
300 and 400, a poke that completes one memory will light its overlapping neighbours and run across most of the sheet:
two humps, supercritical. Somewhere around 200 there might be a broad spread, though there is nothing in the setup that
would tune it to the edge by itself; if a power law shows at all, it would be because I happened to pick the right
density, not because the sheet finds the edge on its own (which is what makes a sandpile interesting).
