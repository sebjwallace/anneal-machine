# C279 · Learning what goes together: design and what might happen

Written before any code was run. Date: 2026-12-01. Backlog gap G-01 (first test) and item B-17, picked as the most
fundamental open item under the backlog's guidance.

**Where it sits: in between.** It tests a suspected cause of the gap (that forming only binds what is on together *and*
close by, so things seen together but far apart can never be linked), by widening how far forming reaches. It isn't trying
to make co-occurrence learning work; it asks whether distance is what stood in the way, and what else changes when it
isn't.

## The gap

In C252 and C272, association followed where features sat and how far activity spread, never how often they were shown
together: usual partners came on no more than features never paired with them (C252, at reach 4: 35% against 49%).
Every forming rule so far bound cells on together within a local reach.

## Setup (C252's, with the reach mapped)

This folder's own copies of C252's lab and sheet. A 64 × 64 wrapping sheet with no gates at the start. C252's world: 12
features (20 cells each, within radius 5 of a random centre), 18 usual pairs; 300 experiences, each two features (a usual
pair 80% of the time), each feature 60% shown, held 15 sweeps on a cleared sheet (gates t 0.5, temperature 0.25, no cap,
no rivalry); then **forming**: each cell on gets a gate of the other cells on within reach r, unless one of its gates is
already 80% on.

**Mapped (chosen beforehand): forming reach r = 4 (C252), 8, 16, 32, and the whole sheet.** 4 worlds (different feature
positions and pairs), the same world and experience stream for every reach.

## Readings, after 300 experiences

Cue each feature by 30% of its cells (5 times each, 40 sweeps): the rest of the feature on; usual partners on; features
never paired with it on; cells on outside every feature. And, because nearness confounded C252: the same partner and
non-partner readings split by how far apart the two features' centres are (under 16 apart, 16 or more). Gates formed and
their mean size.

**Co-occurrence learned** would show as usual partners coming on clearly more than non-partners **at the same distance**,
especially far apart, where nearness can't explain it.

## What counts as "something emerging" (set beforehand, in general terms)

Partners lit more than non-partners at equal distance; anything else that changes in what gets associated as reach grows
(for example everything binding to everything, or features merging), described as seen.

## What might happen

At reach 4, C252 again: no co-occurrence. As reach grows past the distance between partners, cells of a usual pair are on
together within reach, so forming should bind them, and partners should come on more than non-partners. But non-partners
are also shown together (20% of experiences pair features at random), and C252 found forming stops once what's shown is
explained; at large reach, gates are large and a 30% cue may fall below half of them (C252's floor), so features might
stop completing at all. The most likely outcome, I'd guess, is a band of reach where partners beat non-partners, with too
little reach (no co-occurrence) on one side and too much (everything bound, or nothing completing) on the other.
