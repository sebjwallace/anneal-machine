# C463 · Charge that fires: hypothesis

Date: 2026-12-05. Backlog B-127, idea 1.

## The question
The owner: earlier, pulses came from pacemakers we placed. Can structure make its own pulses, and can pulses then remake the structure, a loop? Give each cell a value, like a voltage, that flows between touching cells.

## The mechanism
Every cell holds a charge v. Each step:
- it gains a little on its own (gain 0.01);
- it loses a little through each cell it touches (0.002 × v per touching cell, touching = closer than 0.05). So the more neighbours, the faster it drains: a cell's charge levels off at gain / (0.002 × neighbours), which is 0.83 with 6 neighbours, 1.0 with 5, 1.25 with 4, 1.67 with 3;
- when v reaches 1 the cell **fires**: v drops to 0, it rests for 40 steps (gaining nothing, ignoring kicks), and each touching cell that isn't resting gets a **kick** of +0.3.

So nobody is told to be a pacemaker. A cell with 6 neighbours never reaches 1 on its own, but can be kicked over; a cell with 4 or fewer gets there by itself. Free ends and edges should start the pulses, and the pulses should spread inward as waves.

Then firing acts on the body (the loop): for 15 steps after a cell fires, it and each cell it touches feel an extra force between them, equal and opposite (no crawling):
- **none**: no effect (the charge alone, to see where pulses start);
- **pull**: an extra pull of 0.05 (about twice the tissue's own cohesion per pair): firing contracts;
- **push**: an extra push of 0.05: firing expands.

This fits the main line as a cell state carried and updated by the expression engine's hook (as the earlier pulses were), with the gene holding its numbers; it is done in the sim's hook here, not in the engine.

## The set-up
The tissue is C462's reference (uniform short cohesion, one kind). Two bodies: a disc of 300 cells and a strip of 6 x 44, packed with a small jitter. 300 steps to settle (no charge), then 8,000 steps with charge. Two seeds.

## Expectations (written before running)
- **none**: pacemakers appear at the body's rim (cells with 4 or fewer neighbours); in the strip, at the two ends first (fewest neighbours, fastest); waves run inward. The fastest pacemakers set the rhythm (as C421: the fastest beat rules), so the strip should settle to waves from its ends.
- **pull**: firing draws the rim cells in, giving them more neighbours, so they stop being pacemakers; pacemaking moves elsewhere, and the body keeps tightening. A negative loop: the rhythm slows and may stop as the body compacts (freezing).
- **push**: firing pushes rim cells out, giving them fewer neighbours, so they fire more: a positive loop. The rim loosens and frays; cells peel off; the body may break up or keep churning.

## Measures
Firings per 500 steps; which cells fire on their own (not kicked in the last 5 steps) and their neighbour counts; how many fire on their own over time; shape (width/height, size, pieces, packing); neighbour turnover. Video coloured by charge, with firing cells flashing.

## Part 2 (added after Part 1, before it runs)
Part 1 (`part1/`): pacemakers did appear by themselves, a handful of rim or end cells with 3 neighbours, and waves swept the whole body about every 200 steps. But firing barely changed the body: neighbour turnover 0 to 0.012, the disc unchanged, the strip only a little shorter (pull, width/height 10.1 to 9.2) or slightly crumpled (push, 8). The loop was too weak to close: an extra force of 0.05 for 15 steps out of every 200. Part 2 makes firing's effect four times stronger (0.2) and nothing else, same bodies, two seeds. Expectations: as in the hypothesis, now with visible reshaping: pull compacts the rim and moves the pacemakers; push frays the rim.
