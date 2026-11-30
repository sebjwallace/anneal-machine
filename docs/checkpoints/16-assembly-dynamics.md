# 16 · (name to agree): assembly dynamics from first principles, towards a table of dynamics

*Covers experiments C216–C237, all sketches, run on 30 November 2026. The engine on `main` is unchanged: nothing here has
been distilled. Each experiment has its own folder with a hypothesis (written before the run), findings and output. The
ledger's era 11 tells the same story entry by entry (HYP-60 to QST-39, with INC-18). The one theory note from this arc is
[completion and separation: one balance](../theories/completion-and-separation.md). Checkpoint 15 (the continuous ledger,
C188–C215) is still to be written.*

*Working words, not yet in the [glossary](../glossary.md): strain (a completion that is called for and refused), waking,
mixing, stickiness, leading on (the owner's name, for now), context (the owner's choice over "gating"), separation,
forming, tiring, refractory, rhythm, in step, opposite phase, handover, element, compound, condition (the owner's
periodic-table framing). "Substrate" is the owner's word for the structure of associative memory; "material" was only his
metaphor for it.*

## In one paragraph

The owner restarted the experiments from first principles: small, standalone lab code, one idea at a time, each proven
before the next, hand-placed structure accepted as a lab crutch, and, from the fourth experiment on, novelty search
rather than objective search ("we're a bit like students"). The aim became a **table of the fundamental dynamics of
associative memory and assemblies**, sorted, at the owner's suggestion, into **elements** (things that can't be built
from the others), **compounds** (combinations of elements) and **conditions** (properties that change how the elements
behave). Twenty-two experiments found six candidate elements (completion, competition, strain, tiring, forming and bias),
a dozen compounds, two conditions (sparsity and noise), and a set of cross-cutting findings, the most important being
that **strain, the heat of misfit, turned up doing a different job in almost every experiment**: showing where a misfit
is, keeping similar things apart, keeping waking local, marking which assemblies noise removes first, guarding what is
learned, and, by how long it lasts, telling a transition from a mistake.

## Why it matters

Before this arc, the experiments had drifted into bookkeeping: heat was worked out by code reading a reading, not by the
substrate. The owner wanted to know what assemblies actually do on their own, so that later engineering (objective
search) rests on dynamics that are understood and proven, not imagined. "You can only engineer things once you've done
the science." The table is that science, at its rough first stage. It also checks the owner's theory against the
substrate's behaviour: some of it held (strain as misfit, patches, the annealing balance), some was refined (heat as a
stand-off, not flickering; strain as a separator; history in the state), and several things the theory hadn't named
came out of the dynamics (separation and completion as one balance, strain as a brake on waking, entrenchment by
strain-gated learning, time information in strain).

## The journey (how one idea led to the next)

1. **C216, completion, competition and heat.** Three hand-placed words ("cat", "cot", "dog") over three places of
   letters. Completion and competition worked. A held misfit ("c o g") didn't flicker: it froze in **strain**, free cells
   called on by an assembly and refused by a written letter, sitting exactly where the clash was. Let go, the heat went.
   A gap was cost without strain. The owner: strain is the right word, like mechanical strain.
2. **C217, strain and its cause.** Arithmetic, one sum miscalibrated. First lesson: bonds between pairs couldn't hold a
   sum; **an assembly has to be a whole, with a cell of its own**. A wrong sum strained the substrate even with nothing
   against it. Strain sat at the cause or downstream depending on how the contest broke. The cause was found by comparing
   pages, not by counting conflicts. Heat-built structure made patches or repairs about equally often (after the
   corrected re-run). The owner judged this a monitoring result: visible from outside, not yet found by the substrate.
3. **C218, tiring.** One ingredient brought in time: blinking, turn-taking on a tie, fading with a handover to a
   neighbour, wandering through a shared letter. Without tiring, a held memory drifted between neighbours.
