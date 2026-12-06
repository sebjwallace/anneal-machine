# 19 · (name to agree): body plans and repeated modules

*Covers experiments C356–C378, all organic-form sketches, run on 3 December 2026. Written on 6 December 2026, at the owner's request. He named this run of work one of the sweet spots of the organic-form line: structure that organises itself, comes out the same every time and holds up, with the dynamics he was looking for. The engine on `main` is unchanged. The experiments up to C367 led to the [gene catalogue](../../gene-catalogue/README.md) and its expression engine (`gene-catalogue/engine.js`). The ledger's era 11 tells the same story entry by entry (QST-159 to QST-181). Checkpoints 15 (C188–C215) and the one for the road into organic form (C302–C355) are still to be written; so is one for the pulse, fibre and heartbeat work that followed (C379 onwards).*

*Working words used in this arc, not yet agreed with the owner: kind (a type of particle, later of cell), table (the strengths between every pair of kinds), reach (how far a force acts), ladder of reach (kinds whose reaches step down from long to short), body plan, layer, cap, region, compartment, texture, level, signal, gene (a relationship or a packaged body plan in a file), module (a repeated unit), core, middle and rim (a module's roles), community switch, rigid, polymorphic, plastic. "Genome", "expression engine" and "phenotype" are the owner's words for the main line.*

## In one paragraph

The arc started from one question about the shape of a force: does it matter whether a pull stops dead at the edge of its reach or fades away smoothly? It mattered more than anything else tried. Forces with hard edges tile the world into repeated small units; forces with smooth tails make the whole world one system that gathers into a single body. With kinds set on a **ladder of reach**, each kind settles at its own depth and the body comes out layered: a core, rings, a cap on one side. Then came the result that set the tone for everything after: **the same table makes the same body from any start**. The table is a body plan. From there, structure was built level by level. Children grown into a frozen body took on its regions and patterned them. Regions became compartments, each its own small world. One shared genome read by position gave bands, and two signals gave a front and a back. A body plan packaged as a gene could be placed inside other bodies, even inside its own core. Then all of it moved into one continuous run, with cells dividing and switching program as regions, together. The arc ended with **repeated modules**: an activator–inhibitor spaced centres through the tissue, one role program built the same layered unit at every centre, and a bigger tissue got more modules of the same size. The first wiring grew on that tissue.

## Why it matters

Before this arc the organic-form work made interesting textures, rings, filaments and spirals, but each world looked different from the last and nothing in it was dependable enough to build on. This arc made the first structures that are **reliable**: the same outcome from any start, at any scale, with the parts in the same order. Reliability is what turns a pattern into something a genome can hold. It is what made genes composable (C365) and what made the gene catalogue possible.

It also found the property the owner values most in it, looking back from the heartbeat work three days later: every mechanism that worked had a **built-in length**. The reach of a force set the depth of a layer, and the reach of a signal set the spacing of modules. That is why the structure is regular and keeps its size, and why the later heartbeat forms, which have no built-in length, came out lively but arbitrary. C479 and C480 went back to this arc's module tissue for exactly that reason: the layout from here, the rhythm from there.

## The journey (how one idea led to the next)

1. **C356–C358, the body plan.** Random tables, with kinds on a ladder of reach from 0.3 down to 0.04, gave 5 to 17 small core-and-ring spots per world when forces were hard-edged, and 1 to 3 layered bodies when forces were smooth, exponential or inverse square (C356). With smooth forces the table decided core, ring order and cap, and gave the same body from every start: three of four tables repeated perfectly with four kinds, and six kinds made segmented bodies with lobes, bands and sectors (C357). Adding short-reach texture kinds to the same body failed: the smooth pulls spread them too thinly to pattern anything (C358). Texture needs density where it forms.
2. **C359–C363, building level by level.** The body was frozen and each particle grew one child drawn to its own region. A texture rule among the children then patterned each region with spots or nested rings (C359). Making the regions closed compartments turned each into a small world with its own table, and one round core became a cell with a membrane and a nucleus (C361). Giving all the children one genome, expressed according to a signal from the frozen body, made structure follow the body (bands, a radial gradient) instead of looking arbitrary (C362). A second signal from the cap gave a front and a back: head, core and tail on the body's own axis (C363).
3. **C364, a state of their own.** Lateral inhibition (each cell holds a state and its neighbours push it down) made regular spacing from nothing, 2.9 to 3.4 times more regular than chance. It was a mechanism independent of forces, used again at the end of the arc.
4. **C365–C367, genes as parts.** A reliable body plan packaged as a file reproduced exactly at any scale and could be placed inside another body, including inside its own core: a miniature of itself (C365). Placed in different regions, genes showed three characters: **rigid** (the same plan, squeezed), **polymorphic** (the same kind of structure, with number and size set by the space) and **plastic** (reshaped) (C366). They fitted their regions organically only when the level above pulled and pushed on them, not when it merely contained them (C367). This led straight to the gene catalogue.
5. **C368–C372, one continuous run.** Freezing was dropped. Cells divided on a clock and then switched program, so the body plan and the textures came from one run (C368). Composition became a balance between levels: a texture strong enough to show could break the body. Where a gene went mattered more than its strength: ring makers kept the core whole and divided it into a honeycomb, while spot makers broke it (C369). Switching cell by cell tore the tissue (C370). A switch shared within a region, boosted by cells already switched, made regions change together (C371). Comparing a region's own signal with its strongest neighbour's removed the last hand-set threshold (C372).
6. **C373–C375, repeated modules.** Long-range lateral inhibition put every centre on the tissue's edge: a perfect regularity reading for points along a line, caught only by looking at the picture (C373). An activator–inhibitor spaced centres through the bulk instead. Roles by distance from a centre (core, middle, rim) and one gentle role program built 9 to 13 copies of the same layered unit, with no module told which it was (C374). The modules carried their own size: 400, 800 and 1,600 cells gave 5 to 7, 10 to 12 and 22 modules, all the same size (C375).
7. **C376–C378, the first wiring on that tissue.** Tips sent from each module and climbing the others' signal all connected, but the signal's reach alone decided between a local mesh and hubs; there was no choice of partner (C376). Typed signals made the wiring programmable: a seek table in the genome gave two-way pairs or a directed loop, 72 to 98% specific (C377). When types came from development rather than by hand, a gradient made long projections and lateral inhibition made short local meshes (C378).

## How it works

**Particles and forces.** Each particle has a kind and a personal space (a strong, soft push up close). Each pair of kinds has a relationship: a strength (positive pulls, negative pushes), a reach, and a shape. Hard-edged shapes (a triangle over a band) end at their reach; smooth shapes (exponential) fade. The particles move under heavy friction until they settle. In the gene catalogue this is `engine.js`: one engine for every single-level gene, with forces and turning from one energy.

**Why smooth forces make bodies.** A smooth tail means every particle feels every other a little, so the world acts as one system and gathers. Kinds with long reach feel the body as a whole and sit outside; kinds with short reach feel only their neighbours and sink inward. The ladder of reach sorts the kinds into layers, and the table's signs decide which layer sits next to which and where the cap goes.

**Levels.** A level is made by fixing the one above and letting the next act within it. The level above can pass down a boundary (a wall), a position (a signal field read by one shared genome) or a force (a pull to its region and a push from others). It worked best when the level above acted on the one below, not just held it.

**Continuous development.** Cells divide on a clock, which is still a crutch. A body's pull is shared out as the count grows so density holds, and cells switch program by region. The switch is a signal each cell relaxes towards the share of its neighbours in its own region, shared through the region; a cell commits when its region's signal leads its strongest neighbour's.

**Modules.** After growth, an activator–inhibitor (Gierer–Meinhardt) runs on the moving tissue: activation spreads a short way, inhibition a long way, both counted in neighbours. Cells where activation is above half its maximum become core, cells within two spacings of a core become middle, the rest rim. One role program (core pulls core, rim pushes core, everyone pulls a little) then shapes every module alike. Because the spreads are counted in neighbours, the module's size is set by the genome and not by the tissue.

## What it showed

- **The shape of a force decides pattern or body.** Hard edges tile; smooth tails gather. This one choice did more than any table.
- **A table is a body plan** when forces are smooth and reaches step down: the same layered body from any start, rotation aside.
- **Reliability makes genes composable.** A reliable plan scales and nests exactly; an unreliable one doesn't.
- **Coherence between levels needs something to pass between them**: a wall, a position or a force. Random rules per region look arbitrary.
- **Genes have characters**: rigid, polymorphic, plastic. A gene also has a fit with a role: compartment makers belong in a region that must stay whole.
- **Regions must switch together.** A tissue tears when neighbours run different programs; a region-shared switch fixes it, and comparing with the neighbour removes the threshold.
- **Repetition needs spacing that works in the bulk.** Long-range lateral inhibition finds edges; an activator–inhibitor finds spots through the middle.
- **Modules carry their size.** More tissue gives more modules of the same size, not bigger ones.
- **Built-in lengths make regularity.** Force reach sets layer depth, signal reach sets module spacing. (A reading made in hindsight, after the heartbeat work.)
- **Wiring is programmable when types differ**, and how types arise sets the circuit's layout.

## What to show people

- `experiments/sketches/C356-force-shapes/sheet.png`: the same tables, hard-edged against smooth. Spots against bodies.
- `experiments/sketches/C357-same-plan-every-time/sheet-k4.png` and `sheet-k6.png`: the same body from four starts, layered (four kinds) and segmented (six kinds). The picture behind "the table is a body plan".
- `experiments/sketches/C361-compartments/large-hard-t4.png`: a body's core become a cell with a membrane and a nucleus.
- `experiments/sketches/C363-two-signals/large-flag2-t4.png`: head, core and tail from two signals.
- `experiments/sketches/C365-genes-as-modules/large-body-t4-core-s1-lit.png`: a body with a miniature of itself in its core.
- `experiments/sketches/C369-balance-of-levels/large-w2-swap-s1.png`: one continuous run, the core a honeycomb of compartments.
- `experiments/sketches/C374-activator-inhibitor-modules/large-w1-s2.png` and `C375-modules-carry-their-size/sheet.png`: repeated modules, and the same modules at three tissue sizes.
- `experiments/sketches/C377-picking-partners/sheet-cycle.png`: wiring programmed by a seek table.

There are no videos from this arc; it was recorded as stills. Videos start at C388. C479 and C480 have videos of a heartbeat running on C375's module tissue.

## Limits and open questions

- **Crutches still in.** Division runs on a clock; the end of growth is a set time; the module roles come from thresholds on the activator; the wiring ran on fixed snapshots with tips steered by hand-set persistence and noise.
- **Frozen levels.** Most of C359 to C367 froze the level above. C368 onwards removed that for the body and textures, but the modules and wiring still sit on a tissue that has stopped moving.
- **Readings often failed** to see what the pictures showed (C358, C362, C373, C374's fused bands). Pictures stayed part of every judgement, and several conclusions were reached by eye.
- **Strength against stability.** A texture or a module program strong enough to show can break the level above. The balance was found by placement and gentle strengths, not by a principle.
- **Fused modules.** At stronger module programs, neighbouring modules fuse into bands. Even at the gentle setting, some modules share middle cells (C479 and C480 found these behave as one unit).
- **Open:** can modules arise without a separate spacing stage, from the same development that makes the body? Can the body plan and the modules exist in one organism, modules inside a region? And what does each module do: C480 found that, given its own pacemaker and a rim that only relays, each keeps its own rhythm while still feeling its neighbours.

## Where it lives

- Experiments: `experiments/sketches/C356-force-shapes` to `C378-types-from-development`, each with hypothesis, findings, corollaries (from C365 on), disclosures, run code and pictures.
- The gene catalogue and its engine: `gene-catalogue/` (genes, battery, catalogue, compositions).
- The ledger: `docs/ledger/` era 11, QST-159 to QST-181.
- The backlog items this arc opened or used: B-72, B-76, B-78, B-81, B-86 to B-91, B-96 (`docs/backlog/`).
- What came after: pulses and fibres on this tissue (C379 to C462), the heartbeat work (C463 to C478), and the return to this tissue (C479, C480).
