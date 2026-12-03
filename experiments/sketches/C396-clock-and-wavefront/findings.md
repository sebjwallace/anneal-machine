# C396 · A clock lays down segments: findings

A strand grown from a moving tail (6 wide, about 100 cells long, 594 cells), every cell carrying a clock, frozen by a front that settled about 8.5 cells behind the tail. Readings in `out-all.txt` (as planned) and `trimmed-readings.txt` (added after seeing results: stripes between 20 and 85 cells along, see disclosures). Picture: `sheet.png`. Videos (not committed): `video-T300-K0.05-s1.mp4` (coupled), `video-T300-K0-s2.mp4` (uncoupled).

## Readings

| Period | Coupling | Expected wavelength (v × T) | Measured (seeds 1, 2) | Stripes | Full width (planned / trimmed) | Size CV (planned / trimmed) |
|---|---|---|---|---|---|---|
| 150 | 0.05 | 3 | 3.02, 2.99 | 53, 50 | 0.85, 0.90 / 0.88, 0.88 | 0.95, 1.11 / 0.20, 0.39 |
| 300 | 0.05 | 6 | 6.11, 6.31 | 29, 27 | 0.86, 0.93 / 0.91, 1.00 | 0.60, 0.43 / 0.07, 0.05 |
| 600 | 0.05 | 12 | 12.51, 12.41 | 14, 15 | 0.93, 1.00 / 0.90, 1.00 | 0.28, 0.35 / 0.03, 0.03 |
| 300 | 0 (control) | 6 | 6.29, 6.48 | 24, 29 | 0.75, 0.41 / 0.78, 0.36 | 0.74, 0.95 / 0.58, 0.95 |

## Predictions
- **Regular stripes with coupling, wavelength within 15% of v × T: yes** (within 1% to 5% at all three periods, both seeds). **At least 80% full width: yes** (85 to 100%). **Size CV < 0.3: no as planned** (0.28 to 1.11): the strand's free start rounds into a blob holding two giant mixed stripes, and the last stripes before the tail are cut short. Away from the ends (trimmed, added after): 0.03 to 0.07 at periods 300 and 600; 0.20 and 0.39 at period 150, where stripes are only 1.5 cells wide.
- **Doubling the period doubles the wavelength: yes** (ratios 2.0 to 2.1).
- **Without coupling, fewer than 50% full width: half** (41% in seed 2, 75% in seed 1). By eye both are clearly broken: seed 1's bands slant and wander (each tail column keeps its own time, so the bands tilt), seed 2's are salt and pepper. Average wavelength is still close to v × T (6.3, 6.5): the clock still runs, it just loses agreement between neighbours.

## By eye
- Coupled: clean alternating bands along the whole strand, thin at period 150, broad at 600. In the video, the unfrozen zone behind the tail flashes orange and blue together (one shared clock), and each time the front passes, a band is left behind in whichever colour the clock showed.
- The strand's starting end rounds up into a blob, and a narrow neck follows; the regular segments begin about 15 to 20 cells in.
