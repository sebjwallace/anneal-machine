# C486 · Territories become body plans: hypothesis

Date: 2026-12-06. The owner asked how the body-plan work (checkpoint 19) and the heartbeat's units (checkpoint 20) could be combined, chose the first way proposed, and said go.

## Why
- **Checkpoint 19** made layered, dependable bodies and modules: core, rings, rim. Each cell's kind came from a signal of where it sat (C362: one genome read by position; C374: roles by distance from a spot), and forces between kinds shaped the layers.
- **Checkpoint 20 (C483)** made units from the beat itself: pacemakers spaced by a hold-off reach, each with its territory, more units of the same size as the body grows.
- The combination: **each territory becomes a layered unit.** Every cell already gets its own pacemaker's beat after some number of relays. That delay is a distance-from-centre signal. Read it as C374 read distance from a spot:
  - near the pacemaker: **core**;
  - further out: **middle**;
  - at the territory's edge: **rim**.

  Let kinds set how cells stick, so each territory sorts into layers. Units come from the beat, and their insides from the body plan's way of building.

## The world (C483's full arm, unchanged unless stated)
- One growing body, 40 to 600 cells.
- Even paces. Hold-off reach R = 0.3. Waves fade after 8 relays.
- Growth at the region's last wave end (C483's rule, which grew arms).
- 150,000 steps, two seeds.

## The change: kind from the beat's delay, stickiness by kind
- **Kind.** Each time a cell fires, it notes its relay number in that wave (0 for a pacemaker, up to 8). It keeps a running average `a`: `a += 0.3·(relay − a)` at each firing. Its kind follows the average:
  - core if `a` < 1.5;
  - middle if `a` < 4.5;
  - rim otherwise.

  Kind is re-read every firing, so a cell can change kind as the territories shift. Daughters take the parent's average and kind.
- **Stickiness by kind** (the `layers` arm). Hard-edged pulls over the same short range as C483's cohesion (0.035 to 0.07), so nothing reaches far and the body is not squeezed (C482's lesson):
  - core–core 0.45, core–middle 0.3, middle–middle 0.25, middle–rim 0.25, rim–rim 0.25;
  - **core–rim 0.05**, nearly nothing.

  This is differential stickiness. Cores hold tightly to each other, and rim and core avoid each other, so cores should gather into a ball inside a middle layer with rim outside. The body-plan experiments used smooth long-range forces instead, and C482 showed those squeeze a growing body. This substitution is disclosed.
- The beat is unchanged: kinds don't change pace or conduction.

## Arms (two seeds each)
- **labels:** kinds are read and recorded, but every pair sticks alike (C483's cohesion, 0.25). This shows the pattern the delay alone draws.
- **layers:** kinds set stickiness as above.
- **strong layers:** as layers, with core–core 0.7 and core–rim 0. A sharper contrast.

## Measures
- **Territories** (sources owning at least 10 cells, over the last 10 frames) and **cells per territory**, as C484 and C485.
- **Layered units:** for each territory, the mean distance from its pacemaker of its core, middle and rim cells. A territory counts as layered if core < middle < rim. Report the share of territories layered.
- **Core compactness:** the share of core cells whose contacts are mostly core (over half). Measures whether cores gather into balls.
- **Squeeze check:** mean contacts per cell at the end (C483's bodies have about 4 to 5).
- Elongation; form by eye; a video coloured by kind and by territory.

## Expectations
- **labels:** territories layered almost by definition, because kind follows the delay, which follows distance. But layers are ragged, cores small and scattered, and the form is C483's arms.
- **layers:** cores gather into compact balls at each pacemaker. The middle layer wraps them; rim sits at territory seams and the body surface. Territories look like modules: a repeated, layered unit of about the same size, more of them as the body grows. The form may change, for example lobes rounder where cores pull the unit together.
- **strong layers:** cleaner modules, or cores pulled out of place if stickiness beats the beat.
- **Risks:**
  - **Feedback loop.** Kinds move cells, which moves the pacemaker region, which changes delays and kinds. Cores could collect into one ball if core–core pull carries them across territories, taking the pacemakers with them.
  - Cores are few (relay 0 or 1: the pacemaker and its touching cells), so balls may be tiny, 5 to 8 cells.
