# C402 · Cells that fire together stick together: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-112. **Where it sits: exploratory.**

## Question

C401: on touching neighbours alone, with two firing neighbours needed (θ 2), only the dense ring texture of the module region conducts; with one (θ 1), every wave floods the connected tissue. Now let activity change the tissue: neighbours that fire in step **pull closer**, neighbours where one fires and the other does not **drift apart**. Does the tissue reorganise round its own activity, and does the change feed back on where activity can go?

## Design

- **Tissue**: C401's (tissue 1 and 2, settled positions). **Links**: each pair of touching cells (closer than 1.5 × mean spacing) is a spring whose rest length starts at its present length, so with no learning the tissue does not move at all. Springs stiffness 0.5; overdamped motion; a short push between any two cells closer than 0.6 spacing. New links form between cells that come within 1.5 spacing (rest length = their distance then); links break beyond 2.5 spacing.
- **Activity**: C401 Part 2 (rest 8 steps; random patch starts at 5 × 10⁻⁵ per cell per step; a cell fires on θ firing neighbours among cells now within 1.5 spacing).
- **Learning** (on each link, every step): when one cell fired on the last step, if the other fired within one step of it (**in step**), the rest length moves 5% of the way to 0.7 × its starting length; if the other did not (**out of step**), 5% of the way to 1.3 × its starting length. No forgetting.
- **Arms** (6,000 steps, tissues 1 and 2, one seed each):
  - **θ 2 learn**; **θ 2 shuffled** (learning compares a cell's firing with its partner's firing delayed by a fixed random 10 to 30 steps per link: same firing, timing broken); **θ 2 none** (no learning); **θ 1 learn**.

## Readings
- **Length change** of links (present over starting length, median): inside the ring texture (region 1), on its boundary (region 1 to another region), elsewhere.
- **Spread**: share of firing by cells outside region 1, first third against last third of the run.
- Pictures (tissue before and after, links coloured by length change) and a video.

## Predictions
- **θ 2 learn**: links inside the ring texture shorten by at least 10%; its boundary links lengthen by at least 10%; elsewhere change under 3%. The conducting region pulls itself together and away from the quiet tissue round it.
- **θ 2 shuffled**: inside shortening less than half that of θ 2 learn (timing, not the amount of firing, drives it).
- **θ 2 none**: nothing moves (control for the mechanics).
- **θ 1 learn**: everything in the connected tissue fires in step, so its links shorten together (within 3% of each other inside and on boundaries): a uniform shrink with no separation.
- **Feedback**: in θ 2 learn, the share of firing outside region 1 does not grow (the separation insulates it); untested either way.
