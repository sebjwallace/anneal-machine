# Settling and chasing: why our loops still come to rest, and what keeps a system inventing

*A theory note, 2 December 2026, written after C315 and C316 and a conversation with the owner about attraction and repulsion between kinds of
cell. It carries on from [overlay and loop](overlay-and-loop.md): that note found that a pipeline can only give an overlay, and proposed closing
the loop. This one finds that closing the loop isn't enough either, and names what was still missing. Mostly untested: the reading of our own
experiments (sections 2 and 3) is grounded in their results; the general claim (sections 4 to 6) is well established in physics and game
theory but untested here; C317 is its first test. Working words not yet in the [glossary](../glossary.md): reciprocal, non-reciprocal, downhill,
settling, chasing, active matter.*

---

## 1. The claim in one paragraph

Everything we have built comes to rest. Gradients settle, Turing spots settle, clocks freeze into segments, orientation fields comb themselves
straight, and even the closed-loop bodies of C315, the first forms that grew out of their own chemistry, grew a few lobes and then **stopped**.
The owner's question was what lies underneath the endlessly inventive particle systems he built a year ago, where kinds of particle attract and
repel each other and membranes, compartments and crawling cells form, hold for a while and dissolve. The answer proposed here is **reciprocity**.
If every interaction is mutual, so that A pulls on B exactly as much as B pulls on A, the whole system has a single quantity, an energy, that every
move lowers. It slides downhill and settles in the lowest arrangement it can reach, and then nothing more happens: beautiful, and final. If the
interactions are **lopsided**, so that A is drawn to B while B runs from A, there is no such quantity. There is no downhill shared by everyone and
no bottom of the hill, so the system can't settle; it keeps moving, and inside the motion structures form and dissolve. A system with no shared
downhill has to keep inventing. That is the thing our loops were missing: they closed the loop between pattern and shape, but every part of the
loop still pulled the same way, so the loop found its bottom and rested.

## 2. Where the chain of thought has got to

The arc so far, in the owner's terms:

1. **Composition** (C306 to C314). Mechanisms that each settle (gradients, Turing spots, clocks, alignment), stacked one on another. Recognisable
   structure at several levels, reproducible where anchored. The owner's verdict: a combination, not something that grew.
2. **Overlay and loop** (the previous note). The reason: a pipeline, each level read from the finished level above with nothing flowing back. The
   proposal: close the loop, so that pattern changes the tissue and the tissue changes the pattern.
3. **The loop closed** (C315, C316). Tissue grew out of its own spots, and the chemistry lived on the shape it grew. The result was the most organic
   shape so far: lobed bodies, a spot per lobe, different every seed, the same in kind. And then each body stopped growing by itself: once every
   spot was surrounded by tissue, nothing was left to drive growth. Cut a piece off and it regrew only where the cut exposed spots (C316). With a
   true inhibitor drained at the edge, the whole rim lit and the body grew as a blob.
4. **This note.** The loop stopped because the loop, too, had a downhill. Spots form where the chemistry can lower its imbalance; growth happens
   where a spot is not yet surrounded; each growth step removes the reason for itself. The loop was a longer way of finding a bottom.

So the arc has moved from "the levels don't talk to each other" to "they talk, but they all agree on which way is down". The question is no longer
how to connect things but what keeps them from agreeing.

## 3. Our systems all had a downhill

It is worth being exact about this, because it explains every result so far, including the good ones.

- **Diffusion** lowers differences: a gradient is the end of a downhill slide, held only by sources at the edges.
- **Turing spots** (C306, C307): the activator and inhibitor are lopsided in their chemistry (the activator makes the inhibitor, the inhibitor
  suppresses the activator), but in the settings we used, the pattern still runs to a fixed arrangement and stays. Lopsidedness inside a
  reaction is not enough when diffusion, which is perfectly mutual, has the last word on the spacing.
- **Coupled clocks and alignment** (C309, C310, C313): Kuramoto coupling and the orientation model are mutual (each pair pulls towards agreement
  equally). They have an energy, and they settle into it, with defects frozen where the downhill got stuck.
