# C368 · One continuous development: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-91. **Where it sits: objective.**

## Question

The owner, after the gene-catalogue compositions: composition by freezing a body and running children inside it feels hacky, and the results look crammed and broken; it "can only naturally be composable if the whole thing runs together". Biology composes in one continuous process: the same cells keep moving and dividing, and a module is a program a cell **switches into**, chosen by its lineage and signals, not a world nested inside a region. Can a body plan and textures inside its regions come out of **one run with no freezing**, where cells divide in place and switch program?

## Design

One wrapped unit box, one population, all cells always moving. Every cell carries a **region** (its body kind, inherited at division), a **sub-kind** (its texture role, set at the switch) and a **program** (body only, or body plus texture).
- **Start**: 50 cells, regions 0 to 3 in turn, scattered in a disc of radius 0.1 at the box centre.
- **Division** (cell clock): every 400 steps each cell divides, until 800 cells (steps 400, 800, 1,200, 1,600). The daughter appears beside its mother (half the personal radius away, random direction) and inherits region and heading.
- **Body program, always on**: body-t4 (C357 table 4, smooth exponential, reaches 0.3 / 0.15 / 0.075 / 0.04) between all cells, by region. The pull is **shared out**: multiplied by 100 / N, so the body gene acts with the strength it had at its own count of 100 however many cells there are (otherwise a growing body would crush itself). Personal space −5 inside 0.035 for all cells.
- **Switch**: at the last division (step 1,600) every cell switches to body plus its region's texture. At that division the mother takes a random sub-kind and the daughter the next one (asymmetric division), so sub-kinds come in roughly equal shares.
- **Texture program**: only between cells of the **same region**, both switched; the region's gene from the catalogue (region 0 filled-cells, 1 spots, 2 rings, 3 polar-grains), scaled by λ so its contact distance (0.035) equals the tissue's measured mean neighbour spacing at the switch; lengths and forces scale with λ (catalogue `scaleGene` convention); turning scaled 1/λ² as in the catalogue engine. Texture strength w multiplies the texture forces.
- **No boundary rule, no freezing, no walls**: region edges come only from the body gene's own sorting.
- Run to step 4,000.

Arms: **control** (never switches), **w 1**, **w 3**. Two seeds each. 6 runs.

## Readings

- **Region integrity**: share of cells whose six nearest neighbours are mostly (at least 4) of their own region. Compared between control and switched arms: do the textures tear the body?
- **Body layout**: mean distance of each region from the body centre (core inside, cap outside), compared with control by rank order.
- **Texture sorting**, per region: among each cell's six nearest same-region neighbours, the share with the same sub-kind, minus the share expected by chance (1 / K). Above 0 means the sub-kinds have sorted into a pattern; 0 means mixed.
- **Settling**: mean speed at the end against its peak after the switch.
- Pictures: left, cells coloured by region; right, the same cells coloured by sub-kind (normal colours), region shown dimmed for unswitched cells.

## Predictions

- Region integrity in switched arms within 0.1 of control, and at least 0.8 (the textures live inside the body without tearing it).
- Body layout rank order kept in at least 3 of 4 switched runs.
- Texture sorting above 0.15 in at least 3 of 4 regions at w 3 in both seeds; lower at w 1.
- By eye: textures spread through their regions as tissue, not shrunk into clumps (the failure in the catalogue compositions).

## Crutches carried in

The cell clock (division and switch times are set, not signalled); asymmetric division for sub-kinds; λ chosen from measured spacing; the 100 / N share-out of the body pull. All four are named in disclosures.
