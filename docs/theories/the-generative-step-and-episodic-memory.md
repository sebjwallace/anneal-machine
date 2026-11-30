# The generative step and episodic memory

A theory note, from a sparring session between the owner and the assistant (29 November 2026). **Nothing new here has
been tested.** It records how a long-standing gap in the theory was worked through: when heat stays and nothing known
fits, **what forms?** It follows the thread from that question to a picture in which a new solution comes from
completion through abstraction, imagination is structure in the same substrate, and everything grows out of episodic
memory, held as an append-only ledger. It is written to be precise enough to start reasoning about the engine, so that
the thinking stops circling.

The owner's points and the assistant's are kept apart and marked. Where something was agreed, it says so; where it was
the assistant's proposal and the owner didn't take it up, it says that too. Section 12 is a transcript, in summary, of
how the session went.

**On words.** "Field" and "focus" were agreed in this session (section 2). The owner used "automaton" for now for the
thing that acts. "Facts" is not used for what memory holds; it appears only when describing the experiments (the owner's
rule: it is the language of the crutch). "State" was used loosely in the conversation for a moment of an episode, and
the owner flagged it as a crutch word there. "Member cell" and "relation cell" (section 6) were floated, not agreed.

Related: [the heart of AMP](the-heart-of-amp.md) (the conversation before this one), [schema and spatial
memory](schema-and-spatial-memory.md) (frames, procedures, spatial super-assemblies), [content and spatial
memory](content-and-spatial-memory.md) (the 2D landscape, the notebook, the hippocampus), [learning from
experience](learning-from-experience.md), [convergence and the map](convergence-and-the-map.md) (the goal-agnostic map),
[nothing breaks](nothing-breaks.md), [flow and heat](flow-and-heat.md), and the [crutch
register](../../experiments/crutch-register.md).

---

## 1. Where the session started: the theory feels almost there

**The owner:** he felt he was almost there with learned computation, yet it stayed just out of reach. He keeps
reframing the theory from different points of view, which helps him find new ideas but also works against him: each time
the pieces don't fit together, he feels he must close a gap that may already be closed, because part of the picture has
fallen out of view.

**The assistant's reading:**

- **What holds throughout the research** is a small core that no framing has changed: completion and competition, heat
  as misfit, structure only ever added, composition and abstraction from overlap, content bound to relative place, and
  states that persist until something changes them.
- **What keeps changing is the container**: columns, populations and communities; fast and slow volumes; the pot's hot
  surface and calm deep; volumes and spaces; the head; place cells; surfaces over one substrate. Many are the same idea
  redrawn. That is the circle.
- **The real gap is the generative step**: when heat stays and nothing known fits, what does the engine form? Everything
  downstream of it already works in the experiments (a way of working runs inside the memory, hands over, jumps, lets go;
  what is learnt comes up by association and is adapted toward the heat). But the largest entry in the crutch register is
  the experiment's code proposing what to try. **Running is solved; creating isn't.**
- **What works against it:** redrawing the container resets the experiments, and building the language, engine and
  tools alongside spreads attention just as the hardest question comes into view.

The owner agreed, and asked for a sparring session to elicit the answer.

## 2. The field, the focus, frames and the Turing machine (groundwork, agreed)

Before the sparring, the session pinned down how the experiments worked, in the owner's terms.

- **The focus** is the centre of attention in a space. **The field** is everything in view around it: the contents of
  nearby places, each named relative to the focus ("here", "one up", "two up, left"). *Agreed terms.*
- **How the focus moved in the experiments:** it was a row of place cells, one per column, exactly one active. Each way
  of working carried a move ("go left") as part of its assembly. Hand-written wiring then did the moving: the focus here,
  plus "go left", plus the step finishing, turns on the place to the left. So a move is an association; but the wiring
  for every place, the clock that said a step had finished, reading and writing at relative places, and the writing onto
  the page itself (a code rule) were all built by hand.
- **Gates.** A gate is what the owner means by it: a set of cells that together turn on another cell, the junction an
  assembly holds together by. The experiments also used the same kind of gate as hand-written wiring outside any learnt
  assembly (the clock, the moves). One mechanism; some learnt structure, some built circuitry.