- **The gated substrate** (C275 onwards): self-balancing set points, and the energy anchor of C303, were built to find and hold a level. They are
  regulators: downhill by design.
- **The loop of C315**: growth where the chemistry says, until nothing says grow.

Each of these settles because each has, written or not, something that every step makes smaller. The closest thing to novelty that never ran out
in the whole project was the circulating memories of C277, where tiring (a cell's own fatigue, which it doesn't share) kept assemblies taking turns.
Tiring is a lopsided ingredient: the cell that is tired is not the cell that tired it.

## 4. The general picture: shared downhill or none

Physics and game theory say the same thing in two languages.

**In physics.** When forces are mutual (Newton's third law: A pushes B as hard as B pushes A), they can be written as the slope of a single
energy, and a system with friction slides down that energy and stops at a minimum. Add noise and it jitters around the minimum, but nothing flows
on average: every move is as likely as its reverse (detailed balance), so there are no lasting currents, no chasing, no travelling structure.
When forces are not mutual (A pushes B harder than B pushes A, or A is drawn to B while B is repelled by A), there is no energy to write down.
Such systems need a supply of energy to keep running, which every cell and particle in a living thing has, and physicists group them as **active
matter**. Their hallmark is that they don't settle: they form travelling waves, chasing bands, rotating clusters, flocks. Recent work (Fruchart,
Hanai, Littlewood and Vitelli, 2021) shows that the transitions between these states have a character of their own, where the system chooses a
direction to rotate or travel in, something no mutual system can do. Mixtures of particles with lopsided attraction (Saha, Agudo-Canalejo and
Golestanian, 2020) separate into domains that, instead of coarsening and stopping, travel and chase each other. And "particle life" simulations
(Jeffrey Ventrella's Clusters and its many descendants), which is what the owner built, are exactly this: a random matrix of lopsided attractions,
and the endless menagerie that comes from it.

**In game theory.** Picture each cell as a player that moves to reduce its own discomfort about its neighbours. If one shared quantity changes by
exactly as much as each player's discomfort does whenever that player moves (a "potential game", Monderer and Shapley, 1996), then every selfish
move lowers the shared quantity, and the players must come to rest: no one can keep improving for ever. Schelling's model of segregation (1971),
where households move whenever too few neighbours are like them, is of this kind, and it settles into sorted districts. Symmetric preferences, where
my discomfort about you equals yours about me, always make a potential game. Lopsided preferences generally don't. Then each player still acts only
to make itself more comfortable, but those moves can go round in circles: my move makes you uncomfortable, your move makes him uncomfortable, his
move makes me uncomfortable again. Rock, paper, scissors played on a lattice (Reichenbach, Mobilia and Frey, 2007) gives rotating spirals that never
stop.

The two languages agree. **Mutual interactions mean a shared downhill and an end. Lopsided interactions mean no shared downhill, and motion that
doesn't have to end.**

## 5. How this meets the owner's discomfort picture

The owner's picture of regulation is that each part has a set point, feels discomfort when out of band, and acts to resolve it, and that form is
what a collective of uncomfortable parts settles into (overlay and loop, section 5; C291 onwards). This note adds a fork to that picture.

- If the discomforts are **mutual**, the collective has a shared downhill, and it settles. That is the target form: something a collective returns
  to after disturbance. It is real, and it is what the scrambled tadpole faces show. But once reached, it is still.
- If the discomforts are **lopsided**, there may be no arrangement where everyone is comfortable at once. Then the collective never finds rest. It
  keeps moving, and what it moves through is not a single form but a repertoire of passing structures.

Living things seem to need both. A body holds a form (shared downhill) while being made of parts that never stop chasing, consuming and replacing
(no shared downhill). Settled structure that hosts unsettled activity. The interesting question is not which one, but how the two coexist: a
symmetric part that builds compartments, and a lopsided part that keeps them alive.

It also says something about novelty, the owner's interest from the start. A system with a downhill is a search: it may be a good search, but it
ends. A system without one is closer to an explorer: its novelty comes from never being able to finish. The owner's particle systems also showed the
limit of that: the repertoire eventually repeats. Non-reciprocity buys motion, not unlimited invention. Getting beyond a fixed repertoire probably
needs the rules themselves to change with what happens (the loop between levels, B-68 part 3), which is the next fork beyond this one.

## 6. What this predicts for our sheet

Cells on our sheet can't fly, but they can move by swapping places with a neighbour, which is how real cells sort themselves (Steinberg's
differential adhesion, 1963, and the cellular Potts model of Graner and Glazier, 1992, both mutual and both settling). So the test is direct: a few
kinds of cell plus empty space; each kind with its own liking or dislike for each other kind; each cell moves only if the move makes it more
comfortable by its own preferences. Then a single dial: start from a mutual (symmetric) set of preferences and add a lopsided part on top, in
increasing amounts, keeping the mutual part the same.

