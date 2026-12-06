# C485 · Segments with limbs: hypothesis

Date: 2026-12-06. Backlog B-133. The owner said move on, after C484.

## Why
In C483 one rule gave two forms, depending on how far waves travel:
- waves that **fade** (after 8 relays) gave a body with **several arms**;
- waves that **never fade** gave a **long strand divided into territories in a row** (segments).

If waves travel freely along one direction and fade across it, one body might do both: a strand of segments along the axis, each segment growing its own limb sideways. That is regular and modular, with room for irregularity.

C484 shapes the design:
- **Paces stay even.** Uneven inherited paces turn the experiment into selection between family lines, which would hide what the axis does. This is a deliberate choice.
- The new trait, a direction, is **inherited and does not touch pace**, so growth can't select for it.
- Waves must reach the surface in every direction, or growth stops. Across the axis they fade after 8 relays, which C483 showed still reaches the surface.

## The change from C483's full arm (one): fading that depends on direction
- Every cell carries an **axis angle θ**. Founders all start at 0, the body's first axis along x. Daughters inherit their parent's θ with ±0.05 rad noise, so the axis can drift slowly as lineages grow.
- A wave carries a **budget** that starts at 1 when a cell fires on its own. When cell i kicks cell j, j's budget is i's budget minus a cost:
  - cost = cos²φ / H_along + sin²φ / H_across, where φ is the angle between the step (i to j) and i's axis;
  - a step straight along the axis costs 1/H_along, a step straight across costs 1/H_across.
- A cell whose budget has run out (≤ 0) fires but kicks no one: the wave has faded.
- With H_along = H_across = H, this is C483's relay count H (one step costs 1/H).
- Everything else as C483's full arm:
  - hold-off reach R = 0.3;
  - growth at the region's last wave end;
  - paces even (drive saturates at 1);
  - 40 to 600 cells, 150,000 steps.

## Arms (two seeds each)
- **polar:** H_along unlimited (no cost along), H_across = 8.
- **polar, weaker:** H_along = 16, H_across = 8.
- **even fade:** H = 8 both ways (C483's full arm with this budget code; control: arms).
- **no fade:** unlimited both ways (C483's no-fade arm; control: a strand of territories).

## Measures
- **Territories** (pacemaker sources owning at least 10 cells, over the last 10 frames), as C484 introduced.
- **Do territories line up along the axis?** The spread of territory centres along x against across (ratio of standard deviations, and of their extents). A row gives a high ratio.
- **The body's extent** along x and across, and elongation.
- **Limbs:** judged by eye. Outgrowths leaving the strand sideways, and whether there is about one per territory.
- The axis's drift: the spread of θ at the end.

## Expectations
- **no fade:** a long strand with territories in a row (C483). The strand's direction is set by where growth first went, not by the axis, because no fade means no direction matters.
- **even fade:** several arms in all directions (C483).
- **polar:** a strand along x. Each wave reaches its territory's ends along the strand and fades 8 relays across it, so growth goes both to the strand's tips and sideways at each territory's flank: **side limbs**, about one or two per territory, between the territories' seams.
- **polar, weaker:** a shorter strand, thicker, with territories in a row of two abreast, or arms that lean along x.
- **Risks:**
  - **Sideways growth may outrun the tips**, giving a broad slab instead of a strand. Each wave's end across is closer than its end along, and the last-reached cell decides growth. With unlimited reach along, the last cell is far along, so the tips may take all growth and no limbs appear.
  - The axis drifts as limbs grow; limbs inherit their parent's θ, so a limb's own waves fade across the limb's axis too.

## Part 2 (added after Part 1, before it ran)
**What Part 1 showed.** Fading only across the inherited axis gave a strand along the axis with three segments in a row (two seeds), but no limbs. Growth went to the tips. The growth rule picks the single cell a wave reached **last**, and with no fading along the axis that cell is always far along the strand. The waves do end along the flanks of each segment (they fade there), but the rule never picks those places.

**The one fix: growth at a local wave end.** Each own beat still grows one cell, so the growth rate is unchanged. The place is now drawn at random from all the places the region's last wave **ended locally**: cells of that wave with no touching cell of the same wave firing after them, and with room. The tips are still among them, but so are the flanks. The rule is also more local and less chosen: a cell can tell from its own neighbours that the wave stopped at it, while "last in the whole wave" needs a view of the whole body.

**Arms, seeds and run length as Part 1.**

**Expectations.**
- **polar:** side outgrowths from the strand's flanks, roughly one or two per segment, as well as growth at the tips. These are the limbs.
- **even8:** a broader body, frillier at the edge, growing all round. Arms may be shorter, since growth no longer goes only to the farthest point.
- **nofade:** the strand may thicken, since its flanks become wave ends too.
- **Risk:** flank growth spread evenly along the strand may just thicken it (a slab) instead of making limbs. Limbs need growth to concentrate at a few places on each flank, which nothing in the rule enforces. If the result is a thicker strand, local wave ends alone don't make limbs.