- **A frame** is what stops this from being a lookup table. It holds only the shape of a step (read here and one below,
  write here, carry one to the left, move left), with no digits in it: the constant. The variables are whatever is in
  the field when it runs. The experiments' adding assemblies (the "facts", formed beforehand, a crutch) were separate,
  and the frame routed the variables through them.
- **As a Turing machine:** the tape is the space, the head is the focus, what is read is the whole field (not one
  symbol), and the transition table is an assembly: the field's contents as the cue, completion bringing on the write
  and the move. **As a state machine:** the active assembly is the state, the field is the input, completion into the
  next assembly is the transition, and the action is the output. The difference from both: the table isn't an exact
  lookup (partial cues complete, rivals compete), and it is learnt.

## 3. Attention, change and the head

- **Knowledge offers, heat tilts** (the assistant): within a known way of working, the memory moves attention (the move
  is part of the assembly); where nothing is known, the experiments' code placed it. A move is an assembly competing like
  any other: knowledge offers moves, and heat tilts which one wins.
- **The head is just where the change is** (the assistant, after the owner turned to cellular automata and his old
  homeostatic state machines): the same assemblies apply at every place where their cue appears, but only where
  something just changed. That is logically parallel and physically sequential: the engine keeps a list of changed
  places and processes them one at a time on one CPU, each reading the previous moment, so cost follows change, not the
  size of the space (the system contract's sparse, event-driven rule). In arithmetic, each column resolves when its cue
  is complete, and the carry makes activity ripple right to left: the Turing head is the wavefront of change.
- **The owner:** that is his old idea of distributed homeostatic state machines (a grid of state machines, each holding
  its state, a change in one triggering transitions in its neighbours, collectively intelligent though each is simple),
  possibly made practical. His worry: it might lose the abstraction that lets a learner driver connect the clutch to
  pedalling a bike uphill. **The assistant:** it doesn't, because the places all consult one memory, which is where
  abstractions form; but places that only see their small local field give cellular automata, not insight, so assemblies
  that span larger regions, up to the whole scene, are needed alongside the local ones.
- **Change wakes, heat keeps awake** (the assistant's proposal; the owner didn't take it up either way): a change that
  fits settles at once; one that doesn't leaves heat, so the place keeps re-checking until it settles.
- **Cellular automata** (the assistant): the mechanism generalises, with limits. Synchronous update needs reading one
  space and writing another; a single focus is slow; and a rule that depends on counting (the Game of Life) would be 512
  memorised patterns unless the memory learns something like counting.

## 4. The generative step: completion through abstraction, not search

**The question** (the assistant): a learner driver's first hill start stalls; nothing they know quite fits. Where does
the first different attempt come from?

**The owner:**

- **The memory is a map.** It stores everything, whether or not it helped towards a goal: what causes a stall, what
  happens after. Good and bad are relative to goals; what happens is absolute.
- **Not search.** The experiments first fell into search (try combinations, keep what improves). That is dumb and
  inefficient. What they came to is that **the solution comes by completion through abstraction**: "something stalls
  because it hasn't the power to move off" is an abstraction across many experiences that aren't about driving.
  Abstraction is how local pieces are interconnected through much larger pieces.

**The assistant** narrowed it: completing *up* from the stall into the abstraction ("put more energy in") is
recognition. Completing back *down* into something concrete in this car, now, is the creative step.

**The owner: inside out.** The research has worked mostly from the outside in (input forming abstractions). The other
direction completes the loop. The abstraction "put effort in to overcome a counterforce" forms over many experiences:
walking uphill, pushing something, pedalling a bike, go-karting. In each, an action was performed; the concrete actions
vary, but the underlying action is the same, an **abstract action**, manifesting concretely in many ways and connected
through the same abstraction. Actions are stored in memory and associated with their inputs and outputs, as the moves
were in the experiments. So the felt stall connects to the abstract action of putting more energy in, and here that
lands on a pedal, perhaps through the overlap with pushing a pedal down on a bike. What completes is not one assembly
but sub-assemblies across many levels coming together in a combination that has never come together before, possible
because of their overlaps. **That is creativity, problem solving.**

**Spurious states.** The owner recalled Hopfield having a word for a settled state never seen before. The assistant:
the word is *spurious states*, attractors that are mixtures of stored patterns. In the Hopfield literature they are
usually treated as a flaw; the owner's reframing, that a mixture held together by real overlaps is how a new solution
forms, has some precedent and fits the theory. It also fits the system contract: the mixture is imagined, not lived
(CON-8), until acting makes it real.

**The owner, on what follows:** when the mixture settles, even partly, the heat drops, the "aha" moment, because the
open question now has an answer. Then the action is performed; if it works, experience adds structure that glues the
pieces into a lived assembly, part of the map. Before that, the mixture is fragments brought together temporarily.

## 5. Which mixture to trust, and holding the goal

**The assistant's caution:** in Hopfield networks most mixture states are wrong: plausible, and simply errors. So what
makes one mixture more trustworthy than another, before acting?

**The owner: the breadth and depth of heat it cools.** Heat is relative to the problem: the goal is to drive off, the
problem is that you can't, and that open question is the heat. A mixture that cools the heat of the whole problem (the
goal included), not just the local heat of abstractions falling neatly into place, is worth more. Easing off the clutch
while gently pressing the gas gives an end-to-end idea that addresses the whole problem. **The assistant:** that is a real
criterion and echoes the contract (energy is the cost of the whole description). One caution kept: cooling in
imagination ranks candidates but can't prove them, since coherent fiction makes no heat; imagined cooling picks what to
try first, and acting confirms. Still far better than search, because the best candidate is tried first.

