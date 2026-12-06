# C462 · Force motifs: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. An exploratory sweep of 16 force motifs in the particle world alone (no fibers): short strong cohesion with weaker, longer-range pulls or pushes, carried by a share of "node" cells. Two starts: **Part 1** a packed lattice with nodes laid out on a regular sub-lattice (`part1/`); **Part 2** cells scattered at random at half density with nodes chosen at random in the same share (main results, `out/`, `out-table.txt`). 3,000 steps to settle, then one stretch (1.3 wider, 1.3 shorter) and 2,000 steps. Two seeds. Videos `video-force-motifs-lattice-start.mp4` (Part 1, seed 1) and `video-force-motifs-random-start.mp4` (Part 2, seed 1); stills `part1/still-settled.png`, `still-settled.png` and `still-end.png` (Part 2).

## Part 1: from a packed lattice
In 13 of 16 motifs the starting lattice simply stayed: the body jammed at once, still as a crystal-like packing with the nodes where they were laid. The motifs changed only the packing a little and how much of the stretch was kept (0.61 to 1.03; every arm mostly kept its stretched shape: plastic, not elastic). Three moved far:
- **E, near pull and far push to 0.25**: the disc **unwound into one thin band, coiled like a spiral** (2 to 3 cells wide), still slowly moving.
- **J-rows-push** (nodes in every 3rd row pushing each other far): the rows tore the body into **fragments and short strands**.
- **J-rows-pull** (nodes in every 3rd row pulling each other far): all the row nodes **collapsed into one dense core**, closer than personal space should allow (nearest nodes 0.015 apart). A collapse of too many long pulls adding up, not a structure (see disclosures).

## Part 2: from a random start (what each motif builds)
Starting loose, every motif condenses into islands that stop growing once they jam, so most bodies end in 2 to 4 pieces; the motif decides their texture:

| motif | pieces (seeds 1, 2) | packing | structure (by eye, both seeds) |
|---|---|---|---|
| A uniform cohesion | 3, 4 | 9.3 | compact islands, nodes scattered |
| B node net, k2 (a quarter nodes), R 0.15 / 0.25 | 2-4 / 1-2 | 9.9 / 11.8 | **nodes join into short chains and rings inside the islands**; at 0.25 the islands draw together and nodes form a core network |
| B node net, k3 (a ninth nodes) | 2-3 | 9.6 | as A; too few nodes to link up |
| C node to matrix | 3, 4 | 10.9 | as A, a little denser |
| D node spacing | 3 | 8.9 | as A; nodes slightly more spread |
| E near pull, far push to 0.15 | 1, 2 | **6.5** | **a lacy network**: one connected web of strands 2 to 3 cells wide with holes |
| E near pull, far push to 0.25 | 9, 7 | 6.1 | **threads**: many separate thin strands and small blobs, spaced apart |
| F near and far pull | 1, 3 | 12.3 | **one body gathering everything**, with arms; still pulling in at the end |
| G sorted net | 3, 4 | 8.6 | **nodes sort into solid cores** inside matrix islands (node-with-node 0.64, 0.74) |
| H fluid matrix, node skeleton | 2, 3 | 7.0 | loose islands, slightly lacy |
| I sticky points | 1, 2 | 8.0 | as A |
| J rows pull | 1, 2 | 20.4 | the nodes collapse into one core (as Part 1) |
| J rows push | 5 | 6.5 | **threads** with nodes along them |
| K matrix spacing, node pull | 1, 1 | 6.4 | **a lacy network**, one piece in both seeds |

**Flexibility**: no motif flowed much by itself once settled (neighbours lost in 1,000 unloaded steps: 0 to 0.03, except the collapsing J-rows-pull). After the stretch, every motif kept most of it (0.75 to 1.1; F and one B seed above 1 because they were still pulling in, so the measure is confounded there), rearranging 4% to 26% of neighbour contacts. **No motif sprang back.**

## Against the expectations
- **Long-range pulls make a stiffer, more elastic body (springback): not met.** Nothing sprang back in either part; long pulls gathered cells (F one body, B nodes into chains, cores) but did not add elastic memory.
- **Too much long pull shrinks or lumps the body: met** (B k2 R25 islands merge round a node network; J-rows-pull collapses).
- **Long-range pushes loosen the tissue, E gives spots or stripes with a spacing: met as textures.** E gave a lace (0.15) or separate threads (0.25), and a coiled band from a packed start; J-rows-push gave threads.
- **G sorts into a node network: met as cores**, not a network.
- **I: stiff points with rearrangement round them: not seen.**
- **J rows give grain: not met.** The rows didn't persist in either start; they collapsed (pull) or tore into threads (push).
- **Long pull adds rigidity, long push adds fluidity: half met.** Push did loosen and thin the tissue (lower packing, lace, threads); pull gathered it; neither changed the basic behaviour: a jammed, plastic solid.

## What this says
1. **Force motifs make textures, not mechanics.** Near pull with far push turns a blob into lace, threads or a coiled band; far pull gathers everything into one body; node pulls make chains and cores. That's a real palette of structures from forces alone, with no fibers.
2. **They don't give elasticity.** Every motif ends as a jammed solid that keeps whatever shape it's pushed into. A force between two cells doesn't remember which cells were its neighbours, so after a stretch there is nothing pulling the old arrangement back. Springback needs memory of partners, which is exactly what fibers add, and what makes them feel rigid.
3. **Flexibility here comes from not being settled.** The motifs that kept moving (E's coil, F gathering) were still finding their shape. Once jammed, even these were still.
4. **The starting arrangement matters a lot.** From a packed lattice most motifs had no room to act; from a loose start the condensation into islands set much of the outcome.
5. **A regular node pattern isn't kept by forces alone.** Nodes laid on a regular sub-lattice stay there only because the lattice jams; given room, nodes move, chain, sort or collapse. A lasting pattern needs either the jam, or something that holds it.

## Follow-up on strips (summarised here; the strip experiments were not kept)
Two textures from this sweep, lace (near pull, far push to 0.15) and gather (near pull, far pull to 0.2), were built into 6 x 44 strips with no fibers: all lace, all gather, lace on gather, and the two alternating in segments along the strip, from a packed and a spaced start, 8,000 steps.
- **They barely curl.** Lace on gather arched only about +28 degrees from either start. Tying the two layers with fibers across their boundary didn't help (+13 to +27): both textures shorten by about the same amount, so there is no difference in length between the layers to bend the strip. Lace is not an expanding layer.
- **A gather strip shortens from its free ends**: the ends draw into dense blobs that grow into the middle (still moving at 8,000 steps), the same end-first gathering the fibered contracting layers showed. It seems general to any contracting layer: cells at a free end have neighbours on one side only.
- **Alternating segments give a beaded strip**: gather segments pack into thick bulges, lace segments stay thin necks between them (every 11 columns; every 4 columns only a ripple).
- A lace strip just spaces itself into an even, loose lattice, with no holes or threads: C462's lace came from a loose blob pulling itself together.
- With fibers reaching three cells into both layers, the gather layer could not slide and bunched into clumps all along the strip (a lumpy, wavy strip).
