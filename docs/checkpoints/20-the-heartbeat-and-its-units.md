# 20 · (name to agree): the heartbeat and its units

*Covers experiments C463–C483, all organic-form sketches, run on 5 and 6 December 2026. Written on 6 December 2026, at the owner's request, after C483. The engine on `main` is unchanged; the sketches run on the gene catalogue's expression engine (`gene-catalogue/engine.js`), with the charge, growth and cutting in its external hook. One experiment was deleted at the owner's request: a first C479 that grew wires between C476's units. Its one lesson is kept as a correction in C476's notes, and the number C479 was reused. The ledger's era 11 tells the story entry by entry (QST-265 to QST-285). Every experiment has a video.*

*Working words used in this arc, not yet agreed with the owner: charge, fire, rest, kick, pacemaker (a cell that fires on its own; the owner says heartbeat), wave, relay, territory (the cells a pacemaker's waves reach first), wave end, rim (the tissue between modules), conduction, own beat, hold-off (a firing pacemaker lowering the drive of cells within a reach), drive, fade. "Body plan" and "module" are from checkpoint 19.*

## In one paragraph

The arc gave cells a charge. Each cell fills up, fires at a threshold, rests, and kicks its touching neighbours, so waves cross the body. The first surprise was that the shape picks its own heartbeats: the thinnest, most exposed cells fire first. When cells divided where the heartbeat was, the body grew a long finger whose tip kept renewing itself. That made a loop between form and rhythm, with no layout written anywhere: the shape sets where it beats, and the beat sets where it grows. How strongly cells pass the beat on turned into a dial for the body plan, from a lobed star to a single finger. The same loop gave travel, budding attempts, letting go, and bodies told apart by their beat. But for three days the forms stayed lively and arbitrary, never regular, because the heartbeat had no built-in size: whichever beat was strongest took over. Grafting the beat onto checkpoint 19's module tissue showed that units keep their own rhythm only when each has its own pacemaker and the tissue between relays without beating. It also showed one outgrowth growing per independent pacemaker. The arc ended by giving the heartbeat its own reach. A firing pacemaker holds off would-be pacemakers within a distance. In one growing body from 40 cells, this made pacemakers space themselves out, new ones appear as the body grew (more units of the same size), territories tile the body, and the form follow where waves end: arms, or a segmented strand. **For the first time the units, their rhythms and the form all came from one mechanism.**

## Why it matters

Checkpoint 19's structures were regular and dependable, but static: forces and signals laid them out and they settled. This arc's structures are alive: they beat, grow, move and react. Through most of the arc it looked like those two qualities pulled apart, and C473 to C478 kept finding liveliness without regularity. The way they came together is the lesson. **Regularity comes from a built-in reach, and liveliness comes from a loop between activity and form.** Once the heartbeat had a reach of its own, it produced units the way the body plan's activator–inhibitor did, while still driving growth. This fits the owner's aim of organic, regular structure: modular, with irregularities, and emergent architecture. The units are regular in size and spacing. Their number and arrangement come from the body's own growth history, not from a plan.

It also bears on the owner's larger reading, voiced during this arc, that the project is converging on dynamics deeper than associative memory. The same small set of ingredients now shows up across memory, form and rhythm:
- centres that compete;
- a reach that keeps them apart;
- pacemakers and relays;
- winner-takes-all unless something holds the winners apart.

That is a reason to test whether these ingredients reproduce a memory result unaided (in the backlog, not yet run).

## The journey (how one idea led to the next)

1. **C463–C467, a charge that fires.** Each cell's charge rises and drains through its neighbours, so cells with few neighbours fill fastest and the shape picks the pacemakers (C463). Letting the charge scale the body's forces made a weaker, pulsing grip (C464). Kicks limited to a cell's own class gave each class its own rhythm in an unchanged body (C465). Letting firing change a cell's type drew a ring nobody laid down, by insulation (C466). In bigger bodies that made one layer, not concentric rings (C467).
2. **C468–C472, form and rhythm reshaping each other.** Dividing at the pacemaker grew a long meandering finger in every seed. The tip renewed itself (86 to 89% of divisions from the 5 newest cells), and new fingers started when the heartbeat jumped (C468). Letting cells go where waves meet cut a seam opposite the heartbeat that then removed its own cause (C469). Growing at the heartbeat and losing at the wave end didn't move the body as a whole: it broke into 40 to 58 small travelling pieces (C470). When two bodies met, a strong enough wave across silenced the slower body's heartbeats: the beat works as a label (C471). Budding failed, but weaker waves gave three- or four-lobed bodies (C472).
3. **C473–C475, the beat as a body plan.** One number, how strongly a cell passes the beat on, took the body from a star with 4 or 5 lobes to one long finger, gradually (C473). Letting each cell set that number from its age or activity gave forms no fixed setting makes: hubs with tendrils, rosettes, thick limbs with knobbed ends (C474). A stem with nodes at regular intervals failed: a thin stem has no room for a second beat (C475).
4. **C476–C478, units by rhythm alone.** With every cell able to beat (a flat leak) and fair chances, a broad tissue divided into 12 to 23 even rhythm domains (C476). A later check found these were not separate rhythms: the whole tissue fired within about 13 steps each cycle, and the domains were only the places each beat started first. Border cells outlined the domains as a broken honeycomb (C477), and closing the gaps flooded instead (C478). The owner then asked for a look back over the whole repository, which found that every regular result had a built-in length and the heartbeat had none.
5. **C479–C482, the heartbeat on the body plan's modules.** On checkpoint 19's settled module tissue, modules kept their own beat only when the rim was silent; a beating rim locked everything (C479). Cores that pace their modules and a rim that only relays gave modules their own rhythm over a real range, with waves still crossing and neighbours drifting (C480). Growth at the end of each module's wave gave one outgrowth per independent pacemaker, but only 2 of 7 or 8 modules stayed independent (C481). On a bigger tissue, 3 or 4 paced and one seed grew three spaced lobes, but forces holding modules together squeezed the growing body and made knobs even in the random control (C482). Most of the trouble came from grafting: a layout grown in one run, loaded and labelled in another.
6. **C483, a heartbeat with a reach.** The heartbeat was given its own reach in one growing body from 40 cells: firing pacemakers hold off would-be pacemakers within a distance R, and waves can fade after a set number of relays. Pacemakers rose from 1 to 6 or 7 as the body grew to 600 cells, spaced about R apart, with cells per pacemaker within a band (roughly 50 to 130) throughout. Each territory was a patch, and the patches tiled the body. With fading waves the body grew several arms. With waves that never fade it grew a long strand divided into territories in a row. Without the hold-off, 20 to 30 pacemakers crowded. With growth at random places, the same tiling sat in a round body.

## How it works

**The charge.** Every cell holds a charge `v`. Each step it gains a little and loses some (in C463 to C475, loss through each touching neighbour; from C476, a flat leak). At 1 it fires: it rests for 40 steps (charge held at 0) and kicks each touching cell that isn't resting. A kick adds a fixed amount. A cell that fires with no kick in the last 5 steps fired on its own: it is a pacemaker for that beat. Waves cross the body because one kick can push a near-full cell over.

**Growth.** The engine has a fixed number of cells, so unborn cells are parked far away and brought in at a birth (a crutch). A dividing cell places its daughter a short way off, pointing away from its neighbours. In C468 the pacemaker divided. From C481 the cell its wave reached last divides, because a pacemaker in the middle of its unit has no room.

**Conduction and relays (C479 to C482).** Kicks are scaled by each side's conduction. A rim whose charge settles just below threshold never fires on its own but passes a beat on when kicked: a relay. Cores that charge faster set the pace of their module.

**The hold-off (C483).** Each cell has a pacemaker drive `p` between 0 and 1. It adds to the cell's gain; below about 0.2 the cell is a relay, above it a pacemaker. `p` rises slowly and is pushed down by a hold-off signal. Every time a cell fires on its own, all cells within distance R receive some. So a beating pacemaker keeps the cells around it as relays. Cells beyond R are free to become pacemakers, and do once the body grows past the reach. Waves can be made to fade: a cell at relay H fires but passes nothing on.

## What it showed

- **The shape picks the pacemakers:** exposed cells fill first.
- **Where it beats, it grows.** Growth at the heartbeat makes fingers that renew their own tips. Growth at random places stays round.
- **The reach of the beat is a body plan.** How strongly cells pass the beat on takes a body from lobes to one finger. Letting cells set it from their own state adds forms.
- **The beat is a label.** Bodies with the same beat join in step. A stronger beat silences another body's heartbeats.
- **Same-pace beats lock.** A tissue where every cell beats at nearly the same pace, strongly coupled, is one beat, whatever it looks like (the C476 correction, C479).
- **Pacemakers in the units, relays between them,** give units their own rhythm that still feel each other (C480).
- **One outgrowth per independent pacemaker** (C481, C482).
- **A heartbeat with a reach makes its own units.** Pacemakers that hold each other off space themselves about one reach apart. A growing body adds units of the same size; the units come from the hold-off. The form comes separately, from where growth goes and how far waves travel.
- **Built-in lengths make regularity,** in rhythm as in force (checkpoint 19).

## What to show people

- `experiments/sketches/C468-growth-at-the-heartbeat/video-growth-at-the-heartbeat.mp4`: a body growing a finger at its heartbeat.
- `experiments/sketches/C473-finger-to-lobes/video-finger-to-lobes.mp4`: one number, from lobes to a finger.
- `experiments/sketches/C474-the-body-sets-its-beat/video-the-body-sets-its-beat.mp4`: forms no fixed setting makes.
- `experiments/sketches/C471-two-bodies-meeting/video-two-bodies-meeting.mp4`: the beat as a label.
- `experiments/sketches/C480-cores-set-the-pace/video-cores-set-the-pace.mp4`: modules keeping their own rhythm while still feeling each other.
- `experiments/sketches/C483-pacemakers-keep-their-distance/video-pacemakers-keep-their-distance.mp4` and `sheet.png`: the arc's result. Units appear as bodies grow, territories tile them, arms or a segmented strand.

## Limits and open questions

- **Crutches still in.** Growth by parked cells. A hand-set division placement. The hold-off acts at a straight-line distance, not as a signal spreading through tissue. Fading waves are a relay count, not a weakening kick. The charge, drive and growth run in the engine's hook, not the engine.
- **Equal paces.** In C483 every pacemaker's drive saturates at the same level, so all beat at the same pace. That is why they coexist even with waves that never fade. With unequal paces, fast units should take over slow ones unless waves fade. Untested; this may be fading's real job.
- **Measures.** Pacemakers are counted per window, and neighbouring cells of one region can both count. Arms are judged by eye. Skips (own beats that grew nothing) were high in C483.
- **Two seeds** per arm throughout; C482's controls had one.
- **Open:**
  - How does unit spacing scale with the reach?
  - With a polarity (waves that fade along one axis only), does one rule give segments with limbs?
  - Can wires between territories coordinate the beat at a distance (the owner's nerve idea, which needs independent units: now available)?
  - Do the same ingredients reproduce a memory result unaided?

## Where it lives

- Experiments: `experiments/sketches/C463-charge-that-fires` to `C483-pacemakers-keep-their-distance`, each with hypothesis, findings, corollaries, disclosures, code, a video (rebuildable, not committed) and stills.
- The ledger: `docs/ledger/` era 11, QST-265 to QST-285.
- The backlog: B-127 (cells that hold a charge), B-128 (growth where activity is), B-129 (letting go), B-130 (bodies that move), B-131 (two bodies meeting), B-101 (pulses along wires).
- Before: checkpoint 19 (body plans and repeated modules), whose module tissue C479 to C482 used.
