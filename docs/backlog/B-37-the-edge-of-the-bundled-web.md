# B-37 · The edge of the bundled web

Status: **parked**. Parked by: C281 Part 3 (2 December 2026). Category: **parametrical**. Where it sits: **exploratory**.

## The question

On modules joined by bundles (C281 Part 3, arm N), a poke at a cool temperature either fizzles or ignites about a third
of the sheet, and from 0.7 to 0.8 the sheet ignites itself from noise. Between "a poke can ignite it" (0.6) and "noise
ignites it" (0.7) there was one step of the map. **Is there an edge in that gap: a narrow stretch where avalanches of
every size appear, or does the switch stay all or nothing however finely it is mapped?**

## What's known

C281 Part 3: at 0.1 to 0.6, 14 to 22 of 48 pokes reached 1,024+ cells and none fell between 16 and 1,023; the control
stayed dark to 0.5 (a few cells at 0.6). At 0.7 one wiring's control ignited itself (1,260) and the other didn't (37);
from 0.8 both did. Ignited sheets held about 1,040 cells (a spaced pattern of about 53 lit modules).

## A starting design (a sketch, not binding)

C281 Part 3's arm N, unchanged, mapped from 0.60 to 0.75 in even steps of 0.01, chosen beforehand, every step reported;
more wirings (say 6) and pokes; the same readings and band definition; also how long an unpoked sheet takes to ignite
itself at each step (a waiting time, with an iteration limit).

## Builds on

C281's `lab/` (with `wiring.js`'s bundled arrangement), `run-part3.js`, `band.js`, copied into the new experiment's own
folder.

## Watch out for

Map, don't tune. With certain relay, a finer map may only sharpen the switch; that is a result too.