**How the goal is held** (the assistant asked whether it is an assembly with its outcome missing). **The owner** recalled
an old thought experiment: the goal is to reach an oak tree from a field; you've walked many paths but never the one
from here to the tree. Thinking it through, the oak tree stays in mind, and the paths considered stay in mind; when one
path connects them all, the question is answered and the heat drops, in imagination: a candidate, not yet the real
solution. Taken literally in code it would be the travelling salesman problem, which is not the aim. **The owner's
mechanism: space.** Fragments of other spaces, which carry relative positions, are composed into a new space: start with
the oak tree and where you are, move the remembered paths into place, and the last one laid down connects you. **Heat
dropping means energy can now flow**: there is a pathway from where you are to where you want to go, and that pathway is
structure. The scratch pad may make latches redundant.

**The assistant:** that answers it. The goal is held by placing it on the working surface with the start; the gap is the
heat; composing remembered fragments by relative position fills it. The remaining risk is enumeration: it stays
principled only if each next fragment comes up by association (the fragment whose end matches the gap's edge, the path
growing from both ends), not by trying every fragment.

**The owner: abstraction, not low-level joins.** Joining every path is still search, if not dumb search. Super-assemblies
mean you needn't think about the individual paths: what's near the pond? The meadow by the pond reaches the oak tree. A
higher-level piece skips many paths; often it is just one join. **The assistant:** that is hierarchical planning, which is
what stops this turning back into search. Roughly, the engine would:

1. hold the goal and the start; the gap between them is heat;
2. from each edge of the gap, complete into the highest-level assemblies that touch it;
3. place them by their relative positions;
4. where a join is still hot, go one level down, and only there;
5. when the gap closes, the heat falls, and there is a candidate to try.

## 6. Where "where" lives: location cells and relations

**The owner** first doubted a separate scratch-pad space; the question became whether space and associative memory are
really separate at all. He noted the closeness of Jeff Hawkins' Thousand Brains theory. **The assistant:** as far as it
knows the theory, every cortical column learns models of objects by storing features at locations in a reference frame
belonging to the object itself (something like grid cells); moving updates the location signal, and what's expected at
the new location is completed from memory. What and where are learnt together; space is a representation inside memory,
not a canvas outside it. It is a theory, not settled science.

**The owner: location cells.** Assemblies are made of cells, so relative position must be cells too. The experiments
already did this in one form: each field cell meant a value at a relative place.

**Two encodings** (the assistant):

- **combined cells**, as in the experiments: one cell per value at each relative place ("7, two up"); simple, but the
  count multiplies, and nothing is shared about "two up" itself;
- **separate cells**: content cells and location cells, bound by a gate when both are active; "where" can then take
  part in abstractions, and the gate holds the arrangement.

