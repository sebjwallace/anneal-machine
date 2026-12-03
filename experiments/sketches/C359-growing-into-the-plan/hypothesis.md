# C359 · Growing into the plan: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-88, B-72, B-89. **Where it sits: objective** (global layout, settled and fixed, handing off to children who fill and organise its regions).

## Question

C357: a table with smooth forces makes a repeatable layered body. C358: texture inside the body failed because local kinds were spread too thin. The owner's growth idea places local material where it is needed:
freeze the body, and let children be born **inside** its regions. Do children stay in their regions, and do texture rules among them pattern each region?

## Design

- **Phase one** (the plan): C357's four-kind exponential world exactly (personal space −5 inside 0.035, reaches 0.3, 0.15, 0.075, 0.04, all pairs, no cut-off), tables 2 and 4 (its cleanest), start 1, 3,000 steps.
  Then **every founder freezes** (the body drifts slowly and never settles by the per-particle rule; freezing at the end of phase one stands in for it, declared here).
- **Birth**: each founder spawns **one child** of a **texture kind** tied to its own kind (founder kind k → child kind 4 + k), 0.015 from it in a random direction. 400 founders, 400 children.
- **Phase two** (2,000 steps; only children move; frozen founders still act on them):
  - child personal space: linear push −5 inside 0.01 (against founders and children alike), so children fit between founders (spaced about 0.013);
  - child–founder: pull +1 over 0.01 to 0.04 towards founders of its **own region's kind**; push −0.5 over 0.01 to 0.04 from founders of other kinds (stay in your region);
  - child–child, different texture kinds: push −0.5 over 0.01 to 0.04;
  - child–child, same texture kind, by arm: **none** (control: nothing), **spots** (pull +1 over 0.01 to 0.025, push −0.5 over 0.025 to 0.05: short pull, longer push, as C337), **rings** (pull +1 over 0.01 to
    0.03, one-sided facing at 90°, C351; energy-derived turning).
- 3 arms × 2 tables = 6 runs.

## Readings

- **Placement**: share of children whose nearest founder is of their parent's kind.
- **Texture**: per texture kind, own-kind child clusters (single-link 0.02) of at least 3: count and mean size; **roundness** (C351) of those clusters in the rings arm.
- Children's nearest spacing; pictures of the body with founders faint and children bright (headings in the rings arm).

## Predictions

- Placement at least 0.8 in every run.
- None: few clusters (each region's children mostly in one or two pieces): mean clusters per texture kind at most 3.
- Spots: mean clusters per texture kind at least 5 in both tables.
- Rings: mean roundness at least 0.5 in both tables.
- Each run under 5 minutes.
