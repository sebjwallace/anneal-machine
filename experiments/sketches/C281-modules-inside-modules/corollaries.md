# C281 · Corollaries and conjectures

Written 2026-12-02, after all three parts and the checks, at the owner's request. In mathematics a **corollary** is
what follows from a result once it's established, something you can build the next step on; a **conjecture** is a
statement you think is true but haven't shown. This note keeps the two apart. The corollaries follow from what C281
measured, under its rules. The conjectures are inferences and predictions: **none of them has been tested**, and they
should be read as directions for future experiments, not as findings.

## What C281 established (the ground)

On a sheet with no memories, where a cell lights when a share (half) of one of its gates' members is on, and lights on its
most open gate:

- With all inputs pooled into one gate, nothing spread, whatever the arrangement (Part 1).
- With near and far inputs on separate gates, a module could be lit from part of itself and hold, but never passed
  activity on, because its links to other modules were scattered (Part 2).
- With links between modules arriving as bundles (several links from one source module on one gate), activity relayed
  from module to module; with the same links scattered, it never did (Part 3).
- Bundled relay was all or nothing: a poke fizzled in its module or reached about a third of the sheet.
- With rivalry, an ignited sheet settled into a spaced pattern of lit modules (about 53 of 256, none adjacent), close to
  the densest packing rivalry allows, different every run (Part 3's check).

## Corollaries (follow from the results, within these rules)

1. **For threshold cells, the unit of communication between modules is a bundle, not a link.** A single link, or a
   scatter of them, can't carry activity across, however the links are nested or how long they are. What carries it is
   enough links from one source arriving together on one gate.
2. **How a cell groups its inputs onto gates is as much a structural choice as who it connects to.** The same links gave
   no spreading, holding without relay, or relay, depending only on how they were grouped onto gates and where they came
   from.
3. **A fully wired module is a latch.** It holds on, or holds off, from its wiring alone, with no memory placed: a stable
   state the substrate can keep.
4. **Relay through bundles that carry almost surely is digital.** It passes a module's state on whole or not at all; it
   doesn't, by itself, give graded or middle-sized responses, nor the broad spread of sizes seen near an edge.
5. **Rivalry plus relay produces layout.** Spreading pushes out and rivalry pushes back, and the result is a sparse,
   evenly spaced set of active modules that nobody placed: C271's spots, one level up.

## Conjectures: what it could mean computationally (untested)

6. **Latches, wires and selection.** Modules as stored bits, bundles as wires carrying a bit between them, and rivalry as
   a selection that picks a set of active parts which don't conflict. These are three basic ingredients of computation,
   and here they arise from structure alone. The conjecture is that they can be composed: a path of bundles carrying a
   state from one module to another, a module that needs two bundles at once acting as an AND, rivalry acting as a choice
   between alternatives.
7. **The substrate solves constraints.** "No two lit modules side by side" is a puzzle with many valid answers, and the
   sheet settles on one that's nearly as full as the rule allows. The conjecture: rivalry between parts that can't both
   be active, with relay between parts that go together, makes the substrate settle into answers that satisfy many local
   constraints at once. That's a kind of computation by settling rather than by stepping, close in spirit to annealing.
8. **Assemblies need bundles too.** If assemblies in a larger substrate are to activate one another (one assembly
   completing, then cueing the next), the connections between them will need to arrive as bundles onto gates of their own,
   not as scattered links. This would bear on how assemblies chain into sequences and how one assembly cues another.
9. **Reliability against richness.** Strong bundles give dependable, digital relay; weak or chancy bundles should give
   graded, variable spreading, and with it the broad edge that brain models find. The conjecture is a trade-off: a
   substrate can be reliable or edge-like across a range of settings, and the strength of its bundles sets where it sits.
10. **A sparse active background.** A sheet that keeps a spaced, changing set of modules active, with no cue, may be a
    useful ground for memory: active enough to respond quickly, sparse enough that parts don't interfere. This joins the
    earlier finding that self-balancing keeps memories circulating with no cue.

## Predictions for experiments (each untested; parked in the backlog)

- **The edge of the bundled web (B-37):** a fine map between "a poke can ignite it" and "noise ignites it" will show
  either a narrow edge with avalanches of every size, or a switch that stays all or nothing. Under conjecture 9, with
  near-certain bundles, the switch should stay sharp.
- **Bundles that sometimes fail (B-38):** making relay chancy should produce a broad spread of avalanche sizes over some
  range of settings, wider than anything seen with certain bundles (conjecture 9).
- **The spaced pattern (B-39):** its spacing should follow rivalry's reach; when warm, the pattern may move as modules
  hand over to their neighbours' neighbours; a poke into a dark module may shift the whole layout locally (conjecture 7).
- **Assemblies with bundles:** on a memory sheet, connections between assemblies arranged as bundles onto their own gates
  should let one assembly reliably light another where scattered connections fail (conjecture 8).

## Limits

All of this rests on one lighting rule (half of a gate's members, most open gate), one sheet size, one module size,
hand-chosen bundle sizes and a few wirings. A different rule, such as cells that catch activity from any single lit
input, would likely change corollary 1 entirely: there, scattered long links do carry activity. The corollaries hold
for threshold cells as built here; the conjectures are for testing.