**The owner: relations, generalised (an idea from the discussion, not claimed as true).** An assembly holds not only its
members but how they relate. Spatially: this member, and its relation to that member. The same shape covers relations
that aren't spatial: Jack is married to Jill, Tom is a friend of Tim. "X is above Y, and Y is left of N" is the same kind
of thing. So cells of two kinds were floated: cells for what a member is, and **relation cells**. *Not agreed.*

**The assistant's two points:** in the owner's earlier notation every cell in an assembly is a member, relation cells
included, so "member cell" for only the content cells could confuse; and relations between all pairs of members won't
scale. The experiments avoided that without saying so: every place was relative to **one anchor**, the focus. Hawkins
places locations relative to the object's own origin. An anchor also settles direction ("X above Y" against "Y above X").

**The owner: perspective comes for free.** Egocentric and allocentric are this: relative to where the anchor is, which is
another way of saying which sub-assembly is attended to. You, the car ahead, and the lorry ahead to the right; attend to
the driver ahead instead, and you are behind them. The moving focus already gives this. *Agreed.*

## 7. Imagination lives in the substrate

**The owner:** imagination doesn't live in a special scratch pad, which would make it temporary. He remembers his own
theories years later after a single thought, without having lived them. So the act of thinking creates something
persistent in associative memory, held as all associative memory is; experience adds more structure, so the imagined
thing still exists but is harder to reach, outcompeted by the concrete. **Density** may be the means: raising it lets
gates open more easily, activity floods across overlaps and lets assemblies never connected before find each other;
lowering it leaves what connects. (The owner's earlier "flash", where building heat lowered a population's sparsity
threshold like a piston, is the same mechanism.) New gates may be what forms.

**The assistant:** that fits the contract (CON-8: imagined is never stored as lived) and resolves the question. The
scratch pad is simply whatever composition is active now. The loop, end to end:

1. a gap holds heat;
2. density rises, gates open more easily, activity floods across overlaps;
3. mixtures form that never existed before;
4. density falls, and what settles is the candidate; if it closes the gap, heat drops;
5. the candidate forms as imagined structure;
6. acting on it, and the world answering, turns it into lived structure.

Nothing outside the memory proposes anything.

## 8. Instances, scenes and the binding problem

**The owner's tension:** if what and where live together in assemblies, everything is relative; but a scene needs things
placed together and kept apart. His earlier attempt, many assemblies active at once in content memory (a grey cat and a
ginger cat, each changing state independently and in coordination), felt fragile and limited.

**The assistant:** that is the binding problem. With both cats active, which "sitting" belongs to which? Superposition
alone can't keep them apart. Space's real job is not to be a coordinate system to think in but to **keep instances
apart**: each instance at its own place, so its state stays bound to it, while the memory of what a cat is lives once.
Classes and instances again; in Hawkins, location is what separates one object's features from another's.

**The owner: semantic and episodic memory.** Absolute position isn't really a thing: what if a super-assembly makes it
seem so? But super-assemblies in semantic memory build a taxonomy, an ontology: the schema, not instances composed
together. Perhaps this is the difference between semantic and episodic memory, the cortex and the hippocampus.

