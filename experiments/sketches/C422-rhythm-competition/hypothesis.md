# C422 · Rhythm competition: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-122 (bodies competing by rhythm). **Where it sits: exploratory.** On the main line (gene → engine; signal layer through the hook).

## Question (chosen by me, the owner away)

C420 and C421: separate bodies find their own pacemakers (escape timers), and attending cells gather round their own beat. What happens when two bodies with **different rhythms** touch? In excitable media the fastest pacemaker takes over the whole medium (C405's "highest frequency wins"). If the faster body's waves cross into the slower body, they reset its cells before their own timers run out, so the slower body loses its pacemaker; its attending cells then crawl towards the faster body's beat. Does the faster rhythm **absorb** the slower body?

## Design

- **Gene** `genes/two-bodies.json`: two kinds with **identical** type-blind cohesion (no forces by kind); they differ only in the signal section: escape periods **kind 0: 30 to 35 steps (fast)**, **kind 1: 60 to 70 (slow)**; rest 8; every cell attends (crawl 0.1 for 6 steps towards each wave's source). 1,000 cells of each kind.
- **Start**: two touching discs (radius 0.55), kind 0 on the left, kind 1 on the right, in a disc world of radius 2.0. 200 settling steps, then 5,000 with pulses.
- **Arms** (seeds 1 and 2): **fast vs slow** (as above); **equal** (both 30 to 35); **fast vs slow, ignoring** (no crawling).

## Readings (every 500 steps)
- **Who leads**: cells that fired on their own in the window, by kind.
- **Absorption**: the slow body's centre's distance to the fast body's centre; share of kind 1 cells within the fast body's radius of its centre.
- Mixing at the end (share of a cell's neighbours of the other kind); pictures and a video.

## Predictions
- **fast vs slow**: after contact, (nearly) all own-firing cells are kind 0 (at least 90% in the last 1,000 steps): the slow body has lost its pacemaker; the slow body's centre moves towards the fast body's by at least 30%, its cells streaming in towards the fast pacemaker.
- **equal**: each body keeps a pacemaker (both kinds among own-firing cells, each at least 20%); the bodies stay apart (centres within 10% of their start distance).
- **ignoring**: the fast body still leads (at least 90% kind 0), but nothing moves (centres within 10%).
