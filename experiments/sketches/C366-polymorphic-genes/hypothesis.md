# C366 · Polymorphic genes: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-90. **Where it sits: objective** (the owner: genes that keep their character in any environment but adapt to it: polymorphism).

## Question

C365: a reliable gene reproduces exactly at any scale; a bimodal one composes into either form, which the owner reads as **polymorphism**: the same gene expressed differently by context. Which of the genes found so far,
placed as level-2 children in **different environments**, keep their **identity** while **adapting** their shape to where they are?

## Design

**Environments**: level 1 is C357's table-4 body (start 1), grown once and frozen; its four regions are the environments, plus open space: **core** (kind 1's region: a round disc), **green** (kind 3's: a ring),
**red** (kind 0's: an outer ring), **cap** (kind 2's: a crescent on one side), **free** (open, unwrapped, unconfined). Regions are C361 Part 2's closed compartments (nearest parent of that kind, within 0.02).

**Genes** (module files in `modules/`), each placed with **100 particles** at **scale 0.37** (personal space 0.035 × 0.37 ≈ the frozen body's particle spacing), lengths and forces scaled together (C365), started at
random inside the environment, 3,000 steps:
- **body-t4** (C357 table 4: four kinds, exponential, reaches 0.3 to 0.04): the reliable body plan.
- **body-t2** (C357 table 2): the two-form gene.
- **spots** (one kind; C359's spots rule rescaled to personal space 0.035: pull +1 over 0.035 to 0.0875, push −0.5 over 0.0875 to 0.175).
- **rings** (one kind; C351's side-sensing: pull +1 over 0.035 to 0.1, one-sided facing at 90°, energy-derived turning).

4 genes × 5 environments = 20 runs.

## Readings

- **Identity**: body genes: Spearman of kind radii against the same gene's free run, and cap kind; spots: number of spots (single-link at 1.3 × the scaled personal space, at least 3) and mean spot size; rings: mean roundness
  of clusters of at least 4 (C351).
- **Adaptation**: **elongation** of the gene's whole cloud (ratio of its long to short principal axis): round in the core and free, stretched in the rings and cap if the gene conforms.
- Pictures, fully lit (parents plain, children with a white rim).

## Predictions

- body-t4: identity kept (Spearman at least 0.8 against free) in at least 3 of 4 environments.
- spots: spot size within 50 % of free in at least 3 of 4; rings: roundness at least 0.7 in at least 3 of 4.
- Adaptation: elongation higher in the green, red and cap environments than in the core for at least 3 of 4 genes.
- body-t2: by eye, a different form in at least one environment (polymorphic), the other genes recognisably themselves in all.
