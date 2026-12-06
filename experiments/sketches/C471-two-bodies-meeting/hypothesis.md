# C471 · Two bodies meeting: hypothesis

Date: 2026-12-05. Backlog B-131.

## The question
So far every body has been alone. What happens when two bodies with their own rhythms touch? One beat might take over, the two might fall into step, they might fuse into one body, or they might stay apart. B-131 also raised recognition by rhythm: bodies that stick to each other only when they beat together.

## The mechanism
**Two discs of 150 cells**, A and B, side by side with their rims about 0.05 apart, within reach of each other's pull. They are one class physically, but marked as two kinds so the bodies can be told apart.

**Charge as C463, but each body has its own gain** (how fast charge creeps up):
- A: 0.01.
- B: 0.01 (same beat), 0.0105 (a close beat), or 0.013 (a far beat). A faster gain means a faster heartbeat.

**Waves within a body:** a kick of 0.3. **Waves across** (a cell kicking a touching cell of the other body): a weaker kick, 0.1. The bodies are coupled loosely, so whether they fall into step should depend on how far apart their beats are.

**Grip across by rhythm (the loop):**
- Within a body, cells pull each other as always (C462 cohesion 0.25).
- Between bodies there's no pull by the gene. Instead, each cell keeps a **grip**: a slow average, over its last ~5 firings that had a cell of the other body touching, of whether one of those cells fired within 6 steps of it (in step = 1, out of step = 0). It starts at 0.
- Touching cells of the two bodies pull each other with C462's pull (0.25), scaled by the mean of their two grips. This pull is added in the sim's hook.

So bodies that beat together hold on, and bodies out of step don't.

**Arms:**
- **same beat** (grip by rhythm).
- **close beat** (grip by rhythm).
- **far beat** (grip by rhythm).
- **far beat, fixed grip:** the pull across is always 0.25. A control: does sticking need the rhythm?
- **far beat, strong coupling:** the kick across is 0.3, as within a body, with grip by rhythm. Can strong coupling force a far beat into step?

20,000 steps, three seeds.

**Measures:**
- Contact: touching pairs across the bodies.
- Fusion: the union's elongation (two discs side by side about 2; fused and round about 1).
- Each body's firing rate.
- Mean grip.
- Where the heartbeats are (in A or B).

## Expectations
- **same beat:** the bodies fall into step through the weak kicks across, then grip and pull together. The contact zone zips up and the pair rounds into **one body** (elongation falling toward 1.2). The faster pacemaker, wherever it is, drives both.
- **close beat:** the same, a little slower. A weak coupling is enough for close rhythms, so they **fuse**.
- **far beat:** B's waves come about 25% faster. A weak kick can't drag A along, so they don't fall into step, grips stay near 0, and they **stay two discs**, touching but not fusing. This is recognition by rhythm.
- **far beat, fixed grip:** they fuse regardless, so it is the rhythm that holds them apart in the far-beat arm.
- **far beat, strong coupling:** B's faster waves sweep into A and **take over**. A fires at B's rate, they are in step, so they grip and fuse. Takeover by the faster beat makes them one.

## Doubts
- Even unsynchronised, the bodies' waves sometimes coincide by chance, so grips may creep up and they may fuse slowly anyway.
- The pacemakers sit on the rim, possibly on the outer rims away from the contact. Then the contact zone is just where two waves arrive, and "in step" depends on timing across the whole body.

## Part 2 (written after Part 1, before Part 2 ran)
**Two setup bugs first.**
- In the first version the bodies started 0.085 apart, and each disc then contracted as it settled, so they never touched (contacts 0 in every arm).
- The fix, kept for Part 1 and Part 2: the bodies are slid together along x at the end of settling, until their nearest cells are 0.04 apart.

**What Part 1 found.** Two round, jammed discs touch at one point: 0 to 2 touching pairs. Their cells can't move into the gap, so:
- With weak waves across, nothing couples. Grips stay near 0 in every weak-coupling arm, even the same beat.
- Even the fixed grip only flattened the contact a little (23 pairs; elongation 2.37 to 2.1). There was no fusion.
- With strong waves across, the faster body (B) **took over** in 2 of 3 seeds: A's own heartbeats fell to 0, both fired at B's rate, and their grips reached 1. The bodies still only drew a little closer.
- Part 1 can't tell the arms apart on fusion, because the contact is a point. It is kept in `part1/`.

**The one change:** each body is **a block with a flat face**, 10 cells wide and 15 tall (150 cells), the two placed face to face. The contact is then a line of about 15 cells, not a point. Everything else is unchanged.

**Expectations as before:**
- same and close beats fall into step through the weak waves across, grip, and the face zips up; maybe they merge.
- far beat stays apart.
- far with fixed grip sticks.
- far with strong coupling is taken over by B and sticks.
