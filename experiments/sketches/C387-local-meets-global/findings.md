# C387 · Local meets global: findings

Four graphs (two composite tissues; fibres ending on the target's wall or its centre). 139 to 140 fibres per tissue, joining 7 pairs of red units, collapse to 19 to 29 distinct cell-to-cell edges.

## Readings

| Tissue · ending | Centre-to-centre hops, joined units (median; each pair) | Local wiring alone | Clustering | Mean path (hops) |
|---|---|---|---|---|
| 1 · wall | 2 (2,2,2,2,2,2,2) | 20 (20,22,14,20,20,20,20) | 0.444 | 11.7 |
| 1 · centre | 1 (all 1) | 20 | 0.444 | 11.8 |
| 2 · wall | 1 (1,2,1,2,2,1,1) | 15 (15,18,15,20,20,15,15) | 0.443 | 12.2 |
| 2 · centre | 1 (all 1) | 15 | 0.443 | 12.1 |

## Predictions

- **Joined pairs: median hops with fibres at most a quarter of local-only: yes** (1 to 2 against 15 to 20: about a tenth).
- **Wall ending costs about one extra hop (at most 2): yes** (exactly one in tissue 1; in tissue 2, three of seven pairs, because some fibres end too far from any wall cell and fall back to the centre).
- **Clustering unchanged and mean path within 5% between endings: yes** (identical clustering; mean path within 1%).
- The planned reading "share of shortest routes passing through the input layer" was not computed (the hop counts make the point: with wall endings every route is fibre, then one local step into the centre).

## By eye (`sheet.png`)
- The whole picture at once: dense local circuits (each red unit's centre-to-wall spokes, the core's ring circuits, the grey mesh of the layers) and the magenta fibres bundled round the core between units.
- Zoomed on one target unit: fibres arrive in a fan on its wall (yellow dots), and the orange spokes of the local column carry on inwards to its centre. Its own outgoing fibres leave from a centre cell (white).