**The assistant:** neuroscience's hippocampal indexing theory has this shape: the cortex holds what things are; the
hippocampus holds a sparse index binding particular pieces of cortex into one episode. The owner had the same idea
earlier (a hippocampus subsampling a scene's super-assembly). So: **semantic memory holds kinds and how kinds relate;
episodic memory holds particular instances bound together, each pointing to its kind.** A scene's own super-assembly is
its frame, and instances are placed relative to it, so absolute position isn't needed. On this reading, what AMP calls a
space is episodic memory, and a volume semantic memory, two kinds of memory interconnected both ways. *The owner agreed
this is a better way of thinking about it.*

## 9. Episodes have no stored boundaries

**The owner:** this explains why his theorising sessions persist: they were episodes. He prefers the framing of episodic
and semantic memory over surfaces and spaces. Semantic memory is a **wormhole**: thinking about pedalling a bike uphill,
then pushing something up a hill, then using a pedal, these episodes are joined through semantic memory, and that lands
on the clutch and the gas now.

**Where does one episode end?** The assistant proposed heat as the boundary (the owner's earlier idea that a held want's
rise and fall bounds an episode; event segmentation research, which finds people divide experience where predictions
fail). **The owner rejected it:** too limiting, and not how episodic memory is experienced. A friend can walk through
whole episodes in detail, unchunked by surprises: straight recall, good old content-addressable memory. Going from
cleaning the house to the shops involves no heat at all; what changes is the context, all the cues. Boundaries are soft
and fuzzy and depend on the cue held at recall. Cue on the keys, and the thread runs through cleaning (seeing them),
pocketing them and using them in the car, cutting across indoors and outdoors. **The boundaries are made by how the
memory is accessed, not when it is stored.** Recall is limited by the cue: "today" and "keys" bring back the afternoon's
moments with the keys and not the morning's.

**The assistant:** better, and simpler. Episodes aren't stored units. The memory is one continuous chain, context
changes make natural groupings in its structure without walls, and an episode is whatever a cue pulls out. No extra
mechanism, which fits the principle of building nothing that needn't exist. A new imagined route needs nothing special
either: it is new chained structure a cue can later pull out.

## 10. The ledger: episodic memory as the root

**The owner:** perhaps everything derives from episodic memory, and it is unbounded: a continuous stream, like a video,
navigable in space within a frame and in time between frames, with semantic memory jumping like wormholes. This returns
to an idea from near the start of the project, **the ledger**: every bit of new information appended, raw (encoded) and
accessible to the automaton in a digestible way, as spaces were, but append-only, which gives lineage, because the
problems live in space and time. He has tried it in an early experiment. Episodic memory is the encoded information from
outside, stored in a ledger that is content-addressable; the automaton's own actions are recorded in it too (sensory and
motor are both part of experience). **That may be the surface.** It fits the language: the reef robot's ledger is the
continuous feed of its senses, motor senses included, so all its history can be seen; all of semantic memory is built
directly off it, so you can see when and where something was learnt; and **heat has a lineage too**: it builds where
something went wrong and drops as the solution is found, and because heat is sensed and associated with the other
inputs, the automaton can navigate back to that episode and find it. That is how the learner driver remembers that
something they tried was bad in that context: the heat of stalling comes back with it.

**The assistant:** agreed that this lands, and that it lines up the glass box, nothing breaks and provenance in one
stroke. Two checks:

- **It is close to the notebook idea the owner set aside as legacy.** The content and spatial memory note already named
  the difference that matters: the notebook was an outside crutch that was consulted; here the ledger is half of the
  memory, bound to the semantic side in both directions. Keeping that difference is what stops it sliding back into a
  crutch.
- **The system contract says memory is good enough, not exact, and exact records live outside it** (CON-14, CAP-14). A
  raw ledger of a reef robot's camera is huge.

**The owner, on the contract (a change he wants):** good-enough memory was what he believed then. The ledger as episodic
memory is far better than lossy memory: semantic memory built out from and on top of rich episodic memory. Not raw data,
but the encoded data: an encoder can strip out and convert much of the raw input. Size is an engineering trade-off: raw
data sent off on an interval and stored offline, compressed, or forgotten. **He intends to loosen CON-14 and CAP-14
accordingly.** *Not yet done: the contract is unchanged until he edits it.*

## 10a. Building semantic memory from the ledger: intercomparing on heat

**The owner:** the ledger is encoded data with no semantics, so nothing in it can be explained, and what can't be
explained can't be reached: it is effectively forgotten. Making it reachable is heat, and the start is what he used to
call annealing: composition and decomposition creating abstractions, Sagan's intercomparing, synthesising, analysing and
generating abstractions. That is how semantic memory is built out of episodic memory.

**The assistant's refinement, which the owner welcomed:** the raw ledger is not wholly unreachable. The encoder gives
cells, and the same input gives the same cells, so literal recurrence can be found from the start. What can't be reached
yet is anything beyond the literal (similarity, meaning, abstraction). So intercomparing begins with what recurs
literally, those overlaps form the first assemblies, and each abstraction makes more of the ledger reachable.

