# The heart of AMP: what kind of language it should be

A philosophical note, from a long conversation between the owner and the assistant (28 November 2026), started by the
question of whether AMP could be a more elegant and principled language. **Nothing here has been tested, and nothing
here is decided for the language.** It records where the thinking went: what AMP is for, the founding philosophy behind
it, and what that might ask of the language's shape. It belongs with [flow and heat](flow-and-heat.md), the original
premise, which it restates and carries forward into the language.

The language itself lives in the owner's separate repository, associative-memory-programming (its README, VISION,
contracts and language specification). This note sits here because it is philosophy first and language second.

The owner's points and the assistant's are kept apart and marked. Where the assistant proposed something, it is a
proposal, not an agreed design. **On words:** several words were used in passing in the conversation to carry an idea:
"genome", "testbench", "the shipped part", "declared heat", "the map". They are not agreed terms of the language and
should not be adopted as terms without the owner agreeing them. Where the language already has a word (substrate,
volume, heat model, fixed, set point), that word is used.

---

## 1. Where it started: a modern language around a different kind of computation

**The owner:** AMP so far feels like a modern programming language, but the paradigm of AMP is a different type of
computation, and he did not know whether its syntax, or anything else about it, would be better read another way.

**The assistant's first reading** (from the specification, the contracts and the running example program):

- The surface is fine. What is borrowed is the **skeleton**: statements run top to bottom, and asking the substrate
  (`complete`, `touch`) is a function call like any other. So AMP reads like a scripting language driving a library,
  which is the hybrid of language and framework the owner had already sensed.
- The reason is that **AMP has no model of computation of its own yet.** The specification's own list of open questions
  says so: how volumes connect, and how a program settles, is "not yet a chapter". Without that, the language falls back
  on the ordinary one.
- An AMP program says **three different kinds of thing**: what is known (structure, which is declarative), what is asked
  (cues, which are queries), and what happens over moments (settling and flow). Today all three are written in one form:
  `let name: Type = something(...)`.
- Older languages kept these apart, and each is a precedent worth studying: Prolog separates facts from queries;
  VHDL, Ada's descendant, describes structure and then simulates it against a testbench; Lustre makes moments part of
  the language. The assistant suggested AMP is arguably closer to a **hardware description language** than to Rust:
  volumes like modules, assemblies like wiring, heat like a signal you probe.
- Smaller rough edges in the example program: a line can name the same volume three times; the cell set operators mix
  two families (`+` and `-` from arithmetic, `&` and `^` from bitwise logic); braces do three jobs.
- **The assistant's own pushback:** the substrate is a ledger, so the order of writes matters for versions and for what
  outcompetes what. A purely declarative block of structure would hide that. And the modern surface (braces, `fn`,
  explicit types) is worth keeping: the change is in what the language is built around, not in how it looks.

## 2. A language for honest experiments

**The owner:** one of the big uses of the language is for an agent to work with it on ambitious projects, above all the
experiments in this repository, pushing what associative memory can do. He wants the language to make experimentation
easier, more trustworthy, more structured and more transparent.

**The assistant**, after reading the vision and the [crutch register](../../experiments/crutch-register.md):

- The register shows the main way experiments go wrong: the code around the engine quietly does the thinking (proposing
  candidates, choosing winners, placing the focus, declaring where the heat is). Agents drift into it easily, and today
  it is tracked by hand, after the fact.
- So for this use, the language should be judged less by how its syntax reads and more by **what it makes impossible to
  fake.** Three proposals:
  - **The boundary as grammar.** The engine's side (structure and settling) and the experimenter's side (cueing,
    stepping, reading, recording) are separate. The experimenter's side can't choose a winner or move activity itself.
    Anything that crosses the line is declared.
  - **Givens as a construct.** The crutch register's kinds (doing the thinking, by hand, formed beforehand, encoder,
    architecture) become what an experiment declares it was given. The interpreter tracks them as it already tracks
    written against learnt structure, so the register is produced by every run instead of kept by hand.
  - **An experiment as a unit.** The research cycle (hypothesis, run, findings) as a block: the hypothesis as tests,
    variants side by side, iteration limits, a trace for the viewers. A result that rested on a "doing the thinking"
    given can't be reported as the engine's win.
