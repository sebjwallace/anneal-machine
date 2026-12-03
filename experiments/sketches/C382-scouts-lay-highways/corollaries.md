# C382 · Corollaries

## Established
- In this setting, followers of a scout's trace are as accurate as connections that find their own way, and more reliable at reaching their layer (88 to 93% against 66 to 85%), but not shorter, not cheaper and not more bundled.
- A trace is only as good as the scout that laid it: a random explorer leaves a meandering path, and every follower inherits it.
- Choosing the "best" scout by length alone chooses the nearest target (Part 1): the scouts must be judged by reaching the right target first.

## Corollaries
- **The spreading signal is already a scout.** A signal that spreads cell by cell through the open ground explores every route at once, and its gradient points along the shortest open path; every connection reading it shares that route. That is why the control bundles. The owner's two-phase idea is right, and in this model the first phase was already happening in the form of the signal.
- Scouts as individual explorers would win where no signal can do the exploring: when the target does not broadcast (or broadcasts only nearby), when the route must persist after the signal fades (a laid path stays, a signal does not), or when the route should be chosen by something other than shortest (safe, uncrowded).
- Making a trace straight needs reinforcement over rounds (ant colonies: shorter trails get reinforced faster, longer ones fade) or tension (a laid fibre pulling itself straight).

## Conjectures (untested)
- Scouts with several rounds, each depositing in proportion to 1 / length and the trace fading between rounds, would converge on a near-shortest smooth route.
- With targets that signal only nearby (short reach), the control would fail to find far targets while scouts (wandering widely) would, and then every connection would follow: the setting where scouting pays.

## Predictions for next experiments
- Short-reach target signals: control reaches the opposite unit in under 40% of connections; scouts plus followers in at least 70%.