- **Dial at zero (mutual):** sorting, layers, engulfing, then rest. The rate of moves falls towards whatever noise allows; the pattern stops
  changing; nothing travels.
- **Dial turned up (lopsided):** the rate of moves stays up; the pattern keeps changing; somewhere along the dial, structures start to travel and
  chase, and the ones that form are passing, not final.

What would count against the claim: if lopsided preferences on a lattice with swaps also come to rest (the lattice, or the swap rule, could
supply a downhill of its own); or if they never settle but give only a churning mixture with no structure (motion without form, which is just
noise). The interesting result is in between: structure that persists while it moves.

## 7. Pushback

- **Lopsidedness is necessary, not sufficient.** Without a shared downhill a system *can* keep moving; it doesn't have to. Many lopsided systems
  still settle, into a frozen jam or a fixed point that happens to suit everyone. And many churn without structure. The useful range will be
  narrow, which is the familiar story of [living in the balance](living-in-the-balance.md).
- **Noise is not the same as no downhill.** A mutual system with noise keeps moving too, but only by jittering around its minimum; nothing travels
  on average. The tests must tell the two apart, which means measuring drift and lasting currents, not just whether things move.
- **It needs a supply.** Lopsided interactions in a real system cost energy all the time. On our sheet that is free (the rule simply allows it),
  which is a crutch: a later version should pay for movement out of a budget, as C303 paid for activity.
- **"Never settling" isn't the goal by itself.** The owner wants organic form, and a form has to hold. The target is a mixture, not the extreme:
  form that holds, made of parts that don't.
- **Turing chemistry is already lopsided**, and it settled. So the claim has to be about where the lopsidedness acts: inside a reaction whose
  products then spread by mutual diffusion, it can be tamed; between the things that move, it can't. That is a prediction too.
- **This may be naming, not explaining.** "Reciprocity" could be a tidy word for the owner's intuition rather than the thing underneath. It earns
  its place only if the dial does what section 6 says, and if it predicts which matrices travel.

## 8. Evidence and sources

- Our settling: C306 to C314 (every mechanism settles); C315 (closed-loop bodies stop by themselves); C316 (cut bodies regrow only partly; a
  drained rim lights everywhere). The one source of lasting motion: tiring, C277 and C296.
- Physics: Newton's third law and potential energy; detailed balance; active matter; non-reciprocal phase transitions (Fruchart, Hanai,
  Littlewood and Vitelli, Nature, 2021); the non-reciprocal Cahn–Hilliard model (Saha, Agudo-Canalejo and Golestanian, Physical Review X, 2020);
  particle life (Ventrella's Clusters).
- Game theory: potential games (Monderer and Shapley, 1996); Schelling's segregation model (1971); rock-paper-scissors on a lattice (Reichenbach,
  Mobilia and Frey, Nature, 2007).
- Tissue: differential adhesion (Steinberg, 1963); the cellular Potts model (Graner and Glazier, 1992).
- The owner's earlier picture: [overlay and loop](overlay-and-loop.md), [living in the balance](living-in-the-balance.md),
  [regulators and heat](regulators-and-heat.md).
- First test: C317 (backlog B-69).