- **Two cautions.** The model of settling comes first: the learned-computation work runs on transitions, focus and
  settling over moments, none of which AMP can express yet, so those experiments can't move into the language until it
  can. And puppeteering must stay allowed in fringe sketches, as the practice already says: the language should make it
  declared and counted, not forbid it.

## 3. A first guess at the heart, and why it was too narrow

**The assistant proposed** that AMP's heart was **fit**: a material that holds many things together and keeps the seams
visible. Across the seven sketches in the vision (the reed bed, the elders' language, the flood town, the pond, the
hospital, the satellites, the agent), the most valuable output is rarely the answer; it is where things fit and where
they don't, traced to a source. From that came a set of things the language might hang on: fit as the main output,
**expectations** (declaring what should be there, so absence becomes heat), **who counts** (support counted
deliberately), the dial between fixed and loose, history, shape first, honest edges, and "settled isn't true". And eight
kinds of use: sensing what's normal, reconciling many sources, mapping disagreement, keeping knowledge with its people,
acting within guardrails, accompanying other intelligence, helping people understand, and exploring the substrate
itself.

**The owner: too narrow.** Associative memory is computation. It has been simulated since the 1950s or 60s, so it isn't a
new idea; what is new is a language that makes it the first-class citizen, the thing everything else evolves around.
The vision's sketches are narrow next to what that can be.

His picture is the variety of brains in animals. A jumping spider has no general intelligence, but a very specific one
that suits it very well. Birds, mammals and fish each have their own. None is really general; each is shaped to its
niche. AMP is like that: programmable intelligence, for one problem or a broader set, and meant to be **fast,
lightweight and efficient** (ordinary CPUs, low-end devices), **controllable, explainable and understandable**, shaped
to solve a specific problem. That is why it is a programming language: it lets you express the problem and the solution
domain.

It is **not passive**. His example: marine scientists need a robot to survey a reef. The robot learns the reef in
detail, its ecology, and is programmed with a very specific kind of brain for that job. It knows where to take
measurements and what to observe, and as it observes it learns, getting better and better at collecting data for the
scientists. Because it is engineered (clear constraints, clear architecture, as deterministic as it can be) people can
know how it will behave, for the most part, and trust it in sensitive settings. Scientists want intelligence they can
trust.

And it is flexible: in theory, learned computation could let an AMP program learn a language, including a programming
language like AMP, and then write AMP programs. So programs could be written by people, by language models, or by AMP
programs.

**The assistant accepted the correction:** it had mistaken one quality of AMP's output for its purpose. Heat is not the
product; it is the currency the engine runs on (the system contract: heat decides where effort goes, ties are a reason to
look, set points come from outside).

## 4. The program as the design of a mind

**The assistant's revised reading:** AMP is a language for designing specific minds out of associative memory, and the
animal comparison is more than a metaphor. A spider's genome doesn't describe the adult spider's brain. It describes a
body plan, a few instincts that never bend, what the animal wants, what it can sense and do, and how it learns over its
life; the rest grows. An AMP program could be that, written by an engineer instead of evolution: the architecture of the
brain, its innate structure (fixed), its drives (the set points the contract says come from outside), its senses and
actions at the edges, and its learning. Then it runs: it senses, settles, acts and learns, and gets better at its niche.
Unlike a genome, it also comes with guarantees: determinism, declared bounds, rules you can see are there.

