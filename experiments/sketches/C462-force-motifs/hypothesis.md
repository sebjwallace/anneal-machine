# C462 · Force motifs: hypothesis

Date: 2026-12-05.

## The question
The owner: fibers are still too rigid; the particle world's forces were flexible. We have never tried patterns of attraction and repulsion: a motif of strong local forces with weaker, more global, sparser ones, laid out in a regular pattern. Could that give a material structure (grain, a balance of rigidity and flexibility) from forces alone? An exploratory sweep: try a range of motifs and catalogue the behaviours and structures they give.

## The mechanism (no engine change)
Only the particle world's field forces and personal space; no fibers, no pulses. A gene's pair terms can already hold more than one term per pair, so a pair can have a short strong term and a long weak one (two reaches). The pattern comes from kinds: most cells are **matrix** (kind 0), and a regular sub-lattice of them are **nodes** (kind 1): every k-th cell in both lattice directions (spots: k = 2 gives a quarter of the cells, k = 3 a ninth), or every k-th row (stripes). The node pattern is laid down at the start; forces are by kind pair. So nodes are where the longer-range, weaker forces live.

Short strong term: a triangle from 0.035 to 0.07. Long weak term: a triangle from 0.035 out to a reach R (0.15 to 0.3). All strengths are scaled by 0.25 (see "Added before the sweep").

## The motifs (16 arms)
- **A uniform**: every pair the same short cohesion (reference; nodes no different).
- **B node net**: plus nodes attracting each other weakly at a longer reach (k = 2 or 3; R = 0.15 or 0.25).
- **C node to matrix**: nodes attracting matrix cells weakly out to 0.2.
- **D node spacing**: nodes pushing each other weakly out to 0.25.
- **E near pull, far push**: every pair: short cohesion plus a weak push out to 0.15 or 0.25 (the two-reach, Turing-like field).
- **F near and far pull**: every pair: short cohesion plus a weak pull out to 0.2.
- **G sorted net**: each kind sticks to its own more than to the other; half the cells are nodes with a long weak pull to each other.
- **H fluid matrix, node skeleton**: matrix weakly cohesive; nodes hold matrix strongly and pull each other at a long reach.
- **I sticky points**: soft matrix; nodes hold their neighbours strongly (local only).
- **J rows**: nodes in every 3rd row, pulling (J-rows-pull) or pushing (J-rows-push) each other at a long reach.
- **K**: matrix spaces itself (weak push out to 0.15); nodes pull each other out to 0.3.

## The test
300 cells in a packed disc with a small random jitter; 3,000 steps to settle; then the body is stretched once (1.3 times wider, 1.3 times shorter, about its centre) and left 2,000 steps. Two seeds (the jitter differs).

## Measures
Settled: pieces, width/height, size, packing (neighbours within 0.06), node spacing (nearest node distance and how even it is) and whether nodes gather, neighbours lost over 1,000 steps with no load (does the tissue flow by itself?), movement. After the stretch: how much of the stretch is kept (0 springs back, 1 keeps it: elastic against plastic), neighbours lost (rearrangement), pieces. Pictures and a video of all arms.

## Expectations (written before running the sweep)
- **A**: a jammed soft solid (as C429 found): round, still, keeps most of a stretch (plastic), little rearrangement.
- **B, F, H, K (longer-range pulls)**: a stiffer, more elastic body: the long pulls act like a weak global spring, so more of the stretch springs back. Too much long pull (k = 2, R = 0.25) shrinks the body and makes it lumpy or splits it into node-centred clusters.
- **D, E, J-rows-push (longer-range pushes)**: looser and more fluid; E may break into spots or stripes with a spacing set by R (the Turing idea); D spaces the nodes evenly and swells the body.
- **G**: the kinds sort into a node network threading through matrix.
- **I**: nodes as stiff points in a soft body; more rearrangement round the nodes.
- **J**: rows give grain: a stretch across the rows behaves differently from one along them; the body may be elongated along the rows.
- In general: long-range attraction adds global rigidity (springback), long-range push adds fluidity (rearrangement), and the node share sets how much.

## Added before the sweep
A first trial of the reference at full strength (short cohesion 1.0) collapsed the packing (cells closer than personal space, 43 neighbours within 0.06, the body in 6 pieces), as strong attraction has before (C447, C449). All strengths are scaled by 0.25 (short cohesion 0.25, as the orange layer in the strips); with that, the reference packs normally (about 12 neighbours within 0.06).

## Part 2 (added after Part 1, before it runs)
Part 1 (results in `part1/`) started every body as a packed crystal-like lattice with the nodes laid out on a sub-lattice. The tissue jammed at once: in 14 of 16 arms the starting lattice survived almost unchanged, so the motifs showed mainly in small differences of packing and in how much of the stretch was kept (0.6 to 1.0, every arm mostly plastic). The start was deciding the structure, not the motif. Only E with a far push to 0.25 (a coiled band), J-rows-push (fragments) and J-rows-pull (node rows collapsing into one core) moved far.

Part 2 asks what each motif builds on its own: the same 16 genes, but cells start scattered at random in a disc at about half the packed density, and nodes are chosen at random in the same share (a quarter for k = 2, a ninth for k = 3, a third for rows). The regular pattern is no longer laid down; any pattern must come from the forces. Same 3,000 steps to settle, same stretch test, two seeds.

Expectations for Part 2: bodies condense and jam again, but no longer as one crystal: grains and defects. Long-range pulls among nodes (B, H, K, J-rows-pull) gather nodes into a central core or a network; long-range pushes (D, J-rows-push) space nodes evenly through the body; the near-pull-far-push field (E) makes bands or spots with a spacing; sorted kinds (G) separate.
