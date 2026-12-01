# Ledger

*Built from `records.js` by `build.js`: edit the records, then rebuild. Never edit this file by hand.*

The story of how the system came to be: each entry is an arc that opens with a gap (a problem, question, hypothesis, incident, theory or promotion), names the experiments that worked on it and what was given by hand, closes with a resolution or stays open, and says what it did to the [contracts](../contracts/README.md). It points back to the experiments and forward to the contract clauses. See the [README](README.md) for the kinds and codes.

## 1 · The first models: growing, averaging, layers

### QST-1 · Question: Can columns learn a catalogue of small patterns online, by growing and splitting?

- **Heat:** The starting point: does the basic idea learn anything at all?
- **Experiments:** [C01](../../experiments/sketches/C01-catalogue/), [C02](../../experiments/sketches/C02-explain-and-grow/), [C03](../../experiments/sketches/C03-fewest-parts/)
- **Given by hand:** The catalogue of 98 patterns (C01). An offline yardstick (C03), declared as not allowed for the machine.
- **Closed by OUT-1 · Outcome (partly):** Columns grow and every pattern gets a code, but they leave crumbs, and the catalogue isn't very compressible: the best case (40 parts for 98 patterns) needs an offline search.
- **PAT-1 · Pattern:** Heat measured as pixels left over plus pixels wrong, as a share of ink.
- **Contract:** shaped CTR-1 DEF-2; shaped CTR-1 DEF-3; shaped CTR-1 CON-4
- **Lesson:** Heat can be measured as what isn't explained; and a yardstick shows how far from the best a learner is.

### HYP-1 · Hypothesis: Layers that differ only in how fast they change (a funnel, fast to slow) give memory from specific to general.

- **Heat:** One region can't hold both what is new and what is common.
- **Experiments:** [C04](../../experiments/sketches/C04-funnel-and-episodes/), [C05](../../experiments/sketches/C05-plasticity/), [C06](../../experiments/sketches/C06-funnel-plasticity/)
- **Given by hand:** Plasticity rates per layer, set by hand.
- **Closed by OUT-2 · Outcome (partly):** Fast-to-slow works best, and episodes alongside columns cool everything; but each gain depends on rates someone chose.
- **APT-1 · Anti-pattern:** Tuning rates to make a test pass: it works, then the next world needs new rates.
- **Contract:** shaped CTR-1 CON-2; shaped CTR-1 CAP-11
- **Lesson:** Specific and general memory are both needed, but numbers set by hand make every result a tuning result.

### HYP-2 · Hypothesis: Attention: look only where it is still hot.

- **Heat:** Every layer was doing all the work on every picture.
- **Experiments:** [C07](../../experiments/sketches/C07-attention/)
- **Given by hand:** The cascade order and rates of C04-C06.
- **Closed by OUT-3 · Outcome (worked):** Detail-first attention gave the same results for about half the work.
- **Contract:** shaped CTR-1 PRN-3; shaped CTR-1 CAP-7; shaped CTR-1 OPZ-2
- **Lesson:** Effort can follow heat: work only where something doesn't fit.

### HYP-3 · Hypothesis: Layers can grow in stages, each appearing when the one below has settled; and soft columns can compete to explain parts.

- **Heat:** Fixed layer sizes were a choice; growth should come from learning.
- **Experiments:** [C08](../../experiments/sketches/C08-staged-growth/), [C09](../../experiments/sketches/C09-heat-only-updates/), [C10](../../experiments/sketches/C10-outcompeted/), [C11](../../experiments/sketches/C11-upside-down/), [C12](../../experiments/sketches/C12-restless/)
- **Given by hand:** Learning rates, settling windows, fade times, "restless" jiggle amounts.
- **Closed by OUT-4 · Outcome (failed):** Soft, averaging columns learn slowly, look settled before they are, and every fix (heat-scaled updates, upside-down layers, restless idle columns) added a mechanism and a number.
- **APT-2 · Anti-pattern:** Averaging: slow, blurred, and each repair needs another setting.
- **Contract:** shaped CTR-1 CAP-1; shaped CTR-1 CON-2; shaped CTR-1 OPZ-3
- **Lesson:** Averaging can't find logical parts, and patching it piles up structure on structure.

### HYP-4 · Hypothesis: Start with no columns and take a snapshot whenever no column is at least 90% similar (the owner's).

- **Heat:** Columns should appear because something new arrived, not on a schedule.
- **Experiments:** [C14](../../experiments/sketches/C14-snapshots/), [C15](../../experiments/sketches/C15-layered-snapshots/)
- **Given by hand:** The 90% similarity threshold (and 90-50% for layers in C15).
- **Closed by OUT-5 · Outcome (worked):** It settles just under the number of patterns by itself, and layered snapshots give specific surface to general depths.
- **DEC-1 · Decision:** Remember a picture when less than 90% of it is explained (decision 003). Retired in C30.
- **Contract:** shaped CTR-1 CAP-11
- **Lesson:** Keeping what's new as a whole is simple and stable; the threshold is the debt it leaves.

## 2 · Compare, don't average; one currency; cells

### HYP-5 · Hypothesis: Factoring at rest: compare memories with each other, and what two share becomes a part.

- **Heat:** Averaging had failed (OUT-4); the parts had to come some other way.
- **Experiments:** [C16](../../experiments/sketches/C16-factoring/), [C17](../../experiments/sketches/C17-composition/)
- **Given by hand:** The 90% snapshot rule from HYP-4.
- **Closed by OUT-6 · Outcome (worked):** One rest cut 76 parts to 57 and energy from 559 to 328, with nothing lost and no new settings; composing at rest then builds layers of composites.
- **CLM-1 · Claim:** Compare, don't average: what two things share is a part, found from two examples.
- **PAT-2 · Pattern:** Awake and rest: receive quickly, reorganise while nothing comes in.
- **DEC-4 · Decision:** Search at rest is greedy: the first move that lowers energy is kept (decisions 001, 002).
- **Contract:** created CTR-1 CAP-1; created CTR-1 CAP-5; shaped CTR-1 OPZ-1; shaped CTR-1 CON-1; shaped CTR-1 CON-12
- **Lesson:** The turning point of the project: comparison finds logical parts, fast and exactly.

### QST-2 · Question: Can it learn a thing once and recognise it anywhere, and in any number?

- **Heat:** A part stored at one position is useless elsewhere.
- **Experiments:** [C18](../../experiments/sketches/C18-shift-invariance/), [C19](../../experiments/sketches/C19-instances/)
- **Given by hand:** The scene world (shapes and objects at random places).
- **Closed by CLM-2 · Claim:** Yes: parts stored once in their own frame, placed by offset; many copies in one scene are explained and counted.
- **PAT-3 · Pattern:** Placements: a part plus an offset, so a composite keeps its children's arrangement.
- **Contract:** confirmed CTR-1 GOL-1; shaped CTR-1 CAP-8
- **Lesson:** Store once, place anywhere.

### PRB-1 · Problem: Costs were counted in different units, and settings remained.

- **Heat:** With mixed units, every comparison of costs needed a weight.
- **Experiments:** [C20](../../experiments/sketches/C20-flow-energy/)
- **Given by hand:** The flow window of 100 pictures (decision 008).
- **Closed by SOL-1 · Solution:** One currency taken from the world: a loose or wrong pixel costs 1, a stored pixel 1, a placement 1 plus the cost of naming which part. Energy = structure + flow.
- **DEC-2 · Decision:** The flow window: the last 100 pictures (decision 008).
- **Contract:** created CTR-1 CON-2; created CTR-1 DEF-1; created CTR-1 DEF-5; created CTR-1 CAP-6
- **Lesson:** When everything is priced in one unit from the world, thresholds come free.

### HYP-6 · Hypothesis: A column's cells are a grid of offsets, so which cell is active says where (the owner's).

- **Heat:** Pointers can't overlap or be recalled from a part.
- **Experiments:** [C21](../../experiments/sketches/C21-codes/)
- **Given by hand:** Sampling 3 cells per child for an assembly (a crutch, removed in C26).
- **Closed by OUT-7 · Outcome (worked):** What and where are kept apart: the same thing anywhere has the same assembly; only its floor-0 cells move.
- **Contract:** created CTR-1 CAP-2
- **Lesson:** Position for free, by which cell is lit.

### QST-3 · Question: Can it bring back a whole thing from part of it?

- **Heat:** Recognition from a full view isn't enough; the world hides things.
- **Experiments:** [C22](../../experiments/sketches/C22-completion/)
- **Given by hand:** In one test, where the hidden rectangle is (told and not told both reported).
- **Closed by CLM-3 · Claim:** Yes: completion by the energy rule, not a threshold; recognised from about three quarters of a thing when not told what is hidden.
- **Contract:** created CTR-1 CAP-3; confirmed CTR-1 CAP-6
- **Lesson:** Recall is completion, priced like everything else.

### QST-4 · Question: Can it learn what follows what (states and transitions), steered by a held context?

- **Heat:** A machine in a world needs what happens next, not just what is.
- **Experiments:** [C23](../../experiments/sketches/C23-transitions/)
- **Given by hand:** The context, held from outside.
- **Closed by CLM-4 · Claim:** Yes: states as cells, transitions as links; a held context steers which transition wins.
- **Contract:** shaped CTR-1 CAP-10; shaped CTR-1 DEF-6
- **Lesson:** Happenings can use the same cells as things.

### HYP-7 · Hypothesis: Decompose changes, don't average them: compare remembered transitions as parts are compared (the owner's).

- **Heat:** A change learnt in one place should apply anywhere.
- **Experiments:** [C24](../../experiments/sketches/C24-shared-changes/)
- **Closed by OUT-8 · Outcome (worked):** Shared changes, kept without position, apply in places never seen; the most detailed fit wins.
- **DEC-3 · Decision:** On equal detail, the change seen most wins (decision 005).
- **Contract:** created CTR-1 CAP-8; confirmed CTR-1 CAP-1
- **Lesson:** Comparison works on happenings as well as things.

### QST-5 · Question: Can it learn the rules of a moving world (bumpers) from pictures alone?

- **Heat:** A first world with real dynamics.
- **Experiments:** [C25](../../experiments/sketches/C25-bumpers/)
- **Given by hand:** The world's true rules (the machine sees only pictures).
- **Closed by OUT-9 · Outcome (partly):** With where things were a moment ago in the state, the bouncing stick went from 59% to 100%.
- **Contract:** created CTR-1 CAP-12
- **Lesson:** History in the state gives direction without a separate mechanism.

### PRB-2 · Problem: Crutches had crept in (sampled cells, thresholds, filters), and completion invented pixels.

- **Heat:** Results could no longer be trusted to come from the rule.
- **Experiments:** [C26](../../experiments/sketches/C26-clean/)
- **Closed by SOL-2 · Solution:** The crutches were removed and replaced by the rule; completion refuses ties (when evidence fits two things equally, neither).
- **APT-3 · Anti-pattern:** Crutches: they make a test pass and make the result an illusion.
- **Contract:** created CTR-1 CON-3; created CTR-1 CON-7; created CTR-2 CON-3; shaped CTR-1 PRN-2
- **Lesson:** When the evidence can't decide, don't decide; and take crutches away rather than add more.

### QST-6 · Question: What happens in situations like this one, when nothing exactly like it was seen?

- **Heat:** Exact memory alone can't generalise to new surroundings.
- **Experiments:** [C27](../../experiments/sketches/C27-similar/)
- **Given by hand:** The rounding scales (2, 4, 8, 16) for nearby positions.
- **Closed by OUT-10 · Outcome (partly):** Exact first, similarity only where needed, works; two other versions didn't (kept for the record).
- **Contract:** challenged CTR-1 CAP-2
- **Lesson:** Nearby positions aren't alike in cells; graded positions are still open.

## 3 · Kinds, one energy, limits

### HYP-8 · Hypothesis: Kinds: one form with a slot whose piece can vary.

- **Heat:** Versions of a thing were held separately, so a change had to be learnt for each.
- **Experiments:** [C28](../../experiments/sketches/C28-kinds/), [C29](../../experiments/sketches/C29-one-energy/)
- **Closed by OUT-11 · Outcome (worked):** With seeing-only energy, kinds form then dissolve; with change in the same bill, they pay, and one change covers every version.
- **CLM-5 · Claim:** One energy: seeing and change in one bill.
- **Contract:** confirmed CTR-1 CAP-8; confirmed CTR-1 CON-1; created CTR-1 DEF-6
- **Lesson:** Structure pays only when everything it saves is counted in the same bill.

### PRB-3 · Problem: The 90% memory threshold was a number set by hand.

- **Heat:** A tuned number at the centre of memory.
- **Experiments:** [C30](../../experiments/sketches/C30-memory-threshold/)
- **Closed by SOL-3 · Solution:** Remember a picture only if energy is lower with it stored. DEC-1 retired.
- **Contract:** confirmed CTR-1 CON-2; confirmed CTR-1 PRN-2
- **Lesson:** A number replaced by the rule.

### HYP-9 · Hypothesis: Changes need kinds of their own (slot cells in the state).

- **Heat:** Versions might need their own changes.
- **Experiments:** [C31](../../experiments/sketches/C31-change-kinds/)
- **Closed by OUT-12 · Outcome (not borne out):** The transition memory already generalised; slot cells were harmless but gave nothing, so they stayed out.
- **Contract:** confirmed CTR-1 CON-1
- **Lesson:** Build only what pays, including in the engine's own design.

### QST-7 · Question: Should a kind that nearly fits take on a new version?

- **Heat:** A table with a peak was read as 90%, not 100%.
- **Experiments:** [C32](../../experiments/sketches/C32-near-fit/)
- **Given by hand:** Applied by hand to test it.
- **Closed by CLM-6 · Claim:** Energy rightly rejects it on thin evidence; with every picture in the flow the unchanged engine already predicts 100%.
- **INC-1 · Incident:** A kind's cached version could point at the wrong filler after an undone move (ids are reused). Fixed in the core.
- **Contract:** confirmed CTR-1 CON-1
- **Lesson:** Thin evidence should lose; the flow window is a debt (DEC-2).

### PRB-4 · Problem: Busy scenes stop learning.

- **Heat:** Real worlds are busy.
- **Experiments:** [C33](../../experiments/sketches/C33-scale/) [C33](../../experiments/sketches/C33-scenes/)
- **Given by hand:** Scenes of up to 10 objects.
- **Still open.**
- **Contract:** challenged CTR-1 GOL-1; shaped CTR-1 OPZ-5
- **Lesson:** A busy picture is never kept, because it only pays later, after rest has broken it into shared pieces.

### QST-8 · Question: Does the engine depend on the square grid?

- **Heat:** Generality: nothing should be written for one kind of world.
- **Experiments:** [C34](../../experiments/sketches/C34-hex/)
- **Given by hand:** The hexagonal world.
- **Closed by CLM-7 · Claim:** No: it learnt a hex world unchanged. Turning is where hex differs, and the engine can't use turns yet.
- **Contract:** confirmed CTR-1 CON-3
- **Lesson:** Offsets are just pairs of numbers.

### HYP-10 · Hypothesis: Dendritic segments: evidence counted per assembly, not pooled in cells (the owner's).

- **Heat:** Cells shared by many memories could blur them together.
- **Experiments:** [C35](../../experiments/sketches/C35-segments/)
- **Closed by OUT-13 · Outcome (worked):** Completion already is the segments idea (identical in 100% of scenes); pooled cells collapse at once (80% wrong with 5 things).
- **Contract:** created CTR-1 CON-9; confirmed CTR-1 CAP-3
- **Lesson:** Cells carry no numbers; evidence belongs to each memory.

## 4 · Joining, checking, regions (the branch)

### HYP-11 · Hypothesis: An abstract region over the things seen: the same engine one level up.

- **Heat:** A walk through the park is a sequence of things, not pixels.
- **Experiments:** [C36](../../experiments/sketches/C36-abstract/), [C48](../../experiments/sketches/C48-identity/), [C53](../../experiments/sketches/C53-abstract-items/)
- **Given by hand:** Values on points (identity), and a walk remembered as one memory (o.atoms), as switches.
- **Closed by OUT-14 · Outcome (worked):** With identity and a walk as one memory of its items, the region learns walks and their parts.
- **Contract:** created CTR-1 CAP-9; shaped CTR-1 PRN-6
- **Lesson:** The same mechanism with different settings.

### THY-1 · Theory: Imagination: heat makes things loosen, and settling joins pieces that fit (the owner's).

- **Heat:** How could the machine think of what it has never seen?
- **Experiments:** [C37](../../experiments/sketches/C37-imagine/)
- **Closed by OUT-15 · Outcome (partly):** Settling imagined combinations; led to the joining work (PRB-5).
- **Contract:** shaped CTR-1 CAP-7
- **Lesson:** A gap is heat.

### PRB-5 · Problem: Joining routes never walked as one, without a route-finding search (the owner ruled search out).

- **Heat:** Planning without a planner.
- **Experiments:** [C38](../../experiments/sketches/C38-routes/), [C39](../../experiments/sketches/C39-park-map/), [C40](../../experiments/sketches/C40-tiny-map/), [C44](../../experiments/sketches/C44-waves/), [C45](../../experiments/sketches/C45-learn-then-join/), [C50](../../experiments/sketches/C50-narrow-join/), [C51](../../experiments/sketches/C51-threshold/)
- **Given by hand:** In C40, every place hidden but the bench and the oak (the question).
- **Closed by SOL-4 · Solution:** The moving bar: while a gap is open the bar for waking a memory drops from 2 to 1; where the sides meet it goes back up and each half is joined the same way. It equals pushing from both ends (C44).
- **INC-2 · Incident:** An engine hang in rest when kinds shared a set (C40). Fixed in the core; tests identical.
- **Contract:** created CTR-1 CAP-7; confirmed CTR-1 CON-3; shaped CTR-1 PRN-1
- **Lesson:** Search is the recall rule with the bar lowered.

### QST-9 · Question: Can a made-up route be checked against what was lived?

- **Heat:** Joining can invent routes that don't exist.
- **Experiments:** [C41](../../experiments/sketches/C41-episodes/), [C46](../../experiments/sketches/C46-check-against-days/)
- **Closed by SOL-5 · Solution:** A store of experiences: a route is trusted only if every step was lived.
- **Contract:** created CTR-1 CON-8; shaped CTR-1 PRN-5
- **Lesson:** Grounding: what was lived checks what was inferred.

### QST-10 · Question: Do experiences need their own rule for keeping, or can one rule do?

- **Heat:** The energy rule never keeps a one-off.
- **Experiments:** [C47](../../experiments/sketches/C47-two-rules/)
- **Closed by CLM-8 · Claim:** Two rules: general memory keeps what pays; experiences are kept at once, refreshed, the oldest fading (cap 50).
- **TRD-1 · Trade-off:** One-shot memory costs a second rule.
- **Contract:** created CTR-1 CAP-11; shaped CTR-1 CON-14
- **Lesson:** Two kinds of memory, two rules.

### HYP-12 · Hypothesis: General assemblies with slots (kinds over items, several slots).

- **Heat:** Many walks share a shape with different pieces.
- **Experiments:** [C42](../../experiments/sketches/C42-hub-kinds/), [C43](../../experiments/sketches/C43-item-learner/), [C49](../../experiments/sketches/C49-general-only/), [C52](../../experiments/sketches/C52-multi-slot/)
- **Given by hand:** Hidden steps marked by hand to pose recall questions (C42-C48). Slots paired by position.
- **Still open.**
- **Contract:** challenged CTR-1 CAP-8
- **Lesson:** Open: how general assemblies should be priced (parked by the owner).

### HYP-13 · Hypothesis: Feedback from the abstract region to the visual one: context lowers the cost of what is expected (the owner's, after HTM).

- **Heat:** Obscured views were misread.
- **Experiments:** [C54](../../experiments/sketches/C54-two-regions-bar/), [C55](../../experiments/sketches/C55-feedback/)
- **Given by hand:** The wiring between the regions.
- **Closed by OUT-16 · Outcome (worked):** Context helps when readings are ranked by saving net of price; a second look without context catches misfits.
- **PAT-4 · Pattern:** The second look: on a misfit, re-read without context.
- **Contract:** shaped CTR-1 PRN-4; shaped CTR-1 GOL-4
- **Lesson:** Regions help each other, and a region checks its own misfit first.

### PRO-1 · Promotion: Bring the ideas together in one working copy: the branch.

- **Heat:** Sketches were scattered; the whole loop had never run together.
- **Experiments:** [C56](../../experiments/sketches/C56-integrated/)
- **Closed by OUT-17 · Outcome (worked):** From sketch to branch: the integrated engine copy runs the whole loop, with the engine tests identical.
- **Contract:** created CTR-2 CAP-1
- **Lesson:** A branch keeps ideas together without touching the core.

### PRB-6 · Problem: Misperceptions became experiences, and a made-up route was trusted.

- **Heat:** Checking against experience is worthless if experience is wrong.
- **Experiments:** [C57](../../experiments/sketches/C57-days-replay/), [C58](../../experiments/sketches/C58-misperceptions/)
- **Closed by SOL-6 · Solution:** Refuse ties when reading, and replay at rest: 6/6 real routes, none made up. Counting how often a step was lived didn't help.
- **Contract:** confirmed CTR-1 CON-7; shaped CTR-1 CON-6; confirmed CTR-1 CAP-5
- **Lesson:** Resolve, don't mask: a misreading that settles into memory hides the misfit.

### PRO-2 · Promotion: Bring seeing, cells, completion, change, kinds and one energy into the core.

- **Heat:** Experiments had shown them; the main line didn't have them.
- **Experiments:** [C20](../../experiments/sketches/C20-flow-energy/), [C21](../../experiments/sketches/C21-codes/), [C22](../../experiments/sketches/C22-completion/), [C23](../../experiments/sketches/C23-transitions/), [C24](../../experiments/sketches/C24-shared-changes/), [C26](../../experiments/sketches/C26-clean/), [C28](../../experiments/sketches/C28-kinds/), [C29](../../experiments/sketches/C29-one-energy/), [C30](../../experiments/sketches/C30-memory-threshold/)
- **Closed by OUT-18 · Outcome (worked):** From sketch to core: src/engine (see, cells, complete, change), with tests against baselines (checkpoints 01-10).
- **Contract:** shaped CTR-2 CON-1
- **Lesson:** Nothing goes into the core without evidence.

## 5 · Theories and heat

### THY-2 · Theory: Architecture and regulation: many regions, the same engine with a few settings, wired by a few kinds of connection; heat as distance from each region's stasis.

- **Heat:** How would many regions work together?
- **Still open.**
- **Contract:** created CTR-1 GOL-4; created CTR-1 CON-10; created CTR-1 DEF-9; created CTR-1 DEF-10
- **Lesson:** Set points come from outside.

### THY-3 · Theory: Feelings as heat: trapped heat is distress, patching is rationalising, outward heat is curiosity.

- **Heat:** What drives the machine to act?
- **Still open.**
- **Contract:** created CTR-1 GOL-3; created CTR-1 CON-6
- **Lesson:** Resolve, don't mask; curiosity is heat with a path.

### QST-11 · Question: Does a craving's heat turn into structure?

- **Heat:** The owner's picture of learning from wants.
- **Experiments:** [C59](../../experiments/sketches/C59-craving/)
- **Given by hand:** Coffee as an item after the café; the "ends count together" option.
- **Closed by OUT-19 · Outcome (partly):** The first craving found the way (bar dropped); once kept, the next craving needed no valve (6 woken, not 21). But one satisfied walk wasn't kept: only after 4 (repetition pays; satisfaction isn't in the bill).
- **CLM-9 · Claim:** Binding is Hebbian in spirit: repetition matters only because it makes a binding pay.
- **Contract:** created CTR-1 CAP-4; confirmed CTR-1 CAP-7
- **Lesson:** Heat becomes structure; but the energy rule alone turns repetition, not heat, into structure.

### HYP-14 · Hypothesis: Heat bounds a memory: an experience runs from where a want's heat rose to where it fell (the owner's).

- **Heat:** One satisfied walk should be enough; and memories need edges.
- **Experiments:** [C60](../../experiments/sketches/C60-heat-arc/)
- **Given by hand:** The craving's rise and fall (from the body); the walk itself.
- **Closed by OUT-20 · Outcome (worked):** Kept at the arc as an experience: the next craving comes straight back with no valve and lasts. Energy alone keeps nothing; every walk kept fades; the whole stretch brings back extras.
- **Contract:** confirmed CTR-1 CAP-11; confirmed CTR-1 CAP-10; confirmed CTR-1 CON-1
- **Lesson:** Heat decides what is worth keeping as an experience, and where it starts and ends.

### THY-4 · Theory: Regulators and heat: everything is a regulator; a disturbance spreads and is settled together.

- **Heat:** From regions to whole systems.
- **Still open.**
- **Contract:** created CTR-1 PRN-4; confirmed CTR-1 GOL-4
- **Lesson:** Settle locally first; share what can't be settled.

### QST-12 · Question: Searching for lost keys: does "don't look again" fall out without negative associations?

- **Heat:** Negation seemed to need a new kind of memory.
- **Experiments:** [C61](../../experiments/sketches/C61-lost-keys/)
- **Given by hand:** G1-G5 in C61 (house, perception, the want, tie order, house order when nothing fits).
- **Closed by OUT-21 · Outcome (partly):** In a sketch, pricing claims against what the machine itself has seen gives no repeats and leaves nothing behind; without holding its looks it is stuck. Not yet run through the engine.
- **APT-4 · Anti-pattern:** Puppeteering a result: marking rooms by hand gave 1.00 look, better than the true odds allow.
- **Contract:** created CTR-1 CON-13; created CTR-1 CAP-13; created CTR-2 PRN-3
- **Lesson:** Absence is a misfit against what was seen, not a stored "no".

### PRB-7 · Problem: Puppeteering drifts in and becomes normal (the owner, from earlier sessions).

- **Heat:** Results that rest on what was given waste the work.
- **Experiments:** [C61](../../experiments/sketches/C61-lost-keys/)
- **Closed by SOL-7 · Solution:** Declare what was given by hand in every experiment; claims only about what wasn't given.
- **Contract:** created CTR-2 CON-2; created CTR-2 OPZ-1
- **Lesson:** Puppeteer only to narrow in, and say so.

### PRB-8 · Problem: Goals were implicit and principles spread across many documents; things could be forgotten.

- **Heat:** Code, experiments and theories had become hard to reason about together.
- **Closed by SOL-8 · Solution:** Two contracts (the system, the practice) and this ledger.
- **Contract:** created CTR-1 GOL-1; created CTR-1 GOL-2; created CTR-1 OPZ-1; created CTR-1 OPZ-3; created CTR-2 GOL-2
- **Lesson:** A small contract to reason by, and a ledger of how it came to be.

### PRB-9 · Problem: Owner and agent drifted apart in words: terms made up by the agent, gaps filled with the reader's own picture.

- **Heat:** Misreadings cost time and send work the wrong way.
- **Closed by SOL-9 · Solution:** Plain words agreed before use; visuals (docs/visuals) walked through by what to press; detailed guides where misreading is likely (docs/guides).
- **Contract:** created CTR-2 CON-5; created CTR-2 CAP-2; created CTR-2 PRN-5; created CTR-2 PRN-6; confirmed CTR-2 CAP-3
- **Lesson:** A picture leaves less room to read different things into the words.

## 6 · Text worlds

### QST-13 · Question: First text world: does comparing what it reads find the words, with nobody saying what a word is?

- **Heat:** Language is where the engine would be useful; the Zorro circle starts from what it already does.
- **Experiments:** [C62](../../experiments/sketches/C62-reading/)
- **Given by hand:** G1-G4 in C62: the 11-word language, where the eye lands (at random), the 8-letter window, spaces kept or removed.
- **Closed by OUT-22 · Outcome (partly):** Early on 8 of 11 words are kept as parts and its cuts beat chance in every run (F1 42-66% against 33-42%); but it keeps whatever recurs, including chunks across words and pieces shared between words, and more reading finds fewer words (8 to 4; 5 to 2 without spaces).
- **CLM-10 · Claim:** Energy alone can't tell a word from any other recurring stretch; a word is where what follows varies, which is a kind with a slot.
- **Contract:** challenged CTR-1 GOL-1; challenged CTR-1 CAP-1; shaped CTR-1 CAP-8
- **Lesson:** The edge of the circle: language is made of kinds, and the engine needs slots that pay to see its words.

### HYP-15 · Hypothesis: Words are what fills the slots: a word varies independently of its neighbours, which is a kind.

- **Heat:** C62: whole words lost out to whatever recurs.
- **Experiments:** [C63](../../experiments/sketches/C63-reading-kinds/)
- **Given by hand:** As C62 (G1-G4); nothing new.
- **Closed by OUT-23 · Outcome (partly):** The words lost from parts are held as fillers (without spaces, 7 of 11 as fillers against 2 as parts at 1000 looks); "the ·" gathers the nouns. But the slots get noisy (whole-word fillers fall from 90% to 45%) and no slot holds one part of speech.
- **CLM-11 · Claim:** A word is better seen as what varies in a slot than as a chunk that recurs.
- **Contract:** confirmed CTR-1 CAP-8; shaped CTR-1 GOL-1
- **Lesson:** Kinds see words; how slots are priced decides how clean they are (the parked question, HYP-12).

### THY-5 · Theory: Sparse, event-driven computation: things change only in reaction to other things, and a held state is another region's stable activity projecting in, not recomputed (the owner's).

- **Heat:** Large language models are expensive because they compute densely over everything; and held states so far were given by hand.
- **Still open.**
- **Contract:** created CTR-1 CON-18; created CTR-1 CAP-15
- **Lesson:** Cost should follow what is happening, not what is held.

### THY-6 · Theory: Persistent assemblies: what a region settled into stays active and changes only when something arriving doesn't fit it; these are the held states (the owner's).

- **Heat:** Held states were given by hand, and recomputing everything for every input is the opposite of event-driven.
- **Still open.**
- **Contract:** confirmed CTR-1 CON-18; shaped CTR-1 CAP-15; shaped CTR-1 CAP-10
- **Lesson:** A held state is what settled earlier and still fits.

### HYP-16 · Hypothesis: Persistent assemblies while reading: carry forward what settled, let go only on a misfit (from THY-6).

- **Heat:** Explaining every window from scratch is the opposite of event-driven.
- **Experiments:** [C64](../../experiments/sketches/C64-persistent-reading/)
- **Given by hand:** C62's G1-G4; G5: the eye steps on in order by 2 or 4 letters.
- **Closed by OUT-24 · Outcome (partly):** About half the work (3.3-5.1 of 8 letters explained afresh) with less left unexplained; misfits let go by themselves. Better cuts were mostly the seam between old and new letters, as a control showed; only without spaces at step 2 did persistence clearly cut better.
- **PAT-5 · Pattern:** A control with the same seam but nothing carried over: it separates the mechanism from where it cuts.
- **Contract:** confirmed CTR-1 CON-18; shaped CTR-1 CAP-15; confirmed CTR-1 OPZ-2; confirmed CTR-2 PRN-3
- **Lesson:** What still fits costs nothing; the claim that stands is about work and heat, not cuts.

### QST-14 · Question: Frames beyond literal placement: "the bird was flying and found and ate a worm" and "bird eats worm" share one frame underneath. How? (The owner expects to discover it, perhaps from the right architecture of regions.)

- **Heat:** Frames tied to exact positions can't see that different expressions say the same thing.
- **Still open.**
- **CLM-12 · Claim:** Words agreed (14 November): frame, constant, variable, type; invariant and variant. Kind, slot and filler are the code's old words; a list of fillers is not yet a type.
- **Contract:** shaped CTR-1 GOL-1; shaped CTR-1 CAP-8
- **Lesson:** A type is bounded by a shared overlap, inside or around; a list is not.

### HYP-17 · Hypothesis: Few-shot: comparison finds constants, frames and types from a handful of sentences after one rest, where statistics need much text (the owner's).

- **Heat:** Statistical learning is expensive because it estimates from counts.
- **Experiments:** [C65](../../experiments/sketches/C65-few-sentences/)
- **Given by hand:** G1-G3 in C65: words as items; the 12 sentences; each seen once, then one rest.
- **Closed by OUT-25 · Outcome (partly):** Held as experiences, constants come from two sentences ("the … warms the"); from 12, the constant of every frame, with energy more than halved by one rest; never-seen sentences are explained by one placement of their constant. Kept by energy, nothing. Frames with variables and types did not form.
- **CLM-13 · Claim:** Comparison sees a constant from two examples; few-shot needs what is seen once to be held and to take part in rest.
- **Contract:** confirmed CTR-1 OPZ-1; confirmed CTR-1 CAP-1; confirmed CTR-1 CAP-11; shaped CTR-1 GOL-2
- **Lesson:** Constants come at once; types need the surroundings compared.

### HYP-18 · Hypothesis: Types from what surrounds words: a region receiving each word's surroundings (its place marked) finds shared surroundings by comparison, and the words they explain form the types.

- **Heat:** C65: constants but no types; sun, sea and fire share no letters.
- **Experiments:** [C66](../../experiments/sketches/C66-types/)
- **Given by hand:** G1-G3 in C66; G3, the second region's view (each word's surroundings with its place marked), is the region wiring, given by hand.
- **Closed by OUT-26 · Outcome (worked):** From 16 sentences, each seen once and one rest, every group holds one type; from 24, every type's words are together. A word seen once (lamp) joins its type. Verbs group too (warms/heats; feeds/fills). A type is still split across surroundings (one group around "warms", another around "heats").
- **CLM-14 · Claim:** A type is the group bounded by a shared surrounding; comparison finds it from a handful of examples.
- **Contract:** confirmed CTR-1 GOL-1; confirmed CTR-1 OPZ-1; confirmed CTR-1 CAP-9; confirmed CTR-1 PRN-6
- **Lesson:** What surrounds a word is where its type lives; the same comparison finds it.

### HYP-19 · Hypothesis: Comparing the groups joins a type split across frames (in a world of people, to avoid borrowing the engine's words).

- **Heat:** C66: each type split into one group per verb.
- **Experiments:** [C67](../../experiments/sketches/C67-people-types/)
- **Given by hand:** G1-G4 in C67; G3 the second region's view and G4 the merging of groups are written by hand.
- **Closed by OUT-27 · Outcome (worked):** From 16 sentences, each seen once, all four types come out whole and alone, each joined from the groups around both its verbs; a word seen once is in its type. Not steady below 16: at 12 a mixed group is carried into the merge.
- **TRD-2 · Trade-off:** Merging groups spreads errors as well as types.
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 OPZ-1
- **Lesson:** The recall rule's two also joins groups into types.

### PRB-10 · Problem: Results stay in the branches: bringing anything into the core feels like too high a barrier, and experiments keep their puppeteering and crutches.

- **Heat:** The core never benefits, and results rest on what was given.
- **Closed by SOL-10 · Solution:** Distillation: read an experiment against both contracts, list its violations clause by clause, and remove them one at a time, measuring after each, until it fulfils the contracts; only then is it a candidate for the core.
- **Contract:** created CTR-2 DEF-9; created CTR-2 DEF-10; created CTR-2 GOL-3; created CTR-2 CON-7; created CTR-2 CAP-6; created CTR-2 PRN-7; changed CTR-2 CON-1
- **Lesson:** Explore freely, then distil.

### PRO-3 · Promotion: Distillation D-01, step 1: move the merging of groups into types from a hand-written rule into the engine.