**When it happens.** What was said before (checked in the notes): awake, the memory fits input without changing itself
and composition is temporary; at rest it consolidates and composition lasts; the owner's picture was that unfamiliar
input is gone over later, at rest, from a record ([after completion](after-completion.md) asked what that record is:
the ledger answers it). The system contract gives rest the heavy work (CAP-5) but also requires learning online, on the
job (CON-4, GOL-2), and the learnt-logic work found that removing structure only at rest collapsed the logic. **The
owner's answer now: intercomparing happens in response to heat**, as soon as there is heat. It is what someone confused
does when they pause to think: intercomparing what is relevant to the heat in order to explain it, and that is where the
ledger starts to be reached through semantic memory. Quiet periods can carry it further. *Agreed, good enough for now.*
"Intercomparing" is the word (already in the glossary of [cells first](cells-first.md)), rather than a new one.

## 11. The picture now, and what is open

**The picture, as it stands after the session** (agreed in direction, untested):

- **Episodic memory is the root**: an append-only, content-addressable ledger of encoded input, the automaton's own
  actions, and heat, in order.
- **Semantic memory grows out of it**: kinds, abstractions and abstract actions, formed from overlap across episodes,
  each traceable to where and when it was learnt. It is the wormhole between distant parts of the ledger.
- **Assemblies hold what and where together**, with location (and perhaps relations generally) as cells, placed relative
  to an anchor, which is the focus.
- **Episodes have no stored boundaries**: a cue pulls out the thread it supports.
- **The generative step is completion through abstraction**: a gap between where you are and where you want to be holds
  heat; pieces come up through semantic wormholes at the highest level that touches each edge; they are composed by
  relative position; density rising and falling lets new mixtures form and settle; the mixture that cools the most of the
  whole problem is the candidate; it is held as imagined structure until acting makes it lived.

**Open questions:**

1. **The engine's representation of the ledger**: what exactly is appended each moment (field contents, actions, heat),
   and how semantic memory indexes into it so it is half of the memory and not a consulted notebook.
2. **Combined or separate location cells** (section 6), and whether relations generalise beyond space.
3. **Relations relative to one anchor, or pairwise** (section 6). The assistant leans to one anchor.
4. **How a mixture is placed and joined** when its pieces are big (a meadow) and small (one path) at once.
5. **What limits recall**: the cue's support fading, as held states drop out when activity no longer reaches them in the
   owner's sparse-bonding finding? Asked, and answered by the owner with the keys example; the mechanism isn't specified.
6. **Density as the flood**: what raises it (heat of a gap), by how much, and what stops it becoming dense noise.
7. **The contract**: loosening CON-14 and CAP-14, and what the ledger's size trade-offs look like for a real deployment.
8. **Whether "change wakes, heat keeps awake"** (section 3) holds.
9. **What intercomparing on heat produces in the smallest case**: two moments in the ledger that share cells, and how
   their overlap becomes the first assembly.

**The next step the owner chose:** work through episodic memory in detail, starting from the reef robot (a school of
fish that's usually there is missing, and the thinking that happens before it knows where to look).

## 12. Transcript, in summary

1. The owner asked how the experiments moved the focus, and what "gate" meant; the field and focus were agreed; frames
   were explained with column addition; the owner asked for a run view in AMT where the space is the main stage, and a
   mock-up was built.
2. The owner thought absolute coordinates could let the automaton jump (a side thought for a future experiment), asked
   whether the mechanism could do cellular automata, and turned to parallel updating and his old homeostatic state
   machines (section 3).
3. The owner floated lessons as spaces, episodes the substrate grows out of, with surfaces over one substrate; the
   assistant pushed back (it undoes per-volume declarations; reading alone may not teach, since a finished worked example
   taught little when only read; "always accessible" must mean reachable, not loaded).
4. The owner felt he was circling and asked where he was; the assistant named the core, the changing container, and the
   generative step as the gap (section 1); sparring began.
5. Sections 4 to 10 followed in order: the hill start, inside out, spurious states, breadth and depth of heat, the oak
   tree and composition, hierarchical joins, location cells and relations, perspective, imagination in the substrate,
   instances and the binding problem, semantic and episodic memory, episodes without stored boundaries, and the ledger.