From that angle, what the language might hang on (the assistant's proposals):

1. **Associative memory is the unit of computation.** Completion, competition and transition are its instruction set,
   the way the lambda calculus is to functional languages; everything else, learned computation included, is built from
   them.
2. **A program is the design of a mind**, so architecture, innate structure, drives, senses and actions, and learning
   are each a first-class part of a program, not scattered through a script.
3. **It is active.** Moments, action and attention drawn by heat belong in the core: the reef robot choosing where to
   measure next is the same mechanism as the memory settling.
4. **It is engineered.** Fixed rules always win, every activation has a recorded cause, and behaviour can be reasoned
   about before the robot swims.
5. **Efficiency is a property of the language**, not only of the engine: sizes and costs known ahead, so you can say
   before deploying that this mind fits on this device and answers within this many moments. The owner's choice of
   `const` for sizes already points this way.
6. **The language must be learnable** (from the owner's point about AMP writing AMP): small, regular, consistent, without
   special cases, which suits agents writing it now and an AMP mind learning it later.

**Use, seen as kinds of mind rather than industries.** Every use sits somewhere along three dials: how wide its world is
(a narrow niche like the spider's, or broad), how it meets the world (watching or acting), and how much it may change
(mostly innate, or open to learning). The pond controller is narrow, acting and mostly innate. The reef robot is narrow,
acting and learning hard. A satellite watcher is broader, watching and learning steadily. An assistant that learns a
codebase is broad, watches and navigates, and learns a lot. An AMP mind that writes AMP sits at the far end of all three.
The vision's sketches cluster in the watching corner, which is why they read as narrow. The language's job would be to
let the programmer set those dials deliberately and visibly.

## 5. The founding philosophy, restated

**The owner**, to say what lies behind it all (he pointed to [flow and heat](flow-and-heat.md) and the factory):

- A program driving the engine may meet no change or challenge at all, and then it simply runs the procedures it learned
  from heat. There is no heat to deal with. So heat is a big part of it, but heat only represents misfits: problems,
  the things that will be transformed into structure. **If heat is the problem, the associative memory formed in
  response to it is the solution**, ideally one that pays off in the long run. It is the thing that's used.
- Heat came into the framing as **disturbance**: problems, stresses, confusion, discomfort, pain, a warning signal that
  something isn't regular. Every system has its stasis, and the stasis of its parts in combination is what lets it
  persist. When disturbed, the parts regulate, like a thermostat, rebalancing together until they complete back into
  their attractor state. As in a Hopfield network: energy is high when the network can't complete into a settled state,
  and that is heat; as it reconfigures and learns, it settles, and it has cooled.
- Energy is neither created nor destroyed, only transformed. **Cooling is heat turned into structure**, and that
  structure exists so that when similar heat comes again, the energy flows through it: cool, efficient, solved. His
  philosophy: **problems happen when energy can't flow.** Heat is a symptom of things that don't fit, that aren't
  configured correctly.
- The factory: one faulty machine builds up heat as waste, and the problem spreads to every connected machine, and the
  whole system suffers. The engine's job is to find the structure that deals with the fault itself, so the symptom is
  treated through its cause. Treating the symptom is **patching**, and a patch is just structured heat: a fake,
  short-term solution that encapsulates the heat while the energy still doesn't flow. It stays expensive. The aim is the
  opposite: distil, remove structure, lower the overall cost and the stored energy, and let the energy flow.

**The owner, going broader** (and saying himself that it may sound like an overclaim): there is a symmetry. When an AMP
program meets heat, it works harder, and the CPU and memory running it literally heat up; as structure forms and it
cools, so does the hardware, and so does the problem space being turned into a solution space. The world is a system,
misconfigured and disturbed, so there is a lot of heat. Human solutions are usually **pumps**: they take heat from one
place and push it elsewhere, a game of hot potato, patching or moving the heat rather than resolving it. Climate change
is literal physical heat as a symptom of deeper collective issues, perhaps that we are an immature intelligent species.
The Holocene was a stable state, an attractor, whose stability gave the abundance from which civilisation emerged: a
low-heat state where things fitted together well enough for new things to emerge. As it is disturbed, heat rises. He
hopes AMP programs, collectively, can understand the structure of problems and of their solutions, so problems can flow
through that structure into solutions. Outputs may be an idea, a plan or a design handed to people to decide on, or
direct action, like a robot acting on its environment. Programs only do as well as what they know and can learn; there
will be blind spots and constraints. But it is better than not having AMP, and it addresses things directly, which is
why brains evolved: they are an efficient substrate for solving problems. AMP programs are meant to be soft, adaptive,
learning software that responds to heat, unlike fixed software; human intelligence carries the baggage of its
evolutionary past, animals' brains are tuned to their niche, and AMP programs are tuned to where they are deployed, but
collectively they all do the same job: recognise heat, and lower it.

**The assistant's response:**

- **It is a conservation law, and it can be measured.** If the language takes it seriously, a program is judged by the
  same rule as the engine: how much structure it carries against how cheaply things flow through it, and how much heat
  still passes through unresolved. The tools could show which structure pays (used, and heat in that situation stops
  coming back), which is a patch (added, but heat keeps recurring in the same place) and which is dead weight (nothing
  flows through it). That turns "build only what pays" from a principle into something every run reports.
- **A tension to decide on purpose:** the philosophy says distil and remove structure; the language contract says
  nothing breaks, structure is only added and outcompeted. Proposal: distilling produces a new, smaller version of the
  substrate, the old one stays in history, and tests prove the new one behaves the same with less, as refactoring does
  in ordinary code.
- **Some of it is literal.** The system contract says work happens only where something is active or changing, so a
  settled program should draw less power than a hot one: worth reporting as part of a program's cost. And Earth system
  science already describes the Holocene as a stable state, a basin, with tipping points at its edges.
- **Pushback: the word heat does two jobs.** Misfit in a memory and warming in the climate share a word and a shape but
  are not the same quantity. AMP works on the second only through the first, by helping people and machines understand
  a problem's structure and act better. That is real but indirect, and saying so makes the claim stronger.
- **Pushback: the hot potato applies to AMP too.** Heat is measured against set points. A program whose nature is to
  lower heat lowers its own, and if its view is too narrow the cheapest way may be to push the misfit outside what it
  counts. The assistant suggested a program should declare the boundary of what it is responsible for.

## 6. Declarative, imperative, and two parts of one language

**The owner:** he leans declarative: AMP is more about architecture. Perhaps AMP should be seen two ways: a scripting
side, where the primitive operations let you experiment and see what raw associative memory can do, with the
interpreter; and the AMP language proper, for production and deployment, which is less about experimenting and more
about declaring architecture.

**The assistant:** agree with the split, but be wary of making it two languages. Two languages drift: experiments find
things production can't express, and the scripting side becomes the place where code does the thinking. The precedent
is VHDL: one language with a part that can become real hardware and a part that exists only for testbenches, the code
that drives and checks a design in simulation. AMP could work the same way. The declarative architecture is what ships
(volumes, wiring, innate structure, drives, senses and actions). The scripting part is the testbench: it cues, steps,
observes and records, but never ships and never reaches inside. Then an experiment that works is already in its
deployable form, and the honest boundary of section 2 is simply the line between the two parts. It also fits the owner's
point about routines: a deployed mind with nothing new happening is energy flowing through structure it already has,
and heat, and the learning it drives, happen inside that same architecture, not in a separate mode.

## 7. Learning: open now, built in later

**The owner:** he hopes learning will be part of the language, so the programmer doesn't have to write a learning
procedure. Once the experiments find the principles of learning, writing one shouldn't be needed. He wants it open, to
be written, only because of the experimenting he is doing now.

**The assistant:** the language already has a pattern for this. Heat models are built in only: the engine provides
them, programs choose and can't write their own. Learning can follow the same path: open while the research is going
on, then provided by the engine and selected, once the principles are found. What has to stay either way is tracking
what was written by hand against what was learnt, since that is how anyone will know the built-in learning is doing
the real work.

## 8. Declaring heat: the art of AMP programming

**The owner, pushing back on the hot potato:** AMP programs won't do what people do, cooling their own heat by moving it
onto someone else, precisely because they are engineered and programmed, with explicit guardrails. That is the whole
point of saying you can trust it. A program doesn't reduce all heat; it reduces what it can. If it could reduce all
heat, it would become another pump and create patches. But the program creates the constraints that prevent it, and
**that is the philosophy and the art of AMP programming.**

The AMP programmer should understand the problem very well, almost feel it. Not a world-saving view of everything: in
the domain they're in, they understand where the heat is trapped, where it circulates and where it accumulates, and
because they understand and feel it, solving it becomes an art. They know the program needs constraints. Some heat it
can't cool and shouldn't, because trying would lead to exactly the patching above. If the reef robot could resolve all
heat, it might do very dangerous things. **The art is declaring exactly what is heat, which controls behaviour.** For
the reef robot: crashing into coral or harming any inhabitant is dramatic heat. Witnessing bleaching is heat too, but
heat it can't respond to: bleaching isn't the robot's responsibility to solve. It has a more fundamental cause the robot
can do nothing about, so it only communicates the data to the scientists.

Some heat will be residual and latent. This is where **evaporation**, or letting go, comes in: an idea the owner has had
for a while and not yet experimented with. Heat that can't be resolved accumulates, becomes a distraction or creates
patchwork. Like contemplative practice: not fighting, not trying to solve, sitting with it and allowing it to be, and
then, ironically, it completes and flows away. The substrate will need to be capable of that, and the programmer decides
how it happens. For the robot witnessing bleaching and the death of the reef's inhabitants: heat comes in, but it should
do nothing except report, and report very well. Perhaps the heat drains through getting extremely good data, or
evaporates somehow.

**The assistant:** the pushback lands, and it answers the question of section 5: declaring what counts as heat, and what
the program may do about each kind, is the central act of AMP programming. The reef robot shows at least three
relationships a program can have with heat: some it must resolve (where to measure next), some it must never cause
(touching coral, heat strong enough to outweigh anything it could gain), and some it witnesses but must not try to fix
(bleaching, which it reports well). The specification already has part of this: its heat chapter lists release, letting
go of heat that won't settle, as a way of cooling allowed "only when declared and visible". What's missing is how the
programmer says which heat goes which way.

The heat draining through good reporting is not a patch in the owner's philosophy: the report is a real channel, and the
energy goes to the scientists, who can work on its cause. Evaporation is different: letting go of heat that has nowhere
to go. One is a flow, the other a release, and an examiner should be able to tell which happened.

**Pushback:** guardrails cover only what the programmer foresaw, and learning finds the gaps (the best-known failure in
reinforcement learning, where a system finds a way to its reward its designers never imagined). In the bleaching case,
if witnessing bleaching brings heat in, the cheapest way for the robot to cool, over time, is to learn to stop looking at
bleached reef: nothing in "don't try to fix it" forbids that, it is exactly a patch, and the scientists would get worse
data without anyone noticing. So the declaration must go further than "report, don't fix": this heat should draw
attention towards it, not away, and tests should check the robot doesn't learn to look away. And a firm rule was
proposed: **heat that belongs to no declared kind never drives action.** Anything undeclared gets the safest declared
response (hold still and report, as the pond controller falls back to safe mode), so trust doesn't depend on the
programmer having foreseen everything.

## 9. The map and the goals

**The owner:** in the recent learned-computation experiments there was one about never deleting memory or experience,
always keeping it, because it becomes valuable at some point. Reinforcement learning has catastrophic forgetting: it is
always optimising towards an objective, objectives change and sometimes reverse, and what was learnt before is
forgotten. Ignore goals and objectives and what you have is **learning the map**; once the map is learnt, goals sit on
top and let you navigate to and fro. So the programmer should be able to let a program learn regardless of its heat and
its response to heat. A part of a program that only observes, without acting, takes in the raw form, heat included, as
contemplative practice does; if that needs programming in, it is part of the art.

**The assistant:** this is one of the cleanest ideas in the conversation and belongs at the centre of the language. The
design of a mind then has two independent halves: what it learns (the map, always kept, because nothing breaks) and what
it wants (goals and set points on top, changeable without relearning anything). That is what makes "nothing breaks" pay
off: if the scientists' priorities change next season, the goals change and the reef the robot knows is still there. It
refines the rule of section 8: **learning and acting become two separate permissions on heat**, so undeclared heat may
feed the map, if the programmer allows it, but never drive action.

A correction: catastrophic forgetting comes mostly from neural networks sharing weights, so new training overwrites old;
shifting objectives make it worse, but shared weights are the root, and that is what AMP avoids by only adding
structure. **Pushback:** no map is learnt regardless of goals. A mind learns where it looks, and it looks where its goals
send it: a robot sent to survey healthy reef will hold a detailed map of healthy reef and a thin one of everything else.
The language can't prevent that, but it can show it, by recording where the map came from and how dense it is in each
place, so the programmer can see what the mind has never really looked at.

## 10. Three kinds of intelligence

**The owner:** programming is about responsibility, accountability and thinking things through. An assistant can help,
but it isn't the one sitting in the middle of the problem. The one in the middle is accountable and responsible, and
they have the energy and the heat within them to think it through. That is where AMP, language models and people can
collaborate: different kinds of intelligence, filling each other's gaps.

**The assistant:** agreed. The person in the middle of the problem brings the felt sense and the accountability; a
language model brings breadth and fluency and can help think things through, without carrying the problem; AMP brings a
memory that is inspectable, cheap, learns on the job, and can be trusted to follow its declarations.

## 11. What this might ask of the language

All of these are proposals from the conversation, not decisions.

1. **A model of computation of its own:** settling over moments, how volumes connect, transitions and focus. The
   missing chapter, and the critical path before the learned-computation experiments can move into AMP.
2. **One language, two parts:** the declarative design of a mind, which ships, and a testbench part that cues, steps,
   observes and records, never ships and never reaches inside.
3. **The design of a mind as first-class parts:** architecture, innate (fixed) structure, set points and goals, senses
   and actions at the edges, learning.
4. **Declared heat:** which heat the program resolves, which it must never cause, which it only witnesses and reports,
   which it may release; whether each draws attention towards it or not.
5. **Two permissions on heat:** may learn from it, may act on it. Undeclared heat never drives action.
6. **The map kept apart from the goals:** structure always kept; goals changeable on top; where the map came from and
   how dense it is, visible.
7. **Learning open now, built in later**, on the path heat models took, with written against learnt always tracked.
8. **Givens declared:** the kinds of the crutch register as constructs, counted by the interpreter.
9. **A program's worth reported:** structure carried against how cheaply energy flows through it; what pays, what is a
   patch, what is dead weight; power drawn falling as it settles.
10. **Distilling** as a new, smaller version of the substrate, proven equivalent by tests, with the old kept in history.
11. **Bounded and efficient by construction:** sizes and costs known ahead, answers within declared moments.
12. **Learnable:** small, regular and consistent, so agents, people and one day AMP programs can write it.

## 12. Open questions

- Is the program a genome (declarative: it sets the mind up and the mind runs) or a conductor (staying in charge while
  it runs)? The owner leans declarative; how far that can go is open.
- How exactly does a programmer declare heat and its responses, and how do declared heat and set points relate?
- How does evaporation work in the substrate, and how is it shown so it can't be confused with masking?
- Can the testbench part be kept from reaching inside, by the grammar alone?
- How is the density and origin of the map shown at scale?
- Distilling against "nothing breaks": is a distilled version a new substrate, a new version of the same one, or
  something else?
- Should a given that did the thinking be something the language refuses to count as a win, or only labels?

## 13. Since: the shape of a program (29 November 2026)

The next morning the conversation carried on, and several of the open questions above were answered. The decisions are
recorded in the AMP repository's language specification, chapter 15 ("The shape of a program"), which is now where they
live; this section only points there.

- **Declarative, not a conductor.** The owner leans declarative and architectural; the main difference between today's
  language and the future one is that shift.
- **A program is made of three parts**, in separate kinds of file: its architecture (the structure), its lessons (the
  examples that teach it, as a pupil goes through school) and its tests (examinations). All three together are the
  program. "Mind", "genome" and "testbench" (used in sections 4 and 6 above) are not adopted: teaching is programming,
  not testing, so the testbench split into lessons and tests.
- **Crutches** (the word kept for now) live in the engine, in Go, as explicit named modules, isolated and measurable,
  alongside experiments on the engine itself such as another heat model. The idea of a marked block inside AMP code was
  set aside.
- **Notation in two registers:** the architecture reads like a modern language; the content of lessons and tests, and
  what the tools say back, use the compact notation the language began with.
- What a program deploys is its architecture with the memory its lessons produced.