- **Heat:** C67's types rested on a rule written outside the engine (V3).
- **Experiments:** [C68](../../experiments/sketches/C68-distil-merge/)
- **Given by hand:** The remaining violations of D-01 (V1, V2, V4-V6, V8).
- **Closed by OUT-28 · Outcome (worked):** The result survives: the engine comparing the groups gives the same four types at 8 and 24 sentences. It is stricter (an overlap of two words doesn't pay for itself), so one type stays split at 16 and fewer mistakes are merged at 12.
- **PAT-6 · Pattern:** Distil one violation at a time and compare with the run before: a result that survives never depended on it.
- **Contract:** shaped CTR-2 GOL-3; confirmed CTR-2 PRN-7; confirmed CTR-1 CON-1
- **Lesson:** Removing a hand-written rule can leave the result standing and the engine stricter.

### PRB-11 · Problem: The contracts' lists read as if every clause weighed the same: specific clauses (about cells, hardware) sat among general ones, and nothing said which goal or optimization wins a trade-off.

- **Heat:** A rebuild could treat a detail as fundamental, and a trade-off had no way to be settled.
- **Closed by SOL-11 · Solution:** Every list runs from general to specific; goals, optimizations and principles are also in order of priority, with leeway: in a trade-off the higher one wins, and a large loss to it is never bought with a small gain to a lower one. Constraints have no priority, since none gives way. Codes stay with their clauses when they move.
- **DEC-5 · Decision:** Proposed order of the system's optimizations: heat, information, minimality, compute, scale.
- **Contract:** changed CTR-1 OPZ-4; changed CTR-1 OPZ-3; changed CTR-1 OPZ-2; changed CTR-1 CON-9; changed CTR-1 CAP-2; changed CTR-1 PRN-6; changed CTR-2 CON-1
- **Lesson:** Order says what matters most; a code says only which clause.

### HYP-20 · Hypothesis: Cells can learn logic from their own heat: segments as learnt ANDs, inhibition learnt from their own wrong predictions as NOT, and one rule with two signs growing AND and AND NOT (the owner's NAND idea). Brought in from the owner's other repository (sketches 36-39 there).

- **Heat:** A cell that only adds up does OR; rules that depend on a combination, and their exceptions, were out of reach or faked by a hashed shortcut.
- **Experiments:** [C69](../../experiments/sketches/C69-learnt-and/), [C70](../../experiments/sketches/C70-learnt-not/), [C71](../../experiments/sketches/C71-membership-segments/), [C72](../../experiments/sketches/C72-segments-two-signs/)
- **Given by hand:** The worlds and their words; segment sizes, thresholds and learning rates chosen (several values worked); strengths on segments and links.
- **Closed by OUT-29 · Outcome (partly):** AND learnt and generalised (C69); NOT learnt for exceptions with their own word (C70); whole-set segments kept shared cells apart but could not complete from half a cue (C71); one rule with two signs, AND NOT on a segment, learnt combination exceptions and improved the general rule at little cost (C72). Not yet run in Anneal's currency.
- **CLM-15 · Claim:** A cell is an OR of its segments, each an AND of its links; an "unless" on a segment makes AND NOT.
- **PAT-7 · Pattern:** Learn inhibition only from the machine's own wrong predictions, never from being told.
- **TRD-3 · Trade-off:** Segments are sharp, summed links tolerant: sharp keeps memories apart, tolerant completes from part.
- **Contract:** shaped CTR-1 CAP-4; shaped CTR-1 CAP-3; challenged CTR-1 CON-9; challenged CTR-1 CON-2; confirmed CTR-1 GOL-1
- **Lesson:** Logic can be grown from the two signs of heat; in Anneal it still has to be paid for in the one currency.

### HYP-21 · Hypothesis: A low bar plus competition gives segments both sharpness and tolerance: firing at two active links (from the prices) and competing in each column, a tie refused, on sketch 38's worlds.

- **Heat:** C71: segments at 75% kept memories apart but never completed from half a cue; at 60% they completed but blended.
- **Experiments:** [C73](../../experiments/sketches/C73-anneal-segments/)
- **Given by hand:** K = 8 columns per answer, the world, words, column codes and probes (all C71's).
- **Closed by OUT-30 · Outcome (partly):** As good as whole-set segments on episodes (69-95%), no blend on a split cue (0%), and completion from half a cue 28-42% where C71's segments gave 0 (summed links 81-86%). Without the cap of K columns, everything blends: competition inside columns is not enough.
- **CLM-16 · Claim:** Competition and the refused tie, not the bar, keep segments from blending.
- **PAT-8 · Pattern:** A cap given by hand can hide a missing mechanism: here K stood in for competition across columns.
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 CON-7; challenged CTR-1 CON-18
- **Lesson:** The bar can be low if competition is real; what is still missing is competition between whole assemblies.

### HYP-22 · Hypothesis: Without the cap of K columns, answers size themselves if only the cells at the top level of support join: one shared level of inhibition, so whole memories compete with no list.

- **Heat:** C73: K = 8 given by hand stood in for competition across columns; without it, everything blended.
- **Experiments:** [C74](../../experiments/sketches/C74-no-k/)
- **Given by hand:** The world, words, column codes and probes (C71's). K removed.
- **Closed by OUT-31 · Outcome (worked):** Answers came out at 7.6 cells (an assembly is 8) with nothing setting it; half a cue completed as well as a whole one (71-87%), matching summed links at 8-16 cells per column and far better where cells are scarce; split cues almost never blended (1-3%). Episode recall a few points below the capped version, lost to refusals. Within half of the top blended everything.
- **CLM-17 · Claim:** A memory's cells share its count, so one shared level of inhibition lets whole memories compete with no list.
- **TRD-4 · Trade-off:** Taking only the top level refuses more often: a few points of recall for no number given by hand.
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 CON-7; confirmed CTR-1 OPZ-1; confirmed CTR-2 OPZ-1; challenged CTR-1 CON-18
- **Lesson:** Sharp and tolerant need not be two mechanisms: the same segments, read through one shared level of inhibition, are both.

### HYP-23 · Hypothesis: Fitting's inner step already is competition (the biggest saver takes its cells, rivals recount); the search reruns it from every opening placement. Competition alone fits as well, keeps the same, and does far less work.

- **Heat:** Fitting looked like a central search that grows with memory and breaks CON-18.
- **Experiments:** [C75](../../experiments/sketches/C75-fitting-by-competition/)
- **Given by hand:** The engine test's world and pictures; a cap of 6 re-settling rounds (the settle arm, added after the test results).
- **Closed by OUT-32 · Outcome (worked):** Competition alone matched the search on 1,495 of 1,500 fresh scenes and learnt exactly the same on every seed, with about a fortieth of the work. Re-settling only where a winner left cells claimed but not lit matched all 1,500 and the engine's test suite, except completion with hidden parts (better when not told where; very slightly more pixels drawn at 40% removed).
- **CLM-18 · Claim:** Fitting is competition; the search over openings was overhead.
- **PAT-9 · Pattern:** Reopen competition only where heat is left: annealing in small.
- **DEC-6 · Decision:** Proposed for the owner: explain in the core becomes competition with re-settling.
- **Contract:** confirmed CTR-1 CON-18; confirmed CTR-1 OPZ-2; confirmed CTR-1 PRN-3; confirmed CTR-1 CAP-7; confirmed CTR-1 OPZ-3; challenged CTR-1 CON-7
- **Lesson:** What looked like a search was competition wrapped in a search; unwrapped, it costs a fortieth and loses nothing.

### PRO-4 · Promotion: Bring fitting by competition with re-settling into the core, replacing the search over opening placements.

- **Heat:** The core's fitting reran its competition from every opening placement: about 28 passes per picture, growing with memory.
- **Experiments:** [C75](../../experiments/sketches/C75-fitting-by-competition/)
- **Given by hand:** A cap of 6 re-settling rounds (compute limit, decision 001).
- **Closed by SOL-12 · Solution:** explain in src/engine/see.js is one competition plus re-settling only where heat is left; openings and greedy's take-this-first path removed. The full test suite passes and matches C75's settle run line for line; the seeing test ran in 13.1 s against 17.6 s.
- **Contract:** confirmed CTR-2 CON-1; confirmed CTR-1 CON-18; confirmed CTR-1 OPZ-3
- **Lesson:** A promotion is easy when the experiment already ran the real test suite.

### HYP-24 · Hypothesis: Compose parts by binding a small sample of their active cells (the owner's idea): with segments firing at two, two cells per part is the smallest binding that completes, and the cleanest.

- **Heat:** Composition was done at rest over a list of placements; nothing at the level of cells tied parts together.
- **Experiments:** [C76](../../experiments/sketches/C76-binding-a-sample/)
- **Given by hand:** A random world of parts and compositions; the sampled cells (the first two of each part); 6 rounds.
- **Closed by OUT-33 · Outcome (worked):** One sampled cell per part never brought the rest back; two always did, with 30 links per composition against 132 for wiring everything, far fewer intrusions (45% clean against 17% at 500 compositions) and about a fiftieth of the work. As memory filled, recall spread into other compositions; competition within columns did not stop it.
- **CLM-19 · Claim:** The bar of two sets the size of a binding: two cells from each part.
- **CLM-20 · Claim:** The smallest binding that completes is also the cleanest: extra links only add chances to fire by mistake.
- **Contract:** confirmed CTR-1 CAP-4; confirmed CTR-1 CAP-3; confirmed CTR-1 OPZ-3; confirmed CTR-1 CON-18; shaped CTR-1 CAP-6
- **Lesson:** A composition can be priced at the level of cells: the links in its binding.

### HYP-25 · Hypothesis: Crowding in C76 is fixed by more cells per column (the owner's view), or by competition between whole memories (C74).

- **Heat:** C76: as compositions were stored, recall spread into other compositions (45% clean at 500, 16 cells per column).
- **Experiments:** [C77](../../experiments/sketches/C77-binding-with-competition/)
- **Given by hand:** As C76.
- **Closed by OUT-34 · Outcome (worked):** More cells per column fixed it: 96% clean at 500 compositions with 64 cells. Top-level competition added nothing and cost about 25 times the work: a part sharing cells by chance gets the same support as a true one. At 64 cells, storing 50 times more raised work per recall from 144 to 278 checks.
- **CLM-21 · Claim:** Crowding is fixed in the code (more cells), not in the reading: competition cannot tell a chance overlap from a true part.
- **CLM-22 · Claim:** With enough cells, the work of recall follows what is active, not what is stored.
- **Contract:** confirmed CTR-1 CON-18; confirmed CTR-1 OPZ-5; confirmed CTR-1 CAP-2
- **Lesson:** Sparse codes are what make memory scale: more cells, less crosstalk, and work that grows with activity, not storage.

### PRB-12 · Problem: Assemblies were held as entries in a list and worked over by the program: bookkeeping, with cells not first-class; and scale was stated only as any size.

- **Heat:** The core's fitting scored a list of units centrally (C75); experiments C74, C76 and C77 did the same jobs with cells and segments alone.
- **Experiments:** [C74](../../experiments/sketches/C74-no-k/), [C75](../../experiments/sketches/C75-fitting-by-competition/), [C76](../../experiments/sketches/C76-binding-a-sample/), [C77](../../experiments/sketches/C77-binding-with-competition/)
- **Closed by SOL-13 · Solution:** CTR-1: cell, segment and assembly defined (DEF-12 to DEF-14); CON-19 (draft): the dynamics fall out of cells and their segments, nothing loops over whole assemblies; OPZ-5 restated: the work of receiving and recalling grows with what is active, not with what is stored. CTR-2: bookkeeping defined (DEF-11); CON-8 (draft): bookkeeping allowed in experiments, declared, never in the core; what is already there is a violation to distil.
- **Contract:** created CTR-1 DEF-12; created CTR-1 DEF-13; created CTR-1 DEF-14; created CTR-1 CON-19; changed CTR-1 OPZ-5; created CTR-2 DEF-11; created CTR-2 CON-8
- **Lesson:** Cells are the first-class citizens; a list of assemblies is a stand-in for what they should do.

### HYP-26 · Hypothesis: Decomposition by cells: a new input partly wakes the memory it resembles, the cells' states draw the cut (fits / predicted but not there / unexplained), and cutting there gives the shared part on the same cells.

- **Heat:** Decomposition at rest was bookkeeping: every pair of parts compared at every shift, every recent picture refitted per trial.
- **Experiments:** [C78](../../experiments/sketches/C78-decomposition-by-the-cut/)
- **Given by hand:** Random column worlds; the house stored exactly; which cells are sampled; binding segments know they bind (kind); one global level of inhibition.
- **Closed by OUT-35 · Outcome (worked):** Read through the top level of support, the cut found the right wall, roof and new roof in 100% of families; decomposed and rebound costs 114 links against 264; with bindings competing as whole memories each roof brought back its own whole (other roof 0-4%; clean 96-97% at 64 cells per column, 200 families). Without the top level the cut was right in 9-38%; read plainly, the shared wall woke both.
- **CLM-23 · Claim:** The cut between fit and misfit is where decomposition happens; the comparison is a memory partly woken by what resembles it.
- **CLM-24 · Claim:** A genuinely shared part is where competition between whole memories is needed; chance overlap is fixed only by more cells.
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CON-19; confirmed CTR-1 CAP-3; confirmed CTR-1 OPZ-3; challenged CTR-1 CON-7
- **Lesson:** Intercomparing, analysis and abstraction, done by cells: the premise of the project, shown in one mechanism.

### THY-7 · Theory: Cells first: the machine's behaviour falls out of cells and their segments, not a program keeping lists of assemblies. Columns separate memories across cells, segments within a cell; waking, completion, competition, fitting, composition and decomposition are all done by cells.

- **Heat:** The engine worked by bookkeeping: fitting searched a list of parts, rest compared every pair, frames kept lists of fillers; nothing happened in the cells and the cost grew with storage.
- **Experiments:** [C73](../../experiments/sketches/C73-anneal-segments/), [C74](../../experiments/sketches/C74-no-k/), [C75](../../experiments/sketches/C75-fitting-by-competition/), [C76](../../experiments/sketches/C76-binding-a-sample/), [C77](../../experiments/sketches/C77-binding-with-competition/), [C78](../../experiments/sketches/C78-decomposition-by-the-cut/)
- **Given by hand:** As in each experiment; the core holds only fitting by competition so far.
- **Closed by OUT-36 · Outcome (partly):** Written up as docs/theories/cells-first.md. Shown with cells alone: recall, competition between whole memories, fitting, composition by binding a sample, decomposition by the cut, abstraction on shared cells, and work that follows activity. In the core: fitting by competition with re-settling. Open: what picks the cell, holding a variable open, the full currency in cells and links, a local level of inhibition, rest as replay, and the bookkeeping left in the core.
- **CLM-25 · Claim:** Frames need no mechanism of their own: a decomposed memory is a constant with open places.
- **Contract:** shaped CTR-1 CON-19; shaped CTR-1 OPZ-5; shaped CTR-2 CON-8; confirmed CTR-1 PRN-1; confirmed CTR-1 PRN-6
- **Lesson:** Intercomparing, synthesis, analysis and abstraction, done by cells: the project's premise, now a design.

### PRB-13 · Problem: Experiments rebuilt each piece from scratch, and a library of versioned components would bring the overhead of managing code.

- **Heat:** No agreed description of how to build each part existed for the cells-first design; the column guide described the old engine.
- **Experiments:** [C74](../../experiments/sketches/C74-no-k/), [C75](../../experiments/sketches/C75-fitting-by-competition/), [C76](../../experiments/sketches/C76-binding-a-sample/), [C77](../../experiments/sketches/C77-binding-with-competition/), [C78](../../experiments/sketches/C78-decomposition-by-the-cut/)
- **Closed by SOL-14 · Solution:** Reference models (docs/reference-models/): RM-1 cells and columns, RM-2 segments, RM-3 assemblies, RM-4 waking and completion, RM-5 competition, RM-6 fitting, RM-7 composition, RM-8 decomposition, RM-9 prices, RM-10 frames; each with purpose, clauses served, data, pseudocode, rules, evidence, open questions and status. CTR-2 CAP-7 (draft).
- **DEC-7 · Decision:** Agreed descriptions and pseudocode, judged by the contracts, in place of shared code to manage.
- **Contract:** created CTR-2 CAP-7; shaped CTR-1 CON-19; shaped CTR-2 CON-8
- **Lesson:** Describe how to build it, and let any rebuild borrow; the contracts judge.

### HYP-27 · Hypothesis: What picks the cell, in text: the column is the word, the cell is its context (Numenta's scheme on our cells and segments): a predicted cell if context predicts one, else the whole column lights and the least-used cell learns.

- **Heat:** Context alone encoded the frame, not the word; one cell per word lost the context; only pictures had a scheme (offsets).
- **Experiments:** [C79](../../experiments/sketches/C79-context-cells/)
- **Given by hand:** Words as items (one column per word); the first word on cell 0; context = the previous two words; two fixes on the development seed (declared).
- **Closed by OUT-37 · Outcome (worked):** After one reading, the last word of "the S V the O" was predicted right and sharply every time in both worlds, where one cell per word predicted every object of the verb (5.6 and 14.9 words); a newcomer predicted only valid objects through its column. Learning from winners was needed (66% without it on dev). Least-used beat random slightly. The word after the first creeps: three readings used 63% more cells.
- **CLM-26 · Claim:** The column is identity, the cell is context; a whole column lighting is how a new context compares widely.
- **PAT-10 · Pattern:** Learn from winners: a cell predicted only through a burst must still learn its context.
- **Contract:** confirmed CTR-1 CAP-2; confirmed CTR-1 CAP-12; confirmed CTR-1 CON-19
- **Lesson:** What picks the cell is settled for text, as Numenta did it; the creep is the next thing.

### PRO-5 · Promotion: A fresh engine built from the reference models: a region of columns, cells and segments, with no list of assemblies (experiments/cells-engine).

- **Heat:** The core still works by bookkeeping; the cells-first design existed only as separate experiments.
- **Experiments:** [C80](../../experiments/sketches/C80-reading-letters/)
- **Closed by SOL-15 · Solution:** Region: columns and cells, segments firing at two, assemblies stored as segments, reading a stream with the column as identity and the cell as context (learning from winners), completion with one shared level of support, binding a sample. Its own tests pass. Not built: fitting by cells, the cut, prices in links.
- **Contract:** confirmed CTR-1 CON-19; confirmed CTR-2 CAP-7; confirmed CTR-2 CON-8
- **Lesson:** The reference models were enough to build from.

### HYP-28 · Hypothesis: One region given only letters learns where words are: inside words the next letter becomes predictable, and words begin where its predictions are broadest.

- **Heat:** Every text sketch so far was given its words as items (D-01 V1).
- **Experiments:** [C80](../../experiments/sketches/C80-reading-letters/)
- **Given by hand:** 24 words in random three-word sentences; 32 cells per column, context of two steps; the boundary measure (ours).
- **Closed by OUT-38 · Outcome (worked):** After one reading of 400 sentences: next letter inside words right 98%, alone 67-75% (one cell per letter 27-38%); without spaces, boundaries where the breadth of prediction peaks 76% precision, 83% recall (one cell per letter 53 / 61%); surprise alone found 15%. Work per letter 46-63 segment checks, against about 100 for one cell per letter.
- **CLM-27 · Claim:** Words begin where many letters were predicted and one lit: the second kind of heat, not surprise, finds the boundaries.
- **Contract:** confirmed CTR-1 GOL-1; confirmed CTR-1 OPZ-1; confirmed CTR-1 CAP-12; confirmed CTR-1 CON-19; confirmed CTR-2 OPZ-1
- **Lesson:** Words no longer need to be given: the region finds them from its own heat.

### HYP-29 · Hypothesis: Levels emerge from cells alone above letters in context: words held as assemblies once read from a fixed boundary context, shared parts cut out of words, sentences bound by two cells per word.

- **Heat:** C80: words existed only as chains of context cells, a different chain after every different preceding word; nothing composed or abstracted.
- **Experiments:** [C81](../../experiments/sketches/C81-levels-from-letters/)
- **Given by hand:** The world; two fixed boundary cells; region 2 told region 1's boundaries; sentences bound only where all three words were cut exactly (chosen by the measuring code).
- **Closed by OUT-39 · Outcome (partly):** With true boundaries every level formed: one chain of cells per word, recognised every time; parts exactly the shared beginnings; every sentence bound, object recalled 100%. Without letting go, 7.3 chains per word. One region letting go at its own guesses fell to 46% boundaries; two regions (one marks, one holds) kept 74 / 82%, one chain per word, 54% of words recognised exactly, parts mostly fragments (18% real), 90 sentences bound, object recalled 75%. Sequence and assembly segments had to be kept apart in the engine.
- **CLM-28 · Claim:** A word's identity needs letting go of the old context at its start; the region that marks boundaries must not be the one that lets go.
- **PAT-11 · Pattern:** Keep segments that predict the next input apart from segments that complete the present.
- **Contract:** confirmed CTR-1 CAP-9; confirmed CTR-1 CAP-4; confirmed CTR-1 CON-19; confirmed CTR-1 GOL-1; shaped CTR-1 CAP-12
- **Lesson:** Three levels above letters form from cells when the boundaries are right; the boundaries are now the bottleneck.

### INC-3 · Incident: Audit at the owner's request: were C80, C81 and the cells engine clean against the contracts?

- **Heat:** Results written up before being read against every clause.
- **Experiments:** [C80](../../experiments/sketches/C80-reading-letters/), [C81](../../experiments/sketches/C81-levels-from-letters/)
- **Closed by SOL-16 · Solution:** Not clean. C81: recognition and parts done by the experiment scanning every segment (bookkeeping); the boundary rule and letting go written outside the engine; every run stored on first sight (no energy rule); sentences grouped by true sentence number and bound only when cut exactly against the truth, so the sentence result with the region's own boundaries cannot be claimed. Engine: no energy rule at all, a use count per cell, one global inhibition level, chosen C and K. C80: boundaries measured by our code, not found by the region. Findings and READMEs corrected.
- **APT-5 · Anti-pattern:** Writing up a result before reading it against the contracts: violations slip into the claims.
- **Contract:** confirmed CTR-2 CON-7; confirmed CTR-2 CON-2; challenged CTR-1 CON-1; challenged CTR-1 CON-19
- **Lesson:** Read every experiment against both contracts before writing what it shows.

### INC-4 · Incident: Audit of the reference models against the contracts, at the owner's request: are they clean?

- **Heat:** Experiments had been allowed shortcuts; the risk was that the models carried them into any rebuild.
- **Closed by SOL-17 · Solution:** Not fully. Fixed: RM-6 now gives the cell form, with the core's placement version labelled bookkeeping; RM-5 gives a local test for rivals and refuses their ties, and RM-4 uses it; RM-7 reads parts from firing segments instead of taking them as given, and marks when to bind as open; RM-1 and RM-2 read fewest segments from structure, not a counter; RM-9 names the naming cost as bookkeeping. Left open and stated: the energy rule at the level of cells (the largest gap: growth is unconditional), global inhibition, and boundaries, letting go, recognition and region wiring (not in any model). A standing rule: gaps are left visible, never filled with lists, scans, hand-set numbers or the truth.
- **PAT-12 · Pattern:** A model names its gaps; a rebuild leaves them visible rather than filling them.
- **Contract:** changed CTR-2 CAP-7; challenged CTR-1 CON-1; confirmed CTR-1 CON-7; confirmed CTR-1 CON-19; confirmed CTR-2 CON-8
- **Lesson:** The models are only as clean as what they admit they lack.

## 7 · The core rebuilt from cells

### PRO-6 · Promotion: The core rebuilt from scratch from the reference models, at the owner's instruction: a volume (the owner's word for a region) of columns, cells and segments, in plain object-oriented JavaScript with no dependencies, and a viewer to watch it run (src/engine, src/test, src/view).

- **Heat:** The old core worked by bookkeeping and carried patches and crutches; the owner removed it so the core could be built clean.
- **Given by hand:** The inputs and their order: sequences typed by the owner (ABCD DGJM MNOP, the Z, the house and shed, a square of four quarters). Four cells per column (fixed architecture).
- **Closed by SOL-18 · Solution:** Built from RM-1 to RM-8 with no list of assemblies, work only through the segments active cells feed, no tuned numbers and no round limits. Every gap the models name is left visible and declared in src/README.md. Its tests stand in for the old core's, which were removed with it: the step into the core was the owner's instruction, not a distillation measured against the old baseline. The reference models were brought up to date from it.
- **PAT-13 · Pattern:** Build the core from the models, run it in a viewer, and let what it does correct the models.
- **Contract:** confirmed CTR-1 CON-19; confirmed CTR-1 CON-18; confirmed CTR-2 CON-8; changed CTR-2 CAP-7; confirmed CTR-2 CAP-2; challenged CTR-2 CON-1
- **Lesson:** The models were enough to build a clean core from, and building it showed where they were wrong.

### PRB-14 · Problem: An assembly of two cells could never fire: each cell's segment holds one link, under the bar of two. So a whole made of pairs was stored again as a copy on fresh cells (ABCD after AB and CD), and pairs never recalled.

- **Heat:** Copies of what was already known; pairs dead on arrival.
- **Closed by SOL-19 · Solution:** A segment that completes the present counts its own cell when that cell is active (RM-2's "+1 if the cell itself is active", read into firing as well as support): the bar of two is two of a memory's cells active, the cell included. A pair is recognised when both are seen and never completed from one; ABCD after AB and CD is tied from them.
- **Contract:** confirmed CTR-1 CAP-6; confirmed CTR-1 OPZ-3
- **Lesson:** The bar of two counts the memory's members, and the cell is one of them.

### HYP-30 · Hypothesis: The cut (RM-8) works in the core, by cells, with wholes that share a part competing by the share of themselves that is active (RM-5).

- **Heat:** Decomposition had been shown only in C78's own code.
- **Given by hand:** As PRO-6.
- **Closed by OUT-40 · Outcome (worked):** ABCD, then ABEF: ABCD's four segments removed, AB and CD tied on the same cells, ABCD tied again from them, ABEF from AB with E and F; both recognised afterwards with nothing more grown or cut. ABCD then brings back nothing more, ABEF nothing more, ABC only D, AB alone both (the tie held). Recall from part of a memory alone is not a cut: the input must have a remainder of its own.
- **CLM-29 · Claim:** Decomposition and the abstraction it leaves (AB shared by two wholes, on the same cells) work in the core, as in C78.
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CON-7; challenged CTR-1 CON-1
- **Lesson:** The cut by cells holds in the core; whether it pays is still unasked (RM-9).

### PRB-15 · Problem: Junctions were refused: where two memories meet in one column (D0 for ABCD and D1 for DGJM, in the Z), both cells are fully supported, tie, and neither wins; so the Z was composed without its corners and a part seen alone lost them.

- **Heat:** RM-5 named it open: rivals that can both be right are not a tie.
- **Closed by SOL-20 · Solution:** In a lit column, a cell whose memory is wholly seen (every member active, every link in a lit column) wins, and several such all win. In recall, two cells in one column are rivals only when woken by the same evidence. A true tie, a cue fitting two memories from the same evidence, is still refused. Every part of the Z brings back the whole Z, junctions included.
- **Contract:** confirmed CTR-1 CON-7
- **Lesson:** A tie is two explanations of the same evidence; two memories each wholly there are not a tie.

### INC-5 · Incident: Labels on segments (seq, part, bind), carried over from C81: the owner named them a patch. The cortex keeps no such marks; what a synapse does follows from what it connects.

- **Heat:** The engine read a word on each segment to decide what to do with it.
- **Closed by SOL-21 · Solution:** seq became wiring: each cell's output arrives also a moment later (its "was"), and a segment wired to that predicts, one wired to cells completes; every result unchanged. bind was first removed with the old rival test kept, which broke recall (a twelve-cell assembly came back whole from half of itself in 0 of 200 seeds against 200, and no part brought back the Z), and was put back while a cause was found: the test of "one memory" needed every member to link every other. It was then replaced by a rule read from topology: memories compete only for evidence that is a whole of its own (the pair AB, against A0 B0 as a sample of ABCD). 200 of 200, the Z whole, the house and shed as before.
- **APT-6 · Anti-pattern:** Removing a patch without resolving the misfit it covered: the misfit comes straight back.
- **PAT-14 · Pattern:** What a segment does is read from what it is connected to; a distinction the machine needs is found in its topology, or the machine does not need it.
- **Contract:** confirmed CTR-2 CON-3; confirmed CTR-1 CON-19; confirmed CTR-1 PRN-1
- **Lesson:** A label stood in for a distinction the topology already held: which evidence is a whole of its own.

### HYP-31 · Hypothesis: There is one kind of thing, the assembly, from a pair to a whole of wholes, made by one rule: when a moment's winners are not one memory, tie a handle from each part (the owner's).

- **Heat:** Assemblies and compositions were grown by two rules (store every cell; bind two per part), and two cells drawn from a part made of parts could fall one in each piece and wake neither.
- **Given by hand:** As PRO-6.
- **Closed by OUT-41 · Outcome (worked):** One rule: a part of one cell gives that cell (so new cells are all taken), a larger part gives two cells one of its segments ties (a handle), and the handles are linked 2⌈ln n⌉ per cell. On a square of four quarters, two halves and the whole, each level costs 12 links (against 120 to wire 16 cells), and any quarter brings back the whole in 200 of 200 seeds (before handles, in one run, 6 of 12 cells). All earlier results kept.
- **CLM-30 · Claim:** Assemblies all the way up: a whole is held on its parts' cells, each level one more segment on a few of them, costing what its parts number, not what they hold.
- **DEC-8 · Decision:** Links per cell of a tie: 2⌈ln n⌉, the connectivity threshold of a random graph doubled for the bar of two (the owner's choice from a comparison of three rules).
- **Contract:** confirmed CTR-1 OPZ-3; confirmed CTR-1 CAP-4; confirmed CTR-1 DEF-14; confirmed CTR-1 OPZ-5; confirmed CTR-1 CAP-3
- **Lesson:** Composition is not a second mechanism: it is the assembly rule applied to parts that already exist.

### HYP-32 · Hypothesis: A bond can be undone as cheaply as it is tied, by heat: when a joint brings back what the input has replaced ("x" seen with "5" brings back "3"), it loosens by one segment per cell (from the owner's conversation on "the", variables and heat).

- **Heat:** Every tie in the core is kept, so "x" alone brings back every value it ever held.
- **Experiments:** [C82](../../experiments/sketches/C82-rebinding/)
- **Given by hand:** The inputs and their order; a blank before every input (no transitions); which columns are a variable and which a value.
- **Closed by OUT-42 · Outcome (partly):** Over 1,000 rebindings, "x" alone brings back exactly its current value 100% of the time (core 0%, about 10 values per probe), with structure flat (44 completing segments throughout, 12 links per rebinding). But the rule is symmetric: binding "y" to the value "x" holds breaks "x"'s bond (91% exact when values are shared; every failure from that). And a whole built once from known parts ("ABCD" from "AB" and "CD") is forgotten when "ABEF" arrives. All 16 core tests still pass, none checking that case.
- **CLM-31 · Claim:** Unbinding can be driven by the moment's own misfit (a joint bringing back what the input has replaced), with no heat signal set by hand.
- **TRD-5 · Trade-off:** Loosening a joint by heat frees a variable, but forgets as easily a whole built once from parts.
- **Contract:** shaped CTR-1 CAP-4; challenged CTR-1 CON-1; confirmed CTR-1 OPZ-3; confirmed CTR-2 CON-7
- **Lesson:** Unbinding is cheap and real; telling a fast bond from a lasting one is not in the structure yet.

### QST-15 · Question: A variable holds one value; a value can belong to many variables. What in the structure says which side of a bond is which, so that binding "y" to "1" does not undo "x = 1"?

- **Heat:** C82's loosening is symmetric and loses 9-10% when values are shared.
- **Experiments:** [C82](../../experiments/sketches/C82-rebinding/)
- **Still open.**
- **Contract:** shaped CTR-1 CAP-4; shaped CTR-1 CON-16
- **Lesson:** Binding is not symmetric, and the machine has to find out which side holds one.

### HYP-33 · Hypothesis: Hardness without strengths: a whole wholly seen again is tied again from its parts, so a bond seen many times is backed by more segments than loosening takes at once (the owner's annealing picture).

- **Heat:** With loosening alone (C82), a whole seen many times is as fragile as a variable bound once.
- **Experiments:** [C83](../../experiments/sketches/C83-hardening/)
- **Given by hand:** The inputs, their order and the counts; a blank before every input; a whole's parts read from each cell's first completing segment (declared).
- **Closed by OUT-43 · Outcome (partly):** Seen once, a bond breaks at the first clash; seen three or more times it survives (100%); seen twice, 3 of 5 seeds. "ABCD" seen twice or more survives "ABEF" ("ABC" brings back "D" 100%, against 0% with loosening alone). But a bond is heated once, not worn down: after the first clash the new whole wins by share and the old one is never brought back or heated again, so both values are kept for good, and no race between them happens. Every repetition adds about four segments, without limit. 15 of 16 core tests (test 9 forbids growth on a repeat).
- **CLM-32 · Claim:** Repetition can protect a bond structurally, with no strength on any segment.
- **TRD-6 · Trade-off:** Hardening by re-tying costs segments on every repetition, needed or not: unconditional growth again (RM-9).
- **APT-7 · Anti-pattern:** Expecting heat to wear a bond down clash by clash: competition by share stops a beaten memory from being heated at all.
- **Contract:** confirmed CTR-1 CON-9; shaped CTR-1 CAP-11; challenged CTR-1 CON-1; confirmed CTR-2 CON-7
- **Lesson:** Fast bonds and lasting ones can come from one mechanism, but only a memory that is brought back can be heated.

### HYP-34 · Hypothesis: First candidates for the energy rule at the level of cells, after heat was reduced to one idea (what is active and what is held disagree, in three shapes: unheld, unthere, twice): squeeze (a full column clears its least-backed cell), used (wholes seen again fill in links), fade (a claim not met loses a link), and a yardstick (a use count, breaking CON-9 on purpose).

- **Heat:** Every growth, cut and tie in the core is unconditional (RM-9, the largest gap); C82 and C83 each ended on it.
- **Experiments:** [C84](../../experiments/sketches/C84-energy-rules/)
- **Given by hand:** The mixed world (recurring objects, one-off noise, a variable), its proportions and order; a blank before every input.
- **Closed by OUT-44 · Outcome (not borne out):** No arm ever cleared a cell: a novel input is never stored as new, because any two of its columns wake an old memory and the cut and tie rebuild it from fragments, so unheld heat goes to zero and the volume never runs short. Structure grew about 40% in the core, all from cuts and ties. Unthere heat did not fall (about 25 cells brought back per moment; 50 with noise on the objects' columns, where half of any object brought back all 60 other columns in every arm but fade). Fade cut the chaining to 19 columns but frayed the objects and tripled growth through churn.
- **CLM-33 · Claim:** Heat is where what is active and what is held disagree: something there that nothing holds, something held that isn't there, something held twice. Every earlier use of the word is one of these.
- **CLM-34 · Claim:** In the core, growth comes from cutting and tying fragments, not from running out of cells; an energy rule must judge the cut and the tie.
- **APT-8 · Anti-pattern:** Reading zero unexplained input as understanding: it can mean everything is being explained as fragments of the past.
- **Contract:** challenged CTR-1 CON-1; shaped CTR-1 CON-14; confirmed CTR-1 CON-9; confirmed CTR-2 CON-7
- **Lesson:** The energy rule belongs at the cut and the tie: whether explaining something as pieces of the past is worth what it adds.

### PRB-16 · Problem: One-off inputs are kept as compositions of old fragments and chain memories together; nothing at the level of cells asks whether a cut or a tie pays.

- **Heat:** C84: unthere heat never falls, and with shared columns any object brings back everything.
- **Experiments:** [C84](../../experiments/sketches/C84-energy-rules/)
- **Still open.**
- **Contract:** challenged CTR-1 CON-1; challenged CTR-1 OPZ-3
- **Lesson:** Open: the bill restated in cells, at the cut and the tie.

### HYP-35 · Hypothesis: Bond on cooling (the owner's flow-and-heat premise): a memory explains an input only if it explains at least as many cells as it claims that aren't there (RM-9's prices of 1); one-offs stay loose and are cleared when cells run short; bonds freeze by returning.

- **Heat:** C84: one-offs are patched from fragments of the past, heat held in structure never falls, and with shared columns everything chains.
- **Experiments:** [C85](../../experiments/sketches/C85-bond-on-cooling/)
- **Given by hand:** As C84.
- **Closed by OUT-45 · Outcome (partly):** With one-offs on columns of their own: structure flat (about 520 segments against the core's 394 rising to 549), heat held in structure ("unthere") about 1 cell per moment against 26, objects exact 100%, "x" 100%, the one-offs' heat left unexplained (about 4 per moment). The bill without clearing grew structure 9-13 times the core's. With one-offs on the objects' columns: chaining gone (at most 0.6 stray columns against 60), but objects lost cells to the squeeze (exact 20-27%); freezing by return did not help, since an object that has lost a cell is never seen whole again. The bill forbids recall from a small cue (5 core tests fail).
- **CLM-35 · Claim:** Priced at the fit, a one-off's heat can pass through instead of being patched into structure, if loose structure can flow out again.
- **TRD-7 · Trade-off:** The bill at the fit stops patching and chaining, but forbids recall from a small cue.
- **TRD-8 · Trade-off:** One-offs that pass through still need cells; where they share the cells memories use, capacity becomes the fault.
- **Contract:** shaped CTR-1 CON-1; shaped CTR-1 CON-14; confirmed CTR-1 OPZ-3; confirmed CTR-2 CON-7
- **Lesson:** The premise works where heat has a way out: bonds kept on cooling, one-offs passing through.

### QST-16 · Question: When is completing a memory from a small part worth what it claims? In a stream the machine can't tell "not there" from "not seen yet"; the old core priced hidden parts at nothing by marking them known-unknown.

- **Heat:** C85: the bill at the fit stops a quarter of the square bringing back the whole.
- **Experiments:** [C85](../../experiments/sketches/C85-bond-on-cooling/)
- **Still open.**
- **Contract:** shaped CTR-1 CON-1
- **Lesson:** Open: known-unknown, in cells.

### PRO-7 · Promotion: Bringing C82-C85 into the core, at the owner's request: each change read against the reference models and both contracts first (D-02).

- **Heat:** The owner wants to experiment on active assemblies changing, on a core that carries what was learnt.
- **Experiments:** [C82](../../experiments/sketches/C82-rebinding/), [C83](../../experiments/sketches/C83-hardening/), [C84](../../experiments/sketches/C84-energy-rules/), [C85](../../experiments/sketches/C85-bond-on-cooling/)
- **Closed by SOL-22 · Solution:** The heat meter is in the core: each moment reports heat in three shapes (unheld, unthere, twice), reporting only, with a test of its own; 17 of 17. Kept out by the owner's decision: the bill at the fit (breaks CAP-3, five core tests; waits on QST-16) and loosening (forgets wholes built from parts without a clean way to harden them). Kept out as not distilled or not shown on their own: harden, squeeze, densify, fade.
- **DEC-9 · Decision:** The bill at the fit and loosening stay out of the core until recall from a small cue (QST-16) and hardening have clean answers (the owner's).
- **Contract:** confirmed CTR-2 CON-1; confirmed CTR-1 OPZ-4; confirmed CTR-1 CAP-3; shaped CTR-1 CAP-6
- **Lesson:** Read before promoting: the strongest result of the day pulled against a capability the core already had.

### HYP-36 · Hypothesis: Poles and arms (the owner's): slow, settled structure and fast, temporary bonds in two volumes of the same machinery, the fast one fed by the slow one's winners, resolve the conflict of C82 and C83.

- **Heat:** In one volume a quick bond and a lasting one look the same: loosening rebinds "x" and forgets "ABCD".
- **Experiments:** [C86](../../experiments/sketches/C86-poles-and-arms/)
- **Given by hand:** The inputs, teaching and order; a blank before every input; in one arm, the slow volume kept from learning by restoring it after each moment.
- **Closed by OUT-46 · Outcome (partly):** Each kind of knowledge survives in its own volume: "x" exact 100% in the fast one, "ABC" -> "D" 100% in the slow one, which no single volume managed (core 0% / 100%, loosen 100% / 53%). But read together, as one machine, they disagree: the slow volume, learning, brings back every value of "x" (0%), and the fast one adds "EF" to "ABC" after a recent rival (53%). The split looked perfect only when the experimenter chose which volume to read.
- **CLM-36 · Claim:** Fast and slow bonds in separate volumes keep both kinds of knowledge intact.
- **APT-9 · Anti-pattern:** Reading each question from the part that answers it well: the experimenter doing the machine's choosing.
- **Contract:** shaped CTR-1 CAP-11; shaped CTR-1 CAP-15; confirmed CTR-2 CON-2; confirmed CTR-2 CON-7
- **Lesson:** Splitting the bonds works; making the two volumes settle into one answer is the next step.

### QST-17 · Question: How do a slow volume and a fast one settle into one answer, and how does what settles in the fast one sink into the slow one, without the experimenter choosing?

- **Heat:** C86: read together, the two volumes disagree and do worse than either alone.
- **Experiments:** [C86](../../experiments/sketches/C86-poles-and-arms/)
- **Still open.**
- **Contract:** shaped CTR-1 CAP-15; shaped CTR-1 CAP-11
- **Lesson:** Open: disagreement between volumes as heat.

### HYP-37 · Hypothesis: Sinking by fit (the owner's sinking and rising): a link the fast volume has settled sinks into the slow volume when the slow structure already connects its two ends (connecting the dots); otherwise it evaporates.

- **Heat:** C86: nothing decided what passes from the fast volume to the slow one (QST-17).
- **Experiments:** [C87](../../experiments/sketches/C87-sinking-by-fit/)
- **Given by hand:** The world, teaching and stream; a blank before every input; the slow volume's learning gated from outside; the sinking test run by the experiment.
- **Closed by OUT-47 · Outcome (partly):** The slow volume's own settling separated connected links from unconnected ones in 20 of 20 tests, and gating on it kept "cat flies" out (a volume learning everything took it in). But settling spreads to everything connected: from "cat" the slow volume brought back seven things, and "cat mammal" and "fish mammal" were recalled without being learnt. With no near or far, "fish mammal" (false, connected) passed, and "bird walks" (true, unconnected) evaporated after seven failed tests.
- **CLM-37 · Claim:** A slow volume's own settling says whether a new link connects its dots.
- **CLM-38 · Claim:** Settling without a bar spreads to everything connected: every dot is already joined, so fit has no near or far.
- **TRD-9 · Trade-off:** Admitting only what already fits keeps slow memory coherent, but keeps out what is true and new.
- **Contract:** shaped CTR-1 CAP-11; shaped CTR-1 CAP-1; shaped CTR-1 CON-1; confirmed CTR-2 CON-7
- **Lesson:** Connecting the dots needs distance: heat lowering the bar, so near fits count more than far ones.

### HYP-38 · Hypothesis: Lowering the bar (primitive; the owner's aha): the deep lets its settling through one round at a time from each end of a new link; where the fronts meet, the dots connect, locally, and a better-supported link meets sooner or on more.

- **Heat:** C87: the deep lit everything connected from any cue, so fit had no near or far.
- **Experiments:** [C88](../../experiments/sketches/C88-lowering-the-bar/)
- **Given by hand:** The world and its teaching; a blank before every input; the two fronts settled separately and compared by the experiment.
- **Closed by OUT-48 · Outcome (partly):** Locality: at the meeting each end had lit about one thing in the deep, against eight when settling ran to the end. Connected links met in every seed, unconnected never. "Cat mammal" (three walking mammals behind it) met no later than "fish mammal" in 5 of 5 seeds (sooner in 3), but met on more in only 3 of 5: the size of the aha is not yet graded. The rounds count cells, not things, and the fast-spreading "mammal" front did most of the travelling.
- **CLM-39 · Claim:** Letting the deep's settling through one round at a time gives it locality: the dots connect in a small lit region.
- **Contract:** shaped CTR-1 CAP-1; confirmed CTR-1 CON-18; confirmed CTR-2 CON-7
- **Lesson:** The bar gives the aha a place; a primed deep may give it a size.

### HYP-39 · Hypothesis: Priming from the surface (the owner's): the poles that turn at the surface warm the deep beneath them, so a new piece meets warm, welcoming ground: warmth helps a deep cell wake alongside the new piece, never by itself, and once reached joins the front.

- **Heat:** C88: lowered from cold and evenly, the bar gave locality but no graded fit.
- **Experiments:** [C89](../../experiments/sketches/C89-priming/)
- **Given by hand:** The world, teaching and contexts; a blank before every input; the deep gated during the context; warmth lasting the whole context.
- **Closed by OUT-49 · Outcome (partly):** A matching context brought the meeting sooner where there was room ("fish mammal" after swimming, 3 of 5 seeds: the preregistered 4 of 5 fails) and, seen after the fact, bigger where there was not ("cat mammal" after walking met on 8.8 cells against 3.8). Mismatched and unrelated contexts changed nothing; unconnected links never met in any context. Three fixes after the development seed brought the code into line with the model: warmth never wakes anything alone, flows once reached, and is never the piece itself.
- **CLM-40 · Claim:** Priming is selective and invents nothing: warm ground welcomes a piece that fits, and can't make one fit.
- **PAT-15 · Pattern:** Write the rule as a model before the code, and when the code disagrees with the result, check it against the model first.
- **Contract:** shaped CTR-1 CAP-10; shaped CTR-1 CAP-1; confirmed CTR-1 CON-18; confirmed CTR-2 CON-7
- **Lesson:** Warm meets warm: where the deep is primed, a fitting piece lands sooner or takes hold more widely.

### HYP-40 · Hypothesis: Warm meets warm, confirmed: a context that warms the right patch of the deep makes a fitting piece take hold more widely when it lands (C89's after-the-fact observation, predicted first).

- **Heat:** C89 saw it only after the run.
- **Experiments:** [C90](../../experiments/sketches/C90-warm-meets-warm/)
- **Given by hand:** As C89; fresh seeds 201-210; a cow and a shark added to the world.
- **Closed by OUT-50 · Outcome (worked):** After a walking context "cat mammal" and "cow mammal" met on 9 cells (all of "walks") against about 4, in 10 of 10 seeds each; after swimming, "fish mammal" and "shark mammal" met bigger or sooner in 8 and 9 of 10. Contexts touching neither end changed nothing; unconnected links never met. One prediction failed on a mislabel: the walking context is about mammals, so it also helped the swimmers' "mammal" end (4 and 2 of 10).
- **CLM-41 · Claim:** The size of the aha depends on where the deep is warm: the first graded fit.
- **Contract:** confirmed CTR-1 CAP-10; shaped CTR-1 CAP-1; confirmed CTR-2 PRN-2; confirmed CTR-2 CON-7
- **Lesson:** A context warms one end or both; the deep counts which, even when the experimenter doesn't.

### HYP-41 · Hypothesis: Closing the loop (the owner's picture taken literally): talk turns the surface, the deep warms where it turns, and a new piece settled at the surface sinks only where its fronts meet on warm ground; on cold ground it stays up; fitting nowhere, it evaporates.

- **Heat:** The pieces (two volumes, sinking by fit, the bar, priming) had been tested apart.
- **Experiments:** [C91](../../experiments/sketches/C91-closing-the-loop/)
- **Given by hand:** The world, teaching, contexts and episodes; where an episode ends; a blank before every input; the deep gated; the meeting test run by the experiment.
- **Closed by OUT-51 · Outcome (worked):** Every seed alike: "cat mammal" and "cow mammal" sank after talk of walking and stayed up otherwise; "cat flies" and "bird walks" evaporated. False links taken in: 5 of 20 (warm), 10 of 20 (any meeting), 20 of 20 (learning all). But after talk of swimming the machine took in "fish mammal" (fits by a far route) every time: context decides belief, and the rule does not yet tell a snug fit from a loose one on warm ground. "Bird walks" (true, new) never got in.
- **CLM-42 · Claim:** Sinking only where the deep is warm runs as one cycle and keeps out most of what is false, and everything that fits nowhere.
- **TRD-10 · Trade-off:** Warmth lets the right talk bring in a plausible wrong idea: priming decides belief.
- **Contract:** shaped CTR-1 CAP-11; confirmed CTR-1 CAP-10; shaped CTR-1 CAP-15; confirmed CTR-2 CON-7
- **Lesson:** The loop closes; a snug fit must count for more than a loose one, and the new needs another way in.

## 8 · Buffers and annealing

### HYP-42 · Hypothesis: Price decides the cut: from an empty memory, a piece of text is kept only if it makes the whole description cheaper, and pieces can be built up from a stream of letters.

- **Heat:** Streaming text into AMP a letter at a time had hit a wall: nothing said where to cut.
- **Experiments:** [C106](../../experiments/sketches/C106-price-decides-the-cut/), [C107](../../experiments/sketches/C107-a-piece-feels-its-own-price/), [C108](../../experiments/sketches/C108-a-population-of-fixed-size/), [C109](../../experiments/sketches/C109-the-better-cut-wins/), [C110](../../experiments/sketches/C110-a-hot-start/), [C111](../../experiments/sketches/C111-dense-when-hot/), [C112](../../experiments/sketches/C112-rivals-compete-as-in-amp/), [C113](../../experiments/sketches/C113-real-books/)
- **Given by hand:** The texts and their order; buffer sizes; the price of naming a piece (a population of fixed size, C108). C106 and C107 judge price by bookkeeping over the whole buffer, declared as breaking cells first (CTR-1 CON-19).
- **Closed by OUT-52 · Outcome (partly):** Priced over a whole buffer, the cuts mostly make sense (`the`, `and`, `ing`), and no sentence is stored. A piece judging its own price needs to know how crowded memory is; a population of fixed size gives that, and its size barely matters (C108). But bad early cuts are never outcompeted (C109); building up from a stream has a barrier at the bottom and locks in the cut points of its first readings (C110); reading densely fills memory with near-copies (C111); AMP's pairwise competition cuts worse (C112). On four books greedy longest match is best: about two thirds of cuts at a word gap, but half its pieces start or end inside a word (C113).
- **CLM-43 · Claim:** Frequency can't choose where to cut: every shift of a frequent phrase pays equally. Only competition for the same letters can.
- **APT-10 · Anti-pattern:** Building up from the smallest pieces: a pair costs less than a use, so there is a barrier at the bottom, and the cuts made while crossing it stay for good.
- **Contract:** confirmed CTR-1 CON-1; shaped CTR-1 CON-4; challenged CTR-1 CON-19; shaped CTR-1 CAP-6
- **Lesson:** Price alone is a good judge of a whole buffer and a poor builder from a stream.

### HYP-43 · Hypothesis: Differentiation (the owner's buffer, taken whole): hold each buffer as it came and split it only by comparison with what is held (the shared run, what varies before and after it), as anneal does; nothing is built up from letters.

- **Heat:** C106-C113: bottom-up building locks in fragments.
- **Experiments:** [C114](../../experiments/sketches/C114-differentiation/), [C115](../../experiments/sketches/C115-rest/), [C116](../../experiments/sketches/C116-reading-by-support/), [C117](../../experiments/sketches/C117-no-full-stops/)
- **Given by hand:** Books from NLTK's Gutenberg collection; utterances cut at full stops and the like (C117 tests fixed and random cuts instead); the partner each buffer is compared with is chosen by the experiment.
- **Closed by OUT-53 · Outcome (partly):** Words come out with no spaces at all: *Alice* reads `[themarchhare][interrupted][inagreathurry]`. Scored strictly, about half the pieces have both edges at real word boundaries, against about 6% by chance (C117). Coverage is the weakness (30 to 59% of text read into pieces). Rest adds a few points of coverage and no cleanliness (C115). AMP's competition with support as ways in fixes slips and covers more, but lets short fragments in (C116). Full stops help but aren't what makes it work (C117).
- **CLM-44 · Claim:** Comparing whole buffers finds words without spaces, a lexicon or any cue for a boundary.
- **INC-6 · Incident:** C114 to C116 counted the starts and ends of utterances as clean word boundaries, inflating the clean share by about 20 points. Found in C117, which scores strictly; corrections noted in C114 to C116.
- **PAT-16 · Pattern:** To test whether a cue is a crutch, take it away and measure (C117: full stops).
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CON-3; confirmed CTR-2 CON-3; confirmed CTR-2 PRN-3
- **Lesson:** Start from the whole and differentiate: the cuts come from comparison, not from building up.

### HYP-44 · Hypothesis: Heat and energy in differentiation: only what reading leaves unexplained (runs of two or more loose letters) is compared and kept as raw experience, and a piece derived by a comparison is kept only if it lowers energy.

- **Heat:** C114-C117: coverage stayed low, and every comparison formed something.
- **Experiments:** [C118](../../experiments/sketches/C118-heat-and-energy/), [C119](../../experiments/sketches/C119-experience-is-not-read/), [C120](../../experiments/sketches/C120-prime-patterns/), [C121](../../experiments/sketches/C121-local-energy/)
- **Given by hand:** As C114; the price of a link (C120 and C121 compare two); in C121, a stretch of the King James Bible set inside *Buster Brown*.
- **Closed by OUT-54 · Outcome (worked):** Coverage nearly doubles (66 to 77%), cuts across the text reach 44 to 48% at word boundaries (chance about 25%), half as many pieces are held, and it cools: the unexplained share of each sentence falls from about 80% to about 25%. Keeping raw experience out of reading made things worse (C119). A rest phase that splits held patterns lowers energy only 2.5 to 3%, and what is prime depends on the link price (C120). Judging energy against a neighbourhood instead of all memory made both registers worse; with global energy the minority register learnt well, because heat keeps what is new (C121).
- **CLM-45 · Claim:** Heat and the energy rule together make learning cool: what is explained stops being worked on.
- **APT-11 · Anti-pattern:** Judging energy locally, by a loose neighbourhood: it only makes every link cheaper, and scraps come back (C121).
- **TRD-11 · Trade-off:** A cheaper link reads more of the text into pieces and makes them less clean (C120, C124).
- **DEC-10 · Decision:** Support and context stay out until this mechanism works in isolation (the owner's).
- **Contract:** confirmed CTR-1 CON-1; confirmed CTR-1 CAP-7; confirmed CTR-1 CAP-11; shaped CTR-1 CAP-5
- **Lesson:** Heat says where to work and energy says what to keep: both principles were needed.

### HYP-45 · Hypothesis: The engine's own structures (members, states, transitions, reuse, composition) can carry this learning, in a JavaScript copy of the engine free to change (the owner's).

- **Heat:** Everything since C106 ran on strings and bookkeeping outside the engine.
- **Experiments:** [C122](../../experiments/sketches/C122-the-engine-reads/), [C123](../../experiments/sketches/C123-the-engine-reads-a-buffer/), [C124](../../experiments/sketches/C124-rest-in-the-engine/)
- **Given by hand:** As C118; the copy's partner choice and energy check are the experiment's, passed to the engine's anneal. `readBuffer` is a calculation over the whole buffer, not gates opening on members.
- **Closed by OUT-55 · Outcome (worked):** The copy matches the Go engine scenario by scenario (1,113 lines). Reading with the engine's invoke, one letter a moment, fails on a learnt memory: crosstalk at 8 members per letter, and support (counted minus missing) favouring short transitions (C122). With the solution put into the copy (`readBuffer`: the whole buffer at once), the engine learns as the sketches did, within 3 points of C118 on both books (C123). Rest inside the engine adds almost nothing, because anneal already splits each hot stretch and its partner (C124).
- **INC-7 · Incident:** C122 tested the engine without the solution: reading stayed one letter a moment, though the owner had allowed invoke to change. Its poor results said nothing about the solution.
- **PAT-17 · Pattern:** A faithful copy for experiments: checked against the real engine on the same scenarios, every departure listed at its top.
- **Contract:** confirmed CTR-2 CAP-1; confirmed CTR-2 PRN-2; challenged CTR-1 CON-19; confirmed CTR-2 CON-8
- **Lesson:** Put the solution into the engine before judging the engine.

### PRB-17 · Problem: Invoke reads a learnt memory badly: members shared by hundreds of assemblies at 8 per letter, and support favouring short transitions.

- **Heat:** C122: reading breaks into two- and three-letter fragments at chance, worse as memory grows.
- **Experiments:** [C122](../../experiments/sketches/C122-the-engine-reads/)
- **Still open.**
- **Contract:** challenged CTR-1 CAP-3; challenged CTR-1 OPZ-5
- **Lesson:** Open: how support is counted for transitions, and what to do about crosstalk.

### PRB-18 · Problem: A learnt "the" was dearer to read as itself than as its letters: every use of a held piece cost the same flat price (about 4 letters), whatever the piece.

- **Heat:** The owner: an established piece must be cheaper to point to than to be surprised by.
- **Experiments:** [C125](../../experiments/sketches/C125-familiar-is-cheap/)
- **Given by hand:** As C123.
- **Closed by SOL-23 · Solution:** Cost as surprise: using a letter or piece costs how surprising it is, from uses counted in the structure, so the familiar is cheap. "The" is read inside a piece 98 to 99% of the time and costs about 1 letter; heat on unseen text falls from about 27% to about 15%; words read whole rise to 37 to 44%.
- **INC-8 · Incident:** From C106 to C124 every piece cost the same to use, so familiar short pieces cost more than spelling out and could never be kept. Spotted by the owner; a caution is added to each of those findings.
- **TRD-12 · Trade-off:** With familiar pieces cheap, pieces get shorter and more reusable (`hat` + `ter`), and the strict clean share falls to 35 to 37%.
- **Contract:** confirmed CTR-1 CON-2; confirmed CTR-1 CAP-6; confirmed CTR-1 DEF-1
- **Lesson:** The familiar must be the cheapest thing to reach for.

### INC-9 · Incident: Audit at the owner's request after C125: were other obvious problems lurking?

- **Heat:** The "the" problem had lain unseen through nineteen experiments.
- **Experiments:** [C126](../../experiments/sketches/C126-seen-again/), [C127](../../experiments/sketches/C127-spelled-pieces/)
- **Given by hand:** As C125.
- **Closed by SOL-24 · Solution:** Three fixes, each in a new experiment. A hot stretch whose letters are already held is counted as seen again, not stored again: repeats fall from thousands to single figures, memory to a third, and energy (memory plus the cost of unseen text) by 16 to 17% (C126). Only a state spelled by a chain is read as a piece: compositions and long words that lost repeated letters had become pieces spelling strings that never occurred, about 13% of the letters held, hardly ever read but counted in memory and by the energy rule; C126's reading results stand (C127). A stretch seen again is credited once, as the piece (C127).
- **APT-12 · Anti-pattern:** Treating every held state as a spelling: a composition recognises a whole from half of each part, and its letters never occurred.
- **CLM-46 · Claim:** On unseen text, 8 to 10% of letters stay loose, about half of all words are read whole, and 54 to 57% of cuts fall at word boundaries (chance about 25%), with no spaces and no lexicon.
- **INC-10 · Incident:** A script opened C123's findings for writing before failing and emptied it; the sketches were outside git, so it was restored from the conversation. Build the new content before opening a file.
- **Contract:** confirmed CTR-1 CON-6; confirmed CTR-1 OPZ-3; confirmed CTR-2 PRN-2
- **Lesson:** After a fix, look for its twins: a measure can be wrong in the same way in several places.

### PRB-19 · Problem: What is still given or missing in the buffer learning: memory has no limit, a single loose letter never counts as heat, and the anneal partner is chosen by the experiment (one partner, by shared three-letter runs).

- **Heat:** The audit after C127.
- **Experiments:** [C127](../../experiments/sketches/C127-spelled-pieces/)
- **Still open.**
- **Contract:** challenged CTR-1 CON-14; challenged CTR-2 OPZ-1
- **Lesson:** Open: forgetting, the smallest heat, and choosing a partner without the experimenter.

### PRO-8 · Promotion: Putting the learning of C106-C127 onto the Go engine: a hook in anneal (asking an outside check before forming anything new) and the learning as a layer beside the engine, declared as bookkeeping.

- **Heat:** The learning ran only in a JavaScript copy of the engine.
- **Experiments:** [C127](../../experiments/sketches/C127-spelled-pieces/)
- **Given by hand:** 64 members per letter, because the engine refuses to wrap a population.
- **Closed by OUT-56 · Outcome (not borne out):** The port reproduced C127's figures exactly on both books, with every engine test and transcript unchanged. It was withdrawn, hook and layer, by the owner's decision: nothing goes into the engine, not even a hook for it, until the bookkeeping, crutches and puppeteering are removed (D-03).
- **DEC-11 · Decision:** Distil first: nothing enters the engine before the bookkeeping, the crutches and what is given by hand have gone (the owner's).
- **INC-11 · Incident:** The port found that the JavaScript engine copy (C122-C127) let a word need more members of a letter than its population has, wrapping round; the Go engine refuses. The check scenarios never needed it. Noted in each copy.
- **APT-13 · Anti-pattern:** A declared layer beside the engine: declaring bookkeeping doesn't make it the engine's, and a hook for it is already in the engine.
- **Contract:** confirmed CTR-2 CON-1; confirmed CTR-2 CON-8
- **Lesson:** Distil before promoting, even when a port works.

### HYP-46 · Hypothesis: Distilling reading (D-03): the engine finds the pieces through its own bonds as the letters arrive, and chooses between overlapping pieces by its own competition, with no index, search or calculation over the buffer.

- **Heat:** Reading was a calculation over an index of every piece held (V1, V2), the reason the Go port was withdrawn.
- **Experiments:** [C128](../../experiments/sketches/C128-no-search-limits/), [C129](../../experiments/sketches/C129-reading-by-bonds/), [C130](../../experiments/sketches/C130-support-carried/)
- **Given by hand:** C128 first removed two limits on the search (the top 40 partners, a depth of 30): energy moved 0.2%. Every member of the arriving letter is available (expected input doesn't switch others off) and nothing is decided until the buffer has arrived, as the owner allowed invoke to change.
- **Closed by OUT-57 · Outcome (worked):** Each chain keeps its own evidence that its steps came in order (C129): it finds exactly the pieces the index found, in the same places. Choosing by the engine's competition once over the sentence cost up to 5%. With the rule unchanged (most support wins, ties held) but support as the saving in the currency, carried from the winner each way continues, and competition as each letter arrives, every figure equals the computed cheapest description (C130).
- **CLM-47 · Claim:** The index was never needed: a chain counting its own steps finds every piece that fits, with no crosstalk.
- **CLM-48 · Claim:** Local competition reaches the cheapest whole description once support is what a way saves, carried forward: the gap in C112, C116 and C129 was what support measured, not competition.
- **Contract:** confirmed CTR-1 CON-19; confirmed CTR-1 CON-18; confirmed CTR-1 CON-9; confirmed CTR-1 CAP-12; confirmed CTR-1 CON-2; shaped CTR-1 CAP-6
- **Lesson:** Reading distils: bonds find, competition chooses, support is the saving.

### PRB-20 · Problem: A floor of three letters on anneal partners, hidden in the three-letter index since C118: taking the partner from reading without it, the learning collapsed (Alice words whole 51% to 24%, "the" read whole 2%).

- **Heat:** C131, taking the anneal partner from what reading brought up (V5).
- **Experiments:** [C131](../../experiments/sketches/C131-partner-from-reading/), [C132](../../experiments/sketches/C132-uses-from-reading/)
- **Closed by SOL-25 · Solution:** A use is counted only when a piece is read, when it explains the input; anneal forming or reusing a piece no longer counts (C132). Anneal on common pairs had made "th" so cheap that "the" was never read. Without any floor the result is within 1% of before; the partner is the held chain that ran furthest along the stretch as it was read.
- **INC-12 · Incident:** Every result from C118 to C130 rested on a floor of three letters nobody chose, built into an index meant only for speed. Found only when the index was removed.
- **APT-14 · Anti-pattern:** Counting anneal's reuse of a piece as a use of it (C125-C131): structure-building inflates the familiarity of what anneal touches most.
- **CLM-49 · Claim:** Energy measured as memory plus the cost of the unseen tenth can prefer learning less; the contract's energy is memory plus explaining everything received, and it ranks as reading does.
- **PAT-18 · Pattern:** Judge on the whole: memory plus describing the whole book, each unit costed by how often it occurs in that description (a neutral yardstick, C133), read beside the reading measures.
- **Contract:** confirmed CTR-2 CON-3; confirmed CTR-1 CON-2; confirmed CTR-1 DEF-1
- **Lesson:** Removing a crutch can reveal another hidden inside it.

### HYP-47 · Hypothesis: Prices and the energy rule from evidence each thing keeps and what is in front of the machine, not from tables or indexes over memory (D-03 V3, V4).

- **Heat:** Cost as surprise read a central table of uses, a total and a count of kinds; the energy rule counted containing patterns through an index over memory.
- **Experiments:** [C133](../../experiments/sketches/C133-prices-on-assemblies/), [C134](../../experiments/sketches/C134-count-from-what-is-active/)
- **Closed by OUT-58 · Outcome (worked):** Each piece counts its uses on its own state, each letter on its own population, and the whole is the engine's own clock (moments lived): within 0.5% on the neutral yardstick (C133). The energy rule counts only the two wholes compared and the held chains this reading saw over those letters: slightly better, -0.7% and -0.2% (C134).
- **CLM-50 · Claim:** What the learning needs to know at a moment is in front of it: the comparison and what reading just brought up. Nothing needs searching.
- **Contract:** confirmed CTR-1 CON-9; confirmed CTR-1 CON-19; confirmed CTR-2 CON-8
- **Lesson:** Evidence kept locally, judged where it is.

### HYP-48 · Hypothesis: Encoders (the owner's framing): many encoders bring signals of every kind into the engine, each declaring the populations it feeds and cutting its signal into buffers, chosen for the use. Cutting text at full stops is the encoder's choice at the boundary (D-03 V9, V10).

- **Heat:** Sentences cut at full stops and text reduced to lowercase letters were listed as given by hand.
- **Experiments:** [C135](../../experiments/sketches/C135-encoders/)
- **Given by hand:** Three text encoders: sentences, paragraphs, windows of 60 letters cut wherever they fall.
- **Closed by OUT-59 · Outcome (worked):** The learning doesn't depend on the encoder: sentences and paragraphs within 1% of each other on the neutral yardstick; windows cutting through words cost 5% more. Sentences are the default for language.
- **DEC-12 · Decision:** Encoders are the bridge from the outside world into the engine; there will be many, for many signals and uses (the owner's).
- **PAT-19 · Pattern:** An encoder may shape the signal into buffers but never hands over the structure the engine is to discover: text is never cut at spaces.
- **Contract:** shaped CTR-2 CON-2; confirmed CTR-1 CON-3
- **Lesson:** The boundary is architecture, declared; the learning takes whatever it is given.

### PRB-21 · Problem: Every hot stretch held as one assembly: the engine refuses one needing more members of a letter than its population has, and the copy wrapped round (D-03 V11).

- **Heat:** Found by the Go port (INC-11); C135's paragraphs made it common.
- **Experiments:** [C136](../../experiments/sketches/C136-holding-what-fits/)
- **Closed by SOL-26 · Solution:** The copy refuses as the engine does; a stretch too long is held as consecutive parts, each the longest the populations can hold, so the cut falls where the engine's own limit falls. 4 to 9 stretches a book; energy +0.3% to +1.1%. Provisional (decision 011).
- **DEC-13 · Decision:** How individuals become members is still being worked out; holding what fits follows the engine's rule as it stands, and changes with it (the owner's caution).
- **Contract:** shaped CTR-1 CON-14; confirmed CTR-2 CON-4
- **Lesson:** Follow the engine's limit rather than work round it.

### PRB-22 · Problem: What stands between the distilled learning and the engine: the owner's decision on support (the saving in the currency, carried, instead of counted minus missing); forgetting (memory has no limit); and the engine's own reuse check in anneal, which looks through every assembly.

- **Heat:** D-03 after C136.
- **Experiments:** [C136](../../experiments/sketches/C136-holding-what-fits/)
- **Still open.**
- **Contract:** challenged CTR-1 CON-14; challenged CTR-2 CON-8
- **Lesson:** Open: three things, then the engine.

## 9 · Learned computation: frames, procedures and learning from experience

### THY-8 · Theory: Learned computation on associative memory (the owner's goal): frames, variables, procedures and state machines reading and writing a space, learned from experience with the memory's own dynamics (completion, competition, binding, the cooling of heat), with no controller and no code doing its thinking; arithmetic as the running example; a ladder from worked examples with all the working shown, to some, to answers only.

- **Heat:** The engine could complete, compete and bind, but nothing in it computed: it couldn't carry out a procedure, let alone learn one.
- **Experiments:** [C137](../../experiments/sketches/C137-a-filler-carried/), [C138](../../experiments/sketches/C138-the-trained-filler/), [C139](../../experiments/sketches/C139-attention-learnt-by-heat/), [C140](../../experiments/sketches/C140-places-not-values/), [C141](../../experiments/sketches/C141-a-gate-for-each-step/)
- **Given by hand:** Each sketch's frames, worlds and registers, written for the question.
- **Still open.**
- **CLM-51 · Claim:** A filler can be carried through a frame with no binding to it, if transitions are learned only on what changed (C137, C138); attention to registers can be learned from heat (C139); variables are places relative to a frame, not values (C140); each step of a walk is a gate keyed on where the walker was and the move (C141).
- **Contract:** shaped CTR-1 GOL-1; shaped CTR-1 CAP-10; confirmed CTR-1 CAP-12; shaped CTR-1 CAP-7
- **Lesson:** Open: the whole programme; the entries below are its steps.

### HYP-49 · Hypothesis: An algorithm can be learned from worked examples: column addition's per-column step (what to read, where to write the units and the carry, which way to move), stored and recalled from "+".

- **Heat:** C141 could walk; nothing yet computed a sum it had learned.
- **Experiments:** [C142](../../experiments/sketches/C142-column-addition/), [C143](../../experiments/sketches/C143-search-steered-by-heat/), [C144](../../experiments/sketches/C144-facts-in-memory/)
- **Given by hand:** The worked sums laid out in a grid (the encoder); the search over steps (exhaustive in C142, steered by heat in C143); the facts as a table until C144.
- **Closed by OUT-60 · Outcome (worked):** From six worked examples, 4,000 of 4,000 sums of 4 to 8 digits right at new positions (C142); a search steered by heat used 184 times fewer checks (C143); with every fact recalled from the engine by completion, results identical (C144).
- **INC-13 · Incident:** Completion can't judge a written digit: given a wrong one, the engine never rejects it (C144).
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 CAP-7; challenged CTR-1 CON-17
- **Lesson:** A procedure can be learned and stored; judging it was still outside the engine.

### HYP-50 · Hypothesis: The engine itself can judge what's written and choose among hypotheses: rivals from place, lanes for several at once, heat lowering the bar around a hot cell (rule B), and the structure that exists more times winning.

- **Heat:** INC-13; and the jam behind C139, C140, C143 and C147: once a wrong step is bound, binding the right one later never wins.
- **Experiments:** [C145](../../experiments/sketches/C145-rivals-from-place/), [C146](../../experiments/sketches/C146-several-at-once/), [C147](../../experiments/sketches/C147-rule-b/), [C148](../../experiments/sketches/C148-more-structure-wins/)
- **Given by hand:** Lanes as copies of the facts (the owner's picture of the deep expanding into copies at the surface); the order in which the bar is lowered.
- **Closed by OUT-61 · Outcome (worked):** Two members compete if never together but sharing company: the engine finds the facts' five places itself and keeps every right digit and drops every wrong one, 9,000 of 9,000 (C145); 2 to 8 hypotheses judged at once in lanes (C146); rule B learns where stopping at the first fit had let a coincidence in (C147); with the same cells for every binding and "more structure wins", a wrong step learned once is outgrown (C148).
- **PAT-20 · Pattern:** Rivals from place: what competes is learned from what has never been together, not declared.
- **CLM-52 · Claim:** Copies count: the same structure formed again is the same structure again, and the one that exists more times wins among equals at the same support.
- **Contract:** confirmed CTR-1 CON-9; confirmed CTR-1 CON-7; confirmed CTR-1 CAP-4; confirmed CTR-1 CON-13
- **Lesson:** Judging moved into the engine.

### PRO-9 · Promotion: Arithmetic performed by associative memory: in one engine run, read by completion, routed into a fact by gates, the fact completes, the digit and carry written as new associations, the focus moves, until nothing is left to read; then learned and bound by the same circuit.

- **Heat:** Until C149 the experiment's code still drove each step.
- **Experiments:** [C149](../../experiments/sketches/C149-the-engine-does-the-sum/), [C150](../../experiments/sketches/C150-learning-in-the-circuit/), [C151](../../experiments/sketches/C151-settled-and-bound/)
- **Given by hand:** Writing the numbers in at the start and reading the answer out at the end (C149); the worked examples written in full (C150, C151).
- **Closed by OUT-62 · Outcome (worked):** C149: the sum done entirely by the engine's dynamics. C150: the step learned by the circuit that runs it, every seed by the first or second example. C151: judging, choosing and binding in the circuit too (cooling as a cell switched on by an agreement gate, a misfit stopping a lane's clock, "Settled" as a gate, a fixed rule binding a settled lane's step).
- **CLM-53 · Claim:** Associative memory with a focus that can read, write and move can carry out a learned procedure on its own dynamics.
- **Contract:** confirmed CTR-1 GOL-1; confirmed CTR-1 CON-19; confirmed CTR-1 CAP-3
- **Lesson:** The engine does the sum, and learns to.

### QST-18 · Question: Can one circuit and one store hold several procedures: addition, subtraction with borrowing, multiplication by one digit?

- **Heat:** C151 knew one procedure.
- **Experiments:** [C152](../../experiments/sketches/C152-subtraction-on-the-same-circuit/), [C153](../../experiments/sketches/C153-one-step-reads-the-sign/), [C154](../../experiments/sketches/C154-the-sign-carried-along/), [C155](../../experiments/sketches/C155-times-one-digit/)
- **Given by hand:** The facts of each family; the signs' meanings as learned links (C153 on).
- **Closed by CLM-54 · Claim:** Yes, once the sign is read like a digit and its meaning is a learned link: one step learned for all three kinds from two examples (C153); the sign written once and carried along by the step's own write (C154); times one digit with a third fact family and the multiplier passed on (C155).
- **APT-15 · Anti-pattern:** Two procedures sharing four of their seven parts as separate steps: wherever they share, they interfere (C152).
- **Contract:** confirmed CTR-1 CAP-8; confirmed CTR-1 CON-3
- **Lesson:** Share the step, read the difference from the page.

### PRB-23 · Problem: Long multiplication doesn't fit one step: the first row multiplies by the wrong digit, a second row needs a different way of working, and choosing which way of working fits a page stalls.

- **Heat:** C156: C155's step gets the first row wrong from the second column; only coincidences settle.
- **Experiments:** [C156](../../experiments/sketches/C156-long-multiplication-a-taste/), [C157](../../experiments/sketches/C157-holding-a-value/), [C158](../../experiments/sketches/C158-only-the-parts-it-uses/), [C159](../../experiments/sketches/C159-context-picks-the-frame/), [C160](../../experiments/sketches/C160-keeping-what-episodes-share/), [C161](../../experiments/sketches/C161-more-sums-and-refining/), [C162](../../experiments/sketches/C162-abstraction-from-competition/), [C163](../../experiments/sketches/C163-the-second-row/), [C164](../../experiments/sketches/C164-the-memory-proposes/)
- **Given by hand:** The hold as an offered part (C157); the second-row frame by hand (C163); replay and search where the memory's offers failed (C164).
- **Closed by OUT-63 · Outcome (partly):** Holding a value fixed the first row (C157, C158: 100% once recalled lean). Binding frames with what was in view, and keeping what their episodes share, raised right recall from 7 to 24% to 69 to 91% (C159 to C161); a competition change where tied rivals agreeing on the next thing bring it on gave 44 to 63% storing nothing (C162). With a second-row frame by hand, whole two-row multiplications came out right for the first time (C163). The memory's own offers settled 31 of 48 examples, but search still ran and recall often gave nothing (C164).
- **INC-14 · Incident:** Shared attention across lanes leaked page digits into hold lanes (C159); fixed by keying the pick-up on its own moments, with notes added to C157 and C158.
- **APT-16 · Anti-pattern:** The store recalls the leaner of two overlapping frames whatever the page needs (C158).
- **Contract:** confirmed CTR-1 CAP-10; confirmed CTR-1 CAP-1; confirmed CTR-1 CON-7
- **Lesson:** One step isn't enough: procedures need several ways of working, and choosing among them needs context.

### HYP-51 · Hypothesis: Schema and spatial memory (the owner's, theory note): frames as super-assemblies across schema (kinds, facts, ways of working) and spatial memory (places and relations between them); procedures as super-assemblies of frames that bias completion and hand over on arrivals.

- **Heat:** PRB-23: no structure for one way of working to follow another.
- **Experiments:** [C165](../../experiments/sketches/C165-a-hand-over-on-an-arrival/), [C166](../../experiments/sketches/C166-an-arrival-from-competition/), [C167](../../experiments/sketches/C167-a-jump-and-letting-go/), [C168](../../experiments/sketches/C168-a-latch/), [C169](../../experiments/sketches/C169-two-rows-by-hand/), [C170](../../experiments/sketches/C170-the-whole-long-multiplication/)
- **Given by hand:** All by hand: the ways of working, the procedure, the hand-overs, the relations.
- **Closed by OUT-64 · Outcome (worked):** A hand-over on an arrival, with the arrival native to competition (C165, C166); a jump back to the start and letting go by competition (C167); the start held as a latch, so sums run on with nothing reset (C168); long multiplication's two rows (C169) and the whole of it, first row to final sum, from one cue, 200 of 200, quiet at the end (C170).
- **CLM-55 · Claim:** A whole multi-step procedure runs inside the memory from one cue, by hand-overs on arrivals, jumps, latches and letting go, with no controller.
- **Contract:** confirmed CTR-1 CAP-10; confirmed CTR-1 CAP-12; confirmed CTR-1 CON-19; confirmed CTR-2 DEF-4
- **Lesson:** The machinery for procedures works; every part of it was still written by hand.

### HYP-52 · Hypothesis: Learning by doing and checking: from worked examples, the memory learns the composition and the ways of working by doing the problem on a page showing only the question, with the worked answer as a target its own writing must agree with.

- **Heat:** C170 was all by hand.
- **Experiments:** [C171](../../experiments/sketches/C171-learning-the-hand-overs/), [C172](../../experiments/sketches/C172-learning-the-second-row/)
- **Given by hand:** The candidates proposed by the code (about 137,000 for the second row, with an outcome-equivalent filter and a reach limit, both checked); the working marked as the target (the encoder).
- **Closed by OUT-65 · Outcome (worked):** With the working readable on the page, two orders fitted, because a finished page doesn't show order; held as a target, exactly one composition settled, 200 of 200 (C171). The second row's whole way of working was found from a question-only page; after two examples, three equal versions were left (C172).
- **CLM-56 · Claim:** A worked example teaches only if its working is something to agree with, not something to read.
- **PAT-21 · Pattern:** Check that a filter only drops what would fail anyway, with a stratified sample, before trusting it (C172, after a first check measured the wrong thing).
- **Contract:** confirmed CTR-1 CON-8; challenged CTR-1 CON-17; confirmed CTR-2 PRN-3
- **Lesson:** Do, then check.

### HYP-53 · Hypothesis: One memory keeps what it finds and chooses by itself: kept on settling, recalled by competition with copies counting, tested without being rebuilt.

- **Heat:** The code chose the winner across examples and built a fresh circuit to test it.
- **Experiments:** [C173](../../experiments/sketches/C173-the-memory-keeps-what-it-finds/)
- **Given by hand:** The first example's search (C172's); reading offers from the competition; a declared tie-break in one arm.
- **Closed by OUT-66 · Outcome (partly):** Repetition removed the coincidences. Equals tied for ever with no tie-break (0 of 200); with "the first formed wins" the tie broke once and repetition kept it (200 of 200).
- **CLM-57 · Claim:** A tie among equals only needs breaking once; after that, repetition keeps the choice.
- **Contract:** confirmed CTR-1 CON-7; confirmed CTR-1 CON-13; confirmed CTR-1 CAP-11
- **Lesson:** Keeping and choosing belong to the memory; equals remain the open edge.

### THY-9 · Theory: Gradual learning (the owner's): no one learns long multiplication first; basics first, each skill built from the last, pieces brought up by association with the new situation and fitted piece by piece where the heat is, so that learning gets cheaper as more is known (theory note: learning from experience).

- **Heat:** Blind search for the second row needed 136,922 tries.
- **Experiments:** [C174](../../experiments/sketches/C174-heat-and-pieces/), [C175](../../experiments/sketches/C175-two-lessons/), [C176](../../experiments/sketches/C176-one-memory-two-lessons/), [C177](../../experiments/sketches/C177-the-second-row-from-what-it-knows/), [C178](../../experiments/sketches/C178-seeing-more-at-the-start/)
- **Given by hand:** The order of lessons (the usual school order, fixed in advance); the view at the start (the encoder); the adapting's proposing (the code's).
- **Closed by OUT-67 · Outcome (worked):** Heat first and pieces cut the recounted search ninefold (C174). Times one digit took 180 tries with adding's pieces carried over by code, 2 with the right one, against 1,112 (C175); in one memory, by association and one change, 12 (C176). The second row, from times one digit adapted toward the heat, 412 runs (C177); seeing more at the start, 258, and all four kinds of page chose their own way of working, 200 of 200 (C178).
- **CLM-58 · Claim:** A choice that doesn't matter in one lesson can matter in the next: only one of adding's six equal ways of working led to times one digit (C175).
- **PAT-22 · Pattern:** Keep only the way of working that did the work: something that drifts in and does nothing mustn't be linked to the success (C176).
- **CLM-59 · Claim:** Context is what lets learning accumulate: without it, what's learned can't be used when it's needed (C177: 0 of 200; C178: 200 of 200).
- **Contract:** confirmed CTR-1 CAP-8; confirmed CTR-1 OPZ-5; confirmed CTR-1 CAP-3; confirmed CTR-2 CON-2
- **Lesson:** Learning gets cheaper as more is known.

### HYP-54 · Hypothesis: The adapting can be heat's own: the three candidate energy rules (units flowing, heat lowering the bar, spreading from the gap) compared, then the winner as heat dynamics, then as energy on the substrate's cells. ("Substrate" is the owner's word for the structure of associative memory.)

- **Heat:** The adapting was the code's: proposing, ranking, keeping score.
- **Experiments:** [C179](../../experiments/sketches/C179-three-ways-to-adapt/), [C180](../../experiments/sketches/C180-heat-that-builds-up/), [C181](../../experiments/sketches/C181-heat-in-the-substrate/)
- **Given by hand:** All proposing still the code's in C179; in C180 the heat levels and tried marks; in C181 four knobs (the gains, the share kept, the bar).
- **Closed by OUT-68 · Outcome (partly):** Heat lowering the bar was cheapest and steady (226 runs, 200 of 200); spreading from the gap stuck, because pieces don't come right in the order the work is done; a random budget flowing worked in 3 of 5 seeds (C179). As heat that builds up on what's to blame, one try at a time, it learned the right second row, never fooled, but stuck where two parts had to move together (C180). As energy on the substrate with four simple rules, it churned and learned nothing (C181).
- **APT-17 · Anti-pattern:** Simple energy rules miss what the code's version held without saying so: one change at a time, heat independent of how many neighbours a part has, parts that do their job holding, pulling only what's to blame (C181).
- **INC-15 · Incident:** C180's hypothesis was written after the run: a lapse, disclosed.
- **Contract:** confirmed CTR-1 CAP-7; confirmed CTR-1 PRN-3; challenged CTR-1 CON-2; confirmed CTR-2 CON-7
- **Lesson:** Count progress wherever it shows; start near but keep widening.

### HYP-55 · Hypothesis: Convergence and the map (a calibration exchange with the owner, theory note): no strength, a part holds by convergence; one change at a time; worse, no change and better; no tracing back; every attempt forms structure, a goal-agnostic map; heat tilts the landscape; residue heat bound to its context and generalising by convergence through a sparse sample; no totals; a basin fills with heat and pushes you out.

- **Heat:** APT-17.
- **Experiments:** [C182](../../experiments/sketches/C182-convergence-and-the-map/), [C183](../../experiments/sketches/C183-residue-with-a-sparse-sample/), [C184](../../experiments/sketches/C184-nothing-undone/), [C185](../../experiments/sketches/C185-breadth-from-the-trouble/)
- **Given by hand:** The rule reading the structure (the code's); the sparse sample's size and randomness; the search's ordering.
- **Closed by OUT-69 · Outcome (partly):** No churn, one change at a time; but residue bound to the whole worked example barred the two changes the second row needed (C182). With residue bound to a sparse sample of its situation, 2 of 3 seeds (C183). Nothing undone drifted, 0 of 3 (C184). Anchored and widening breadth-first, 1 of 3: a coincidental step carried the anchor into the wrong basin (C185).
- **TRD-13 · Trade-off:** Objective search sticks in local optima; novelty search diverges; the best so far as a safe home (C183) and no way back (C184) are the two failures.
- **CLM-60 · Claim:** A pair of changes that only help together is the local-optimum problem; a total is averaging and hides a mixed effect.
- **Contract:** confirmed CTR-1 CON-9; confirmed CTR-1 CON-12; challenged CTR-1 CON-1; confirmed CTR-1 CAP-4
- **Lesson:** Structure over strength, over averaging, over totalling.

### HYP-56 · Hypothesis: Schema emerges from the overlap of spatial experiences (the owner's): hubs form where kept ways of working overlap, hubs of hubs in any direction, and search becomes completion through them.

- **Heat:** HYP-55's search over low-level pieces: pairs not found, local traps.
- **Experiments:** [C186](../../experiments/sketches/C186-hubs-from-overlap/)
- **Given by hand:** Comparing all pairs at the start of adapting (standing in for continuous background comparing); completion by the most widely shared relation.
- **Closed by OUT-70 · Outcome (worked):** Hubs of shared relations, used for completion, learned the second row in 3 of 3 seeds (287 to 355 runs, 200 of 200), against 1 of 3 with none; hubs of shared positions no better than none.
- **CLM-61 · Claim:** Abstraction that transfers is relational, not positional.
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CAP-3; confirmed CTR-1 CAP-8; confirmed CTR-1 PRN-1
- **Lesson:** Search becomes completion when the schema is relational.

### PRB-24 · Problem: How general the abstractions get: the final adding of long multiplication (adding laid out differently, reading rows far apart and writing far below) is not reached.

- **Heat:** The owner's stress test after C186.
- **Experiments:** [C187](../../experiments/sketches/C187-the-final-adding/)
- **Given by hand:** The final-adding page (the encoder: a "+" placed, the first row's signs left off).
- **Still open.**
- **CLM-62 · Claim:** Relational hubs carry a new lesson only as far as the relations it truly shares, at the grain they're held; exact offsets are too specific to bleed into a lesson laid out differently.
- **DEC-14 · Decision:** Continue in the AMP language, where learning is composed from primitives on cell sets (overlaps, subsets) within the constraints of associative memory, so that what the code was doing becomes either a primitive or visibly outside (the owner's).
- **Contract:** challenged CTR-1 CAP-1; confirmed CTR-2 DEF-5; shaped CTR-2 GOL-2
- **Lesson:** Open: fuzzier relations, continuous comparing, completion as the substrate's own dynamics, and the learning expressed in the language.

## 10 · The continuous ledger: boundaries by comparison

### HYP-57 · Hypothesis: A cue in the ledger: content-addressing lines up every place a cue occurs, and the fields around those places give structure from a ledger with no boundaries at all.

- **Heat:** Where do the boundaries for comparing come from, on a continuous ledger with no spaces or buffers?
- **Experiments:** [C188](../../experiments/sketches/C188-a-cue-in-the-ledger/), [C189](../../experiments/sketches/C189-what-the-structure-gives/)
- **Given by hand:** The toy grammar's ledger; the energy arm (added after C188's first runs, so not a tested prediction); the truth used only to score.
- **Closed by OUT-71 · Outcome (worked):** From "fish" alone, the frames it stands in brought up every other animal, and the recursion gave the verbs, the prepositions and the places as kinds, with no labels (C188). With heat as "what no piece covers" the recursion sprawled into fragments; reading by the cheapest description fixed it (52 pieces taking part, 4 fragments). From that structure: recall across kinds (41 of 41 episodes), each animal's habits (6 of 6), chains, expectation and completion (C189).
- **APT-18 · Anti-pattern:** Heat measured as "what no piece covers" falls because fragments cover letters: masking, and heat then picks fragments as the next cues and feeds itself (C188).
- **CLM-63 · Claim:** One cue and its fields give both kinds of structure: what stands instead of it (kinds) and what stands with it (context).
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CAP-3; confirmed CTR-1 CON-6; confirmed CTR-1 CAP-8
- **Lesson:** The cue is the catalyst: comparing every place it occurs gives the boundaries.

### QST-19 · Question: How does it go up a level: kinds of kinds, energy at every level, substitution for edges?

- **Heat:** C188's kinds were words; phrases and kinds of kinds didn't come by themselves.
- **Experiments:** [C190](../../experiments/sketches/C190-kinds-of-kinds/), [C191](../../experiments/sketches/C191-energy-at-every-level/), [C192](../../experiments/sketches/C192-substitution-and-energy/)
- **Given by hand:** Clean kinds by hand in the oracle arms (declared crutches); scoring by the grammar's word types.
- **Closed by OUT-72 · Outcome (partly):** Kinds of kinds came out only when the kinds underneath were clean: honest level-1 kinds were polluted and the pollution compounded (C190). Energy at every level, one function for both levels, cleaned level 1 into kinds of phrases (C191). Substitution with energy found the phrases one level up from clean kinds, but at the level of letters it admitted parts and fragments (C192).
- **CLM-64 · Claim:** Pollution compounds going up: a level is only as clean as the one beneath it.
- **APT-19 · Anti-pattern:** Substitution at the level of letters: inside words, parts stand where other parts stand ("hide", "rest" before an "s"), so edges fall inside words (C192).
- **Contract:** challenged CTR-1 CAP-9; confirmed CTR-1 CON-1; confirmed CTR-2 PRN-3
- **Lesson:** The recursion works on clean ground; getting clean ground is the problem.

### PRB-25 · Problem: On real books with no spaces, the level-one machinery is measured against checkpoint 13.

- **Heat:** The toy grammar was too kind; real text decides.
- **Experiments:** [C193](../../experiments/sketches/C193-level-one-on-the-books/), [C194](../../experiments/sketches/C194-weaving/), [C195](../../experiments/sketches/C195-strength-on-every-association/), [C196](../../experiments/sketches/C196-kinds-then-levels/)
- **Given by hand:** The books (Gutenberg); part-of-speech tags from a standard tagger, for scoring only.
- **Closed by OUT-73 · Outcome (partly):** One cue came near checkpoint 13 (Buster 38% of words whole, 51% of cuts at a word gap), and more cues did worse (C193). Weaving from neighbours: 28%, 49% (C194). A strength on every association, compared with chance, reached parity (Buster 45%, 59%; Alice 47%, 59%) (C195). Kinds were 80 to 89% pure, but level-2 edges were no better with them (C196).
- **APT-20 · Anti-pattern:** Held junk inflates the pricing: more cues brought more fragments, and each made the next reading worse (C193).
- **Contract:** challenged CTR-1 CON-9; confirmed CTR-1 CON-1; confirmed CTR-2 PRN-2
- **Lesson:** Parity with the old checkpoint is reachable; the counting that got there is what the owner objects to.

### QST-20 · Question: Images: can super-assemblies complete a picture from part of it, and how far up do they reach?

- **Heat:** Local completion only reaches neighbours; a picture is a whole.
- **Experiments:** [C197](../../experiments/sketches/C197-image-completion/), [C198](../../experiments/sketches/C198-trickle-down/), [C199](../../experiments/sketches/C199-random-super-assemblies/), [C200](../../experiments/sketches/C200-long-threads/), [C201](../../experiments/sketches/C201-core-cells/), [C202](../../experiments/sketches/C202-recursing-up/), [C203](../../experiments/sketches/C203-a-small-world/)
- **Given by hand:** The scenes and objects (black and white, by hand); the size of a core cell's patch; scoring on the hidden half.
- **Closed by OUT-74 · Outcome (worked):** Local completion alone drifts; position-free super-assemblies failed and place-holding ones worked, 95% (C197). One super-assembly per object and one for the scene trickled down, 94% (C198). Random super-assemblies flooded (C199). Long threads, 87% (C200). Core cells (a patch's centre standing for it) gave 98% on the hidden right half (C201); recursing to level 2, 99%, stopping at level 3 (C202). With 24 learnt scenes, 91% on 4 unseen ones (C203).
- **INC-16 · Incident:** An edge cell stamped its off-image mark onto real pixels (C202, C203); fixed, both re-run; C203 moved 1 to 3 points; the old output kept.
- **CLM-65 · Claim:** Completion at a distance needs wholes that hold their places; one level of core cells over core cells helps, the next adds nothing.
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 CAP-9; confirmed CTR-1 CAP-2
- **Lesson:** Wholes that hold place complete pictures; position-free wholes don't.

### HYP-58 · Hypothesis: The field grows to its edges: a cue lines up all its places and grows outward while they agree; an edge is where they split, each side going two ways, each held by two places; energy keeps what pays.

- **Heat:** Boundaries on a continuous ledger, from comparison rather than counting.
- **Experiments:** [C204](../../experiments/sketches/C204-the-field-grows-to-its-edges/), [C205](../../experiments/sketches/C205-the-next-level-up/)
- **Given by hand:** The arms (one-sided, return, both edges; with spaces); loose letters collapsed to a barrier for level 2 (C205).
- **Closed by OUT-75 · Outcome (partly):** With both edges, parity: Buster 44% of words whole, 59% of cuts at a gap; Alice 37%, 57%. With spaces kept, worse (39%, 54%; 33%, 52%): spaces were a crutch (C204). One level up, kinds 81 to 84% pure but few level-2 pieces (C205).
- **CLM-66 · Claim:** An edge is where the aligned places disagree, and that needs only two places on each side.
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 OPZ-1; confirmed CTR-1 CON-11
- **Lesson:** The cue, the comparison and the split give the edges.

### HYP-59 · Hypothesis: Assemblies settle themselves (the owner's): random assemblies melt against their best partner and bond where partners agree; their size sets the grain; phases from 2 to 7 members as a curriculum; each seed lined up across the whole page.

- **Heat:** Cues chosen one at a time were the code's; the owner wanted assembling, self-organising from random assemblies.
- **Experiments:** [C206](../../experiments/sketches/C206-assemblies-settle-themselves/), [C207](../../experiments/sketches/C207-wholes-split-into-parts/), [C208](../../experiments/sketches/C208-the-two-directions-meet/), [C209](../../experiments/sketches/C209-growing-in-phases/), [C210](../../experiments/sketches/C210-phases-with-energy/), [C211](../../experiments/sketches/C211-every-seed-sees-the-page/)
- **Given by hand:** The seed sizes and phase caps; the number of seeds a phase.
- **Closed by OUT-76 · Outcome (worked):** Large seeds settled onto phrases, small onto pieces (C206). Splitting wholes into parts shredded (C207); the two directions meeting, 30%, 45% (C208). Phases with derived assemblies, 18%, 34% (C209); with energy, 28%, 42% (C210). With each seed lined up across the whole page: Buster 48% of words whole and 58% of cuts at a gap; Alice 50%, 53% at a cap of 4, past checkpoint 13 (43%, 55%; 47%, 54%) on both books (C211).
- **CLM-67 · Claim:** Reach was the gap: the same seeds, phases and currency, with every place compared, went from 28% to 48%. The best grain is 4 to 6 letters, near the short-term memory span.
- **APT-21 · Anti-pattern:** Growing past 7 letters makes runs of words and words-whole falls (Alice 37% at 10).
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 OPZ-3; confirmed CTR-1 CON-1
- **Lesson:** Small first, compared everywhere, kept by the currency: the best level one so far.

### QST-21 · Question: The next level and heat in the rules: does the same process climb one level, and can heat steer it (by where seeds land, or by loosening what fits badly), with the energy rule made local?

- **Heat:** C211 stops at level one; heat had no job in the rules that ran.
- **Experiments:** [C212](../../experiments/sketches/C212-the-next-level-in-phases/), [C213](../../experiments/sketches/C213-heat-steers-the-seeds/), [C214](../../experiments/sketches/C214-heat-loosens/), [C215](../../experiments/sketches/C215-a-local-energy-rule/)
- **Given by hand:** The heat thresholds and the number of places loosened; the random-place control; tags for scoring only.
- **Closed by OUT-77 · Outcome (partly):** Level 2 in phases made phrase-shaped pieces ("said alice", "the queen"), but sparse: loose letters were a wall (C212). Heat steering seeds did nothing, at any strength; one run with no levels was as good or better and formed phrases ("in the green forest", "said the mock turtle"), then stalled (C213). Heat loosening the pieces around unexplained letters: Buster 51%, 63%, the best yet, beating loosening at random places by 6 points on both books (C214). A flat price for every piece flooded the page with fragments (C215).
- **CLM-68 · Claim:** Heat steers only if the hot place stays in the comparison; a seed's place is forgotten once its cue is lined up everywhere (C213, C214).
- **CLM-69 · Claim:** The energy rule's book-wide part is the same for every piece; what decides is how many places a piece fits, and that is load-bearing (C215, correcting the framing in C214).
- **INC-17 · Incident:** A display that split letters into words longest-first showed "them | arch | hare" for a piece held whole; corrected in C213's findings, and the display fixed in C215.
- **Contract:** confirmed CTR-1 CAP-7; shaped CTR-1 GOL-3; confirmed CTR-1 CON-6; challenged CTR-1 CON-9
- **Lesson:** Heat helps where it loosens at the place it is; making the keep decision local needs more than a flat price.

## 11 · Assembly dynamics from first principles

### HYP-60 · Hypothesis: Assembly dynamics (the owner's): completion, competition and heat from not settling come out of assemblies' own dynamics, and misfit and gap can be told apart.

- **Heat:** The owner: the experiments had drifted into bookkeeping; heat as a misfit that can't settle had never been tested.
- **Experiments:** [C216](../../experiments/sketches/C216-completion-competition-heat/)
- **Given by hand:** Assemblies, strengths, threshold and noise by hand; places laid out by hand; the page's letters held (accepted crutches for lab experiments).
- **Closed by OUT-78 · Outcome (worked):** Completion and competition work. A held misfit doesn't flicker; it freezes in strain: free cells called on by an assembly and refused by a written letter, sitting exactly where the clash is. Let go, it drops what doesn't fit and the heat goes. A gap is cost with no strain. Competition exists only when exclusion beats support. A little noise frees a stuck half-state; too much melts everything.
- **CLM-70 · Claim:** Heat from misfit is strain: completions an assembly calls for that held evidence refuses. It needs the evidence held; energy alone can't tell a misfit from a gap.
- **DEC-15 · Decision:** Start the experiments afresh from first principles (the owner's): small standalone code, one idea at a time, each proven before the next; hand-placed structure accepted in lab experiments.
- **Contract:** confirmed CTR-1 DEF-2; confirmed CTR-1 DEF-3; confirmed CTR-1 CON-6; confirmed CTR-1 CAP-3
- **Lesson:** Strain is the heat of misfit, and it shows where.

### QST-22 · Question: With one miscalibrated assembly, where does strain show, is the cause visible, and what does heat build if it adds structure where strain sits?

- **Heat:** The owner: find the cause of the strain, not patch the symptom; the cause may be somewhere else.
- **Experiments:** [C217](../../experiments/sketches/C217-strain-and-its-cause/)
- **Given by hand:** The sums, places and fault by hand; which places are in play given by the page; exclusion run at 3, 5 and 10; the release threshold.
- **Closed by OUT-79 · Outcome (partly):** Bonds between pairs couldn't add, so assemblies were rebuilt as wholes. A wrong sum strains the substrate on its own, clashing with other sums. On a chained page the strain sits downstream or on the fault, depending on how the contest breaks; with a mistake on the page it names the correction about half the time. Counting conflicts picked a correct sum; comparing pages singled out the fault. Heat that builds where strain sits made the patch ("4+1=6") or the repair ("2+3=5") about equally often (49% and 48% after the corrected re-run; first reported as 84% and 15%), and the patch damaged a correct sum ("4+1=?" answered 6 in 34% of probes); where strain sat on the fault it built the repair, which then tied with the fault.
- **CLM-71 · Claim:** An assembly must be a whole, with a cell of its own: bonds among shared cells can't hold "this and that together".
- **CLM-72 · Claim:** The cause is the assembly that is never quiet, even on its own; found by comparing situations, not by counting conflicts (seen from outside, not yet by the substrate).
- **APT-22 · Anti-pattern:** Building structure where strain shows makes patches that hide the symptom about as often as repairs, as the owner predicted, and a patch can get the right answer for the wrong reason.
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CON-13; confirmed CTR-1 CON-6; confirmed CTR-1 DEF-14
- **Lesson:** Strain locates trouble; the cause takes comparing.

### QST-23 · Question: An exploration: what happens once assemblies tire while on and recover while off?

- **Heat:** Everything so far settled once and stopped; the dynamics that move were untouched.
- **Experiments:** [C218](../../experiments/sketches/C218-assemblies-that-tire/)
- **Given by hand:** The tiring and recovery rates, noise and strengths, by hand.
- **Closed by OUT-80 · Outcome (worked):** One ingredient brought in time: held letters make an assembly blink; a tie becomes turn-taking (the loser, only just supported, rests); a cue let go fades, often handing over to its neighbour first; a shared letter lets the substrate wander. Without tiring, a held memory drifts between neighbours that share most of their cells.
- **CLM-73 · Claim:** Holding in mind is stable only for an assembly with no close neighbour; being only just supported behaves differently from being fully supported.
- **DEC-16 · Decision:** Explore breadth first (the owner's): novelty search across the fundamental dynamics before digging into any one; written carefully so that what's kept can be relied on.
- **Contract:** confirmed CTR-1 CAP-12; shaped CTR-1 CAP-10; challenged CTR-1 CON-9
- **Lesson:** Tiring turns settling into movement.

### QST-24 · Question: An exploration: where do assemblies come from? Starting with none, shown words once each, what forms, when does the substrate recognise rather than form, and when do overlapping experiences merge?

- **Heat:** In C216 to C218 every assembly was placed by hand.
- **Experiments:** [C219](../../experiments/sketches/C219-forming/)
- **Given by hand:** Letters, places, strengths, noise and a pool of 20 spare cells by hand; the forming step's timing; in the strain-gate arms, the decision not to bind when strained is the code reading the substrate's strain.
- **Closed by OUT-81 · Outcome (worked):** Plain Hebbian binding with two letters to recognise merged everything into one or two blurred assemblies, and recall invented words never shown (15%). With three letters to recognise, one assembly per word, but two letters couldn't recall (70% nothing). With strain gating binding (a strained assembly doesn't bind; a fresh cell is recruited), exactly one assembly per word in all 100 orders, none merged, and every recall a word actually shown: right on every cue that fits one word, a chance pick between the two right words on cues that fit two.
- **CLM-74 · Claim:** One showing is enough to form an assembly; repeats are recognised, not copied.
- **CLM-75 · Claim:** Strain tells the same from the similar: an experience that brings an assembly on and fits it is a repeat; one that brings it on but strains it is new. With plain binding, recognising from a part and keeping overlapping experiences apart can't both be had.
- **APT-23 · Anti-pattern:** Binding whatever is on together merges overlapping experiences, and the merged assembly recalls inventions: half of one experience joined to half of another.
- **Contract:** confirmed CTR-1 CAP-4; confirmed CTR-1 CAP-3; confirmed CTR-1 OPZ-1; confirmed CTR-1 DEF-3
- **Lesson:** What doesn't fit marks what is new.

### QST-25 · Question: An exploration of leading on (the owner's name, for now): is one assembly reliably giving way to a particular next one, and not back, an element, or a compound of others?

- **Heat:** Everything built so far is symmetric: overlap pulls both ways, so a handover could just as well go back.
- **Experiments:** [C220](../../experiments/sketches/C220-leading-on/)
- **Given by hand:** Assemblies, one-way links, strengths, tiring, recovery and the trace's fade, all by hand; two link variants added after the first run (disclosed).
- **Closed by OUT-82 · Outcome (partly):** A one-way link from one assembly's own cell to the next failed two ways: the whole chain lit at once, so the far end jumped the queue ("cat" → "pig", skipping "dog"), and the push vanished the moment the first let go, so the handover usually failed. Links into the next one's letters were no better. A push that lingers after the first lets go carried handovers across the gap ("cat" → "cot" 97% along the overlap) but the chain still lit at once. Along overlapping assemblies the link only had to choose the direction, and going back fell from 20% to 1%.
- **CLM-76 · Claim:** Leading on is a compound, not an element: it needs tiring (to let go), something that outlasts the first assembly (to cross the gap), and a link that passes on only once the next has actually happened (or the chain fires all at once). Overlap gives the last for free; a link between cells doesn't.
- **Contract:** confirmed CTR-1 CAP-12; shaped CTR-1 CAP-10; confirmed CTR-1 CON-19
- **Lesson:** Order needs a link that waits for something to really happen.

### QST-26 · Question: An exploration of context (the owner's name): one assembly changing what other assemblies are allowed to do without being part of them. A compound of completion, or an element?

- **Heat:** The substrate had no way for one assembly to push another off, or to change how much evidence another needs.
- **Experiments:** [C221](../../experiments/sketches/C221-context/)
- **Given by hand:** The context cells held on or off by the code; all strengths and thresholds by hand; the measure fixed after the first run to require an assembly's own cell to be on (disclosed).
- **Closed by OUT-83 · Outcome (worked):** A context acting as an extra member did nothing: both rival cells were already over threshold, and a cell calls at the same strength however much support it has. Pushing the rival off decided every tie and switched at once, but when the context disagreed with the page it refused to recognise what was written. Changing how much evidence an assembly needs decided every tie, yielded to the page when they disagreed (the clash showing as strain), shut down with no context, and was slow to follow a switch.
- **CLM-77 · Claim:** In an all-or-none substrate, support beyond the threshold is invisible: a context matters only if it changes whether a cell is on.
- **CLM-78 · Claim:** Context is not an element: it is one assembly applying competition (pushing another off: fast, but can override evidence) or bias (changing how much evidence another needs: yields to evidence, a disagreement becomes strain) to another. Corrected after the owner's challenge; first written as two new elements.
- **Contract:** confirmed CTR-1 CAP-10; confirmed CTR-1 CON-9; confirmed CTR-1 CON-6
- **Lesson:** Context is bias or competition applied by one assembly to another; bias respects the evidence.

### QST-27 · Question: An exploration of sparsity (the owner's): not a dynamic but a property that affects competition. Swept, does it change how the elements behave, and surface a family of behaviours?

- **Heat:** The letter lab could not vary sparsity: every assembly overlapped heavily.
- **Experiments:** [C222](../../experiments/sketches/C222-sparsity/)
- **Given by hand:** Strengths, thresholds, noise, item length by hand; random items, not experience; clean and blurred measures and more trials added after the first run (disclosed).
- **Closed by OUT-84 · Outcome (worked):** Three regimes. Sparse (12 or 24 symbols a place): clean completion at every load, no false recall, strain at the misfit, one assembly per item. Middle (6): crowded, completion failing with load and strain spreading. Dense (3): fine when lightly loaded, then a sudden flood at 80 items: every place blurred, any three random symbols recall something, forming merges nearly everything, and a misfit produces no strain at all. Strain's precision breaks first as overlap rises. Sparse completion fails only by crowding: the target is recognised, but neighbours woken by its own completion take a place or two.
- **CLM-79 · Claim:** Sparsity sets regimes (clean, crowded, flooded), with a sudden change into the flood; the elements break in an order, strain's precision first.
- **CLM-80 · Claim:** A dense enough substrate can't feel heat: in the flood nothing is refused, so a misfit makes no strain (masking, as in C188 and C215, now as a property of density).
- **Contract:** confirmed CTR-1 CAP-2; confirmed CTR-1 CON-6; challenged CTR-1 OPZ-5
- **Lesson:** Sparsity is the condition that lets the elements work, and lets heat be felt.

### QST-28 · Question: An exploration of separation, chosen because it was observed (C219), not theorised: do two similar experiences come out as less alike assemblies, as alike, or as one? Element or compound?

- **Heat:** In C219, plain binding merged "cot" into "cat"; letting strain decide kept them apart.
- **Experiments:** [C223](../../experiments/sketches/C223-separation/)
- **Given by hand:** Random wiring of the pool; competition for the code written as "the 4 most driven win"; one forming step; random strings; the felt-strain rule a declared design choice.
- **Closed by OUT-85 · Outcome (worked):** Random wiring alone separates a little (half the places shared gives 19% of code shared). Plain binding pulls similar experiences together: from half the places shared, the second takes the first's code (90%). When a code cell's drive is lowered by each of its symbols that is refused, the substrate separates beyond chance at low similarity (0% up to two of six shared places, against 4 to 12% from wiring alone; at chance at three), then switches to merging at high similarity (85% at four of six shared, 100% at five; figures from the corrected re-run).
- **CLM-81 · Claim:** Separation is a compound (forming, competition for the code, strain felt by the assembly's own cells), and completion and separation are two sides of one balance: below a similarity threshold strain wins and the substrate separates; above it support wins and it recognises the same thing. The dynamics set the threshold, like a category boundary.
- **PAT-23 · Pattern:** Follow what the experiments show, not what the theory expects: separation was chosen from an observation, and it led somewhere neither the theory nor the assistant had proposed (the owner's).
- **Contract:** confirmed CTR-1 CAP-1; confirmed CTR-1 CAP-4; confirmed CTR-1 DEF-3; confirmed CTR-1 CON-7
- **Lesson:** Strain separates; support completes; the balance between them is a boundary.

### HYP-61 · Hypothesis: The completion-separation balance (C223) is real, not put in by a strain rule that mirrored the support rule.

- **Heat:** The owner liked the symmetry; the assistant warned it might have been built in.
- **Experiments:** [C224](../../experiments/sketches/C224-the-balance-checked/)
- **Given by hand:** As C223; in the dynamics check, the push between pool cells, threshold and temperature by hand.
- **Closed by OUT-86 · Outcome (worked):** For every weight of strain above zero, the same shape (separation beyond chance below a similarity boundary, merging above), with the boundary sliding smoothly from about 2 shared places to 5 as strain counts for more. The shape survived real dynamics. With two places shared and the rest blank the stored assembly completed 92% of the time; with the rest contradicting it, never. A family of variants stored first didn't pull new experiences in; it pushed them slightly away.
- **CLM-82 · Claim:** Completion and separation are one balance between support and strain; any strain separates, and how much a refusal counts sets where the boundary falls (theory note: completion and separation).
- **CLM-83 · Claim:** A gap is not a contradiction: missing evidence is filled by completion, contradicting evidence refuses it.
- **CLM-84 · Claim:** The balance doesn't learn which differences don't matter: variety in some places doesn't loosen the boundary there; that would need kinds.
- **Contract:** confirmed CTR-1 DEF-3; confirmed CTR-1 CAP-3; challenged CTR-1 CAP-8; confirmed CTR-2 PRN-3
- **Lesson:** What fits completes, what's refused separates; the line between them is one setting.

### QST-29 · Question: An exploration of mixing, chosen from observation (C216's "c o g", C219's inventions, C222's flood): parts of more than one stored assembly on together, matching none, with no structure changing. When does it happen, does it hold, is it strained?

- **Heat:** Seen three times, never studied.
- **Experiments:** [C225](../../experiments/sketches/C225-mixing/)
- **Given by hand:** Random items; strengths, thresholds and noise by hand; the cue by the code; which assemblies make up a mixture recorded after the first run (disclosed).
- **Closed by OUT-87 · Outcome (worked):** With evidence split evenly between two items, both assemblies came on and each held its half: a mixture in every run, lasting 44 sweeps before noise knocked one half out. Unbalanced evidence gave no mixture of the two, but completion woke neighbours that joined the winner (16 to 18%). Mixtures were always strained (10 to 13, against under 1 once one item won). Cold, they held (92% after 200 sweeps); warmer, they barely formed. Overlap between the two items made mixtures stable (58% still mixed).
- **CLM-85 · Claim:** Mixing is completion and competition under balanced evidence, not an element; but a mixture is always strained: misfit between assemblies with no page against it. Noise decides whether it is a trap (cold), passing (moderate) or never forms (warm).
- **Contract:** confirmed CTR-1 DEF-3; confirmed CTR-1 CON-7; confirmed CTR-1 CAP-3
- **Lesson:** A mixture is heat between assemblies.

### QST-30 · Question: An exploration of waking, chosen from observation (seen four times): one assembly coming on wakes others that share its cells. Is it more than completion through overlap, and how far does it spread?

- **Heat:** C217's wrong sum woke correct ones; C220's chains lit at once; C222's completion was crowded; C225's winners mixed with neighbours.
- **Experiments:** [C226](../../experiments/sketches/C226-waking/)
- **Given by hand:** Random items; strengths, thresholds, noise by hand; the spread count changed after the first run to need 10 sweeps on (disclosed).
- **Closed by OUT-88 · Outcome (worked):** While an item was held, every item sharing 3 or more of its places came on (99 to 100%), almost none sharing fewer. Let go, waking reached about the direct neighbours and little further up to a waking count of nearly 5 (chains added 0 to 3), because woken neighbours are refused where the first item holds and can't complete. At a waking count of about 20 everything woke, through chains. Once let go, the first item often lost places to what it woke (a mixture in 27 to 59% of runs at moderate settings).
- **CLM-86 · Claim:** Waking is completion through overlap, with a sharp threshold, not an element. Strain is a brake on spreading: a woken neighbour refused where the first item holds can't complete or pass waking on. The brake fails only far up, into the flood. Waking erodes a held memory once nothing holds it.
- **Contract:** confirmed CTR-1 CAP-3; confirmed CTR-1 CAP-2; confirmed CTR-1 DEF-3
- **Lesson:** Strain keeps waking local.

### INC-18 · Incident: The random generator in every experiment since C216, and in 17 earlier ones from C188, fell into a cycle of about 11 million draws: in JavaScript, seed × 1103515245 exceeds what a number holds exactly.

- **Heat:** In C227, two settings came out identical line for line.
- **Experiments:** [C216](../../experiments/sketches/C216-completion-competition-heat/), [C217](../../experiments/sketches/C217-strain-and-its-cause/), [C218](../../experiments/sketches/C218-assemblies-that-tire/), [C219](../../experiments/sketches/C219-forming/), [C220](../../experiments/sketches/C220-leading-on/), [C221](../../experiments/sketches/C221-context/), [C222](../../experiments/sketches/C222-sparsity/), [C223](../../experiments/sketches/C223-separation/), [C224](../../experiments/sketches/C224-the-balance-checked/), [C225](../../experiments/sketches/C225-mixing/), [C226](../../experiments/sketches/C226-waking/), [C227](../../experiments/sketches/C227-stickiness/)
- **Given by hand:** —
- **Closed by SOL-27 · Solution:** Replaced with mulberry32 in C216 to C227 and all re-run, the original outputs kept. Conclusions stood, numbers shifting by a few points, except two: C217's heat-built structure made patches and repairs about equally often (not mostly patches), and C223's separation beyond chance holds up to two shared places, not three. C188 to C215 use the same generator and have not been checked.
- **PAT-24 · Pattern:** When two different settings give identical results, suspect the machinery before the finding.
- **Contract:** confirmed CTR-2 PRN-2; confirmed CTR-2 PRN-3
- **Lesson:** Check the randomness before trusting the statistics.

### QST-31 · Question: An exploration of stickiness, chosen from observation (a broken tie holding, the old assembly outlasting a context switch, a cue held indefinitely): does what was on before decide what wins now, for the same evidence?

- **Heat:** Seen three times, never studied.
- **Experiments:** [C227](../../experiments/sketches/C227-stickiness/)
- **Given by hand:** Random items; strengths, thresholds, noise and tiring by hand; the starting state set by the code; the first run invalid (INC-18).
- **Closed by OUT-89 · Outcome (worked):** With balanced or missing evidence, whatever was on before won every time (history changed the outcome in 99 to 100%); from nothing, the same evidence gave a toss-up or nothing. With lopsided evidence the page won, but a minority incumbent survived in a mixture about one run in six. Noise erased history (7% at the highest temperature, 78% at the lowest); tiring dissolved it; how strongly letters exclude each other made no difference once exclusion beats an assembly's call.
- **CLM-87 · Claim:** Stickiness is a compound (an assembly holding itself up, and its letters blocking rivals' places) that gives the substrate history: when evidence doesn't decide, what was on does. Noise and tiring erase it by different routes.
- **Contract:** confirmed CTR-1 CAP-12; confirmed CTR-1 CAP-10; confirmed CTR-1 CON-9
- **Lesson:** When the evidence doesn't decide, history does.

### QST-32 · Question: An exploration of being only just supported (seen three times: the tie's loser, the halves of a mixture, the balance point): a property of its own, or noise against the margin?

- **Heat:** Assemblies with exactly enough evidence kept behaving differently.
- **Experiments:** [C228](../../experiments/sketches/C228-only-just-supported/)
- **Given by hand:** Random items; strengths, thresholds, noise by hand; the page held by the code.
- **Closed by OUT-90 · Outcome (worked):** An assembly one member above its threshold, with completion blocked, dropped out under noise (13 times per 100 sweeps at the highest temperature); one member more, almost never. With completion free it completed to all six members and almost never dropped out. A drop-out mattered only where a rival could take its places.
- **CLM-88 · Claim:** Fragility is noise against the margin, not an element; strained assemblies sit at the edge, so noise removes them first: a selection by fit, made by noise.
- **Contract:** confirmed CTR-1 DEF-3; shaped CTR-1 CAP-7
- **Lesson:** Fragile assemblies are strained assemblies.

### QST-33 · Question: Refractoriness (the owner's idea): after a cell switches off it can't switch on for a while. A fundamental dynamic, and what does it do to the others?

- **Heat:** Neurons have a refractory period after firing; the substrate had none.
- **Experiments:** [C229](../../experiments/sketches/C229-refractory/)
- **Given by hand:** Random items; strengths, thresholds, noise and the refractory periods by hand.
- **Closed by OUT-91 · Outcome (partly):** Ties, mixtures and stickiness hardly changed; completion fell a little at the longest period. The one clear effect: a memory held with nothing on the page leaked when letters were refractory (still on after 300 sweeps in 45 to 47% of runs at 10 sweeps, against 91%). On assemblies' own cells it did almost nothing, because a well-supported cell rarely switches off.
- **CLM-89 · Claim:** In a substrate of sustained on/off states, refractoriness is a small leak in held memories, not a fundamental dynamic; what it does in a brain depends on spikes, which this substrate doesn't model.
- **Contract:** shaped CTR-1 CAP-12; shaped CTR-1 CON-18
- **Lesson:** What a dynamic does depends on the level the substrate is built at.

### QST-34 · Question: One rhythm: is a tiring assembly's blinking a true rhythm or random on-and-off, and what sets its beat? (The first step towards synchronisation, the owner's.)

- **Heat:** C218 saw blinking but measured only average spells; synchronisation needs a real rhythm.
- **Experiments:** [C230](../../experiments/sketches/C230-one-rhythm/)
- **Given by hand:** One stored item; tiring, recovery, thresholds and noise by hand; the distribution of periods examined after the run (disclosed).
- **Closed by OUT-92 · Outcome (worked):** A real rhythm: with almost no noise the main cycles averaged 138 sweeps (139 predicted from tiring and recovery), each within about 6% of the last; switching by noise alone had no beat (spread 0.78). Tiring and recovery set the beat; noise shortened it and made it jitter, and at the highest temperature nearly destroyed it. About one cycle in ten was a quick re-flicker at the switching-off moment, from cells updated one at a time.
- **CLM-90 · Claim:** Oscillation is a compound: tiring plus a threshold gives a real rhythm whose beat is set by how fast it tires and recovers; noise is the enemy of the beat.
- **Contract:** confirmed CTR-1 CAP-12; challenged CTR-1 CON-2
- **Lesson:** A slow wear and a fast switch make a beat.

### QST-35 · Question: Two rhythms with nothing linking them: how does the phase between them behave? (The baseline for synchronisation, the owner's step by step.)

- **Heat:** Synchronisation needs a baseline: what two rhythms do with no link.
- **Experiments:** [C231](../../experiments/sketches/C231-two-rhythms-unlinked/)
- **Given by hand:** Two items on separate places; tiring, recovery, thresholds, noise by hand; C230's re-flickers left out of the phase readings.
- **Closed by OUT-93 · Outcome (worked):** With almost no noise each pair kept its starting offset (lock 0.84, drift 0.08 of a cycle), offsets spread across runs. Noise set the offset wandering (lock 0.30 at temperature 0.1, 0.15 at 0.2); different beats slid (0.21). No falling into step; one borderline count (32 of 50 near in step at the lowest noise, about two standard deviations from chance) noted, not claimed.
- **CLM-91 · Claim:** Unlinked rhythms keep their offset without noise and wander with it; any synchronisation from a link must beat a lock of about 0.3 at temperature 0.1 and gather offsets near in step.
- **Contract:** confirmed CTR-2 PRN-2
- **Lesson:** The baseline: no link, no pull.

### QST-36 · Question: Two rhythms with a supporting link between them: do they fall into step? (The third step towards synchronisation, the owner's.)

- **Heat:** C231's baseline: no link, no pull.
- **Experiments:** [C232](../../experiments/sketches/C232-two-rhythms-linked/)
- **Given by hand:** As C231, plus the link and its strength by hand.
- **Closed by OUT-94 · Outcome (worked):** With a link both ways, every run at temperature 0.1 ended near in step, for every strength tried (lock 0.68 at the weakest, 0.95 at a link of 1, against 0.28 without). Without noise, a weak link left some pairs stuck at their starting offset (14 of 50 at 0.25); with noise none were. Linked rhythms beat more slowly (116 to 181 sweeps) and spent more time on together (53% to 79%). A one-way link made a follower (lock 0.78) and left the leader's beat unchanged.
- **CLM-92 · Claim:** Synchronisation is a compound: oscillation plus a supporting link, with noise helping the pair find step. Support between rhythms gives in-step; competition gives opposite-phase (C218).
- **CLM-93 · Claim:** Support below a threshold is invisible to a cell well above it (C221) but shifts the timing of a cell approaching it: even a weak link synchronised.
- **Contract:** confirmed CTR-1 CAP-12; shaped CTR-1 CAP-10; challenged CTR-1 CON-9
- **Lesson:** Support pulls rhythms into step; noise helps them find it.

### HYP-62 · Hypothesis: Weak support matters after all wherever cells come near their threshold, by shifting when they switch (C232's weak link synchronised rhythms, against C221's "support beyond the threshold is invisible").

- **Heat:** A finding already in the table might need correcting.
- **Experiments:** [C233](../../experiments/sketches/C233-weak-support-and-timing/)
- **Given by hand:** As C221, plus tiring and recovery by hand.
- **Closed by OUT-95 · Outcome (not borne out):** Without tiring, weak support for one side of a tie made no difference at either temperature, at any strength up to 1. With tiring, a small bias that grew with strength (55 to 60% at a strength of 1), and almost none for weak support.
- **CLM-94 · Claim:** Weak support acts only through timing near the threshold; the effect adds up in a rhythm (falling into step, C232) but barely decides a single contest. C221's finding stands for contests.
- **Contract:** confirmed CTR-1 CON-9; confirmed CTR-2 PRN-2
- **Lesson:** Timing decides only where it adds up.

### HYP-63 · Hypothesis: Binding by timing: when two things are on at once, support between each thing's parts (in step, C232) and competition between rival parts (opposite phase, C218) keep each thing's parts together and the two things apart, so the pairing can be read from timing.

- **Heat:** The binding problem (what stops "red circle" when a red square and a blue circle are both seen?), raised earlier as part-swapping.
- **Experiments:** [C234](../../experiments/sketches/C234-binding-by-timing/)
- **Given by hand:** Which parts belong together (the support links) and which compete, by hand; strengths, rates and noise by hand.
- **Closed by OUT-96 · Outcome (worked):** With support, competition and tiring, the two objects took turns, each clean about half the time, no wrong pairing ever. Without support, parts paired by chance (49% swapped). Without competition, all four fell into step (58% all on: pairing unreadable). Without tiring, one object won and held, and in 45 of 50 runs the other never got a turn.
- **CLM-95 · Claim:** Timing can carry a binding the substrate already holds: support keeps a thing's parts in step, competition keeps rival things in turns, and tiring makes the turns. Each ingredient is needed. How the binding is learned is open.
- **Contract:** confirmed CTR-1 CAP-12; confirmed CTR-1 CAP-2; confirmed CTR-2 PRN-3
- **Lesson:** What is on together, belongs together.

### QST-37 · Question: Learning while rhythms run (the owner's question): with forming going on while parts oscillate, synchronise and take turns, can the substrate learn the binding C234 was given, and does the order of experience matter?

- **Heat:** C234's binding was placed by hand; forming (C219) had only been tried on static activity.
- **Experiments:** [C235](../../experiments/sketches/C235-learning-while-rhythms-run/)
- **Given by hand:** Competition between same-kind parts given; strengths, rates, noise and the 10-sweep dwell by hand; the schedule of showing by the code.
- **Closed by OUT-97 · Outcome (partly):** Shown one object at a time, forming linked each object's parts and nothing else, and the learned links worked as the hand-placed ones (0% swapped). Shown only together, right and wrong links formed equally (50% swapped). Shown separately first and then together, wrong links were halved but not stopped (13% swapped); together first, 18%. The wrong links formed at the handovers, when one object's part was still on as the other's came on.
- **CLM-96 · Claim:** Learning and timing feed each other; one thing at a time teaches cleanly, all at once teaches a muddle. A learned binding protects itself only partly: wrong learning happens at the switching moments, where the dynamics are weakest.
- **Contract:** confirmed CTR-1 CAP-4; confirmed CTR-1 CAP-12; shaped CTR-1 GOL-1
- **Lesson:** Handovers are where learning goes wrong.

### QST-38 · Question: Does holding learning back while a part is strained (calling a partner that is refused) stop the handover leak of C235, or is it no better than requiring longer co-activity?

- **Heat:** C235: learned bindings leaked at the handovers.
- **Experiments:** [C236](../../experiments/sketches/C236-learning-held-back-by-strain/)
- **Given by hand:** As C235; the gate is the code reading strain and holding back the forming count; a 30-sweep dwell as a control.
- **Closed by OUT-98 · Outcome (worked):** Seen separately first, then together: with the gate no wrong links formed (0.66 plain, 0.36 with a longer dwell) and the test swapped 1%. Seen only together, no strain exists, and the gate couldn't help. Seen together first, then separately: the gate blocked correct learning (1 of 2 correct links; 47% swapped), because a wrong link made its part strained when the true partner came on.
- **CLM-97 · Claim:** Strain is a good signal for "don't learn this now", closing the leak at transitions better than waiting longer; but learning held back by strain protects whatever was learned first, right or wrong: first impressions entrench.
- **Contract:** confirmed CTR-1 CAP-4; confirmed CTR-1 DEF-3; shaped CTR-1 CON-8
- **Lesson:** Strain guards what is held, mistakes included.

### QST-39 · Question: Can the substrate tell a transition from a mistake by how long strain lasts (brief at a handover, lasting behind a wrong link), and so learn cleanly through transitions yet still correct after an early mistake?

- **Heat:** C236: strain-gated learning closed the handover leak but entrenched early mistakes.
- **Experiments:** [C237](../../experiments/sketches/C237-brief-and-lasting-strain/)
- **Given by hand:** As C236; the cut-off a choice (10, 30, 100 reported); the strain check fixed after the first run to need the part on (disclosed).
- **Closed by OUT-99 · Outcome (partly):** Strain at handovers lasted a median of 1 sweep (middle half 1 to 3); behind a wrong link, 54 (22 to 72). With learning held back only while strain was shorter than 30 sweeps, handovers leaked little (0.18 wrong links, 4% swapped) and correct links were learned after an early mistake (2 of 2); the early wrong links stayed (14% swapped). Shorter cut-offs leaked; longer ones blocked correct learning again.
- **CLM-98 · Claim:** Strain carries time information: brief strain marks a transition, lasting strain a misfit that stays. Holding learning back only on brief strain gets most of both, as a trade-off with no perfect cut-off; it adds right links beside wrong ones but doesn't undo them.
- **Contract:** confirmed CTR-1 DEF-3; confirmed CTR-1 CAP-12; challenged CTR-1 CON-2
- **Lesson:** How long a misfit lasts says what kind it is.

### HYP-64 · Hypothesis: C217's rule that an assembly must be a whole with a cell of its own is a property of small substrates: with each digit at each place a column of many cells, and each sum a few cells from each column joined by pair bonds alone, the substrate holds sums as wholes (the owner's hunch about scale, and his old fix of turning a shared cell into a column).

- **Heat:** C217 (CLM-71): pair bonds among shared digit cells couldn't add, so every experiment since gave each assembly a cell of its own. All of C216 to C237 ran on one cell per symbol per place, never on sparse distributed codes (CTR-1 CAP-2).
- **Experiments:** [C238](../../experiments/sketches/C238-wholes-without-a-cell-of-their-own/)
- **Given by hand:** Which cells each sum uses chosen at random (standing in for forming); every sum stored; the page holding whole columns; θ, T and exclusion set by hand in units of s; exclusion by cell added as a second arm after the first run, with a stray-cell count, Part B averaged over substrates, a reading of other sums' result cells and a 600-sweep check (all disclosed); clock sums as a stand-in for load. A new lab substrate (lab/, tested) replaces the per-experiment dense code.
- **Closed by OUT-100 · Outcome (worked):** One cell per digit (C217's setting) answered 22% right; 128 cells per column with 4 per sum, 91% (98% with exclusion counted by cells). Every wrong answer came from stray cells: result cells that by chance belong to both "2 + something" and "something + 3"; their count predicts the right-answer rate under the designed exclusion within 6 points in all 26 settings. Exclusion by cells lets a whole sum outweigh a stray and needs about a quarter of the cells. Cost: about 20 cells per stored sum for 95% right, up to 1,600 sums. A direct contradiction strains at every size; C217's woven strain (a wrong "4" waking "1+3=4" and "2+2=4", which then call refused operands) travels through the same chance sharing and fades as cells grow (0.82, 0.47, 0.14 on the first "1"), unchanged by holds ten times longer.
- **CLM-99 · Claim:** An assembly needs cells of its own, not a cell of its own: in large enough columns, chance gives each whole cells that belong mostly to it, and pair bonds hold "this and that together". Narrows CLM-71, which held for one cell per symbol.
- **CLM-100 · Claim:** Wrong recall in a distributed substrate comes from chance sharing (strays, about s²/K per rival), so the cells needed per column grow with how many wholes share a column.
- **TRD-14 · Trade-off:** Clean wholes against felt inconsistency: the chance sharing that causes wrong answers is also what lets a wrong whole strain its neighbours, so a substrate that holds wholes reliably barely feels a wrong one it isn't contradicted on. Also cells against reliability: about 20 cells per whole for 95%.
- **PAT-25 · Pattern:** One small, tested lab substrate copied into each experiment folder, instead of dense code rebuilt per experiment; and check an explanation by predicting the numbers from it (the stray count), not only by telling it.
- **Contract:** confirmed CTR-1 CAP-2; confirmed CTR-1 DEF-14; confirmed CTR-1 CAP-3; challenged CTR-1 OPZ-5
- **Lesson:** Scale removed an element and showed a hidden cost.

### QST-40 · Question: Re-checking forming on the larger substrate (the owner's choice: confirm the foundations before exploring further): when the substrate chooses each whole's cells itself, plainly or with strain felt by the cell, does it do better or worse than chance, and does C223's balance of completion and separation hold?

- **Heat:** C238 chose each whole's cells at random and left open whether the substrate's own choice helps; C219 and C223 ran on one cell per symbol or a small pool.
- **Experiments:** [C239](../../experiments/sketches/C239-forming-at-scale/)
- **Given by hand:** The s most driven cells in a column win (a rule, as in C223); forming once per experience, one showing each, random order; the page holding whole columns; θ, T and exclusion by hand (C238's); a fewest-bonds arm as the code's reference. Nothing changed after the run.
- **Closed by OUT-101 · Outcome (worked):** Plain forming collapsed: because each whole's cells in a column are bonded to each other, and the page switches the whole column on, already-used cells always had the most support, so every sum landed on the same few cells (25% right on ordinary sums, 2 to 7% on clock sums, at any column size). Strain felt by the cell chose fresh cells, matching the fewest-bonds reference: 100% right with no strays wherever columns had room (random: 95 to 97%), and still ahead of random when they didn't (80% against 66% at 1,600 sums). On similar experiences, strain felt separated completely up to three shared places of six and merged from four, C223's boundary; plain merged anything sharing one place.
- **CLM-101 · Claim:** At scale, forming needs strain: plain forming collapses a large substrate back to one cell per symbol, while strain felt by the cell gives each whole cells of its own, better than chance; the balance of completion and separation (CLM-82) holds on the new substrate with the same boundary.
- **APT-24 · Anti-pattern:** A page that switches whole columns on wakes every whole those columns are part of (through the cells a whole has bonded within one column): reuse looks supported when it is only crowding.
- **Contract:** confirmed CTR-1 CAP-4; confirmed CTR-1 CAP-2; confirmed CTR-1 DEF-3; shaped CTR-1 OPZ-5
- **Lesson:** Strain keeps forming from collapsing.

### QST-41 · Question: Re-checking completion (C222) and waking (C226) on the larger substrate, with items formed by strain felt (C239): does completion from half an item hold, does waking still stop after one step, does the flood far up still come, and how much depends on whether a written symbol lights its whole column or only the cued item's cells?

- **Heat:** C239: a page lighting a whole column wakes every item using that symbol; on the new substrate, sharing a symbol no longer means sharing cells, which it always did in C222 and C226.
- **Experiments:** [C240](../../experiments/sketches/C240-completion-and-waking-at-scale/)
- **Given by hand:** C239's forming rule; random items; θ, T and exclusion by hand; the woken rule (half an item's cells on for 10+ sweeps); the own-cells page (the code knows the cued item's cells) as a declared crutch separating two causes; a reuse reading added after the first run.
- **Closed by OUT-102 · Outcome (partly):** With whole columns lit, waking reached exactly the direct neighbours (woken 0.4, 3.5, 4.9, 20.2 against waking counts 0.53, 3.11, 4.95, 19.62) and almost never further: the strain brake held at every load, and C226's flood (all 320 items at a waking count of about 20) never came. Completion from half an item crowded early without context (31% clean at 12 symbols and 320 items, 3% at 6), losing to rivals sharing two written symbols. With only the cued item's cells lit, completion held (93 to 98% where cells weren't reused) and waking all but vanished; errors and chains came only from reused cells.
- **CLM-102 · Claim:** Waking is completion through overlap braked by strain after one step, at any load; the flood far up was a property of one cell per symbol. Narrows CLM-86.
- **CLM-103 · Claim:** On a substrate formed with strain felt, memories meet only through a symbol lit without context: lit that way it connects (and crowds) every memory using it; lit in context, memories stay separate. Similar memories share no structure below the merging boundary, so where shared parts and kinds come from is open (with CLM-84).
- **Contract:** confirmed CTR-1 CAP-3; challenged CTR-1 CAP-8; confirmed CTR-1 CAP-2; shaped CTR-1 OPZ-5
- **Lesson:** Context keeps memories apart; a bare symbol joins them.

### QST-42 · Question: Re-checking sparsity and load (C222) on the larger substrate: are there still clean, crowded and flooded regimes, is the change into the flood sudden, and does strain still vanish there?

- **Heat:** C240: C226's flood didn't happen on the larger substrate; C222's flood (no strain felt at high density, CLM-80) was the next to check.
- **Experiments:** [C241](../../experiments/sketches/C241-sparsity-at-scale/)
- **Given by hand:** C239's forming; random items; θ, T and exclusion by hand; whole-column page (own-cells page for completion as a comparison); a temperature check added after the first run.
- **Closed by OUT-103 · Outcome (partly):** No flood in 16 settings: a misfit strained the item's own cells at the changed place in every trial, more strongly the busier the substrate, and activity rose gradually to 29% of cells. Completion stayed clean while columns had room and fell as cells were reused (88% at 9% reuse, 33% at 76%, 7% at 96%), mostly to wrong items. Not expected: false recall of 39 to 100%, items completing into empty places from a single shared symbol through noise; at half the temperature, 2 to 31%.
- **CLM-104 · Claim:** The flood, its sudden onset and the loss of felt strain at high density were properties of one cell per symbol: on a larger substrate a misfit is always felt, and crowding is set by how full the columns are. Narrows CLM-79 and CLM-80.
- **CLM-105 · Claim:** At scale the same temperature acts warmer: with many cells per item, noise has many chances, and gaps fill from a single shared symbol. Temperature has to be read against size.
- **Contract:** confirmed CTR-1 DEF-3; challenged CTR-1 CON-2; confirmed CTR-1 CAP-3
- **Lesson:** More cells, more chances for noise.

### QST-43 · Question: Re-checking stickiness (C227) on the larger substrate: does history still decide when evidence doesn't, does the page win when it is lopsided, and do noise and exclusion act as before?

- **Heat:** The last item on the re-check list agreed with the owner.
- **Experiments:** [C242](../../experiments/sketches/C242-stickiness-at-scale/)
- **Given by hand:** C239's forming; X and Y differing everywhere, eight other random items; the incumbent switched on by the code; θ, T and exclusion by hand; no tiring (the substrate has none yet). Nothing changed after the run.
- **Closed by OUT-104 · Outcome (partly):** History decided under balanced evidence, as before, and also against evidence of three places to one (100%, where C227's page won); the page won only when the incumbent had no place on it (four to none: 98%). History changed 78% of outcomes at baseline (C227: 59%) and still 58% at the warmest setting (C227: 7%), where whole items also lit from nothing. Halving exclusion let lopsided evidence win while balanced evidence stayed with history: exclusion now sets stubborn against resilient (it made no difference in C227).
- **CLM-106 · Claim:** History in the state is stronger on a larger substrate: an incumbent held by many cells resists clear evidence unless the page gives it nothing, and resists noise; how strongly its cells exclude rivals sets whether it is stubborn or resilient. Qualifies CLM-87.
- **TRD-15 · Trade-off:** Stubborn against resilient: strong exclusion keeps what is held against clear evidence (entrenchment in the activity itself, like C236's in learning); weaker exclusion lets clear evidence win and keeps history only for unclear evidence.
- **Contract:** confirmed CTR-1 CAP-12; confirmed CTR-1 CON-13; challenged CTR-1 CON-2
- **Lesson:** Stubbornness is set by how hard the incumbent pushes back.

### QST-44 · Question: On a substrate that keeps memories clean and separate, do similar memories (families sharing a core, varying elsewhere) come to share structure where they agree, does it grow as more members are seen, and what does it cost? (The owner's follow-up after the re-check.)

- **Heat:** C240: below the merging boundary, memories formed with strain felt share no structure, so where shared parts and kinds come from is open (CLM-84, CLM-103).
- **Experiments:** [C243](../../experiments/sketches/C243-shared-structure-in-families/)
- **Given by hand:** Families made by the code; forming by the top-s rule with drive = support − λ × refused (λ by hand); the recall page in context; θ, T and exclusion by hand; a temperature check added after the first run; the core-of-4 recall cue found to be below threshold and set aside (disclosed).
- **Closed by OUT-105 · Outcome (not borne out):** No setting formed one shared part per family that held as the family grew and stayed within it. With strain on, the core was shared in small groups whose number rose with members (core of 3, λ 0.5: 1.0, 1.7, 2.5, 3.7 sets for 2, 4, 8, 16 members); with strain off, one shared part formed but leaked into other families (58 to 100%). Recall of a member from part of its own cells fell as families grew and strain loosened (λ 1: 88% to 21% clean; λ 0.5: 90% to 6%), mostly by blurring through shared cells, partly through noise.
- **CLM-107 · Claim:** With strain-felt forming, repetition with variety splits a shared part instead of tightening it: each member's difference at a varying place counts as a refusal of the cells the members share. The rule can't tell a place that varies within a family from a contradiction.
- **TRD-16 · Trade-off:** Shared against specific: the more a family shares, the less one member can be told from part of itself; and loosening strain enough to share inside a family also shares across families.
- **Contract:** challenged CTR-1 CAP-8; challenged CTR-1 CAP-1; shaped CTR-1 CAP-4
- **Lesson:** Variety read as contradiction pushes families apart.

### QST-45 · Question: An exploration of structure (the owner's choice): what changes when cells weigh each memory separately through gates (one per memory, opening at a share t of its other cells) instead of pooling support from every bonded partner?

- **Heat:** Every substrate since C216 pooled support; the owner named gates (dendritic segments) as a structural change to explore, with no result sought.
- **Experiments:** [C244](../../experiments/sketches/C244-gates/)
- **Given by hand:** Memories' cells chosen at random (sums) or formed with strain felt on a pooled substrate (items), then built into pooled and gated twins; one gate per memory per cell built by the code; t, gate size, exclusion and temperature by hand; a completion-by-cue-size check added after the first run.
- **Closed by OUT-106 · Outcome (worked):** With gates at t 0.5: sums were held even with one cell per digit (100%, pooled 25%) and stray cells stopped mattering at any column size; completion under load held (92% against 25%; 92% against 23% with every cell reused); false recall from one shared symbol fell from 100% to 0%; waking nearly stopped (0.1 to 2.9 woken against 0.7 to 19.3); a sharp floor appeared on the share of an item needed to complete (nothing below half, nearly all from half; t 0.75 moved it to four of six), where pooled support completed from one place through noise. Strain at a misfit was felt in every arm. t 0.25 behaved much like pooling; sampled gates of 8 let chance overlaps back in.
- **CLM-108 · Claim:** Weighing evidence per memory (gates) instead of pooling holds wholes without a cell per memory or large columns, removes chance-sharing errors, gap-filling by noise and waking, and gives a sharp, adjustable floor on how much of a memory brings it back; strain survives the change. Narrows CLM-71 and CLM-99 again.
- **Contract:** confirmed CTR-1 CON-9; confirmed CTR-1 DEF-13; confirmed CTR-1 CAP-3; shaped CTR-1 CAP-2
- **Lesson:** The whole can live in the gate.

### QST-46 · Question: An exploration of structure (the owner's choice): give the substrate a shape, cells on a sheet connecting only within a radius, and watch its behaviour as the radius grows from very local to everything.

- **Heat:** No substrate so far had geometry; the owner asked to see how behaviour changes as local connections widen.
- **Experiments:** [C245](../../experiments/sketches/C245-neighbourhoods/)
- **Given by hand:** Memories placed by hand (in a patch or scattered); gates built by the code, one per memory per cell, holding the memory's other cells within r; t 0.5 and temperature by hand; no competition, so strain couldn't be read. Nothing changed after the run.
- **Closed by OUT-107 · Outcome (worked):** Three regimes in order as the radius grew, for both shapes of memory at different radii: floods at small radius (tiny gates opened by one member let activity percolate through overlapping memories across the sheet: spill of 25 memory-sizes at 50 memories, about 70 at 200); a middle band where completion from a corner of a memory travelled outward, near before far (local memories at r 4: 61% near, 43% far, about 18 sweeps to nine tenths; scattered at r 12: 74% and 55%, 32 sweeps) with little spill; and from the radius where gates reach the whole memory, nothing completed from a third (C244's floor).
- **CLM-109 · Claim:** On a substrate with a shape, the neighbourhood radius sets three regimes: floods, travelling completion and a floor on partial cues. In the middle band, how much of a memory is needed becomes local, and completion moves through space from the cue.
- **Contract:** confirmed CTR-1 CAP-3; shaped CTR-1 CON-18; shaped CTR-1 CAP-2
- **Lesson:** Give it a shape and completion travels.

### QST-47 · Question: An exploration (the owner's): sparsity as a cap on how many cells can be active, local (per tile, sparse and distributed) or global, crossed with radius on the sheet; what kinds of competition does it bring?

- **Heat:** The owner sees sparsity as closely tied to competition; C245's sheet had no cap and flooded over much of its range.
- **Experiments:** [C246](../../experiments/sketches/C246-sparsity-on-a-sheet/)
- **Given by hand:** As C245; the cap applied by the code after each sweep, keeping the cells with the most open gates; tiles of 8 × 8; held cells outside the cap; memories placed without regard to the cap. Nothing changed after the run. A first version of C246 (sparsity as cells per memory) was set aside by the owner and removed.
- **Closed by OUT-109 · Outcome (partly):** A cap bounded floods but didn't pick the memory out: spill grew with the cap (about 1 to 20 memory-sizes over the five levels), with 1 to 4% of active cells belonging to the memory in most flood settings. Where completion travelled (local memories, r 4), a cap cut spill from 17 to 0.1 to 1.3 and raised precision from 8% to 22 to 39%, but the far half rarely came back (0 to 16%). A local cap of one or two per tile couldn't hold memories bunched in a patch (r 8: 12% and 26% near) where a global cap of the same total left them whole (61%); scattered memories fitted a local cap. The tightest caps silenced floods entirely.
- **CLM-111 · Claim:** Competition by a cap on active cells sets how much is on, not what, unless the signal it ranks by separates the memory from the rest; where completion travels, a cap trades spread for precision. Local and global sparsity are different constraints: local sparsity limits how dense a memory can be in any one area.
- **Contract:** shaped CTR-1 CAP-2; shaped CTR-1 CON-18; confirmed CTR-1 CAP-3
- **Lesson:** A cap decides how much, not what.

### QST-48 · Question: An exploration (the owner's idea): what happens to activity if sparsity is dynamic, the cap on active cells changing over time instead of staying fixed for the substrate's life?

- **Heat:** C246 treated sparsity as fixed.
- **Experiments:** [C247](../../experiments/sketches/C247-dynamic-sparsity/)
- **Given by hand:** As C246, with the local cap's k following a schedule (tightening, loosening, breathing fast and slow) or a rule following activity (target one memory's worth), all by hand; a check with more trials added after the first run, which showed an apparent advantage of opening up slowly to be noise.
- **Closed by OUT-110 · Outcome (worked):** Activity followed the cap sweep for sweep (slow breathing: about 6 to 49 cells on and back, each cycle), the memory pruned back to the cue in each tight phase and growing out again in each loose one. A tightening cap erased what had been completed (best recall 49% and 64%, then 10% and 16% at the end). Loosening ended where a loose fixed cap does. A cap following activity settled by itself where the sheet would flood (about 11 per tile, holding 45 cells on against a target of 48, no swinging), halving the spill of a loose fixed cap; where nothing floods it opened to the top.
- **CLM-112 · Claim:** Changing sparsity over time moves activity along the same trade as fixed sparsity; a completed memory has no hold against a closing cap; breathing pumps a memory out from its cue and back; and a cap driven by activity finds a stable level by itself where the substrate would otherwise flood.
- **Contract:** shaped CTR-1 DEF-9; shaped CTR-1 CAP-2
- **Lesson:** A cap that listens to activity settles.

### QST-49 · Question: A quick exploration of the owner's hunch (held loosely): cue a memory, let it sustain itself, raise density until it floods, lower it again: does it settle somewhere other than where it was?

- **Heat:** C247: a tightening cap pruned a recalled memory back to its held cue; what happens with nothing held?
- **Experiments:** [C248](../../experiments/sketches/C248-flood-and-resettle/)
- **Given by hand:** As C247, with the cue let go after 20 sweeps; phases by hand (sustain 30, flood with no cap 20, resettle 40); a control without the flood; the lead rule (largest share on, at least a quarter). Nothing changed after the run.
- **Closed by OUT-111 · Outcome (worked):** Where the sheet floods (r 4), it settled elsewhere: overlap with the state before was 23 to 28% (control 53 to 66%), the leading memory changed in 14 and 22 of 30 trials (control 5 and 6), most often to another memory, and the state after was larger (47 cells against 29; 189 against 63), because the local cap trims only crowded tiles and keeps what the flood left elsewhere. Where the flood was small (r 6) it mostly came back (85 to 88%); with no flood (r 8) it returned (98%). At 4 per tile nothing survived being let go.
- **CLM-113 · Claim:** A flood and a return to the same sparsity is not a round trip where the substrate floods: it leaves a wider state, often led by a different memory; a local cap keeps what the flood spread into tiles under its limit. Where floods are small or absent, the substrate returns.
- **Contract:** shaped CTR-1 CAP-12; shaped CTR-1 CAP-2
- **Lesson:** Flood and tighten, and it lands somewhere new.

### QST-50 · Question: Back into the tiring family on the newer substrates (agreed with the owner): does a memory of many cells, each tiring on its own, still blink as one, with pooled support and with gates?

- **Heat:** C218 and C230 to C237 ran on one cell per memory; since C238 a memory is many cells and nothing has tired.
- **Experiments:** [C249](../../experiments/sketches/C249-one-memory-tiring/)
- **Given by hand:** One memory of 96 cells stored alone, half held by the code; tiring added to both lab substrates (+rate while on, ×0.95 while off), rates, thresholds and temperature by hand; a check with random starting tiredness added after the first run.
- **Closed by OUT-112 · Outcome (worked):** On both substrates the 48 free cells blinked as one (synchrony 0.97 to 0.99, independent would be 0.14) in a regular rhythm (autocorrelation peaks 0.78 to 0.90), faster with faster tiring (pooled periods 90 to 27 sweeps, gated 107 to 47). Started out of step (random tiredness), the memory pulled itself into step with the same numbers. Gated memories blinked slower and were off longer (at rate 1: off 49% against 29%), their free cells depending almost entirely on each other.
- **CLM-114 · Claim:** A memory of many cells, each tiring on its own, blinks as one and pulls itself into step: mutual support holds a memory together in time as well as in content. C230's rhythm survives the move to many cells, in the most favourable case (one fully connected memory alone).
- **Contract:** confirmed CTR-1 CAP-12; confirmed CTR-1 CAP-3
- **Lesson:** Support keeps a memory together in time.

### QST-51 · Question: Breaking C249's most favourable case (agreed with the owner): does a memory spread over a sheet still blink as one, and do two memories with many cells each fall into step when they share cells, take turns when they are rivals, and keep an offset when unlinked?

- **Heat:** C249: one fully connected memory alone blinks as one; C231, C232 and C218 found offset, in step and turn-taking with one cell per memory.
- **Experiments:** [C250](../../experiments/sketches/C250-tiring-shared-and-spread/)
- **Given by hand:** Memories and overlaps built by the code; halves or corners held; tiring, thresholds, temperature, exclusion by hand; random starting tiredness in the two-memory part. Nothing changed after the run.
- **Closed by OUT-113 · Outcome (worked):** Two memories sharing cells fell into step (gated: an eighth shared gave 0.98; pooled needed a quarter, 0.90); rivals took turns (one on at a time in 82 to 99% of sweeps); memories sharing nothing kept a steady offset (match 0.74 and 0.80 at lags of about 31 and 22 sweeps) and were both on in 47% and 32% of sweeps: concurrent at different phases. A memory spread over a sheet didn't blink as one (synchrony 0.41 to 0.70, rhythm 0.18 to 0.45, on 4 to 25%), with no wave out from the corner; the far half's activity led the near half's.
- **CLM-115 · Claim:** With many cells per memory, the tiring compounds survive: shared cells pull memories into step (gates more readily), rivalry makes turns, and unlinked memories keep an offset, so they can be on together at different phases. Partial connectivity loosens a memory's own rhythm.
- **Contract:** confirmed CTR-1 CAP-12; shaped CTR-1 CAP-2
- **Lesson:** Share and step together; compete and take turns.

### QST-52 · Question: The owner's question, explored without engineering it in: with radius, local sparsity and tiring together on a sheet and several memories on at once, do memories end up on concurrently at different phases?

- **Heat:** C250: unlinked memories kept offsets and overlapped in time; the owner wonders whether phases arise, and whether content could flip memories between them.
- **Experiments:** [C251](../../experiments/sketches/C251-phases-on-a-sheet/)
- **Given by hand:** Four neighbouring memories cued at once, corners held; the tile cap as a rule ranking by gate margin less tiredness; rates and thresholds by hand; the pair rule fixed before the run. Nothing changed after the run.
- **Closed by OUT-114 · Outcome (partly):** Mostly in step: with tiring and no or a loose cap, 54 to 73% of pairs moved together (neighbours share cells). A cap without tiring made neighbours trade activity in opposite directions (17 to 40% of pairs), noise moving shared tiles' slots between them. Tight caps with tiring left memories mostly off and unrelated (65 to 90%). Pairs on together at a different phase were rare: 0 to 10% (most at r 8, no cap, tiring 0.25, lag about 21).
- **CLM-116 · Claim:** On a sheet with tiring, neighbouring memories mostly lock in step through shared cells; a cap without tiring makes them trade activity instead; memories concurrent at different phases arise but rarely with these ingredients combined this way.
- **Contract:** shaped CTR-1 CAP-12; shaped CTR-1 CAP-2
- **Lesson:** Neighbours lock together; phases are rare here.

### QST-53 · Question: An exploration (agreed with the owner): with nothing placed by hand, what does the sheet build when it forms its own memories from a stream of experiences, binding whatever is on together?

- **Heat:** Every experiment since C238 used hand-placed memories; what the substrate builds by itself was the largest blind spot.
- **Experiments:** [C252](../../experiments/sketches/C252-memories-that-form-themselves/)
- **Given by hand:** The world (12 features at random places, 18 usual pairs, 60% showings) made by the code; forming by hand (every cell on gets a gate of the cells on within r, unless already 80% explained); t, temperature, cap, tiring by hand; a check by distance and partnership added after the first run.
- **Closed by OUT-115 · Outcome (worked):** At r 4 the sheet learned features that completed from 30% (96% of the rest after 300 experiences); at r 8 only 38 to 51%, and learning stopped almost at once (238 gates after 50 experiences, 241 after 300) because each showing completed and so counted as explained. Association followed position, not co-occurrence: features overlapping or within reach lit 63 to 84%, further ones through chains of neighbours; usual partners, all further apart than r, came on less than non-partners (35% against 49%). No structure formed outside shown cells (a gate-less cell can never come on). With tiring, learned features barely blinked and pairs showed no relation in time.
- **CLM-117 · Claim:** When a sheet forms its own memories, small neighbourhoods learn features that complete from part of themselves, while large ones complete before they form and stop learning; association is bounded by reach, so things seen together far apart are never bound, and what is associated maps where things are.
- **TRD-17 · Trade-off:** Completing against learning: a substrate that completes what it is shown before it forms sees nothing new to learn (seen with large gates, which completed from one sample and then stopped forming).
- **Contract:** shaped CTR-1 CAP-4; shaped CTR-1 GOL-1; shaped CTR-1 CAP-2
- **Lesson:** What is near is what gets bound.

### QST-54 · Question: An exploration (agreed with the owner): add a background rhythm, the same rise and fall in excitability for every cell, as a plain ingredient. With several memories on at once, where does each sit in the rhythm? (The owner hopes, without engineering it, to see memories on concurrently at different phases.)

- **Heat:** C251: radius, cap and tiring together mostly locked neighbours in step; C250: unlinked memories kept offsets.
- **Experiments:** [C253](../../experiments/sketches/C253-a-background-rhythm/)
- **Given by hand:** Memories placed by hand, corners held; the rhythm (a sine wave added to every cell's drive), amplitude, period, tiring, temperature by hand; four memories chosen apart or as neighbours; thresholds for locked and apart fixed before the run; a stability check added after the first run.
- **Closed by OUT-116 · Outcome (worked):** Four memories sharing no cells, tiring, under a weak slow rhythm (A 1, P 60), locked to it (97%) at different points: average gap 0.16 of a cycle, 67% of pairs more than a tenth apart, about one memory on at a time; each memory's point was stable within a run (drift 0.034 between halves against a gap of 0.154). Stronger rhythms pulled them to one point (gap 0.09, 0.07); a fast rhythm barely locked them; without tiring the rhythm did nothing; neighbours sharing cells locked at one shared point (gap 0.02 to 0.06).
- **CLM-118 · Claim:** Memories on concurrently at different phases arise from plain ingredients: memories that share no cells, each with its own cycle from tiring, under a weak, slow background rhythm common to all. A strong rhythm sweeps them to one phase; shared cells merge their phases; without tiring a rhythm has nothing to act on.
- **Contract:** shaped CTR-1 CAP-12; shaped CTR-1 CAP-10
- **Lesson:** A gentle wave lets each memory find its own moment.

### QST-55 · Question: The owner's idea after C253: can a change of content (what is cued) move memories between points in a background rhythm?

- **Heat:** C253: memories sharing no cells, tiring, under a weak slow rhythm, settle at their own stable points in the cycle.
- **Experiments:** [C254](../../experiments/sketches/C254-content-and-phase/)
- **Given by hand:** As C253; the changes (swap, add, remove, re-cue from another corner, add a memory sharing cells) made by the code at sweep 800; 200 sweeps to settle; the locking threshold from C253. Nothing changed after the run.
- **Closed by OUT-117 · Outcome (worked):** Re-cueing a memory from a different corner moved its point by 0.134 of a cycle (an unchanged memory drifted 0.025); adding a memory sharing cells with A moved A by 0.129 to sit with the newcomer (0.056 apart). Swapping, adding or removing memories that share nothing left the others in place (0.024 to 0.045, control 0.040), and a newcomer took its own point (0.147 from the one it replaced), not the vacated one.
- **CLM-119 · Claim:** A memory's point in a background rhythm is set by its own content (which of its cells are held) and by what it shares cells with: changing either moves it between phases, while memories that share nothing are indifferent to each other's arrival and departure. Phases here are not slots shared out among memories.
- **Contract:** shaped CTR-1 CAP-12; shaped CTR-1 CAP-10
- **Lesson:** Content sets the phase.

### QST-56 · Question: The owner's: how does travelling completion on the sheet behave with competition run as dynamics (local inhibition between cells that don't belong together), alone and when two fronts meet?

- **Heat:** C246 met travelling completion only with a cap applied as a rule, which stopped the leak and the front together.
- **Experiments:** [C255](../../experiments/sketches/C255-travelling-completion-and-competition/)
- **Given by hand:** Local inhibition added to the gated substrate (a cell loses β per active non-partner within r; partners from built gates); β, r, temperature by hand; memories placed by hand, corners held; a check on an asymmetry added after the first run (it was the sample).
- **Closed by OUT-118 · Outcome (worked):** One front at r 6: spill fell from 4.5 memory-sizes to 0 with recall unchanged (about 60% near, 47% far): competition sorting by belonging kept the front and cut the leak. At r 4 it stopped the flood (13.9 to under 0.1) but halved the front (86% · 76% to about 46% · 24%), which had been helped by neighbouring memories' cells. Two overlapping memories cued from opposite corners, which both filled in and mixed without inhibition, stopped short of each other with it: 78 to 86% of the stretch between them stayed empty, facing halves 10 to 28%, with strain nearer the line between them at r 4. β from 0.5 to 2 made little difference.
- **CLM-120 · Claim:** Local inhibition that spares partners is competition by belonging, not by strength: at a suitable radius it keeps travelling completion clean without shortening it. Two fronts meeting under it stop apart, leaving an empty boundary marked by strain; neither invades. Its strength hardly matters once present.
- **Contract:** confirmed CTR-1 DEF-3; shaped CTR-1 CAP-2; shaped CTR-1 CON-18
- **Lesson:** Two fronts stop apart, with strain between.

### QST-57 · Question: After the owner's question about brain rhythms: can inhibition with a delay (feedback inhibition building and fading over a few sweeps) make the substrate produce rhythms of its own?

- **Heat:** Every competition so far acted within a sweep, so the only rhythm the substrate made itself was tiring's slow one; in brains fast rhythms come from delayed excitation-inhibition loops.
- **Experiments:** [C256](../../experiments/sketches/C256-delayed-inhibition/)
- **Given by hand:** Delayed inhibition added to the gated substrate (each cell's inhibition follows the count of active cells within r with lag τ); β, τ, temperature by hand; memories placed by hand, corners held; Part B's setting by a rule fixed before running; a check leaving held cells out of the inhibition count added after the first run.
- **Closed by OUT-119 · Outcome (not borne out):** No rhythm of its own appeared: activity settled at a lower level (cue left out of the count: 31%, 20%, 11% on for β 0.25, 0.5, 1) with weak irregular fluctuations (rhythm 0.11 to 0.26) and periods that didn't follow τ (1 to 8). Counting the always-on held cue silenced the memory from β 0.5. Inhibition removed spill entirely. Four memories without tiring under a slow wave locked to it at one shared point (gap 0.06). The nesting reading proved unreliable at this activity.
- **CLM-121 · Claim:** Delayed, non-choosy inhibition acts as a damper on this substrate, setting a steadier, lower level and removing spill, not as a pacemaker: gradual, stochastic gated excitation and smoothed inhibition meet at a balance rather than overshooting. A constant input that feeds inhibition can silence what it cues.
- **Contract:** shaped CTR-1 DEF-9; shaped CTR-1 CAP-12
- **Lesson:** A late brake steadies; it doesn't swing.

### QST-58 · Question: The owner's choice: what do short-term changes in the connections (gates weakening or strengthening briefly with use) do, compared with tiring in the cells?

- **Heat:** All tiring so far (C249 to C254) was in cells; brains have short-term depression and facilitation in their connections too.
- **Experiments:** [C257](../../experiments/sketches/C257-tiring-connections/)
- **Given by hand:** A per-gate factor added to the gated substrate (used gates depress or facilitate, unused recover towards 1), rates, maxima, recovery by hand; memories and cues placed by hand; a check reading recall at its best sweep added after the first run, since depression switched memories off again during recall.
- **Closed by OUT-120 · Outcome (worked):** Depressing connections made a held memory blink as one (synchrony 0.94 to 0.97, rhythm 0.68 to 0.83, periods 30 to 48 sweeps) and brought back the two-memory relations (sharing: in step 0.97; rivals: alternating, one on 57% of sweeps). After a memory was used and everything switched off, facilitating connections let a two-place cue, normally useless (0%), bring it back completely for 50 to about 100 sweeps; depressing connections made a three-place cue, normally enough (100%), fail for a memory used 0 or 20 sweeps earlier (0 to 2% at best), recovering by 50.
- **CLM-122 · Claim:** Tiring connections behave like tiring cells for activity (blinking, in step, alternating), and add a trace of recent use that outlasts activity: facilitation keeps a used memory easier to bring back with nothing on (working memory without activity), depression makes it harder for a while; how long is set by the connections' recovery, and it matters only for cues near threshold.
- **Contract:** confirmed CTR-1 CAP-12; shaped CTR-1 CAP-10
- **Lesson:** Connections remember what was just used.

### QST-59 · Question: The last of the owner's three brain mechanisms: what does one global dial do that turns completion down while learning (as acetylcholine is thought to in the hippocampus) and back up for recall, on the self-forming sheet?

- **Heat:** C252: a sheet that completed what it was shown before forming stopped learning.
- **Experiments:** [C258](../../experiments/sketches/C258-learning-and-recall-switch/)
- **Given by hand:** C252's world, stream and forming exactly (calibration: the dial at 1 reproduced C252); a completion dial added to the gated substrate (gates count members times the dial), down during each showing, up for forming's check and tests; dial values by hand. Nothing changed after the run.
- **Closed by OUT-121 · Outcome (worked):** With completion turned down while learning, the large-radius sheet kept learning (about 1,050 gates after 50 experiences and 4,700 to 5,200 after 300, against C252's 241) and features came back from 30% (93 to 100%, against 38 to 42%). At r 4 it formed five to six times as many gates and one feature then lit almost every feature in the world (91 to 98%), partners and non-partners alike. A dial of 0.5 behaved like 0. Association still followed position. Forming never stopped, since a fresh partial sample rarely counts as already explained.
- **CLM-123 · Claim:** Turning completion down while learning keeps a substrate learning what completion would cover over, from many partial samples, so things come back from much less of themselves; it learns more of everything within reach (on a small radius, one cue then lights nearly everything), doesn't make co-occurrence count, and removes the natural stop on forming.
- **TRD-18 · Trade-off:** Learning against stopping: with completion on while learning, the substrate stops early (it already knows); with it off, it never stops, and storage grows with the stream.
- **Contract:** shaped CTR-1 CAP-4; shaped CTR-1 GOL-1; challenged CTR-1 OPZ-2
- **Lesson:** Look before you fill in, and you keep learning.

### QST-60 · Question: From physics (the owner's choice): what happens when strain produces heat that spreads over the sheet and cools, and each cell's noise follows the heat where it sits?

- **Heat:** Temperature had always been one fixed number; the owner's parked idea: strain in one place, heat propagating out from it.
- **Experiments:** [C259](../../experiments/sketches/C259-heat-that-spreads/)
- **Given by hand:** C255's sheet and inhibition; heat rules (+1 per strained cell per sweep, spread 0.2, cool 0.1) and the heat-to-noise link by hand; held corners; strain read within 16 cells of the cued memories. Nothing changed after the run.
- **Closed by OUT-122 · Outcome (not borne out):** Heat melted rather than reorganised: between two meeting fronts the empty stretch grew (67% to 81% from no heat to k 2) and both memories eroded (facing halves 42% and 31% to 18% and 21%), while strain stayed at 13 to 15 cells; heat pooled only slightly at the boundary (7.0 to 7.4 cells from the midpoint against 7.5 to 8.3 for active cells). For one front, heat melted the far side (28% to 9%) and raised strain (3.4 to 6.3): noise let rivals flicker on, refusing more of the memory, making more heat.
- **CLM-124 · Claim:** Heat from strain that acts only on noise melts rather than resolves: it erodes memories around a misfit and widens the boundary between rivals without reducing the strain, and heat and strain can feed each other. In the theory heat loosens structure, which this substrate never did; this was heat without plasticity.
- **Contract:** challenged CTR-1 DEF-2; shaped CTR-1 CAP-7; confirmed CTR-1 DEF-3
- **Lesson:** Heat that only shakes, melts.

### QST-61 · Question: The owner's two pictures, both held loosely: does heat from strain, given plasticity (forming where hot), reconfigure structure until things fit, or build patches over the symptom?

- **Heat:** C259: heat acting only on noise melted memories and left strain in place; heat without plasticity.
- **Experiments:** [C260](../../experiments/sketches/C260-heat-with-plasticity/)
- **Given by hand:** C259's heat; forming where heat ≥ 1 (bind what is on within r, every 10 sweeps, unless 80% explained), additive only; a wrong memory F overlapping X, and two rival memories, placed by hand; held cues; tests with heat effects off. Nothing changed after the run.
- **Closed by OUT-123 · Outcome (not borne out):** Heat alone hardly triggered forming (about 1 gate per episode): heat is made by strained cells, which are refused and so off, and forming binds what is on. With heat also raising noise, refused cells flickered on and were bound with the cells refusing them (49 gates with the wrong memory): afterwards recalling X brought 17% of F's own cells (0% otherwise) and strain on recall tripled (16.5 against 5.7), while heat during the episode rose (62 to 163). With two rivals the effect was small (1 to 2% cross-recall). Neither a repair nor a patch that relieved heat: the conflict was built into the structure.
- **CLM-125 · Claim:** Heat sits where cells are refused, so plasticity triggered by heat finds little to bind; when noise brings refused cells on and forming binds them, it joins the two sides of the misfit, carrying the conflict into future recall with more strain. Additive forming at the site of a misfit is not a repair on this evidence; where a repair would come from is open.
- **Contract:** challenged CTR-1 CON-6; challenged CTR-1 CAP-7; shaped CTR-1 DEF-2
- **Lesson:** Learning where it's hot binds the conflict in.

### QST-62 · Question: From the physics list: started from a random jumble with no cues, does a sheet of memories form domains that coarsen when quenched, or freeze; and does a slow anneal end cleaner than a quench?

- **Heat:** C259 and C260: heat from strain shook activity and built structure; the cooling half of the owner's anneal picture untested.
- **Experiments:** [C261](../../experiments/sketches/C261-domains-quench-and-anneal/)
- **Given by hand:** C255's sheet (local memories, gates r 4, inhibition between non-partners) with no new mechanism; half the cells on at random to start; four schedules (0.1, 0.25, 0.5, an anneal 1.0 to 0.1) over 1024 sweeps; 100 and 300 memories; 8 trials. Nothing changed after the run.
- **Closed by OUT-124 · Outcome (not borne out):** No domains or coarsening. Inhibition cleared the jumble in one sweep at every temperature; cold stayed silent. At 0.5 with 300 memories, memories lit from noise and spread into one connected territory (86 holders, largest group 85), strain rising with them (430, about five per holder) and never shrinking. The anneal lit 111 while hot and then froze: 118 holders and 579 strained cells locked in at 0.1, where the cold quench was empty.
- **CLM-126 · Claim:** A sheet of memories with inhibition doesn't hold disorder: it clears it, and memories light from heat rather than from a jumble, spreading along shared cells. Strain grows with what is lit and does not coarsen, since walls are fixed by where memories sit. Slow cooling freezes in what heat built, strain included: cooling locks this substrate rather than letting it settle.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Cooling locks in what heat lit, strain and all.

### QST-63 · Question: From the physics list: poked in one place, does a quiet sheet of memories give avalanches of every size (a tipping point, criticality), only small ones, or fizzles and sheet-wide runs?

- **Heat:** C261: at a warm temperature with 300 memories, activity lit from noise spread across the sheet; cold stayed silent.
- **Experiments:** [C262](../../experiments/sketches/C262-avalanches/)
- **Given by hand:** C255's sheet with no new mechanism; temperature 0.1; a poke of 8 cells of one memory held 3 sweeps on a cleared sheet; run until 3 quiet sweeps or 300; 100, 200, 300, 400 memories; 128 pokes each. Nothing changed after the run.
- **Closed by OUT-125 · Outcome (not borne out):** Below the tipping point at every density: the largest avalanche was 255 cells (6% of the sheet), and none ran sheet-wide. Denser packing widened the spread (fizzled 71% to 39%, mean size 6 to 24, largest 34 to 255), with counts falling gradually over five doubling bins at 400 but cut off well short of the sheet. A poke rarely completed its own memory. About half left a few cells holding themselves on afterwards.
- **CLM-127 · Claim:** At a cold temperature, the sheet is subcritical at every density tried; density brings it towards the edge without reaching it, and against C261, temperature appears the stronger dial. Nothing in the substrate holds it at the edge by itself: that would need something that pushes back against spread.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Cold, every poke stays local; nothing finds the edge by itself.

### QST-64 · Question: From the physics list: if activity is conserved (a fixed number of tokens passed between cells, to neighbours or anywhere), how do recall, strain and competition between cues change?

- **Heat:** Caps (C246, C247) limited how much was on but let any cell light at once; C262 found the sheet keeps disturbances local when cold.
- **Experiments:** [C263](../../experiments/sketches/C263-conserved-activity/)
- **Given by hand:** C255's sheet; a token passes from cell a to cell b with probability σ of the drive difference, one attempt per token per sweep; 16, 64, 256 tokens, local or global moves, against the ordinary sheet; tokens scattered at the start; temperature 0.25; 200 sweeps; 16 trials. Nothing changed after the run.
- **Closed by OUT-126 · Outcome (partly):** Recall became slow transport: with 64 global tokens X reached 30% by sweep 200 (still rising) against 28% within 10 sweeps on the ordinary sheet; local moves rarely reached X at all. Forced to hold 256, recall rose above the ordinary sheet (49% against 44%; two cues 56% and 55% against 35% and 40%), but strain rose about tenfold (59 against 5), most surplus away from either memory. Local moves eased that strain over time (55 to 31); global didn't. Two scarce-token cues shared about evenly: no winner taking all, and no shadow.
- **CLM-128 · Claim:** With activity conserved, recall becomes a search, set by transport rather than by how strongly a cue calls. The ordinary sheet chooses to keep little on; holding more raises recall at the cost of strain in refused places. Local adjustment eases that strain over time where long jumps don't.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Conserved, recall is transport: slow, and paid in strain when forced.

### QST-65 · Question: From the physics list: does a tiring memory, which blinks at a rhythm of its own, resonate with a rhythmic push (answer most near its own rhythm) and take the push's beat?

- **Heat:** C249: a tiring memory blinks as one, faster for faster tiring; C253: a weak, slow background rhythm locked tiring memories, fast ones hardly.
- **Experiments:** [C264](../../experiments/sketches/C264-resonance/)
- **Given by hand:** C253's sheet; one memory cued; tiring on every free cell; push: a sine wave added to every free cell's drive, A 0.5 and 1, periods 12 to 192; 6 trials. Check after the first run (disclosed): first run (third cued, tiring 1 and 4) left the memory mostly dark with no rhythm; check cued half and used tiring 0.25, 0.5, 1, as C249.
- **Closed by OUT-127 · Outcome (borne out):** In the check, response peaked near each memory's own rhythm and moved with it: tiring 0.25 (own about 62 sweeps) peaked at pushes of 56 to 64 (0.69 and 0.83 of full swinging), 0.5 (own about 50) at 40 to 48 (0.53, 0.74), 1 (own about 44) at 40 (0.31, 0.54), falling away on both sides (0.08 to 0.32 at 12 and 192). It took the push's beat over a band around its own, wider at the stronger push. Fast pushes were ignored. How much it was on didn't change. The first run, with no oscillator, showed nothing.
- **CLM-129 · Claim:** A tiring memory is a real oscillator and resonates: its answer to a rhythmic push peaks near its own rhythm, which tiring sets, and it entrains over a band that widens with the push's strength. The push changes when a memory is on, not how much. It needs a real oscillator first: too much tiring for the cue leaves a dark memory that answers nothing.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A tiring memory rings at its own rhythm and answers pushes near it.

### QST-66 · Question: With tiring the same for every cell, does anything about a memory's structure, its cue or its surroundings change the rhythm it blinks at?

- **Heat:** C264: a tiring memory resonates with a push near its own rhythm; the owner wondered about selection by rhythm across the substrate (not chased, as asked).
- **Experiments:** [C265](../../experiments/sketches/C265-what-sets-a-rhythm/)
- **Given by hand:** C264's check setup (r 8, no inhibition, tiring 0.25); one memory cued, no push; one thing changed at a time from a base (48 cells, patch 8, half cued, 100 others): size 24/48/96, patch 5/8/12, cue a third/half/two thirds, 30/100/300 others; 8 trials each; then 128 of a sheet's own memories against their overlap. Nothing changed after the run.
- **Closed by OUT-128 · Outcome (borne out):** Size, compactness and cue set the rhythm: 24, 48, 96 cells gave periods of about 50 (erratic), 65, 95 (tight); patch 5 about 102 (steady, rhythm 0.80), patch 12 erratic (0.37); a third, half, two thirds cued gave 88 (erratic), 65, 43. Crowding (66, 65.5, 69.5) and overlap with quiet neighbours (thirds 70, 69, 66.5; correlation −0.15) didn't. Ordinary memories on one sheet already ranged 57 to 82 across the middle half, unexplained by overlap.
- **CLM-130 · Claim:** Even with uniform tiring, a memory's rhythm is its own: bigger and more compact memories blink slower and steadier, small or spread ones fast or erratic, and a stronger cue speeds the beat; quiet neighbours and crowding don't change it. Read as how firmly a memory holds itself up against how hard it's relit.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A memory's rhythm comes from its own shape and its cue, not its neighbours.

### QST-67 · Question: What happens to memories' own rhythms when a neighbouring memory is active too: far apart, close without sharing, or overlapping; alike or different in size; as rivals or not?

- **Heat:** C265: a memory's rhythm is set by its size, compactness and cue, not by quiet neighbours; C250 (older setup): sharing gave in-step, rivals took turns.
- **Experiments:** [C266](../../experiments/sketches/C266-rhythms-side-by-side/)
- **Given by hand:** C265's sheet with 100 background memories; two test memories placed by hand (32, 10 sharing nothing, or 6 apart), 48 and 48 or 48 and 96 cells, half of each held; inhibition between non-partners within 4, β 1, off or on; each run alone and together; 8 trials. Nothing changed after the run.
- **Closed by OUT-129 · Outcome (partly):** Far pairs stayed independent. Overlapping pairs without rivalry blinked in step (0.95) at a compromise rhythm (95 and 124 alone, both 105.5 together). Near rivals took turns (both on 1 to 3%; in step −0.42, −0.72), and the smaller memory slowed to the bigger's pace (88.5 to 109.5, the bigger 108.5) in 6 of 8. Overlapping rivals sped up (94.5 and 124 alone, both 81 together). Unexpectedly, near pairs with no link and no rivalry were loosely pulled together (5 of 8; in step about 0.3), probably through background memories (unchecked).
- **CLM-131 · Claim:** Active neighbours shape rhythm by relationship: sharing cells gives one in-step rhythm between the two; rivals alternate at the bigger, steadier memory's pace; overlapping rivals run faster than either alone; far ones stay independent. Close memories with no direct link still pull loosely together, likely through the substrate's other memories, which would make rhythm a property of neighbourhoods.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Neighbours set the beat: in step if sharing, turns if rivals.

### QST-68 · Question: What carries the pull between close memories with no link (C266), and with many memories active on one sheet, do rhythms converge, form regions, or travel?

- **Heat:** C266: close memories with no shared cells and no rivalry were still loosely pulled together; sharing gives in-step, rivals alternate.
- **Experiments:** [C267](../../experiments/sketches/C267-rhythm-across-a-sheet/)
- **Given by hand:** C266's setup. Part 1: near pairs with the background full, without bridges (memories sharing cells with both), only bridges, or none; 12 trials. Part 2: 40 of 100 memories half cued, together and each alone, rivalry off and on; 4 sheets. Nothing changed after the runs.
- **Closed by OUT-130 · Outcome (partly):** Bridges carried the pull: in step 0.41 with the full background, −0.02 without the bridges, 0.31 with only them (48 and 96 cell pair). Without rivalry, 40 active memories converged on one faster rhythm (alone 52–80, together 44–55) and formed regions up to 33 of 40, in-step falling with distance but above zero even 24+ apart. With rivalry, rhythms broke up (together 42–163), in step near zero even across shared cells, groups mostly pairs, and clean pairwise alternation didn't scale. No travelling waves either way.
- **CLM-132 · Claim:** Rhythm passes between memories through those that bridge them, so without rivalry chains of shared cells pull many active memories onto one faster, shared rhythm over regions of the sheet. With rivalry, many active memories don't settle: rhythms spread and fall out of step. The balance between sharing and rivalry decides whether a sheet hums as one or breaks into many.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Shared cells make a sheet hum as one; rivalry breaks it apart.

### QST-69 · Question: Between no rivalry (one shared rhythm over regions) and full rivalry (rhythms broken apart), how do regions of shared rhythm give way, and is there a middle with clean regions?

- **Heat:** C267: with 40 memories active, no rivalry gave regions up to 33 of 40 in step; β 1 broke rhythms apart.
- **Experiments:** [C268](../../experiments/sketches/C268-between-hum-and-break/)
- **Given by hand:** C267 Part 2's sheet; 40 of 100 memories half cued; inhibition between non-partners within 4 at β 0, 0.1, 0.2, 0.35, 0.5, 0.75, 1; 6 sheets; a viewer recording one sheet at 0, 0.35 and 1 (chosen beforehand). Nothing in the run changed after it; viewer colours adjusted (disclosed).
- **Closed by OUT-131 · Outcome (not borne out):** Regions broke up gradually and early: largest per sheet 9 to 25 at β 0, 5 to 12 at 0.1, 3 to 8 at 0.2, two to four from 0.35, with 21 to 31 of 40 alone. In-step through bridges went first (not sharing, close: 0.22, 0.11, 0.00 by 0.2), direct sharing later (0.55, 0.40, 0.20). Taking turns peaked at 7%. Rhythms slowed and spread (middle half 38–55 to 42–147), on fell 69% to 37%. No middle with clean regions. No rivalry was already a patchwork of several regions, some at different beats, correcting C267's single hum.
- **CLM-133 · Claim:** Without rivalry, active memories form a patchwork of in-step regions, some at different beats, with activity spilling into uncued memories between them. Rivalry dissolves it gradually and early, cutting the indirect links through bridges before direct sharing; no middle strength gave neat regions, and taking turns never became the pattern.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A little rivalry cuts the bridges, and the patchwork dissolves.

### QST-70 · Question: With the cue flashed and then let go (nothing held), what does the substrate do by itself: hold the memory, keep blinking, fade, or wander?

- **Heat:** Every experiment from C249 to C268 held its cues for the whole run; C265 found the cue sets the rhythm.
- **Experiments:** [C269](../../experiments/sketches/C269-cues-let-go/)
- **Given by hand:** C265 to C268's sheet; half a memory held for 5, 20 or 100 sweeps, then released, 600 sweeps after; tiring none or 0.25; rivalry off or on; one memory (12 trials) and forty at once (4 sheets). Nothing changed after the run.
- **Closed by OUT-132 · Outcome (partly):** Two fixed outcomes, nothing between. Without tiring, a flashed memory stayed fully on to the end in every trial; forty flashed with no rivalry flooded the sheet (58.5 of 60 never-cued memories lit) and stayed. With tiring, a memory lasted a median of 32, 17.5 and 2 sweeps after flashes of 5, 20 and 100, with zero relightings in 72 trials; forty flashed were all dark by 50 sweeps after release, with or without rivalry. Nothing wandered.
- **CLM-134 · Claim:** Without a held input, the substrate either latches (untired, a lit memory stays on indefinitely) or goes dark (tired, one round and done). The blinking, rhythms, resonance and regions of C249 to C268 were driven by the held cue relighting tired memories: responses to a steady input, not self-sustained. Memories lit together tire together and don't keep each other going.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Let go of the cue and it latches or goes dark; the rhythm was the cue's.

### QST-71 · Question: The first developmental experiment: can a blank sheet (no memories), with local encouragement and farther-reaching rivalry, form a pattern of activity that bonding turns into assemblies nobody placed, and do they behave like memories?

- **Heat:** C267 and C268: rivalry and sharing shape regions; C252: a sheet can form memories from what it is shown; the owner's developmental-biology question.
- **Experiments:** [C270](../../experiments/sketches/C270-patterns-that-become-assemblies/)
- **Given by hand:** A blank 64 × 64 sheet, each cell with one gate of its neighbours within 2 (t 0.25); rivalry from non-partners within 4, 6 or 8 (β 0.5) or none; tiring none or 0.25; temperature 0.3; 20% random start; pattern 300 sweeps, bonding 600, then a memory test. Check after the first run (disclosed): rivalry growing from 0 over the pattern stage. Diagnostic after (disclosed): cells on through that stage.
- **Closed by OUT-133 · Outcome (not borne out):** No assemblies grew in any setting: the sheet ended all on (no rivalry; no gates formed) or all dark (rivalry from the start, or tiring), so the memory test had nothing to test. With rivalry growing, the diagnostic found a long in-between stretch: from a flood, a few hundred cells stayed on (R 4: 554, 298, 79 at sweeps 150, 200, 250) before dying out near rivalry 0.4, after which bonding began on an empty sheet.
- **CLM-135 · Claim:** At a fixed balance, a blank sheet with local encouragement and wider rivalry ends all on or all dark, the third time this arc the substrate has shown two resting states with nothing stable between. A slowly changing balance passes through a stretch where activity coexists with darkness; whether it holds a pattern, and whether bonding there grows memory-like assemblies, is open (backlog B-18).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fixed balance: all on or all dark; the window lies in between.

### QST-72 · Question: Mapped across rivalry's strength, what lives between flood and darkness on a blank sheet with local encouragement and farther-reaching rivalry, does bonding turn it into assemblies, and do they behave like memories?

- **Heat:** C270: at a fixed balance the blank sheet ended all on or all dark; with rivalry growing, a long in-between stretch went unexamined (backlog B-18).
- **Experiments:** [C271](../../experiments/sketches/C271-the-in-between-window/)
- **Given by hand:** C270's blank sheet (gates of neighbours within 2, t 0.25; temperature 0.3; no tiring); rivalry from non-partners within 4 or 8, grown from 0 over 150 sweeps then held at 0.05 to 0.45 in nine steps chosen beforehand; 600 sweeps held, 600 bonding (C270's rule), then a memory test; 3 runs per step. One extra viewer recording added after, disclosed.
- **Closed by OUT-134 · Outcome (borne out):** Every pre-set mark of "something emerging" was met in the window. Reach 8: steady at 0.05 to 0.25 (5 of 9 steps); from 0.1 to 0.25, about 19 to 23 evenly spaced spots (about 13 apart, every run); bonding grew 17 to 24 similar assemblies (16 to 40 cells) that completed 100% from a third, with spill 0.01 at 0.1 to 0.15, and neighbour pairs both completed every time. Reach 4: steady only at 0.2 and 0.25; one giant assembly at 0.2; at 0.25 uneven assemblies (39 to 511), completion 56%, spill 0.65, neighbours competing (one only in 40% of pairs). Flood below, darkness from 0.35.
- **CLM-136 · Claim:** Between flood and darkness, a blank substrate with local encouragement and farther-reaching rivalry forms evenly spaced spots by itself, and bonding turns them into separate assemblies that complete from a part and coexist: a substrate can lay out its own memory structure before any experience. Rivalry's reach sets the window's width and the assemblies' cleanliness: wide and neat when it reaches far, a sliver with uneven, competing assemblies when it reaches near.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** In the balance, a blank sheet lays out its own recallable assemblies.

### QST-73 · Question: Between latch and dark (C269), mapped across tiring, recovery and temperature: can activity keep itself going after cues let go, in one memory or many?

- **Heat:** C269: at one setting, a released memory latched (untired) or went dark (tired); C270 and C271: interesting behaviour lives in a balance, found by mapping.
- **Experiments:** [C269](../../experiments/sketches/C269-cues-let-go/)
- **Given by hand:** C269 Part 3, added in place (Parts 1 and 2 unchanged): one memory flashed and released over tiring 0 to 0.25, recovery 0.9 to 0.99, temperature 0.25 to 0.5 (6 trials each); forty memories flashed at staggered times over tiring and temperature (3 sheets); a disclosed diagnostic after: tiring 0.02 to 3,000 sweeps with switches counted each way.
- **Closed by OUT-135 · Outcome (partly):** One memory never relit (0 in 288 trials): it lasted in proportion to tiring (about 19, 65, 150, 400 and 800+ sweeps at 0.25, 0.1, 0.05, 0.02, 0.01), whatever the temperature or recovery. Forty staggered memories flooded the sheet; tiring 0 latched, 0.05 and up died; at 0.02 activity survived with real relighting for 3,000 sweeps in 4 of 9 long runs (lit memories waxing and waning, e.g. 38, 55, 63, 38, 53, 64), at temperatures 0.35 and 0.5, and died in 5, two all at once.
- **CLM-137 · Claim:** A lone memory after its cue lets go is a timer set by tiring; it never relights. Many overlapping memories with gentle tiring can relight one another and keep activity going with no input, the first self-sustained activity of the arc, but only in a narrow band and not reliably. Again the interesting behaviour lived in the balance.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Alone a memory is a timer; together, in the balance, they keep each other going.

### QST-74 · Question: Mapped along temperature, does a poked sheet of memories reach the edge where avalanches of every size appear, and where is it?

- **Heat:** C262 Part 1: at temperature 0.1 every density was below the tipping point; C261: a warm sheet lit and spread everywhere; mapping found balances in C271 and C269 Part 3.
- **Experiments:** [C262](../../experiments/sketches/C262-avalanches/)
- **Given by hand:** C262 Part 2, added in place (Part 1 unchanged): temperature 0.1 to 0.5 in eight steps at 300 and 400 memories; 48 pokes per setting; size counted as cells on 3+ sweeps in a row; an unpoked control per sheet; 200-sweep limit. Nothing changed after the runs.
- **Closed by OUT-136 · Outcome (partly):** At 400 memories, temperature 0.2 gave avalanche sizes spread over seven doubling bins (8 to 634 cells, mean 108) against an unpoked control of 21 and 29, and 0.25 a broad spread with a second bump at the largest sizes (mean 246, control 49 and 95); from 0.3 the control caught up (289 to 1,421) and pokes tracked noise. At 300 memories noise grew with the avalanches from 0.2, so no band stood out. The change was gradual; the shape was not a clean power law.
- **CLM-138 · Claim:** With memories dense enough, a band of temperature exists where one poke can set off avalanches from small to large, well above what noise alone does: where a poke's spread outruns the sheet's self-lighting. With sparser memories the two arrive together and there is no band. The edge is found by mapping; nothing holds the substrate there by itself.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Dense enough and warm enough, one poke can set off any size of avalanche.

### QST-75 · Question: When a world arrives, does a substrate use the assemblies it laid out for itself (C271), reshape them or ignore them, and does starting with them change what it learns?

- **Heat:** C271: a blank sheet in the balance grew evenly spaced, recallable assemblies before any experience; C252: a sheet forming memories from a world associated by place, not co-occurrence.
- **Experiments:** [C272](../../experiments/sketches/C272-grown-assemblies-meet-a-world/)
- **Given by hand:** C252's world (12 features, 18 usual pairs, 300 experiences on a cleared sheet, forming within 4) on three sheets: blank; local encouragement only (each cell's gate of neighbours within 2); grown (C271 at reach 8, β 0.15); one set of dynamics for all (t 0.25, temperature 0.3, rivalry within 8 at β 0.15); 3 trials. Nothing changed after the runs.
- **Closed by OUT-137 · Outcome (not borne out):** Grown and encouragement-only sheets learned nearly the same (means after 300: feature completion 70% against 73%, usual partners 49% against 53%, others 49% against 54%, lit outside features 15.7 against 16.4 times a feature, world gates 1,394 against 1,397). About 7 of 22 to 24 grown assemblies sat under a feature and were used; the rest were untouched; all still completed 100%. Where they overlapped, feature and grown assembly lit each other (36 to 68%; 18 to 49%, rising). Encouragement made learning spread far beyond what was shown (750 to 820 world gates outside features; none on the blank sheet). No sheet learned co-occurrence.
- **CLM-139 · Claim:** Assemblies a substrate lays out before experience are absorbed where experience overlaps them and ignored elsewhere; they don't change what is learned, though where they overlap, world memories and ready-made ones bind in both directions. Plain local encouragement under every cell is the larger effect: learning spreads far beyond what is shown. Co-occurrence left no trace on any sheet.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Ready-made assemblies were absorbed where the world landed, else ignored.

### QST-76 · Question: The first architectural experiment, with activity set aside: can identical cells become different kinds by local signalling, and can kinds then sort into regions by stickiness, by cells moving or by connections choosing partners?

- **Heat:** The owner's architectural direction after C272: how cells interacting by simple local rules organise a substrate into parts that differ in kind (the agreed meaning of architecture).
- **Experiments:** [C273](../../experiments/sketches/C273-kinds-and-sorting/)
- **Given by hand:** A 64 × 64 sheet, no activity. Stage 1: lateral-inhibition signalling (signal → 1/(1+(n/0.35)^h)), reach 1 to 3, steepness 2 to 8, 400 steps, 3 sheets. Stage 2 from the reach-2, steepness-8 sheets: cells swapping places, or fixed cells' 8 connections within 4 choosing partners, under six stickiness arms, temperature 0.3, 2,000 sweeps. Nothing changed after the run.
- **Closed by OUT-138 · Outcome (partly):** Kinds formed only in a band: salt-and-pepper (48% A) at reach 1 with steepness 4 or 8; a very regular fine maze (41% A, repeating every 2.6 cells) at reach 2, steepness 8; uniform at reach 2 below 8 and at reach 3. Moving cells sorted into regions, furthest at weak stickiness (48% of A on a border, 16 clusters), frozen at strong (80%). Fixed cells sorted their connections to 65%, 82% and 95% like to like (chance 51%), with each kind still one network spanning the sheet.
- **CLM-140 · Claim:** Identical cells become different kinds by local signalling only in a band of reach and steepness. Kinds that can move sort into regions with borders, best with a light preference (a strong one freezes). Kinds that can't move sort their connections instead, giving two networks threaded through the same space: architecture in the wiring, with the cells interleaved.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Cells become kinds in a balance; fixed, they sort their wiring into two networks.

### QST-77 · Question: With activity set aside, what shapes of wiring emerge when connections grow by a rich-get-richer rule, with or without a limited supply, and do cells become different kinds by how they're wired?

- **Heat:** C273: the most striking architecture appeared in wiring (connections sorting into two interleaved networks); backlog B-21.
- **Experiments:** [C274](../../experiments/sketches/C274-connections-that-grow/)
- **Given by hand:** An empty 64 × 64 sheet; 32,768 connections added one at a time, a random cell picking a partner within reach 4, 16 or the whole sheet with chance in proportion to (received + 1)^α, α 0 to 2, cap none or 32; 3 sheets. One look at saved data after the run (disclosed): the spread of connections received.
- **Closed by OUT-139 · Outcome (partly):** A gentle pull (α 0, 0.5) gave one hump, almost no cell left out, no hubs. A strong pull (α 1.5, 2) left 1,000 to 3,000 cells receiving none. At reach 4 and α 2 the spread had two humps (1,775 receiving none, 483 receiving 32 to 48): receivers and pure senders. At reach 16, a few giants (up to about 785) and a long tail; across the sheet, one cell received from all 4,095 others. Hubs linked to hubs far above chance (54 to 93%). Hubs showed no regular spacing (prominence at most 2.1).
- **CLM-141 · Claim:** A strong rich-get-richer pull splits identical cells into kinds by wiring alone: within a short reach, full receivers and pure senders; across a wide reach, a few giants and a long tail. A gentle pull gives only a smoother spread. The receivers aren't laid out in any pattern: this is architecture in kinds of cell, not in space.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Rich get richer splits cells into receivers and senders by wiring alone.

### QST-78 · Question: Frontier F-01: can each cell adjusting its own sensitivity towards a modest level of activity keep a substrate in the interesting band by itself, across a wide range of settings, and bring it back when pushed out?

- **Heat:** Across the arc, interesting behaviour lived only in narrow bands found by mapping (C262, C264, C269, C271, C273); nothing held the substrate there.
- **Experiments:** [C275](../../experiments/sketches/C275-a-substrate-that-keeps-its-balance/)
- **Given by hand:** C271's blank sheet at reach 4, started at full rivalry from a 20% random start; per-cell offsets (a lab addition), each cell's running average of being on (rate 0.01) moving its offset by speed × (average − target); rivalry 0.05 to 0.45, self-balancing off or on at targets 0.05, 0.1, 0.2 and speeds 0.01, 0.05; a wipe at 1,500, a flood at 2,000; 2 sheets. One look at saved recordings after (disclosed).
- **Closed by OUT-140 · Outcome (borne out):** Off: steady spots only at rivalry 0.2 and 0.25; flood below, darkness above; a wipe left every setting dark. On: from 0.2 to 0.45, at every target and speed, steady spots near the target share (3 to 7%, 8 to 17%, 19 to 23%), recovering after wipe and flood to within a few points. The target set how much, not the working range. At 0.05 and 0.1 it failed: cells regulated in unison and the whole sheet went from flood to dark at once (trace: all off at sweep 400).
- **CLM-142 · Claim:** Cells each nudging their own sensitivity towards a modest level of activity keep a substrate in the interesting band across most of the range, and bring it back after it's wiped or flooded: the balance earlier found by mapping, now found by the substrate. Where nothing makes neighbours differ, self-balancing makes them move together and the sheet swings as one. The layout of activity seems to leave a trace in cells' sensitivity (seen, not measured).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Cells minding themselves keep the sheet in the band, if something makes them differ.

### QST-79 · Question: Does C275's self-balancing, unchanged, find and hold the band on C269's memory sheet (cues let go: latched, dark, or circulating at one hand-found tiring), without that setting being picked by hand?

- **Heat:** C275: self-balancing held a blank sheet with rivalry in its band across most of the range, but made cells move in unison at weak rivalry.
- **Experiments:** [C276](../../experiments/sketches/C276-balance-on-memories/)
- **Given by hand:** C269 Part 3's sheet (no rivalry), flashes and map (tiring 0 to 0.25, temperature 0.25 to 0.5, 3 sheets; and one memory, 4 trials); C275's self-balancing unchanged at targets 0.1, 0.2 and speeds 0.01, 0.05. Outcome labels re-read after the runs (disclosed): whole-sheet swings separated from circulation.
- **Closed by OUT-141 · Outcome (not borne out):** Off reproduced C269 (latched at tiring 0; circulating in 4 of 9 runs at 0.02; dark above). On, no setting latched or circulated: runs ended dark or swinging, nearly every memory switching on together and off together (about +100 and −100 per 1,000 sweeps; e.g. 0, 100, 0, 100, 0, 100 lit every 500 sweeps). The hand-found circulation at 0.02 was lost. One memory relit (up to 4 times) only when 99 others lit with it.
- **CLM-143 · Claim:** On overlapping memories with no rivalry, self-balancing doesn't hold a band: cells regulate in unison and the whole sheet swings between flood and darkness on a slow cycle, erasing the out-of-step tiredness that circulation needed. Local self-balancing finds a band only where something makes neighbouring parts differ.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Without rivalry, self-balancing makes the whole sheet swing as one.

### QST-80 · Question: With rivalry added to C269's memory sheet, does C275's self-balancing find and hold the band where memories keep circulating with no cue, across tiring, where without rivalry it swung (C276)?

- **Heat:** C275: self-balancing settled a sheet with rivalry; C276: on memories without rivalry it made the sheet swing as one and lost the hand-found circulation.
- **Experiments:** [C277](../../experiments/sketches/C277-balance-rivalry-and-memories/)
- **Given by hand:** C269 Part 3's sheet and staggered flashes, temperature 0.35; rivalry within 4 at 0, 0.25, 0.5, 1; tiring 0, 0.02, 0.1; self-balancing off, target 0.1 speed 0.01, or target 0.2 speed 0.05; 3 sheets; labels (latched, dark, swinging, circulating, still) fixed beforehand. One viewer recording after (disclosed).
- **Closed by OUT-142 · Outcome (borne out):** Fast self-balancing with rivalry 0.5 or 1: circulating in all 18 runs, at tiring 0, 0.02 and 0.1 alike (6 to 37 memories lit at the end; 52 to 123 switching on in the last 1,000 sweeps; 50 to 88 different memories lit), never swinging. Rivalry 0.25: circulating in 6 of 9 with surges. Rivalry 0: swinging in all 9. Slow self-balancing: dark in all 36 runs. Off: latched or nearly fixed partial sets without tiring, dark with tiring (C269's 2 circulating runs aside).
- **CLM-144 · Claim:** Rivalry plus self-balancing lets a sheet of memories keep itself going with no input: a partial, changing set of memories lit, handing over to neighbours and visiting most of the repertoire over time, across every tiring setting tried, where by hand it needed one setting and survived half the time. Rivalry is what lets regulation settle rather than swing. On memories the regulator's speed mattered: the slower setting let the sheet die.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Rivalry plus self-balancing: memories keep circulating with no cue.

### QST-81 · Question: Can self-regulating parts that want different things (diverse set points or response speeds) keep a memory sheet in the band without rivalry, as the owner's homeostatic picture of rivals with different stases suggests? With rivalry, do diversity and rivalry add up?

- **Heat:** C276: identical self-regulating cells with no rivalry swung as one; C277: rivalry let them circulate. Backlog B-27, picked as most fundamental under the backlog's new guidance.
- **Experiments:** [C278](../../experiments/sketches/C278-diversity-of-set-points/)
- **Given by hand:** C277's memory sheet and self-balancing around its working setting (mean target 0.2, speed 0.05); each cell's target (0.15 to 0.25, or 0.05 to 0.35) or speed (0.01 to 0.09) drawn once; rivalry 0 or 0.5; tiring 0 or 0.02; 3 sheets; C277's labels. Nothing changed after the runs.
- **Closed by OUT-143 · Outcome (not borne out):** Without rivalry every spread still swung as a whole sheet (or, wide speeds without tiring, went dark); one wide-target run sat just under the swing threshold (+115 switching on). With rivalry 0.5, all 24 runs circulated whatever the spread (1 to 62 lit, 63 to 124 switching on, 56 to 93 different memories in the last 1,000 sweeps). Diversity's effect was small: higher-target memories lit slightly more often (correlation mostly 0.05 to 0.18), none always lit.
- **CLM-145 · Claim:** Diverse set points or response speeds don't stop self-regulating parts moving in unison when every connection between them helps; rivalry in the wiring does, with or without diversity. What keeps the balance is how parts are connected (some pulling together, some pushing apart), not what each wants: in the owner's homeostatic picture, the rivals that keep the dynamics going are rivals in the wiring.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Different wants don't break unison; rivalry in the wiring does.

### QST-82 · Question: Gap G-01: is distance what stopped co-occurrence being learned (forming only binds what is on together within a local reach)? Widen forming's reach and see whether usual partners become linked more than never-paired features.

- **Heat:** C252, C272: association followed place and spread, never co-occurrence; every forming rule bound only within a local reach.
- **Experiments:** [C279](../../experiments/sketches/C279-learning-what-goes-together/)
- **Given by hand:** C252's world and forming rule (one gate per cell per experience, everything on within reach, unless 80% explained), reach 4, 8, 16, 32 or the whole sheet; 4 worlds; partners compared with never-paired features at equal distance (near under 16, far). Check after the first run (disclosed): a 60% cue instead of 30%.
- **Closed by OUT-144 · Outcome (not borne out):** Within reach, near usual partners lit more than near never-paired features (reach 4: 91% against 77%; 60% cue, reach 16: 51% against 25%); far, never (67% against 69% at reach 4; at most 74% against 68% at reach 32, where everything was lit). Widening reach broke recall from a 30% cue (95%, 47%, 29%, 11%, 0% of the rest) as gates grew (5 to 33 members); with a 60% cue, reach 32 bound everything to everything.
- **CLM-146 · Claim:** Co-occurrence leaves a modest trace when things are within forming's reach, but widening the reach doesn't let far-apart co-occurrence be learned: binding everything on into one gate breaks recall from a part, then binds everything to everything. The likelier root of the gap is one-shot binding that stops once explained: a pair seen once and a pair seen often end up with the same structure, so frequency has nowhere to show.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One-shot binding can't tell often from once.

### QST-83 · Question: Gap G-01, second test: does letting repetition add structure (relaxing forming's "explained" stop, as structure over strength suggests) let often-seen pairs pull ahead of once-seen ones?

- **Heat:** C279: co-occurrence leaves a modest trace within reach; the likelier root of the gap seemed to be one-shot binding that stops once explained.
- **Experiments:** [C280](../../experiments/sketches/C280-letting-repetition-count/)
- **Given by hand:** C279's world, stream and forming; stop at 80% (as before), 100%, or never; reach 4 and 8; 4 worlds; 30% and 60% cues; near pairs binned by times shown together. Nothing changed after the run.
- **Closed by OUT-145 · Outcome (not borne out):** A 100% stop changed almost nothing. No stop flooded structure (41,546 gates at reach 4 from 455; 16,065 at reach 8 from 285). At reach 4 nearby features fused whatever their history (near pairs never shown together lit 99 to 100%; the partner advantage shrank from 90 vs 77% to 94 vs 90%). At reach 8, often-shown near pairs lit more than rare ones (56% against 24 to 27%), but already did with the stop (33% against 6 to 8%). Far pairs: nothing at any stop.
- **CLM-147 · Claim:** Letting every showing add structure floods the substrate with binding and fuses nearby features; it raises everything rather than sharpening the frequency signal, which exists at moderate reach even with the stop. Forming binds everything on, including what overlap and spread light, so more forming amplifies the spatial signal too. Structure, like activity, seems to need a balance: growing where it's earned, not everywhere (frontier F-03).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** More forming floods structure; learning needs a balance of its own.

## Index back: experiments

| Experiment | Entries |
|---|---|
| [C01](../../experiments/sketches/C01-catalogue/) | QST-1 |
| [C02](../../experiments/sketches/C02-explain-and-grow/) | QST-1 |
| [C03](../../experiments/sketches/C03-fewest-parts/) | QST-1 |
| [C04](../../experiments/sketches/C04-funnel-and-episodes/) | HYP-1 |
| [C05](../../experiments/sketches/C05-plasticity/) | HYP-1 |
| [C06](../../experiments/sketches/C06-funnel-plasticity/) | HYP-1 |
| [C07](../../experiments/sketches/C07-attention/) | HYP-2 |
| [C08](../../experiments/sketches/C08-staged-growth/) | HYP-3 |
| [C09](../../experiments/sketches/C09-heat-only-updates/) | HYP-3 |
| [C10](../../experiments/sketches/C10-outcompeted/) | HYP-3 |
| [C11](../../experiments/sketches/C11-upside-down/) | HYP-3 |
| [C12](../../experiments/sketches/C12-restless/) | HYP-3 |
| [C14](../../experiments/sketches/C14-snapshots/) | HYP-4 |
| [C15](../../experiments/sketches/C15-layered-snapshots/) | HYP-4 |
| [C16](../../experiments/sketches/C16-factoring/) | HYP-5 |
| [C17](../../experiments/sketches/C17-composition/) | HYP-5 |
| [C18](../../experiments/sketches/C18-shift-invariance/) | QST-2 |
| [C19](../../experiments/sketches/C19-instances/) | QST-2 |
| [C20](../../experiments/sketches/C20-flow-energy/) | PRB-1, PRO-2 |
| [C21](../../experiments/sketches/C21-codes/) | HYP-6, PRO-2 |
| [C22](../../experiments/sketches/C22-completion/) | QST-3, PRO-2 |
| [C23](../../experiments/sketches/C23-transitions/) | QST-4, PRO-2 |
| [C24](../../experiments/sketches/C24-shared-changes/) | HYP-7, PRO-2 |
| [C25](../../experiments/sketches/C25-bumpers/) | QST-5 |
| [C26](../../experiments/sketches/C26-clean/) | PRB-2, PRO-2 |
| [C27](../../experiments/sketches/C27-similar/) | QST-6 |
| [C28](../../experiments/sketches/C28-kinds/) | HYP-8, PRO-2 |
| [C29](../../experiments/sketches/C29-one-energy/) | HYP-8, PRO-2 |
| [C30](../../experiments/sketches/C30-memory-threshold/) | PRB-3, PRO-2 |
| [C31](../../experiments/sketches/C31-change-kinds/) | HYP-9 |
| [C32](../../experiments/sketches/C32-near-fit/) | QST-7 |
| [C33](../../experiments/sketches/C33-scale/) [C33](../../experiments/sketches/C33-scenes/) | PRB-4 |
| [C34](../../experiments/sketches/C34-hex/) | QST-8 |
| [C35](../../experiments/sketches/C35-segments/) | HYP-10 |
| [C36](../../experiments/sketches/C36-abstract/) | HYP-11 |
| [C37](../../experiments/sketches/C37-imagine/) | THY-1 |
| [C38](../../experiments/sketches/C38-routes/) | PRB-5 |
| [C39](../../experiments/sketches/C39-park-map/) | PRB-5 |
| [C40](../../experiments/sketches/C40-tiny-map/) | PRB-5 |
| [C41](../../experiments/sketches/C41-episodes/) | QST-9 |
| [C42](../../experiments/sketches/C42-hub-kinds/) | HYP-12 |
| [C43](../../experiments/sketches/C43-item-learner/) | HYP-12 |
| [C44](../../experiments/sketches/C44-waves/) | PRB-5 |
| [C45](../../experiments/sketches/C45-learn-then-join/) | PRB-5 |
| [C46](../../experiments/sketches/C46-check-against-days/) | QST-9 |
| [C47](../../experiments/sketches/C47-two-rules/) | QST-10 |
| [C48](../../experiments/sketches/C48-identity/) | HYP-11 |
| [C49](../../experiments/sketches/C49-general-only/) | HYP-12 |
| [C50](../../experiments/sketches/C50-narrow-join/) | PRB-5 |
| [C51](../../experiments/sketches/C51-threshold/) | PRB-5 |
| [C52](../../experiments/sketches/C52-multi-slot/) | HYP-12 |
| [C53](../../experiments/sketches/C53-abstract-items/) | HYP-11 |
| [C54](../../experiments/sketches/C54-two-regions-bar/) | HYP-13 |
| [C55](../../experiments/sketches/C55-feedback/) | HYP-13 |
| [C56](../../experiments/sketches/C56-integrated/) | PRO-1 |
| [C57](../../experiments/sketches/C57-days-replay/) | PRB-6 |
| [C58](../../experiments/sketches/C58-misperceptions/) | PRB-6 |
| [C59](../../experiments/sketches/C59-craving/) | QST-11 |
| [C60](../../experiments/sketches/C60-heat-arc/) | HYP-14 |
| [C61](../../experiments/sketches/C61-lost-keys/) | QST-12, PRB-7 |
| [C62](../../experiments/sketches/C62-reading/) | QST-13 |
| [C63](../../experiments/sketches/C63-reading-kinds/) | HYP-15 |
| [C64](../../experiments/sketches/C64-persistent-reading/) | HYP-16 |
| [C65](../../experiments/sketches/C65-few-sentences/) | HYP-17 |
| [C66](../../experiments/sketches/C66-types/) | HYP-18 |
| [C67](../../experiments/sketches/C67-people-types/) | HYP-19 |
| [C68](../../experiments/sketches/C68-distil-merge/) | PRO-3 |
| [C69](../../experiments/sketches/C69-learnt-and/) | HYP-20 |
| [C70](../../experiments/sketches/C70-learnt-not/) | HYP-20 |
| [C71](../../experiments/sketches/C71-membership-segments/) | HYP-20 |
| [C72](../../experiments/sketches/C72-segments-two-signs/) | HYP-20 |
| [C73](../../experiments/sketches/C73-anneal-segments/) | HYP-21, THY-7 |
| [C74](../../experiments/sketches/C74-no-k/) | HYP-22, PRB-12, THY-7, PRB-13 |
| [C75](../../experiments/sketches/C75-fitting-by-competition/) | HYP-23, PRO-4, PRB-12, THY-7, PRB-13 |
| [C76](../../experiments/sketches/C76-binding-a-sample/) | HYP-24, PRB-12, THY-7, PRB-13 |
| [C77](../../experiments/sketches/C77-binding-with-competition/) | HYP-25, PRB-12, THY-7, PRB-13 |
| [C78](../../experiments/sketches/C78-decomposition-by-the-cut/) | HYP-26, THY-7, PRB-13 |
| [C79](../../experiments/sketches/C79-context-cells/) | HYP-27 |
| [C80](../../experiments/sketches/C80-reading-letters/) | PRO-5, HYP-28, INC-3 |
| [C81](../../experiments/sketches/C81-levels-from-letters/) | HYP-29, INC-3 |
| [C82](../../experiments/sketches/C82-rebinding/) | HYP-32, QST-15, PRO-7 |
| [C83](../../experiments/sketches/C83-hardening/) | HYP-33, PRO-7 |
| [C84](../../experiments/sketches/C84-energy-rules/) | HYP-34, PRB-16, PRO-7 |
| [C85](../../experiments/sketches/C85-bond-on-cooling/) | HYP-35, QST-16, PRO-7 |
| [C86](../../experiments/sketches/C86-poles-and-arms/) | HYP-36, QST-17 |
| [C87](../../experiments/sketches/C87-sinking-by-fit/) | HYP-37 |
| [C88](../../experiments/sketches/C88-lowering-the-bar/) | HYP-38 |
| [C89](../../experiments/sketches/C89-priming/) | HYP-39 |
| [C90](../../experiments/sketches/C90-warm-meets-warm/) | HYP-40 |
| [C91](../../experiments/sketches/C91-closing-the-loop/) | HYP-41 |
| [C92](../../experiments/sketches/C92-warm-layer/) | — |
| [C93](../../experiments/sketches/C93-brought-back-competes/) | — |
| [C96](../../experiments/sketches/C96-context-in-cells/) | — |
| [C101](../../experiments/sketches/C101-held-states/) | — |
| [C102](../../experiments/sketches/C102-member-rule/) | — |
| [C103](../../experiments/sketches/C103-reading-with-bonds/) | — |
| [C104](../../experiments/sketches/C104-completion-drops-out/) | — |
| [C105](../../experiments/sketches/C105-winner-holds/) | — |
| [C106](../../experiments/sketches/C106-price-decides-the-cut/) | HYP-42 |
| [C107](../../experiments/sketches/C107-a-piece-feels-its-own-price/) | HYP-42 |
| [C108](../../experiments/sketches/C108-a-population-of-fixed-size/) | HYP-42 |
| [C109](../../experiments/sketches/C109-the-better-cut-wins/) | HYP-42 |
| [C110](../../experiments/sketches/C110-a-hot-start/) | HYP-42 |
| [C111](../../experiments/sketches/C111-dense-when-hot/) | HYP-42 |
| [C112](../../experiments/sketches/C112-rivals-compete-as-in-amp/) | HYP-42 |
| [C113](../../experiments/sketches/C113-real-books/) | HYP-42 |
| [C114](../../experiments/sketches/C114-differentiation/) | HYP-43 |
| [C115](../../experiments/sketches/C115-rest/) | HYP-43 |
| [C116](../../experiments/sketches/C116-reading-by-support/) | HYP-43 |
| [C117](../../experiments/sketches/C117-no-full-stops/) | HYP-43 |
| [C118](../../experiments/sketches/C118-heat-and-energy/) | HYP-44 |
| [C119](../../experiments/sketches/C119-experience-is-not-read/) | HYP-44 |
| [C120](../../experiments/sketches/C120-prime-patterns/) | HYP-44 |
| [C121](../../experiments/sketches/C121-local-energy/) | HYP-44 |
| [C122](../../experiments/sketches/C122-the-engine-reads/) | HYP-45, PRB-17 |
| [C123](../../experiments/sketches/C123-the-engine-reads-a-buffer/) | HYP-45 |
| [C124](../../experiments/sketches/C124-rest-in-the-engine/) | HYP-45 |
| [C125](../../experiments/sketches/C125-familiar-is-cheap/) | PRB-18 |
| [C126](../../experiments/sketches/C126-seen-again/) | INC-9 |
| [C127](../../experiments/sketches/C127-spelled-pieces/) | INC-9, PRB-19, PRO-8 |
| [C128](../../experiments/sketches/C128-no-search-limits/) | HYP-46 |
| [C129](../../experiments/sketches/C129-reading-by-bonds/) | HYP-46 |
| [C130](../../experiments/sketches/C130-support-carried/) | HYP-46 |
| [C131](../../experiments/sketches/C131-partner-from-reading/) | PRB-20 |
| [C132](../../experiments/sketches/C132-uses-from-reading/) | PRB-20 |
| [C133](../../experiments/sketches/C133-prices-on-assemblies/) | HYP-47 |
| [C134](../../experiments/sketches/C134-count-from-what-is-active/) | HYP-47 |
| [C135](../../experiments/sketches/C135-encoders/) | HYP-48 |
| [C136](../../experiments/sketches/C136-holding-what-fits/) | PRB-21, PRB-22 |
| [C137](../../experiments/sketches/C137-a-filler-carried/) | THY-8 |
| [C138](../../experiments/sketches/C138-the-trained-filler/) | THY-8 |
| [C139](../../experiments/sketches/C139-attention-learnt-by-heat/) | THY-8 |
| [C140](../../experiments/sketches/C140-places-not-values/) | THY-8 |
| [C141](../../experiments/sketches/C141-a-gate-for-each-step/) | THY-8 |
| [C142](../../experiments/sketches/C142-column-addition/) | HYP-49 |
| [C143](../../experiments/sketches/C143-search-steered-by-heat/) | HYP-49 |
| [C144](../../experiments/sketches/C144-facts-in-memory/) | HYP-49 |
| [C145](../../experiments/sketches/C145-rivals-from-place/) | HYP-50 |
| [C146](../../experiments/sketches/C146-several-at-once/) | HYP-50 |
| [C147](../../experiments/sketches/C147-rule-b/) | HYP-50 |
| [C148](../../experiments/sketches/C148-more-structure-wins/) | HYP-50 |
| [C149](../../experiments/sketches/C149-the-engine-does-the-sum/) | PRO-9 |
| [C150](../../experiments/sketches/C150-learning-in-the-circuit/) | PRO-9 |
| [C151](../../experiments/sketches/C151-settled-and-bound/) | PRO-9 |
| [C152](../../experiments/sketches/C152-subtraction-on-the-same-circuit/) | QST-18 |
| [C153](../../experiments/sketches/C153-one-step-reads-the-sign/) | QST-18 |
| [C154](../../experiments/sketches/C154-the-sign-carried-along/) | QST-18 |
| [C155](../../experiments/sketches/C155-times-one-digit/) | QST-18 |
| [C156](../../experiments/sketches/C156-long-multiplication-a-taste/) | PRB-23 |
| [C157](../../experiments/sketches/C157-holding-a-value/) | PRB-23 |
| [C158](../../experiments/sketches/C158-only-the-parts-it-uses/) | PRB-23 |
| [C159](../../experiments/sketches/C159-context-picks-the-frame/) | PRB-23 |
| [C160](../../experiments/sketches/C160-keeping-what-episodes-share/) | PRB-23 |
| [C161](../../experiments/sketches/C161-more-sums-and-refining/) | PRB-23 |
| [C162](../../experiments/sketches/C162-abstraction-from-competition/) | PRB-23 |
| [C163](../../experiments/sketches/C163-the-second-row/) | PRB-23 |
| [C164](../../experiments/sketches/C164-the-memory-proposes/) | PRB-23 |
| [C165](../../experiments/sketches/C165-a-hand-over-on-an-arrival/) | HYP-51 |
| [C166](../../experiments/sketches/C166-an-arrival-from-competition/) | HYP-51 |
| [C167](../../experiments/sketches/C167-a-jump-and-letting-go/) | HYP-51 |
| [C168](../../experiments/sketches/C168-a-latch/) | HYP-51 |
| [C169](../../experiments/sketches/C169-two-rows-by-hand/) | HYP-51 |
| [C170](../../experiments/sketches/C170-the-whole-long-multiplication/) | HYP-51 |
| [C171](../../experiments/sketches/C171-learning-the-hand-overs/) | HYP-52 |
| [C172](../../experiments/sketches/C172-learning-the-second-row/) | HYP-52 |
| [C173](../../experiments/sketches/C173-the-memory-keeps-what-it-finds/) | HYP-53 |
| [C174](../../experiments/sketches/C174-heat-and-pieces/) | THY-9 |
| [C175](../../experiments/sketches/C175-two-lessons/) | THY-9 |
| [C176](../../experiments/sketches/C176-one-memory-two-lessons/) | THY-9 |
| [C177](../../experiments/sketches/C177-the-second-row-from-what-it-knows/) | THY-9 |
| [C178](../../experiments/sketches/C178-seeing-more-at-the-start/) | THY-9 |
| [C179](../../experiments/sketches/C179-three-ways-to-adapt/) | HYP-54 |
| [C180](../../experiments/sketches/C180-heat-that-builds-up/) | HYP-54 |
| [C181](../../experiments/sketches/C181-heat-in-the-substrate/) | HYP-54 |
| [C182](../../experiments/sketches/C182-convergence-and-the-map/) | HYP-55 |
| [C183](../../experiments/sketches/C183-residue-with-a-sparse-sample/) | HYP-55 |
| [C184](../../experiments/sketches/C184-nothing-undone/) | HYP-55 |
| [C185](../../experiments/sketches/C185-breadth-from-the-trouble/) | HYP-55 |
| [C186](../../experiments/sketches/C186-hubs-from-overlap/) | HYP-56 |
| [C187](../../experiments/sketches/C187-the-final-adding/) | PRB-24 |
| [C188](../../experiments/sketches/C188-a-cue-in-the-ledger/) | HYP-57 |
| [C189](../../experiments/sketches/C189-what-the-structure-gives/) | HYP-57 |
| [C190](../../experiments/sketches/C190-kinds-of-kinds/) | QST-19 |
| [C191](../../experiments/sketches/C191-energy-at-every-level/) | QST-19 |
| [C192](../../experiments/sketches/C192-substitution-and-energy/) | QST-19 |
| [C193](../../experiments/sketches/C193-level-one-on-the-books/) | PRB-25 |
| [C194](../../experiments/sketches/C194-weaving/) | PRB-25 |
| [C195](../../experiments/sketches/C195-strength-on-every-association/) | PRB-25 |
| [C196](../../experiments/sketches/C196-kinds-then-levels/) | PRB-25 |
| [C197](../../experiments/sketches/C197-image-completion/) | QST-20 |
| [C198](../../experiments/sketches/C198-trickle-down/) | QST-20 |
| [C199](../../experiments/sketches/C199-random-super-assemblies/) | QST-20 |
| [C200](../../experiments/sketches/C200-long-threads/) | QST-20 |
| [C201](../../experiments/sketches/C201-core-cells/) | QST-20 |
| [C202](../../experiments/sketches/C202-recursing-up/) | QST-20 |
| [C203](../../experiments/sketches/C203-a-small-world/) | QST-20 |
| [C204](../../experiments/sketches/C204-the-field-grows-to-its-edges/) | HYP-58 |
| [C205](../../experiments/sketches/C205-the-next-level-up/) | HYP-58 |
| [C206](../../experiments/sketches/C206-assemblies-settle-themselves/) | HYP-59 |
| [C207](../../experiments/sketches/C207-wholes-split-into-parts/) | HYP-59 |
| [C208](../../experiments/sketches/C208-the-two-directions-meet/) | HYP-59 |
| [C209](../../experiments/sketches/C209-growing-in-phases/) | HYP-59 |
| [C210](../../experiments/sketches/C210-phases-with-energy/) | HYP-59 |
| [C211](../../experiments/sketches/C211-every-seed-sees-the-page/) | HYP-59 |
| [C212](../../experiments/sketches/C212-the-next-level-in-phases/) | QST-21 |
| [C213](../../experiments/sketches/C213-heat-steers-the-seeds/) | QST-21 |
| [C214](../../experiments/sketches/C214-heat-loosens/) | QST-21 |
| [C215](../../experiments/sketches/C215-a-local-energy-rule/) | QST-21 |
| [C216](../../experiments/sketches/C216-completion-competition-heat/) | HYP-60, INC-18 |
| [C217](../../experiments/sketches/C217-strain-and-its-cause/) | QST-22, INC-18 |
| [C218](../../experiments/sketches/C218-assemblies-that-tire/) | QST-23, INC-18 |
| [C219](../../experiments/sketches/C219-forming/) | QST-24, INC-18 |
| [C220](../../experiments/sketches/C220-leading-on/) | QST-25, INC-18 |
| [C221](../../experiments/sketches/C221-context/) | QST-26, INC-18 |
| [C222](../../experiments/sketches/C222-sparsity/) | QST-27, INC-18 |
| [C223](../../experiments/sketches/C223-separation/) | QST-28, INC-18 |
| [C224](../../experiments/sketches/C224-the-balance-checked/) | HYP-61, INC-18 |
| [C225](../../experiments/sketches/C225-mixing/) | QST-29, INC-18 |
| [C226](../../experiments/sketches/C226-waking/) | QST-30, INC-18 |
| [C227](../../experiments/sketches/C227-stickiness/) | INC-18, QST-31 |
| [C228](../../experiments/sketches/C228-only-just-supported/) | QST-32 |
| [C229](../../experiments/sketches/C229-refractory/) | QST-33 |
| [C230](../../experiments/sketches/C230-one-rhythm/) | QST-34 |
| [C231](../../experiments/sketches/C231-two-rhythms-unlinked/) | QST-35 |
| [C232](../../experiments/sketches/C232-two-rhythms-linked/) | QST-36 |
| [C233](../../experiments/sketches/C233-weak-support-and-timing/) | HYP-62 |
| [C234](../../experiments/sketches/C234-binding-by-timing/) | HYP-63 |
| [C235](../../experiments/sketches/C235-learning-while-rhythms-run/) | QST-37 |
| [C236](../../experiments/sketches/C236-learning-held-back-by-strain/) | QST-38 |
| [C237](../../experiments/sketches/C237-brief-and-lasting-strain/) | QST-39 |
| [C238](../../experiments/sketches/C238-wholes-without-a-cell-of-their-own/) | HYP-64 |
| [C239](../../experiments/sketches/C239-forming-at-scale/) | QST-40 |
| [C240](../../experiments/sketches/C240-completion-and-waking-at-scale/) | QST-41 |
| [C241](../../experiments/sketches/C241-sparsity-at-scale/) | QST-42 |
| [C242](../../experiments/sketches/C242-stickiness-at-scale/) | QST-43 |
| [C243](../../experiments/sketches/C243-shared-structure-in-families/) | QST-44 |
| [C244](../../experiments/sketches/C244-gates/) | QST-45 |
| [C245](../../experiments/sketches/C245-neighbourhoods/) | QST-46 |
| [C246](../../experiments/sketches/C246-sparsity-on-a-sheet/) | QST-47 |
| [C247](../../experiments/sketches/C247-dynamic-sparsity/) | QST-48 |
| [C248](../../experiments/sketches/C248-flood-and-resettle/) | QST-49 |
| [C249](../../experiments/sketches/C249-one-memory-tiring/) | QST-50 |
| [C250](../../experiments/sketches/C250-tiring-shared-and-spread/) | QST-51 |
| [C251](../../experiments/sketches/C251-phases-on-a-sheet/) | QST-52 |
| [C252](../../experiments/sketches/C252-memories-that-form-themselves/) | QST-53 |
| [C253](../../experiments/sketches/C253-a-background-rhythm/) | QST-54 |
| [C254](../../experiments/sketches/C254-content-and-phase/) | QST-55 |
| [C255](../../experiments/sketches/C255-travelling-completion-and-competition/) | QST-56 |
| [C256](../../experiments/sketches/C256-delayed-inhibition/) | QST-57 |
| [C257](../../experiments/sketches/C257-tiring-connections/) | QST-58 |
| [C258](../../experiments/sketches/C258-learning-and-recall-switch/) | QST-59 |
| [C259](../../experiments/sketches/C259-heat-that-spreads/) | QST-60 |
| [C260](../../experiments/sketches/C260-heat-with-plasticity/) | QST-61 |
| [C261](../../experiments/sketches/C261-domains-quench-and-anneal/) | QST-62 |
| [C262](../../experiments/sketches/C262-avalanches/) | QST-63, QST-74 |
| [C263](../../experiments/sketches/C263-conserved-activity/) | QST-64 |
| [C264](../../experiments/sketches/C264-resonance/) | QST-65 |
| [C265](../../experiments/sketches/C265-what-sets-a-rhythm/) | QST-66 |
| [C266](../../experiments/sketches/C266-rhythms-side-by-side/) | QST-67 |
| [C267](../../experiments/sketches/C267-rhythm-across-a-sheet/) | QST-68 |
| [C268](../../experiments/sketches/C268-between-hum-and-break/) | QST-69 |
| [C269](../../experiments/sketches/C269-cues-let-go/) | QST-70, QST-73 |
| [C270](../../experiments/sketches/C270-patterns-that-become-assemblies/) | QST-71 |
| [C271](../../experiments/sketches/C271-the-in-between-window/) | QST-72 |
| [C272](../../experiments/sketches/C272-grown-assemblies-meet-a-world/) | QST-75 |
| [C273](../../experiments/sketches/C273-kinds-and-sorting/) | QST-76 |
| [C274](../../experiments/sketches/C274-connections-that-grow/) | QST-77 |
| [C275](../../experiments/sketches/C275-a-substrate-that-keeps-its-balance/) | QST-78 |
| [C276](../../experiments/sketches/C276-balance-on-memories/) | QST-79 |
| [C277](../../experiments/sketches/C277-balance-rivalry-and-memories/) | QST-80 |
| [C278](../../experiments/sketches/C278-diversity-of-set-points/) | QST-81 |
| [C279](../../experiments/sketches/C279-learning-what-goes-together/) | QST-82 |
| [C280](../../experiments/sketches/C280-letting-repetition-count/) | QST-83 |

## Index forward: contract clauses

What shaped each clause. A clause with no entries hasn't been tested or argued for yet.

| Clause | | Entries |
|---|---|---|
| CTR-1 DEF-1 | Energy: the cost of the whole description: what the machine keeps (DEF-4) plus what it costs to ex | PRB-1 (created), PRB-18 (confirmed), PRB-20 (confirmed) |
| CTR-1 DEF-2 | Heat: energy that a better description could remove: anything not yet cheaply explained. | QST-1 (shaped), HYP-60 (confirmed), QST-60 (challenged), QST-61 (shaped), QST-62 (shaped), QST-63 (shaped), QST-64 (shaped), QST-65 (shaped), QST-66 (shaped), QST-67 (shaped), QST-68 (shaped), QST-69 (shaped), QST-70 (shaped), QST-71 (shaped), QST-72 (shaped), QST-73 (shaped), QST-74 (shaped), QST-75 (shaped), QST-76 (shaped), QST-77 (shaped), QST-78 (shaped), QST-79 (shaped), QST-80 (shaped), QST-81 (shaped), QST-82 (shaped), QST-83 (shaped) |
| CTR-1 DEF-3 | Misfit: parts that don't fit cheaply together: a gap, a conflict, something unexplained. The sourc | QST-1 (shaped), HYP-60 (confirmed), QST-24 (confirmed), QST-28 (confirmed), HYP-61 (confirmed), QST-29 (confirmed), QST-30 (confirmed), QST-32 (confirmed), QST-38 (confirmed), QST-39 (confirmed), QST-40 (confirmed), QST-42 (confirmed), QST-56 (confirmed), QST-60 (confirmed) |
| CTR-1 DEF-4 | Structure: what the machine keeps: parts, things built from parts, memories. | — |
| CTR-1 DEF-5 | Flow: what it costs to explain what the machine receives with the structure it has. | PRB-1 (created) |
| CTR-1 DEF-6 | Change: what it costs to describe what moved from one moment to the next. | QST-4 (shaped), HYP-8 (created) |
| CTR-1 DEF-7 | Settling: the machine changing its structure so that energy falls; it settles when no change lowers  | — |
| CTR-1 DEF-8 | World: whatever information the machine is placed in: what it receives, of any kind and size. | — |
| CTR-1 DEF-9 | Set point: a state the machine (or a part of it) is held towards from outside; distance from it is he | THY-2 (created), QST-48 (shaped), QST-57 (shaped) |
| CTR-1 DEF-10 | Volume: one machine of this kind among several, each settling its own heat and receiving from othe | THY-2 (created) |
| CTR-1 DEF-11 | Memory: structure kept because it lowers energy, recalled from part of itself. | — |
| CTR-1 DEF-12 | Cell: one unit inside a column; a column over each input expands it into a population of cells.  | PRB-12 (created) |
| CTR-1 DEF-13 | Segment: one memory's evidence on one cell: a set of links from other cells, firing when two or mor | PRB-12 (created), QST-45 (confirmed) |
| CTR-1 DEF-14 | Assembly: a set of cells, across columns, that stands for a thing: nothing but those cells and the l | PRB-12 (created), HYP-31 (confirmed), QST-22 (confirmed), HYP-64 (confirmed) |
| CTR-1 GOL-1 | Learns unsupervised: placed in any world (DEF-8), it resolves the misfits (DEF-3) in what  | QST-2 (confirmed), PRB-4 (challenged), PRB-8 (created), QST-13 (challenged), HYP-15 (shaped), QST-14 (shaped), HYP-18 (confirmed), HYP-20 (confirmed), HYP-28 (confirmed), HYP-29 (confirmed), THY-8 (shaped), PRO-9 (confirmed), QST-37 (shaped), QST-53 (shaped), QST-59 (shaped) |
| CTR-1 GOL-2 | Useful on the job: no training phase before use. It starts doing useful work at once, or n | PRB-8 (created), HYP-17 (shaped) |
| CTR-1 GOL-3 | Acts on its own heat: what it looks at and does comes from its own heat (DEF-2), with noth | THY-3 (created), QST-21 (shaped) |
| CTR-1 GOL-4 | Regions (DEF-10) settle each other: heat in one is resolved by the system as a whole. | HYP-13 (shaped), THY-2 (created), THY-4 (confirmed) |
| CTR-1 GOL-5 | Explains itself: for anything it does (a member coming on, an assembly winning, something | — |
| CTR-1 GOL-6 | Understandable: what it has learnt can be explored directly, by people and agents, through | — |
| CTR-1 OPZ-4 | Heat: explain its world more completely: more misfits resolved, never masked (CON-6). | PRB-11 (changed), PRO-7 (confirmed) |
| CTR-1 OPZ-1 | Information: learn as much or more from far less information than today's AI needs. | HYP-5 (shaped), PRB-8 (created), HYP-17 (confirmed), HYP-18 (confirmed), HYP-19 (confirmed), HYP-22 (confirmed), HYP-28 (confirmed), HYP-58 (confirmed), QST-24 (confirmed) |
| CTR-1 OPZ-3 | Minimality: the fewest constructs that explain the most. | HYP-3 (shaped), PRB-8 (created), PRB-11 (changed), HYP-23 (confirmed), PRO-4 (confirmed), HYP-24 (confirmed), HYP-26 (confirmed), PRB-14 (confirmed), HYP-31 (confirmed), HYP-32 (confirmed), PRB-16 (challenged), HYP-35 (confirmed), INC-9 (confirmed), HYP-59 (confirmed) |
| CTR-1 OPZ-2 | Compute: fewer resources (time, memory, power) for the same learning, on ordinary CPUs (CO | HYP-2 (shaped), HYP-16 (confirmed), PRB-11 (changed), HYP-23 (confirmed), QST-59 (challenged) |
| CTR-1 OPZ-5 | Scale: the more it stores, the less each addition costs it: the work of receiving and reca | PRB-4 (shaped), HYP-25 (confirmed), PRB-12 (changed), THY-7 (shaped), HYP-31 (confirmed), PRB-17 (challenged), THY-9 (confirmed), QST-27 (challenged), HYP-64 (challenged), QST-40 (shaped), QST-41 (shaped) |
| CTR-1 OPZ-6 | Explanations: its explanations as short and readable as possible, from one gate to the who | — |
| CTR-1 OPZ-7 | Understanding: exploring what it has learnt as easy as possible at scale: few steps from a | — |
| CTR-1 CON-11 | It can't learn what isn't in what it receives. | HYP-58 (confirmed) |
| CTR-1 CON-12 | It can't try every explanation: search at rest is always partial. | HYP-5 (shaped), HYP-55 (confirmed) |
| CTR-1 CON-14 | Memory is finite: good enough, not exact; exact records live outside it. | QST-10 (shaped), HYP-34 (shaped), HYP-35 (shaped), PRB-19 (challenged), PRB-21 (shaped), PRB-22 (challenged) |
| CTR-1 CON-13 | Evidence alone can't settle a true tie: only more evidence can (looking, acting). | QST-12 (created), HYP-50 (confirmed), HYP-53 (confirmed), QST-22 (confirmed), QST-43 (confirmed) |
| CTR-1 CON-1 | One rule: a change to its structure is kept only if energy (DEF-1) falls. | HYP-5 (shaped), HYP-8 (confirmed), HYP-9 (confirmed), QST-7 (confirmed), HYP-14 (confirmed), PRO-3 (confirmed), INC-3 (challenged), INC-4 (challenged), HYP-30 (challenged), HYP-32 (challenged), HYP-33 (challenged), HYP-34 (challenged), PRB-16 (challenged), HYP-35 (shaped), QST-16 (shaped), HYP-37 (shaped), HYP-42 (confirmed), HYP-44 (confirmed), HYP-55 (challenged), QST-19 (confirmed), PRB-25 (confirmed), HYP-59 (confirmed) |
| CTR-1 CON-2 | One currency, taken from the world: no hand-set weights or tuned parameters. | HYP-1 (shaped), HYP-3 (shaped), PRB-1 (created), PRB-3 (confirmed), HYP-20 (challenged), PRB-18 (confirmed), HYP-46 (confirmed), PRB-20 (confirmed), HYP-54 (challenged), QST-34 (challenged), QST-39 (challenged), QST-42 (challenged), QST-43 (challenged) |
| CTR-1 CON-6 | Resolve, don't mask: energy may only fall because a misfit is resolved, never because its  | PRB-6 (shaped), THY-3 (created), INC-9 (confirmed), HYP-57 (confirmed), QST-21 (confirmed), HYP-60 (confirmed), QST-22 (confirmed), QST-26 (confirmed), QST-27 (confirmed), QST-61 (challenged) |
| CTR-1 CON-3 | General: nothing in it is written for one task or one kind of world. Fixed architecture is | PRB-2 (created), QST-8 (confirmed), PRB-5 (confirmed), HYP-43 (confirmed), HYP-48 (confirmed), QST-18 (confirmed) |
| CTR-1 CON-20 | Nothing happens without a recorded cause: every change to structure, and every activation, | — |
| CTR-1 CON-4 | Learns online, from nothing: no training set, no labels, no backpropagation. | QST-1 (shaped), HYP-42 (shaped) |
| CTR-1 CON-7 | Don't guess: when the evidence fits two explanations equally, take neither. | PRB-2 (created), PRB-6 (confirmed), HYP-21 (confirmed), HYP-22 (confirmed), HYP-23 (challenged), HYP-26 (challenged), INC-4 (confirmed), HYP-30 (confirmed), PRB-15 (confirmed), HYP-50 (confirmed), PRB-23 (confirmed), HYP-53 (confirmed), QST-28 (confirmed), QST-29 (confirmed) |
| CTR-1 CON-8 | Imagined is never stored as lived: what it joins or imagines never becomes an experience. | QST-9 (created), HYP-52 (confirmed), QST-38 (shaped) |
| CTR-1 CON-10 | Its deepest set points (DEF-9) come from outside and are declared. | THY-2 (created) |
| CTR-1 CON-18 | Sparse, event-driven computation: work happens only where something is active or changes; | THY-5 (created), THY-6 (confirmed), HYP-16 (confirmed), HYP-21 (challenged), HYP-22 (challenged), HYP-23 (confirmed), PRO-4 (confirmed), HYP-24 (confirmed), HYP-25 (confirmed), PRO-6 (confirmed), HYP-38 (confirmed), HYP-39 (confirmed), HYP-46 (confirmed), QST-33 (shaped), QST-46 (shaped), QST-47 (shaped), QST-56 (shaped) |
| CTR-1 CON-19 | Cells and segments first: what the machine does (waking, completion, competition, fitting, | PRB-12 (created), HYP-26 (confirmed), THY-7 (shaped), PRB-13 (shaped), HYP-27 (confirmed), PRO-5 (confirmed), HYP-28 (confirmed), HYP-29 (confirmed), INC-3 (challenged), INC-4 (confirmed), PRO-6 (confirmed), INC-5 (confirmed), HYP-42 (challenged), HYP-45 (challenged), HYP-46 (confirmed), HYP-47 (confirmed), PRO-9 (confirmed), HYP-51 (confirmed), QST-25 (confirmed) |
| CTR-1 CON-5 | Runs on ordinary CPUs: no GPU, TPU or other specialised hardware. | — |
| CTR-1 CON-9 | Cells carry no numbers: no strengths or activation levels; evidence is counted per memory, | HYP-10 (created), PRB-11 (changed), HYP-20 (challenged), HYP-33 (confirmed), HYP-34 (confirmed), HYP-46 (confirmed), HYP-47 (confirmed), HYP-50 (confirmed), HYP-55 (confirmed), PRB-25 (challenged), QST-21 (challenged), QST-23 (challenged), QST-26 (confirmed), QST-31 (confirmed), QST-36 (challenged), HYP-62 (confirmed), QST-45 (confirmed) |
| CTR-1 CON-16 | No labels or teacher as a shortcut (breaks GOL-1). | QST-15 (shaped) |
| CTR-1 CON-15 | No perfect memory (breaks CON-1 and OPZ-2). | — |
| CTR-1 CON-17 | No exhaustive search for the best answer (breaks OPZ-2). | HYP-49 (challenged), HYP-52 (challenged) |
| CTR-1 CAP-1 | Learning by comparing: two things side by side give what they share, directly. | HYP-3 (shaped), HYP-5 (created), HYP-7 (confirmed), QST-13 (challenged), HYP-17 (confirmed), HYP-26 (confirmed), HYP-30 (confirmed), HYP-37 (shaped), HYP-38 (shaped), HYP-39 (shaped), HYP-40 (shaped), HYP-43 (confirmed), PRB-23 (confirmed), HYP-56 (confirmed), PRB-24 (challenged), HYP-57 (confirmed), HYP-58 (confirmed), HYP-59 (confirmed), QST-22 (confirmed), QST-28 (confirmed), QST-44 (challenged) |
| CTR-1 CAP-4 | Binding what happens together (Hebbian in spirit): things active together become one memor | QST-11 (created), HYP-20 (shaped), HYP-24 (confirmed), HYP-29 (confirmed), HYP-31 (confirmed), HYP-32 (shaped), QST-15 (shaped), HYP-50 (confirmed), HYP-55 (confirmed), QST-24 (confirmed), QST-28 (confirmed), QST-37 (confirmed), QST-38 (confirmed), QST-40 (confirmed), QST-44 (shaped), QST-53 (shaped), QST-59 (shaped) |
| CTR-1 CAP-3 | Auto-associative memory: a few active pieces bring back the whole memory they belong to. | QST-3 (created), HYP-10 (confirmed), HYP-19 (confirmed), HYP-20 (shaped), HYP-21 (confirmed), HYP-22 (confirmed), HYP-24 (confirmed), HYP-26 (confirmed), HYP-31 (confirmed), PRO-7 (confirmed), PRB-17 (challenged), HYP-49 (confirmed), PRO-9 (confirmed), THY-9 (confirmed), HYP-56 (confirmed), HYP-57 (confirmed), QST-20 (confirmed), HYP-60 (confirmed), QST-24 (confirmed), HYP-61 (confirmed), QST-29 (confirmed), QST-30 (confirmed), HYP-64 (confirmed), QST-41 (confirmed), QST-42 (confirmed), QST-45 (confirmed), QST-46 (confirmed), QST-47 (confirmed), QST-50 (confirmed) |
| CTR-1 CAP-2 | Sparse distributed representations: a thing is a small set of cells; which cell says where | HYP-6 (created), QST-6 (challenged), PRB-11 (changed), HYP-25 (confirmed), HYP-27 (confirmed), QST-20 (confirmed), QST-27 (confirmed), QST-30 (confirmed), HYP-63 (confirmed), HYP-64 (confirmed), QST-40 (confirmed), QST-41 (confirmed), QST-45 (shaped), QST-46 (shaped), QST-47 (shaped), QST-48 (shaped), QST-49 (shaped), QST-51 (shaped), QST-52 (shaped), QST-53 (shaped), QST-56 (shaped) |
| CTR-1 CAP-6 | Thresholds from prices: when to keep, recall or recognise follows from the currency (CON-2 | PRB-1 (created), QST-3 (confirmed), HYP-24 (shaped), PRB-14 (confirmed), PRO-7 (shaped), HYP-42 (shaped), PRB-18 (confirmed), HYP-46 (shaped) |
| CTR-1 CAP-9 | The same engine at every level: regions (DEF-10) stacked with no new mechanism. | HYP-11 (created), HYP-18 (confirmed), HYP-29 (confirmed), QST-19 (challenged), QST-20 (confirmed) |
| CTR-1 CAP-8 | Sharing: parts, kinds and shared changes let one thing learnt cover many cases. | QST-2 (shaped), HYP-7 (created), HYP-8 (confirmed), HYP-12 (challenged), QST-13 (shaped), HYP-15 (confirmed), QST-14 (shaped), QST-18 (confirmed), THY-9 (confirmed), HYP-56 (confirmed), HYP-57 (confirmed), HYP-61 (challenged), QST-41 (challenged), QST-44 (challenged) |
| CTR-1 CAP-5 | Rest: reorganising and replaying while nothing comes in. | HYP-5 (created), PRB-6 (confirmed), HYP-44 (shaped) |
| CTR-1 CAP-7 | Heat as a valve: search opens only where there is heat (DEF-2). | HYP-2 (shaped), THY-1 (shaped), PRB-5 (created), QST-11 (confirmed), HYP-23 (confirmed), HYP-44 (confirmed), THY-8 (shaped), HYP-49 (confirmed), HYP-54 (confirmed), QST-21 (confirmed), QST-32 (shaped), QST-60 (shaped), QST-61 (challenged) |
| CTR-1 CAP-13 | Not knowing is a reason to look: a refused tie (CON-7) becomes a cue for more evidence. | QST-12 (created) |
| CTR-1 CAP-12 | History in the state: what was a moment ago is part of now. | QST-5 (created), HYP-27 (confirmed), HYP-28 (confirmed), HYP-29 (shaped), HYP-46 (confirmed), THY-8 (confirmed), HYP-51 (confirmed), QST-23 (confirmed), QST-25 (confirmed), QST-31 (confirmed), QST-33 (shaped), QST-34 (confirmed), QST-36 (confirmed), HYP-63 (confirmed), QST-37 (confirmed), QST-39 (confirmed), QST-43 (confirmed), QST-49 (shaped), QST-50 (confirmed), QST-51 (confirmed), QST-52 (shaped), QST-54 (shaped), QST-55 (shaped), QST-57 (shaped), QST-58 (confirmed) |
| CTR-1 CAP-10 | Holding: a held context, want or episode steers what comes next. | QST-4 (shaped), HYP-14 (confirmed), THY-6 (shaped), HYP-39 (shaped), HYP-40 (confirmed), HYP-41 (confirmed), THY-8 (shaped), PRB-23 (confirmed), HYP-51 (confirmed), QST-23 (shaped), QST-25 (shaped), QST-26 (confirmed), QST-31 (confirmed), QST-36 (shaped), QST-54 (shaped), QST-55 (shaped), QST-58 (shaped) |
| CTR-1 CAP-15 | Held states as other regions' activity: what one volume holds is the stable activity of an | THY-5 (created), THY-6 (shaped), HYP-16 (shaped), HYP-36 (shaped), QST-17 (shaped), HYP-41 (shaped) |
| CTR-1 CAP-11 | Two kinds of memory: general memory keeps what pays over repetition; experiences are kept  | HYP-1 (shaped), HYP-4 (shaped), QST-10 (created), HYP-14 (confirmed), HYP-17 (confirmed), HYP-33 (shaped), HYP-36 (shaped), QST-17 (shaped), HYP-37 (shaped), HYP-41 (shaped), HYP-44 (confirmed), HYP-53 (confirmed) |
| CTR-1 CAP-14 | Exact records kept outside, in something it can read and write. | — |
| CTR-1 PRN-1 | Prefer the deeper explanation to a new mechanism. | PRB-5 (shaped), THY-7 (confirmed), INC-5 (confirmed), HYP-56 (confirmed) |
| CTR-1 PRN-2 | Prefer removing structure to adding it. | PRB-2 (shaped), PRB-3 (confirmed) |
| CTR-1 PRN-6 | Prefer the same mechanism with different settings to a different mechanism. | HYP-11 (shaped), HYP-18 (confirmed), PRB-11 (changed), THY-7 (confirmed) |
| CTR-1 PRN-3 | Let heat decide where effort goes. | HYP-2 (shaped), HYP-23 (confirmed), HYP-54 (confirmed) |
| CTR-1 PRN-4 | Settle locally first. | HYP-13 (shaped), THY-4 (created) |
| CTR-1 PRN-5 | Prefer what was lived to what was inferred. | QST-9 (shaped) |
| CTR-2 DEF-1 | The core: `src/engine/`, the main line. | — |
| CTR-2 DEF-2 | The branch: the integrated working copy, `experiments/sketches/C56-integrated/engine/`. | — |
| CTR-2 DEF-3 | A sketch: an experiment copy outside both, for a quick question. | — |
| CTR-2 DEF-4 | Given by hand (puppeteering): anything supplied by the experimenter instead of done by the machine. | HYP-51 (confirmed) |
| CTR-2 DEF-5 | A crutch: a number tuned to pass a test, a filter, or a rule written for a task. | PRB-24 (confirmed) |
| CTR-2 DEF-6 | A patch: structure added to cover a misfit instead of resolving it. | — |
| CTR-2 DEF-7 | A declared choice: anything in the system that doesn't follow from its rule, written down with what would | — |
| CTR-2 DEF-8 | Evidence: a measured result against a baseline, with what was given by hand (DEF-4) stated. | — |
| CTR-2 DEF-9 | A violation: a place where an experiment breaks a clause of CTR-1 or CTR-2: something given by hand, a | PRB-10 (created) |
| CTR-2 DEF-10 | Distillation: removing an experiment's violations (DEF-9) one at a time, measuring after each, until wha | PRB-10 (created) |
| CTR-2 DEF-11 | Bookkeeping: the program keeping a list of the system's things (assemblies, memories, placements) and | PRB-12 (created) |
| CTR-2 GOL-1 | A system that fulfils CTR-1, with evidence (DEF-8) for each clause it claims. | — |
| CTR-2 GOL-2 | The owner and any agent who picks up the work hold the same understanding of it, without d | PRB-8 (created), PRB-24 (shaped) |
| CTR-2 GOL-3 | Every result we build on is distilled (DEF-10): what it rests on fulfils the contracts. | PRB-10 (created), PRO-3 (shaped) |
| CTR-2 OPZ-1 | Less given by hand (DEF-4), in every experiment and in the system. | PRB-7 (created), HYP-22 (confirmed), HYP-28 (confirmed), PRB-19 (challenged) |
| CTR-2 OPZ-2 | Fewer declared choices (DEF-7): each moved into the system's rule, or removed. | — |
| CTR-2 OPZ-3 | Less time lost: to results that rested on puppeteering, to drift, to misunderstanding. | — |
| CTR-2 OPZ-4 | The smallest code that fulfils CTR-1: fewest constructs and lines, echoing CTR-1 OPZ-3. | — |
| CTR-2 CON-3 | No crutches (DEF-5) and no patches (DEF-6). | PRB-2 (created), INC-5 (confirmed), HYP-43 (confirmed), PRB-20 (confirmed) |
| CTR-2 CON-2 | Given by hand (DEF-4) only to narrow in on something, always declared, and no claim may re | PRB-7 (created), INC-3 (confirmed), HYP-36 (confirmed), HYP-48 (shaped), THY-9 (confirmed) |
| CTR-2 CON-7 | Every experiment lists its violations (DEF-9), clause by clause. Violations are allowed wh | PRB-10 (created), INC-3 (confirmed), HYP-32 (confirmed), HYP-33 (confirmed), HYP-34 (confirmed), HYP-35 (confirmed), HYP-36 (confirmed), HYP-37 (confirmed), HYP-38 (confirmed), HYP-39 (confirmed), HYP-40 (confirmed), HYP-41 (confirmed), HYP-54 (confirmed) |
| CTR-2 CON-4 | Every declared choice (DEF-7) is written in `docs/decisions/`. | PRB-21 (confirmed) |
| CTR-2 CON-1 | Nothing goes into the core (DEF-1) unless it is distilled (DEF-10), with evidence (DEF-8)  | PRO-2 (shaped), PRB-10 (changed), PRB-11 (changed), PRO-4 (confirmed), PRO-6 (challenged), PRO-7 (confirmed), PRO-8 (confirmed) |
| CTR-2 CON-8 | Bookkeeping (DEF-11) may be used in experiments, declared as a violation (CON-7), but neve | PRB-12 (created), THY-7 (shaped), PRB-13 (shaped), PRO-5 (confirmed), INC-4 (confirmed), PRO-6 (confirmed), HYP-45 (confirmed), PRO-8 (confirmed), HYP-47 (confirmed), PRB-22 (challenged) |
| CTR-2 CON-5 | No new terms without the owner's agreement; words keep the meanings in the glossary. | PRB-9 (created) |
| CTR-2 CON-6 | Commits and bundles only when the owner asks. | — |
| CTR-2 CAP-4 | The assistant: reasoning, writing, building and running experiments. | — |
| CTR-2 CAP-3 | Written memory that outlasts a session: checkpoints, findings, theories, guides, contracts | PRB-9 (confirmed) |
| CTR-2 CAP-6 | The contracts as a measuring rod: any experiment can be read against them clause by clause | PRB-10 (created) |
| CTR-2 CAP-7 | Reference models: documents and pseudocode describing how to build each part (`docs/refere | PRB-13 (created), PRO-5 (confirmed), INC-4 (changed), PRO-6 (changed) |
| CTR-2 CAP-1 | Sketch, branch and core (DEF-3, DEF-2, DEF-1): ideas tried cheaply, kept apart until they' | PRO-1 (created), HYP-45 (confirmed) |
| CTR-2 CAP-2 | Visuals and the sandbox: agreeing how something works by seeing it. | PRB-9 (created), PRO-6 (confirmed) |
| CTR-2 CAP-5 | The system itself as a helper ("Neil"), once it can hold our history. | — |
| CTR-2 PRN-1 | Don't change anything until you understand it. | — |
| CTR-2 PRN-2 | Measure against a baseline before believing a result; an explanation is not evidence. | HYP-40 (confirmed), HYP-45 (confirmed), INC-9 (confirmed), PRB-25 (confirmed), INC-18 (confirmed), QST-35 (confirmed), HYP-62 (confirmed) |
| CTR-2 PRN-3 | A result that looks too good is checked for what was given by hand (CON-2). | QST-12 (created), HYP-16 (confirmed), HYP-43 (confirmed), HYP-52 (confirmed), QST-19 (confirmed), HYP-61 (confirmed), INC-18 (confirmed), HYP-63 (confirmed) |
| CTR-2 PRN-7 | Explore freely, then distil: once a handful of experiments have made a result worth keepin | PRB-10 (created), PRO-3 (confirmed) |
| CTR-2 PRN-4 | Inspired, not copied. | — |
| CTR-2 PRN-6 | Detail where misreading is likely: a reader fills gaps with their own picture. | PRB-9 (created) |
| CTR-2 PRN-5 | Plain words, and pictures when words drift (CAP-2); walk through a visual by what to press | PRB-9 (created) |

## Open

- PRB-4 · Problem: Busy scenes stop learning.
- HYP-12 · Hypothesis: General assemblies with slots (kinds over items, several slots).
- THY-2 · Theory: Architecture and regulation: many regions, the same engine with a few settings, wired by a few kinds of connection; heat as distance from each region's stasis.
- THY-3 · Theory: Feelings as heat: trapped heat is distress, patching is rationalising, outward heat is curiosity.
- THY-4 · Theory: Regulators and heat: everything is a regulator; a disturbance spreads and is settled together.
- THY-5 · Theory: Sparse, event-driven computation: things change only in reaction to other things, and a held state is another region's stable activity projecting in, not recomputed (the owner's).
- THY-6 · Theory: Persistent assemblies: what a region settled into stays active and changes only when something arriving doesn't fit it; these are the held states (the owner's).
- QST-14 · Question: Frames beyond literal placement: "the bird was flying and found and ate a worm" and "bird eats worm" share one frame underneath. How? (The owner expects to discover it, perhaps from the right architecture of regions.)
- QST-15 · Question: A variable holds one value; a value can belong to many variables. What in the structure says which side of a bond is which, so that binding "y" to "1" does not undo "x = 1"?
- PRB-16 · Problem: One-off inputs are kept as compositions of old fragments and chain memories together; nothing at the level of cells asks whether a cut or a tie pays.
- QST-16 · Question: When is completing a memory from a small part worth what it claims? In a stream the machine can't tell "not there" from "not seen yet"; the old core priced hidden parts at nothing by marking them known-unknown.
- QST-17 · Question: How do a slow volume and a fast one settle into one answer, and how does what settles in the fast one sink into the slow one, without the experimenter choosing?
- PRB-17 · Problem: Invoke reads a learnt memory badly: members shared by hundreds of assemblies at 8 per letter, and support favouring short transitions.
- PRB-19 · Problem: What is still given or missing in the buffer learning: memory has no limit, a single loose letter never counts as heat, and the anneal partner is chosen by the experiment (one partner, by shared three-letter runs).
- PRB-22 · Problem: What stands between the distilled learning and the engine: the owner's decision on support (the saving in the currency, carried, instead of counted minus missing); forgetting (memory has no limit); and the engine's own reuse check in anneal, which looks through every assembly.
- THY-8 · Theory: Learned computation on associative memory (the owner's goal): frames, variables, procedures and state machines reading and writing a space, learned from experience with the memory's own dynamics (completion, competition, binding, the cooling of heat), with no controller and no code doing its thinking; arithmetic as the running example; a ladder from worked examples with all the working shown, to some, to answers only.
- PRB-24 · Problem: How general the abstractions get: the final adding of long multiplication (adding laid out differently, reading rows far apart and writing far below) is not reached.
