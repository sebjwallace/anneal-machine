# C488 · Units of units: hypothesis

Date: 2026-12-06. In a short back-and-forth the owner asked what would open up more complex emergent structure than evenly spaced dots. Four principles came out: levels, several things competing at different reaches, not settling, and searching rather than hand-picking. He chose to start with **levels**, as the same rule repeated at a larger scale, and said go.

## Why
C483 to C487 built one level:
- a beat with a hold-off reach makes units (territories), more of them as the body grows;
- reading the beat's delay gives each unit a core, a ring and a rim.

Units stay the end of the story: dots, one level deep. Architecture needs the units to be the material of a next level.

The simplest test is the same rule twice, at two scales, kept in **separate channels** so the beats can't wipe each other out:
- a **fast beat** with a short hold-off reach makes units, as now;
- a **slow beat** with a hold-off about three times longer should space its own pacemakers over **groups of units**: territories of territories.

Each cell reads two delays. The fast one says where it sits in its unit (core, middle, rim). The slow one says where its unit sits in its group (inner or outer).

## The world (C486's strong arm, scaled down so a body holds several groups)
- One growing body, **40 to 1,000 cells**, 120,000 steps. Growth comes from fast own beats only (C483's rule: the region's last wave end).
- **Fast channel:** C483's charge, hold-off reach **R1 = 0.18**, waves fade after **H1 = 6** relays. Both are about 0.6 of C483's, so units are smaller and more fit in the body.
- **Slow channel:** the same rule with every time scale three times slower and every reach three times longer:
  - leak 0.004, base gain 0.0037 and drive 0.0017, so it settles at the same 0.92 below threshold, with the same ratio;
  - rest 120; drive rise and fall, and hold-off decay, all divided by 3;
  - **hold-off reach R2 = 0.54**, fade after **H2 = 18** relays;
  - kick 0.12, which fires a resting-level cell in one go, as in the fast channel.
  The slow channel has its own charge, rest, drive and hold-off per cell. The two channels never touch.
- **Kinds.**
  - Fast kind from the fast channel's average relay number (C486's rule, thresholds scaled to H1: core < 1.1, middle < 3.4, else rim).
  - Role from the slow channel's average relay number: **inner** if below 9 (half of H2), else **outer**.
  - Kind = fast kind + 3 × role: six kinds.
- **Stickiness:** C486's strong arm by fast kind (core–core 0.7, core–middle 0.3, core–rim 0, middle–middle, middle–rim and rim–rim 0.25), whatever the role, except in the clefts arm.

## Arms (two seeds each)
- **one level:** no slow channel; every unit counts as inner. A control at the new scale.
- **two levels:** the slow channel runs and roles are read, but the role changes nothing. It is a label, showing what the slow beat draws.
- **two levels, clefts:** as two levels, but **outer-role rim cells stick weakly** (0.1 to middle and rim, 0 to core). Where groups meet, the rim is outer, so the body should crease along group boundaries: the second level acting on form.

## Measures
- **Units:** fast territories (a fast source owning at least 10 cells), and cells per unit.
- **Groups:** slow territories (a slow source owning at least 30 cells), cells per group, units per group.
- **Nesting:** the share of units with at least 80% of their cells in one group. Do units sit inside groups, or do groups cut across units?
- **Inner and outer units:** how many of each.
- Elongation, mean contacts; form by eye (lobes, creases); a video coloured by group with unit seams, and one by kind.

## Expectations
- **one level:** many small units (about 1,000 cells at roughly 40 to 50 cells each: 20 or so), C486-style.
- **two levels:** the same units, plus **3 to 5 groups** of about 4 to 8 units each, spaced about R2 apart. Nesting is partial: groups are drawn by a separate beat, so their edges needn't follow unit seams. Perhaps 60% to 80% of units nested.
- **clefts:** creases or clefts along group edges, so the body looks lobed at the group scale, with units inside each lobe. Two levels of structure in the form.
- **Risks:**
  - The body may be too small for several groups. At 1,000 cells it spans about 1.3, against R2 = 0.54, so perhaps only 2 or 3.
  - Separate channels share nothing, so nesting may be poor. Groups that cut through units would show that the levels don't yet fit together. If so, a link between the channels (slow pacemakers only allowed in fast cores, say) is the next step.
