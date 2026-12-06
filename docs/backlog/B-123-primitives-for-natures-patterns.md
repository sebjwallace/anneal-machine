# B-123 · Primitives for nature's patterns: a set spacing, growth at an edge, setting

Date: 2026-12-04. From a conversation with the owner after C425. **Where it sits: frontier (single primitives first, combinations later).**

## Why

So far the tissues on the core mechanics behave like a thick liquid: cells keep sliding past each other, nothing holds its shape for long, and nothing sets the size of a pattern. The owner wants the "middle ground" between soupy and rigid that natural forms show: repeats in steps, ratios, spirals, branching that follows proportions (a hand, a whale's fin), where a small gene change changes the pattern in a lawful, almost mathematical way. Biology's usual explanations point at three primitives we have not built. Each should be one or a few gene values, expressed by the engine, on top of general attraction and local push.

## 1. A two-reach field (a built-in spacing)

Cells boost near neighbours and hold back cells further away (activator near, inhibitor far; the Turing idea). This gives spots or stripes with a natural spacing set by the two reaches. In mouse limbs, lowering Hox gene dose shifts that spacing and the paw grows extra digits: the count changes **in steps**, which is part of why it feels mathematical.
- **Test**: vary one gene value (the ratio of the two reaches); does the number of stripes or spots change in clean steps?
- Fit: an extension of the gene's state section (which already has one-reach lateral inhibition).

## 2. Growth at an edge or tip

Repeats and spirals in nature mostly come from adding material at one place while the pattern is laid down there: a shell grows at its lip (a steady ratio gives a logarithmic spiral); plant buds appear at a growing tip in the largest gap left by earlier buds (the golden angle, reproduced with magnetic droplets, no genes needed); lungs and kidneys branch at tips that split, branches holding each other back.
- **Test**: birth only at the rim or a tip, with the holding back we already have; do we get ordered repeats or spirals, and does changing the growth rate change the angle or spacing lawfully?
- Links: C415 (golden-angle toy), C425 (rows need a moving edge), C418 (birth by parking).

## 3. Setting

Once laid down, a pattern has to stop flowing (cartilage, bone, shell, wood). A cell state whose bonds to other set cells become strong and short; set structures hold while the rest still moves.
- **Test**: does a pattern, once made, keep its shape as the tissue around it keeps moving? Does a set core with a fluid growing rim make new forms?
- Fit: the engine's blend section (relationships weighted by each cell's state) already allows this.
- **Taken up by C426.**

## After C426
- Setting works as a state plus a narrow blend bond, but the tissue was already nearly still; test setting in a tissue that keeps moving (C427), and setting only the cells a pattern picks.
- **C427**: in a moving tissue, setting holds old parts (a quarter to a third of the fluid motion) and keeps grain or lobes; the setting time is a dial from soupy to structured. Next: set only the cells a pattern picks; setting by a front (growth lines); setting with growth only at the rim (accretive forms).
- **C428**: a pattern drawn by pulses holds as a frame when its cells stop being driven, while the driven group walks out and gathers (no bond needed; a bond on the gradual state spoiled the pattern). Next: bond only after settling; a pacemaker pattern (organ at the centre inside frame rings); the still group growing round the gathering one (a first two-part body plan).

**C462 (5 December 2026)**: two-reach pair terms tried as force motifs (near pull with far push, near and far pull, node pulls). Textures (lace, threads, coiled band, chains, cores) but no elasticity; a spacing test of stripe counts was not done.