4. **The owner's turn to breadth and novelty.** He asked for a taxonomy of dynamics, breadth first, exploratory.
5. **C219, forming.** One showing forms an assembly. Plain Hebbian binding merged overlapping words and invented words on
   recall. Letting strain decide (strained: don't absorb, recruit a fresh cell) gave one assembly per word, every time.
6. **C220, leading on.** A one-way link between assemblies didn't give order: the chain lit at once, and the push
   vanished when the first let go. Leading on is a compound needing tiring, something that outlasts the first assembly,
   and a link that waits for the next to happen.
7. **C221, context.** As an extra member, a context did nothing (support beyond the threshold is invisible). Pushing
   rivals off and changing how much evidence an assembly needs both worked; the owner pointed out they are competition
   and bias, already known. **Context is an application of bias or competition, not an element.**
8. **C222, sparsity** (the owner's idea: a property, not a dynamic). Three regimes, clean, crowded, flooded, with a
   sudden change into the flood, where **heat vanishes**: nothing is refused, so a misfit makes no strain.
9. **C223 and C224, separation** (chosen by the owner because it came from observation, not theory). **Completion and
   separation are one balance**: support (what fits) against strain (what's refused). Below a similarity boundary, strain
   wins and similar experiences are separated beyond chance; above it, they merge as the same thing. Checked: any strain
   separates, its amount moves the boundary; a gap completes where a contradiction separates; a family of variants
   doesn't loosen the boundary (that needs kinds).
10. **C225 to C227, three things seen but not studied.** Mixing: a balanced split holds as a mixture, always strained,
    misfit between assemblies with no page; noise decides trap, passing state or none. Waking: completion through
    overlap with a sharp threshold, kept local by strain, flooding only far up. Stickiness: when evidence doesn't decide,
    history does; noise and tiring erase it (the owner: stubbornness or resilience, working for and against).
11. **INC-18.** In C227 two settings came out identical, which exposed a random generator that cycled after about 11
    million draws. Fixed and everything from C216 re-run: two conclusions narrowed (C217's patches, C223's boundary),
    the rest stood.
12. **C228, only just supported**: noise against the margin; strained assemblies sit at the edge, so noise removes them
    first. **C229, refractory** (the owner's idea): in a substrate of sustained on/off states, only a slow leak in held
    memories; what it does with spikes needs a substrate of spikes.
13. **C230 to C234, rhythm, step and binding** (one step at a time, at the owner's request). A tiring assembly's blinking
    is a real rhythm with a beat set by tiring and recovery. Unlinked rhythms keep or drift their offset. **Support pulls
    rhythms into step, and even a weak link works, through timing near the threshold**; noise helps them find step.
    C233 checked that this didn't overturn C221: timing decides only where it adds up. **Binding by timing**: support
    between an object's parts, competition between rival parts, and tiring keep two objects' parts correctly together,
    every ingredient needed (the binding itself given by hand).
14. **C235 to C237, learning while rhythms run** (the owner's question). Objects seen one at a time teach the binding;
    seen only together, a muddle. Wrong links leak at the handovers. Holding learning back while strained closes the leak
    but **protects early mistakes**. Strain at a handover is brief (a median of 1 sweep), behind a mistake it lasts (54),
    so holding back only on brief strain gets most of both.

## The table so far (how it works)

**Elements** (not reducible to the others in these experiments):

| Element | What it is | Where |
|---|---|---|
| Completion | part of an assembly brings back the whole | C216 |
| Competition | rivals exclude each other: letters at a place, or whole assemblies pushing each other off | C216, C221 |
| Strain | a completion called for and refused: the heat of misfit, located where the clash is | C216 |
| Tiring | an assembly wears out while on and recovers while off | C218 |
| Forming | what is on together is bound into an assembly, from one showing | C219 |
| Bias | how much evidence an assembly needs before it comes on | C221 |

**Compounds:**

| Compound | Made of | Where |
|---|---|---|
| Blinking, a rhythm | tiring + a threshold; the beat set by tiring and recovery | C218, C230 |
| Turn-taking (opposite phase) | competition + tiring | C218 |
| Handover, drift to neighbours | overlap (completion) + tiring | C218 |
| Leading on (order) | tiring + something outlasting the first + a link that waits for the next (untested whole) | C220 |
| Context | one assembly applying bias (respects evidence) or competition (overrides it) to another | C221 |
| Separation, and its balance with completion | forming + competition + strain felt by the assembly's own cells | C223, C224 |
| Mixing | completion + competition under balanced evidence; always strained | C225 |
| Waking | completion through overlap; kept local by strain | C226 |
| Stickiness (history in the state) | an assembly holding itself up + its letters blocking places | C227 |
| Fragility | noise against the margin above the threshold | C228 |
| Synchronisation (in step) | rhythm + support; noise helps find it | C232 |
| Binding by timing | in step within an object + opposite phase between objects + tiring | C234 |
| Learning while rhythms run | forming during rhythms; leaks at handovers; guarded by strain | C235–C237 |

**Conditions:**

| Condition | What it does | Where |
|---|---|---|
| Sparsity and load | clean, crowded or flooded regimes; in the flood, strain (heat) can't be felt | C222, C226 |
| Noise (temperature) | the annealing balance: frees stuck states, resolves mixtures, erases history, helps rhythms find step; too much and nothing holds | C216, C225, C227, C230, C232 |
| The substrate's level | sustained on/off states, not spikes: refractoriness barely matters here | C229 |

**Cross-cutting findings:**
- **An assembly must be a whole** (a cell of its own), or "this and that together" can't be held (C217).
- **All-or-none**: support beyond the threshold is invisible to a cell well above it (C221); near the threshold it shifts
  timing (C232), and timing decides only where it adds up (C233).
- **Strain's jobs**: where a misfit is (C216); what keeps different things apart (C223); a brake on waking (C226); what
  noise removes first (C228); a guard on learning, which also entrenches mistakes (C236); and, by how long it lasts,
  whether a misfit is a passing transition or a mistake (C237).
- **A gap is not a contradiction**: missing evidence completes, contradicting evidence separates (C216, C224).
- **The annealing balance**: a little noise lets the substrate find what its structure favours; too much melts it.
- **Learning and timing feed each other**; the order of experience matters; first impressions entrench (C235–C237).

## What it showed (the numbers worth remembering)

- A held misfit: strain 5.0 against completion's 2.0, energy −0.49 against −1.50, located on the three cells each
  assembly calls for and the page refuses (C216).
- Strain-gated forming: one assembly per word in 100 of 100 orders; every recall a word actually shown (C219).
- Separation: codes shared 0% up to two of six shared places (chance: 4 to 12%), merging from four (85%) (C223, re-run);
  with two places shared, rest blank, the stored assembly completes 91%; rest contradicting, 0% (C224).
- Sparsity: at 3 symbols a place and 80 items, every place blurred, false recall 99 to 100%, a misfit makes no strain
  (C222).
- Waking: items sharing 3 or more places wake 99 to 100%, fewer 0 to 5%; spread stays about one step up to a waking count
  of about 5; floods at about 20 (C226).
- Stickiness: with balanced or no evidence, history decides 99 to 100% of outcomes; 7% at the highest temperature (C227).
- Rhythm: 138 sweeps a cycle against 139 predicted, each within about 6% of the last (C230); linked, lock 0.95 against
  0.28 unlinked (C232).
- Binding by timing: 0% swapped with all ingredients; 49% without support (C234).
- Learning: 0 wrong links when learned one object at a time; with strain-gated learning after a separate phase, 0 (against
  0.66); after an early mistake, 1 of 2 correct links (the entrenchment); holding back only on brief strain, 2 of 2 (C235
  to C237).

## What didn't work (don't redo these without a new idea)

- Pair bonds as assemblies, once assemblies overlap (C217).
- A one-way link between assemblies' cells as order (C220): the chain lights at once.
- Context as an extra member (C221).
- Heat building structure where strain shows, as a fix (C217): patches as often as repairs.
- Counting conflicts to find a cause (C217).
- Refractoriness in a sustained-state substrate (C229): a small leak only.

## What was given by hand (how much to trust it)

Everything here is a lab experiment with accepted crutches, declared in each findings: hand-placed assemblies and items
(random strings, or "cat", "cot", "dog", or sums), hand-set strengths, thresholds, noise, tiring and recovery rates,
the pages held by the code, which parts belong together in C234, and the competition between kinds in C234 to C237. In
C219 and C236 the strain gate is the code reading strain, not yet the substrate doing it (C223 showed one way the
substrate could: strain lowering a cell's drive). Several measures were refined after a first run, every one disclosed
(for example, counting an assembly as on only with its own cell on, C221; strain only while a part is on, C237). INC-18
re-ran everything from C216 with a corrected random generator.

## What to show people

- The C216 viewer: a held misfit freezes, and the orange rings show strain on exactly the three cells each assembly
  calls for and the page refuses; then let go, and it settles.
- The C218 viewer: blinking, turn-taking, fading with a handover, drift without tiring, as coloured timelines.
- The completion and separation table (C224, check 1): any strain separates, its amount slides the boundary.
- The binding-by-timing table (C234): remove one ingredient at a time and watch it fail in its own way.

## Limits and open questions

- The table is rough and certainly incomplete. Candidates seen but not yet studied: ties broken by chance and then held;
  unbinding (structure loosening or being outcompeted); the long run of learning with many objects (does it settle or
  flood?); heat building up and spreading (the owner's theory, deliberately left until it came up from the experiments).
- Whether the strain gate can be the substrate's own dynamics everywhere, not the code's.
- How a muddle or an early mistake is undone without removing structure (the owner's nothing-breaks view: outcompeted).
- How binding and kinds are learned when experiences vary in ways that don't matter (C224's family result).
- Whether these dynamics hold in a substrate built from spikes, and at scale, on real experience.
- Whether any element here is really a compound of something smaller.

## Where it lives

- Experiments: `experiments/sketches/C216-*` to `C237-*`, each with `hypothesis.md`, `findings.md`, `run.js` and output.
  Outputs from before the generator fix are kept as `*-before-rng-fix.txt`.
- Ledger: era 11, HYP-60 to QST-39 and INC-18 (`docs/ledger/`).
- Theory note: [completion and separation: one balance](../theories/completion-and-separation.md).
- Viewers: `C216-completion-competition-heat/viewer.html`, `C218-assemblies-that-tire/viewer.html`.
