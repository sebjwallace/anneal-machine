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

### QST-84 · Question: Can the shape of the wiring alone widen the narrow band where a poke sets off activity of every size? Modules inside modules, one level of modules, and flat wiring, with the same inputs per cell and the same lengths of links (backlog B-35, from brain models where nested modules stretch the edge).

- **Heat:** C262 to C277: interesting behaviour lived only in narrow bands, found by mapping; self-balancing (C275 to C277) held the band through activity. Whether structure can do it too was untested.
- **Experiments:** [C281](../../experiments/sketches/C281-modules-inside-modules/)
- **Given by hand:** No memories: a 64 × 64 sheet, each cell listening to 23 others through one gate (t 0.5); nested modules (blocks of 4 × 4 fully wired, then 4, 2, 1, 1 links at levels 2 to 5), one level of modules, or flat, the latter two re-drawn at the same lengths; inhibition between non-partners within 4, β 1; C262 Part 2's poke and counting; temperature 0.2 to 3.0 in 15 steps; 2 wirings × 24 pokes; the band defined beforehand. Wiring described on its own (lab/wiring.js, new). Check after the first run (disclosed): held pokes and whole blocks, read after release.
- **Closed by OUT-146 · Outcome (not borne out):** Nothing spread in any arm at any temperature: band width 0 in all three, the arms indistinguishable at every step; from frozen (to 1.2) to flicker (3 to 93 cells on, the poke no bigger than the unpoked control at 3.0; largest anything 23 cells). The check: a fully lit 4 × 4 module held itself at 0.6 (15.8 of 16 after 20 sweeps) and lit nothing else; the same cells on flat wiring went dark at once; a poke of 8 never lit its module; warmth unlatched a module (gone by 1.8) before noise lit anything.
- **CLM-148 · Claim:** When a cell pools all its inputs into one gate and needs half of them, the sparse links between modules are outvoted by the dense local ones and can't carry activity: modules become latches (a fully lit module holds itself when cool, from wiring alone, with no memory placed), not relays, and the arrangement can't widen a band because nothing spreads at all. How a cell groups its inputs (one pooled gate, or several taken by the most open) may set the regime more than how the links are arranged.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pooled into one gate, links between modules are mute: modules latch, they don't relay.

### QST-85 · Question: What lets activity cross between modules, for cells that light on a share of a gate? Near and far inputs on gates of their own; then links between modules bundled (several from one source module on one gate) or scattered at the same lengths (C281 Parts 2 and 3, after the owner's challenge that the cell's structure was free to change).

- **Heat:** C281 Part 1: with one pooled gate per cell, nothing spread in any arrangement; modules held as latches but couldn't relay.
- **Experiments:** [C281](../../experiments/sketches/C281-modules-inside-modules/)
- **Given by hand:** Part 2: each cell's 23 inputs on a near gate (within 4.5) and a far gate, gate sizes identical in all arms; temperature 0.1 to 1.5. Part 3: five gates per cell, a block gate (15) and a bundle gate of 6 per level 2 to 5, bundled from one source module (arm N) or re-drawn at the same lengths (O: block gates kept; F: everything); 39 inputs. Otherwise Part 1's rules, poke, counting and band. One reading after Part 2 (pokes inside one block: 4 of 24) and one check after Part 3 (the pattern of lit modules), both disclosed.
- **Closed by OUT-147 · Outcome (partly):** Part 2: no band in any arm; on modular wiring a poke lit and held its own module about one time in four (10 or 11 of 48), never crossing; from 0.6 noise warmed every arm alike. Part 3: bundled links relayed and scattered links didn't: in arm N a poke either fizzled or lit about a third of the sheet (14 to 22 of 48 runs reached 1,024+; none between 16 and 1,023) while the control stayed dark to 0.6; from 0.7 to 0.8 the web ignited itself. Still no band (all or nothing). The check: ignited sheets settled at 50 to 56 lit modules of 256, none touching another, mostly one per 8 × 8 region, in a different arrangement every run (22% shared, about chance).
- **CLM-149 · Claim:** For cells that light on a share of a gate, activity crosses between modules only over bundles: several links from one source on one gate. The same links scattered, nested or not, don't carry it. Giving near and far inputs separate gates lets a module be lit by part of itself and hold, but not pass activity on. What decides crossing is whether links from one place arrive together, more than how the links are nested.
- **CLM-150 · Claim:** Bundled relay is all or nothing (fizzle, or about a third of the sheet), so it gives no broad spread; and relay plus rivalry leaves a spaced pattern of active modules, close to the densest packing rivalry's reach allows, formed anew each run: self-organised layout at the level of modules.
- **PAT-26 · Pattern:** Do the arithmetic of the lighting rule before running a new structure: what a poke, a lit module and a resting cell give each gate against its threshold, including the poke's geometry. Part 1's null was visible in one line (8 can't reach 11.5 of 23), and Part 2's estimate missed that most pokes straddle modules.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Activity crosses between modules over bundles, not scattered links; relay plus rivalry spaces the active modules.

### QST-86 · Question: When some bundles between modules are missing (each present with chance p, fixed in the wiring), does all-or-nothing relay give way to avalanches of every size, and over how wide a range of p (backlog B-38)?

- **Heat:** C281 Part 3: bundled modules relayed all or nothing (fizzle or a third of the sheet); no band at any temperature. Brain models stretch the edge with sparse or unreliable links between modules.
- **Experiments:** [C282](../../experiments/sketches/C282-bundles-that-sometimes-fail/)
- **Given by hand:** C281 Part 3's arm N; each module's bundle at each level present with chance p = 1, 0.8, 0.6, 0.5, 0.4, 0.35, 0.3, 0.25, 0.2, 0.1, 0; a whole 4 × 4 module as the poke (C281's 8-cell poke mostly straddled modules); temperature 0.2 and 0.5; 3 wirings × 32 pokes; C281's band definition; modules reachable through bundles read from the wiring. Nothing changed after the run.
- **Closed by OUT-148 · Outcome (borne out):** A band 5 steps of p wide (0.2 to 0.4) at both temperatures: sizes from nothing to hundreds of cells across 6 to 8 doubling bins with no gaps (mean 27 to 392, largest 171 to 969); control dark throughout. At p 1 and 0.8 all or nothing (about 1,000 to 1,300 cells, 49 to 54 modules); at 0.1, 82% stayed in their module. Activity lit about a fifth of the modules reachable through bundles when routes were plentiful, rising to 0.8 of them at p 0.2. Means within about 20% between the two temperatures.
- **CLM-151 · Claim:** The number of routes between modules sets the regime: with certain relay, sparse routes give avalanches of every size over a range of the setting (a band held by structure, the same at two temperatures, with no regulation), where plentiful routes give all or nothing and too few keep activity home. A second route to the balance, beside self-balancing.
- **CLM-152 · Claim:** Rivalry widens a structural band: by capping how much of a well-connected web can light at once, it makes spread fall off more gently than reach as routes thin. Reach through the wiring is the ceiling; rivalry sets the share of it that lights.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Sparse routes between modules hold a band by structure; rivalry stretches it.

### QST-87 · Question: Can two local rules, routes sprouting at random and a route withering when its sender lights and its receiver doesn't, give the number of routes between modules a balance, and does it settle near C282's every-size band (frontier F-03, backlog B-29)?

- **Heat:** C280: unchecked forming flooded structure; C282: the number of routes between modules sets the regime, with a band of every-size avalanches at p 0.2 to 0.4 set by hand.
- **Experiments:** [C283](../../experiments/sketches/C283-growth-and-pruning/)
- **Given by hand:** C282's substrate (a bundle's links shared by its whole module); episodes: clear, light one random module, up to 60 sweeps, temperature 0.2; pruning chance 0.1 for a bundle whose source lit and receiver never did; growth s = 0.0025, 0.005, 0.01, 0.02, 0.04 per empty slot per episode; overgrown and bare starts; 600 episodes; deletion rather than going cold. Nothing changed after the run.
- **Closed by OUT-149 · Outcome (partly):** Both starts settled at the same share of routes for every rate (0.503 / 0.468, 0.547 / 0.542, 0.599 / 0.602, 0.700 / 0.691, 0.787 / 0.791), steady within about ±0.03: sixteen times the growth, about 1.6 times the routes. Failed share of tried bundles rose with routes (0.36 to 0.57). At s 0.0025 and 0.005 the settled sizes spread over 7 to 8 bins with no gaps (weighted to large); from 0.01, gaps and all-or-nothing. Settled at the band's upper edge, not inside. Level-2 (neighbouring) bundles pruned most at slow growth (0.39 against 0.44 to 0.57).
- **CLM-153 · Claim:** Structure can have a balance of its own: steady growth against pruning driven by use (a route withers when its sender lights and its receiver doesn't) settles the number of routes at the same value from overgrown and from bare, and because pruning only judges routes that were tried, the settled value follows activity and moves far less than the rates.
- **CLM-154 · Claim:** Use-driven pruning settles structure at the edge of the every-size band, not inside it: pruning needs activity to act on, so the balance sits where activity is just enough to prune at growth's pace. Rivalry makes routes into neighbours fail, so they are pruned first and long-range routes survive.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Growth against use-driven pruning gives structure a balance, at the edge of the band.

### QST-88 · Question: Does C283's use-driven pruning, driven by a world where things go together, keep the routes between usual partners, so one thing recalls its partner (gap G-01)?

- **Heat:** C283: growth against use-driven pruning balances structure; its corollaries conjectured that a world driving the activity would make the surviving routes those the world uses.
- **Experiments:** [C284](../../experiments/sketches/C284-the-world-prunes/)
- **Given by hand:** C283's substrate and rules (s 0.005, w 0.1, temperature 0.2); 64 things of 4 scattered modules covering the sheet; 32 usual pairs shown 80% of the time, or a control with random pairs; episodes show two things (held 3 sweeps, then up to 60); overgrown and bare starts; 1,200 episodes; enrichment against chance from each slot's candidates; recall by holding one thing. Nothing changed after the run.
- **Closed by OUT-150 · Outcome (not borne out):** Partner routes at chance in the pairs arm (5 against 7.2, 12 against 8.0) as in the control (12 against 8.6, 9 against 8.4); recall of partners no better than of other things (pairs 13.7% / 13.4%, 15.2% / 12.7%; control 12.9% / 11.8%, 7.8% / 11.3%). 8 shown modules lit 42.6 to 43.8 per episode; slots settled at about 0.45 full in every run.
- **CLM-155 · Claim:** Use-driven pruning ("sender on, receiver off" withers) keeps routes that carry activity, not routes a world pairs, when relay is common: a route that relays lights its own receiver and keeps itself. At C283's balance relay made up about four-fifths of what lit, so the world's pairings left no mark. Pruning also needs proposals: random growth offered partner routes too rarely to select.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A route that relays answers itself: pruning learns activity, not the world, when relay dominates.

### QST-89 · Question: If routes grow only between modules lit in the same episode, from a bare (quiet) start, does use-driven pruning then keep a world's associations, so one thing recalls its partner (gap G-01; backlog B-41 with B-40)?

- **Heat:** C284: random growth plus use-driven pruning learned nothing of a world's pairings: relay answered its own routes, and random growth offered partner routes too rarely.
- **Experiments:** [C285](../../experiments/sketches/C285-growth-follows-co-activity/)
- **Given by hand:** C284's world, pruning and readings; growth: an empty slot of a lit module sprouts with chance s (0.02 or 0.1) from a module lit in the same episode; bare start; pairs and a no-pairs control; 1,200 episodes. Nothing changed after the run.
- **Closed by OUT-151 · Outcome (partly):** At s 0.02: partner routes 102 against 5 in the control (×12.1 against ×1.0 chance), recall of the partner 48.0% of its modules against 3.6% for other things (control 5.5% / 3.9%), partner recalled in 55 of 64 things; but relay rose from 8 to 20 modules lit per episode and slots (0.32) were still filling at the end. At s 0.1: relay returned (about 51 modules lit), partner routes 19 against 5, recall 29.3% / 17.3% (control 18.0% / 18.0%).
- **CLM-156 · Claim:** Growth that proposes routes between modules lit together, with pruning that removes routes whose receivers don't follow their senders, learns co-occurrence: from a quiet start at slow growth, routes between things that go together were 20 times the control's and one thing recalled its partner. The first co-occurrence learning in the project. What growth proposes decides what pruning can keep.
- **CLM-157 · Claim:** Learning and liveliness pull against each other: learned routes add relay, growth links what relay lit too, and the substrate drifts towards the lively balance where routes are kept for carrying activity. The world's signal is cleanest while the substrate is quiet; fast growth closes that window within a few hundred episodes.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Propose by co-activity, prune by use: co-occurrence learned, while the substrate stays quiet.

### QST-90 · Question: Does self-balancing (each cell steering its own sensitivity towards a target level of activity) keep a learning substrate in its quiet window, so co-activity growth and use-driven pruning go on learning a world's pairings over a long run and at fast growth?

- **Heat:** C285: co-occurrence learned from a quiet start, but learned routes add relay, which grows more routes, and the substrate drifts into the lively state where the world's signal is lost (fast at s 0.1).
- **Experiments:** [C286](../../experiments/sketches/C286-learning-with-self-balancing/)
- **Given by hand:** C285's world, learning rules and readings; C275's self-balancing (rate 0.01, speed 0.05, bound ±10), target 0.03 (the world's own level, from arithmetic), and 0.015 and 0.06 at s 0.1; off and on × pairs and control × s 0.02 and 0.1; 2,400 episodes; readouts at 1,200 and 2,400. Off runs reproduce C285 at 1,200. Nothing changed after the run.
- **Closed by OUT-152 · Outcome (borne out):** With target 0.03, relay held at about 10 modules lit per episode (off: 25 and 51). Slow growth: partner routes 143 against 28 others, recall 20.7% / 0.4% (off at 2,400: 86 against 222, 36.7% / 5.5%). Fast growth: 217 against 54, recall 27.7% / 0.3% (off: 16 against 511, 21.5% / 18.5%). Controls flat. Recall rose through the run with the regulator on. Target 0.015: cleanest wiring (196 against 21), recall 0%. Target 0.06: relay 17, 112 against 282, 19.1% / 2.9%.
- **CLM-158 · Claim:** Self-balancing and learning work together: cells steering their own sensitivity to the world's own level of activity hold relay down while the world's showings (which hold whole modules on) still get through, so co-activity growth and use-driven pruning go on learning cleanly over a long run and at fast growth, where without the regulator the signal fades or is lost.
- **CLM-159 · Claim:** A brake on echo is a brake on recall: recall is relay along learned routes, so the regulator's target trades how clean the learning is against how strongly it can be recalled. At the world's level, recall was weaker than without the brake but 10 to 100 times more selective; too low a target stopped recall entirely.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Self-balancing holds the learning window open; its target trades clean learning against strong recall.

### QST-91 · Question: What does a substrate that has learned a world's pairings do when the world stops: dark, latched, random, or replaying what it learned (frontier F-02)?

- **Heat:** C286: self-balancing kept learning clean but braked recall; C277: self-balancing with rivalry kept memories circulating with no cue.
- **Experiments:** [C287](../../experiments/sketches/C287-the-learned-substrate-left-alone/)
- **Given by hand:** C286's final substrates rebuilt exactly (learned with self-balancing; its no-pairs control; learned without it); cleared, no input, 3,000 sweeps at temperature 0.2 to 0.6; cells regulating (target 0.03) or frozen; a thing active at 2 of 4 modules lit; replay read within 20 sweeps of an activation. One reporting guard added after the first run (disclosed); outputs unchanged.
- **Closed by OUT-153 · Outcome (borne out):** Regulating, the learned substrate went quiet, lowered its thresholds, woke by itself (first activation at sweep 670 at 0.2, 30 at 0.6) and circulated at every temperature, 35 to 49 of 64 things active over the run, 2 to 7 at a time; a thing's partner was active with it 70% to 84% of the time against 3% to 5% for each other thing (ratio 15 to 22). The control woke and wandered alike (29 to 38 things) with ratio 0 to 1.1. Partners lit together rather than in succession (next activation the partner 5% to 13%, chance about 2.5%). Frozen: dark at 0.2 to 0.3, stuck on 2 to 6 things when warm. Learned without the regulator: dark to 0.4, then a crowd of 13 or 14 things, no pairs.
- **CLM-160 · Claim:** Self-balancing gives a learned substrate a life of its own at rest: with no input, cells lower their thresholds until noise lights something and raise them as activity returns, so activity starts, stops and wanders; what lights follows the learned routes, so rest replays what was learned (partners 15 to 22 times as likely as other things). The regulator makes rest alive; learning gives it content. Frozen thresholds give darkness or a stuck state.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Left alone, a learned, self-balancing substrate wakes itself and replays what it learned.

### QST-92 · Question: With learning left on while a learned substrate rests and replays, does it consolidate (partner routes held, stray ones pruned)? And is recall stronger along the regulator's cycle at rest (frontier F-02)?

- **Heat:** C287: a learned, self-balancing substrate wakes at rest and replays its pairs; C286: the regulator braked recall during learning.
- **Experiments:** [C288](../../experiments/sketches/C288-consolidation-at-rest/)
- **Given by hand:** C286's learned substrate and control as rebuilt in C287; rest as C287 (3,000 sweeps, regulating) at 0.2 and 0.4; learning off, or C286's growth (s 0.1) and pruning (0.1) applied to 30-sweep windows; recall probed every 500 sweeps on a copy with the offsets as they stood. One check after the run (disclosed): the spread of offsets during rest.
- **Closed by OUT-154 · Outcome (partly):** No consolidation: learning on during rest gave partner routes 208 and 206 (from 217) and other routes 78 and 84 (from 54). Recall rose with rest, learning or not: partner 28.1% before, peaks of 43% to 51%, 37.5% to 45.7% at the end; unrelated things 0.3% to 1% to 4%; the control showed no partner preference. Mean offset unchanged (3.68 to 3.70 at 0.2). The check: the spread of offsets across cells rose from 2.14 to 3.98; cells under 2 from 817 to 1,905; the top tenth from 6.45 to 9.37.
- **CLM-161 · Claim:** Rest improves recall by redistributing the brake, not lowering it: self-balancing at rest lowers the thresholds of cells that stay quiet and raises those of cells just replayed, so the substrate is primed wherever it hasn't recently been used; recall of partners rose by half while recall of unrelated things stayed low. The same unevenness moves activity on at rest.
- **CLM-162 · Claim:** Co-activity growth during rest blurs learning: replay can't tell pairs that go together from pairs that happen to wake at the same time, so it links them. Consolidation would need timing (one following another) or pruning without growth.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Rest primes what's quiet and tires what's just been used: recall improves; learning at rest blurs.

### QST-93 · Question: Can the substrate learn what follows what (order, not only what goes together), recall it in order, and replay it in order at rest?

- **Heat:** C285 to C288 learned pairs by co-activity; a shown thing latches on, so co-activity growth would link a whole sequence both ways. C288 conjectured tiredness would push replay forward.
- **Experiments:** [C289](../../experiments/sketches/C289-sequences/)
- **Given by hand:** C286's substrate and self-balancing (target 0.05 from arithmetic); 16 sequences of 4 things, shown a thing every 6 sweeps in 40-sweep episodes; a new succession rule (a module turning on may listen to one that turned on within 8 sweeps before; a route withers when its source turns on and its receiver doesn't within 8), against a shuffled world and C286's co-activity rule; 2,400 episodes; recall from the first and second things; rest 3,000 sweeps. One check after the run (disclosed): rest read every sweep.
- **Closed by OUT-155 · Outcome (partly):** Succession, ordered: forward routes 194 against 11 backward (shuffled 48 and 48; co-activity 142 and 115 with 247 skip); recall from the second thing went forward 38%, backward 0% (shuffled 25% / 19%); from the first: second 31%, third after second 13%, fourth after third 13%, a chain within 0 to 2 sweeps. Rest: no ordered replay in any arm (next activation forward 3, backward 4 of 40 in the ordered arm, per-sweep check).
- **CLM-163 · Claim:** A local timing rule turns order in time into direction in wiring: listen to what turned on just before you, and drop a route whose receiver doesn't follow its source. Shown in order, routes ran forward 18 to 1 and recall followed the direction; shuffled, the rule learned only nearness in time. The timing rule learns what follows what; the co-activity rule learns what goes together.
- **CLM-164 · Claim:** Learned sequences recall compressed and short (a step or two within a sweep or two), and learning a direction didn't make the substrate replay it at rest: replay needs routes strong enough and waking whole enough to carry a step.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A timing rule learns order; recall plays it compressed; rest didn't replay it.

### QST-94 · Question: With the self-balancing target changing smoothly across the sheet, does each region keep its own level, does activity move between regions, and what forms where they meet (backlog B-31)?

- **Heat:** C286: the target is a dial between quiet and lively; C287: self-balancing gives a substrate a life of its own at rest. Every substrate so far had the same settings everywhere.
- **Experiments:** [C290](../../experiments/sketches/C290-a-gradient-across-the-sheet/)
- **Given by hand:** C281 and C282's bundled modules (all bundles, or p 0.3), self-balancing from zero offsets, no input, temperature 0.3, 6,000 sweeps; target 0.01 at the edges rising to 0.1 in the middle (up and back), against uniform targets 0.01 to 0.1; readings per 8-column strip. Nothing changed after the run.
- **Closed by OUT-156 · Outcome (partly):** Each strip settled near its own target (all bundles within about 0.01; p 0.3, six of eight strips). Little traffic between strips (about 100 bundle relays in 3,000 sweeps with all bundles, under 40 with p 0.3), no drive from lively to quiet, no borders. Uniform quiet sheets moved together (middle with edges 0.86 to 0.94), lively ones apart (0.57 to 0.62); the gradient decoupled regions (0.66 with all bundles, 0.08 with p 0.3); correlations followed the wiring's hierarchy.
- **CLM-165 · Claim:** Per-cell self-balancing makes regions autonomous: a gradient of targets lays out a gradient of activity that holds region by region, with every temperament side by side and little passing between them. Quiet substrates move in unison and lively ones in independent parts; who moves with whom follows the wiring's hierarchy.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A gradient of targets holds: local regulation makes regions autonomous.

### QST-95 · Question: If regions with their own set points broadcast their discomfort (distance from the set point) to each other, shifting each other's thresholds (the owner's picture of modulation between subsystems), what collective dynamics appear, and do they fall together into lower collective discomfort (backlog B-13)?

- **Heat:** C290: self-regulating regions ignore each other; C286 to C288 kept pointing at a signal that changes how the substrate treats activity rather than carrying it.
- **Experiments:** [C291](../../experiments/sketches/C291-modulation-from-discomfort/)
- **Given by hand:** C290's substrate (all bundles), self-balancing; four quarters with targets 0.02, 0.04, 0.06, 0.08; discomfort S = (region mean of running averages − target) × 100, sent signed or unsigned; each cell's threshold shifted by gain (0.25, 0.5, 1, 2) × the sum of other regions' signals, coupling inhibitory, excitatory or a mixed ring; settle, flood region 0, silence region 0. Region-level signal computed by the code (a crutch). Nothing changed after the run.
- **Closed by OUT-157 · Outcome (not borne out):** At gains 0.5 and up, signals overwhelmed local regulation and locked collective states: inhibition with direction, winner-take-all (region 0 at 55% and 91%, others dark, at gains 1 and 2); inhibition without direction, all dark; excitation, flooded, and with direction a bistable switch (dark, then flooded for good after the flood); the mixed ring, large swings with regions opposite each other round the ring (0 and 2, 1 and 3) in opposition (correlations −0.85 to −0.97). Collective discomfort mostly rose (gain 0.25: 21.9 to 27.7 against 16.0 unmodulated); lowered only by the unsigned ring at 0.25 (14.4).
- **CLM-166 · Claim:** Broadcasting discomfort between regions makes them decide together, and the sign structure of the coupling is the decision rule: mutual inhibition with direction gives competition and a winner; inhibition without direction, collective silence; excitation, contagion and a two-state switch; a mixed ring, a chase. Unbounded region-wide signals outrun slow, bounded self-regulation, so in most of the range modulation drove the regions far from their comfort rather than settling them.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Modulation from discomfort makes regions decide together: competition, silence, switching or a chase.

### QST-96 · Question: Below the strengths where C291's modulation locked in, is there a gentle range where regions fall together into lower collective discomfort, and how does each coupling give way to lock-in (backlog B-42)?

- **Heat:** C291: modulation between regions locked in at gains of 0.5 and up; only one weak setting lowered collective discomfort.
- **Experiments:** [C292](../../experiments/sketches/C292-gentle-modulation/)
- **Given by hand:** C291's design with gains 0 to 0.3 in steps of 0.05, two seeds, runs to 5,000 sweeps, labels set beforehand (dark, flooded, winner, chase, near set points, other), and energy also among active regions. Nothing changed after the run.
- **Closed by OUT-158 · Outcome (not borne out):** No coupling lowered collective discomfort beyond the seed spread (unmodulated 16.0 and 7.2; weak gains 9 to 16). Excitation with direction: near set points at 0.05, all dark at 0.1, flooded from 0.15; without direction, flooded from 0.15 to 0.2. Inhibition drifted from about 0.15, rising to 24 to 33 by 0.3; with direction, partial winners (one region near dark, another 2 to 3 times target); without direction, the regions' order reversed by 0.25 (the region set to 0.02 at 0.116 to 0.119, the one set to 0.08 at 0.052 to 0.056). The unsigned ring held at 10.7 to 14.6 at every gain.
- **CLM-167 · Claim:** Weak modulation between self-regulating regions didn't measurably calm them; regulation already does most of the settling. Excitatory modulation tips abruptly (near set points, dark, flooded within a tenth of a gain); inhibitory modulation drifts and reallocates activity between regions, and without direction can reverse which region is busiest, so the signals rather than the set points decide.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Gentle modulation didn't calm; excitation tips, inhibition reallocates.

### QST-97 · Question: If each module sends its discomfort only along its own bundles (no region-wide signal), does modulation still make whole-sheet decisions, or patterns in space and coordination along the wiring (backlog B-46)?

- **Heat:** C291, C292: a region-wide signal computed by the code either locked the sheet into collective states or was absorbed; reordered after C292 to make modulation local.
- **Experiments:** [C293](../../experiments/sketches/C293-local-modulation/)
- **Given by hand:** C291's substrate and quarter set points; each module's discomfort (its cells' mean running average − target, × 100) sent along its bundles, shifting receivers' thresholds by gain (0.05 to 0.8) × the sum of their sources' signals; inhibitory or excitatory, signed or unsigned; two seeds; readings over sweeps 2,000 to 3,000 (the flood ran but wasn't read, disclosed).
- **Closed by OUT-159 · Outcome (partly):** Local inhibition with direction never locked in up to 0.8: a mosaic (quarters 2 to 3 times their targets, about 45% of modules dark, 30% to 40% busy); joined modules' correlation fell from 0.20 to −0.20 and −0.25 (unjoined about 0). At gains 0.05 and 0.1 collective discomfort 5.5 to 7.5 in all four runs against 8.4 and 12.9 unmodulated. Unsigned inhibition dark from 0.4. Excitation with direction: dark at 0.05, churning checkerboard at 0.1 (patchiness −0.34, −0.43), flooded at 0.2, dark at 0.4 and 0.8.
- **CLM-168 · Claim:** Where modulation travels decides its scale: broadcast by region it makes whole-sheet decisions; sent along the wiring it makes many local ones. A bundle that carries both activity and inhibitory restraint sets cooperation against competition by their balance: joined modules move together when relay dominates and take turns when restraint does, leaving a mosaic of local winners rather than one.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Modulation along the wiring makes local competition, not whole-sheet decisions.

### QST-98 · Question: Do the learning results of C283 to C288 hold when growth and pruning are done locally (by each cell and each of its gates) rather than from a module-level reading computed by the code, and without the wipe between episodes (technical item T-01)?

- **Heat:** The disclosures practice found every learning result resting on module-level "lit", growth's source chosen by the code, and a wipe between episodes.
- **Experiments:** [C294](../../experiments/sketches/C294-local-learning/)
- **Given by hand:** C286's pair learning with per-cell bundle gates: a gate removed (0.1) when open (3 of 6) and its cell doesn't come on within 8 sweeps; a cell that is on sprouts (0.002 per sweep per empty slot) from a source cell that is on with its block gate open (8 of 15), 6 cells of its block; self-balancing 0.03; wiped or not; pairs or control; 1,200 episodes of 60 sweeps. The partner search is still by the code (disclosed). Nothing changed after the run.
- **Closed by OUT-160 · Outcome (partly):** Wiped: partner gates 2,018 against 11 in the control, unrelated 642, recall 19.5% / 0.0% (C286 at 1,200: 15.6% / 0.2%); module–source pairs with 8+ of 16 cells listening: 101. Not wiped: partner gates 545 against 19 in the control but unrelated 1,177, recall 0.8%, mean offset 4.4 against 2.7, only 11 pairs with 8+ cells.
- **CLM-169 · Claim:** Co-occurrence learning holds with local rules: each cell growing its own gates while on, and each gate removing itself when it opens and its cell doesn't follow, learned pairs as well as the module-level rules did. Routes become graded (how many of a module's cells listen to a source). The learning results of C283 to C288 were the substrate's, not the crutch's.
- **CLM-170 · Claim:** The wipe between episodes carries real weight: without it, latched leftovers of one moment are on with the next and are learned as co-occurrence, unrelated routes outgrow partner ones and recall fails. A substrate learning by co-activity needs its own way to separate moments.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Learning holds with local rules; the wipe between moments was doing real work.

### QST-99 · Question: On a substrate that learned locally (C294), what does local modulation (each cell's threshold shifted by the discomfort of the modules it learned to listen to) do to recall, to two cues at once, and to rest (backlog B-47)?

- **Heat:** C293: modulation along the wiring made local competition; C294: learning made local holds; C286 to C288: recall braked, rest replays and primes.
- **Experiments:** [C295](../../experiments/sketches/C295-modulation-on-a-learned-substrate/)
- **Given by hand:** C294's wipe-pairs and wipe-none substrates rebuilt exactly; inhibitory signed modulation per cell from its own gates' source modules, gain 0 to 0.4; regulator running in every test; single recall (64 cues), two unrelated cues at once (32), rest (3,000 sweeps); temperature 0.2. Nothing changed after the run.
- **Closed by OUT-161 · Outcome (partly):** Rest: activations 44 to 95 and things active at once 2.47 to 0.67 as the gain rose, replay of partners 84% to 68% against 2% to 6% (control: same turn-taking, no pairs). Single recall: partner 20.3% to 27.3%, others 0.1% to 4.5%. Two cues: both partners 2 to 4, one 11 to 13, none 15 to 20 of 32, consistent with independent recall at every gain.
- **CLM-171 · Claim:** Local modulation along learned routes sets the tempo of rest: things wake more often, briefly, one pair at a time, still replaying what was learned. During recall, signed inhibitory modulation acts as a broad release of the brake (stronger, less specific). It doesn't make recall choose between separately learned things: competition needs shared wiring.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Modulation on a learned substrate makes rest take turns; it releases recall but doesn't choose.

### QST-100 · Question: Without the wipe between episodes, what in the substrate could separate one moment from the next, so local co-activity learning still learns the world's pairs (technical item T-02)?

- **Heat:** C294: local learning holds with the wipe and fails at recall without it (leftovers learned as co-occurrence; offsets high).
- **Experiments:** [C296](../../experiments/sketches/C296-separating-moments/)
- **Given by hand:** C294's no-wipe run (reproduced exactly) with three mechanisms, one setting each chosen beforehand: growth only between cells that have just come on (onset: within 30 sweeps after 10+ off); tiring 0.05, recovery 0.9; a broadcast restraint of 1 on free cells while a new pair is held. Pairs world and control, 1,200 episodes. Disclosed after the first run: the restraint's arithmetic was on the wrong scale (margins count cells: a full block gate gives 7.5), so Part 2 ran it at 8; a check of what is on as each pair arrives.
- **Closed by OUT-162 · Outcome (partly):** Partner / unrelated gates and recall (partner / others): none 545 / 1,177, 0.8% / 0.0%; onset 291 / 63, 0.0% / 0.1%; tire 1,463 / 903, 12.9% / 0.1%; restraint 1: 645 / 1,146, 2.3% / 0.1%; restraint 8: 1,964 / 684, 18.8% / 0.2% (wiped, C294: 2,018 / 642, 19.5% / 0.0%). Offsets: 2.5 to 2.8 where leftovers were cleared (tire, restraint 8, wipe), 4.2 to 4.8 otherwise. About half of what is on as a pair arrives is the previous pair.
- **CLM-172 · Claim:** A substrate can separate moments itself: tiring of what has been on recovers most of the wiped learning and recall; a brief restraint at each new input recovers all of it when it exceeds the latching margin, and almost nothing below it. Leftovers cost twice, as false co-occurrence and by raising the regulator's thresholds; learning only from onsets fixes the first alone, giving clean but thin routes and no recall.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Tiring lets moments separate without a wipe; leftovers harm by raising thresholds as much as by being learned.

### QST-101 · Question: In a world whose structure overlaps (families: a hub shown with each of two associates, never the associates together), what does a substrate with local learning, tiring and local modulation do: choose between associates, wander, or something else?

- **Heat:** C295: competition needs shared wiring; C296: tiring replaces the wipe; every learning experiment so far showed separate pairs.
- **Experiments:** [C297](../../experiments/sketches/C297-overlapping-associates/)
- **Given by hand:** C284's things in 21 families (hub shown twice as often as each associate) and a random-pairs control; C296's tire arm (local learning, no wipe), 1,600 episodes; tests at modulation gains 0, 0.1, 0.2: hub cues (105) and associate cues (126), 150 sweeps each. Disclosed after the run: a check of relay during learning, offsets by role and module-level recall.
- **Closed by OUT-163 · Outcome (partly):** Hub–associate gates 799 (control 36); sibling gates 88 (control 19) though siblings were never shown together; during learning the hub relayed the absent sibling in 10.6% of episodes (outside things 1.4%). Hub cues: both associates in 4 to 5 of 105 (independence predicts 0.4 to 1.0), always at once, never one after the other; 2 switches in 315 cues. Associate cues brought the hub in 0 of 126. Hub offsets 3.14 against associates' 2.38. Recall weak overall; control's floor uneven at gains 0.1 and 0.2.
- **CLM-173 · Claim:** With overlapping associates, local co-activity learning links things that share an associate, through relay during learning, though the world never showed them together: learning compounds on the substrate's own activity. Overlap then binds rather than competes: a hub's associates are recalled together as one unit, not chosen between. Self-balancing restrains what is shown more often, so a frequently shown hub is not woken by its associates.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Overlap binds: the substrate fills in links the world didn't show, and recalls families as units.

### QST-102 · Question: If each cell's set point drifts towards its own history, what does the substrate become: does normal hold without an anchor, are there after-effects when the world changes, do set points hold a memory (backlog B-49)?

- **Heat:** The owner's set-point picture of modulation; C296 and C297: self-balancing working against what was learned.
- **Experiments:** [C298](../../experiments/sketches/C298-set-points-that-drift/)
- **Given by hand:** A plain substrate (modules, no learning), tiring; targets drifting towards each cell's running average at 0, 0.0001, 0.0003, 0.001 per sweep; one quarter of the sheet shown things for 6,000 sweeps, then 9,000 quiet. Nothing changed after the run.
- **Closed by OUT-164 · Outcome (partly):** End of the busy phase, busy quarter's activity 0.030 / 0.052 / 0.081 / 0.125 (fixed to fastest drift; offsets +6.2 to +0.6). In the quiet, silence then a synchronised burst in every arm, the silence lasting about 7,000 / 5,000 / 3,500 / 2,500 sweeps. Set-point gap halved within 1,000 to 2,500 sweeps and overshot below the rest at the faster drifts. The rest's target wandered (0.012 to 0.056 at the fastest drift) under a boom-and-bust rhythm present in every arm.
- **CLM-174 · Claim:** A fixed set point fights the world (a region kept busy is pushed back to the target); a drifting one adapts, letting the change stand as the new normal. After-effects need no adaptation: a region restrained together falls silent and reignites as one burst; drift shortens it. Set points remember only the recent past, including the substrate's own response, and overshoot. Normal held without an anchor, kept moving by a slow boom-and-bust rhythm.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fixed set points fight the world; drifting ones get used to it. Shared restraint ends in a burst.

### QST-103 · Question: What sets the pace of the slow rhythm a sheet keeps when left alone, and what do set points drifting towards their own history do to it (backlog B-51)?

- **Heat:** C298: a boom-and-bust rhythm in every arm, fixed set points included; at the fastest drift, silence nearly sealed itself.
- **Experiments:** [C299](../../experiments/sketches/C299-two-speeds/)
- **Given by hand:** C298's plain substrate, no input; offset speed 0.025, 0.05, 0.1 × drift 0, 0.0003, 0.001, 0.003; settle 3,000 (no drift), then 30,000 sweeps. Nothing changed after the run. Disclosed: the settle was too short for the slow regulator to wake the sheet before drift began.
- **Closed by OUT-165 · Outcome (partly):** Fixed set points: period 3,908 / 3,621 / 4,420 sweeps (slow to fast regulator), cycles mostly activity (spells 2,600 to 3,700, silences 700 to 1,300), quarters correlated 0.55 to 0.88. Drift: 5 of 9 runs sealed into permanent silence (all of speed 0.025, before waking; speed 0.1 at 0.001; all at 0.003), one partly dead (speed 0.1, drift 0.0003: 1,408 cells sealed, quarters out of step 0.12), three lived (speed 0.05 at 0.0003 and 0.001; 0.0003 made the rhythm regular, CV 0.08 against 0.59).
- **CLM-175 · Claim:** A sheet left alone keeps a slow rhythm whose period hardly depends on the regulator's speed. Set points that follow their own history can follow silence to zero, and then nothing wakes the cell: adaptive set points bring death, as an absorbing state, which fixed ones don't. Survival is a race between offsets falling towards firing and targets falling towards zero; death can be partial, leaving living and dead regions side by side. A little drift can regularise the rhythm.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Adaptive set points can learn silence as normal, and die of it; the rhythm's pace isn't the regulator's.

### QST-104 · Question: If each cell's set point drifts towards a mix of its own and its neighbourhood's activity, does a dead region beside a living one revive, do the living get dragged down, and does sharing stop the sealing C299 found (backlog B-50)?

- **Heat:** C299: set points following their own history can follow silence to zero; sheets sealed wholly or partly, leaving living and dead regions side by side.
- **Experiments:** [C300](../../experiments/sketches/C300-shared-normals/)
- **Given by hand:** C299's plain substrate, no input; settle 8,000 sweeps (fixed set points), then 30,000 with drift; sharing w 0, 0.5, 1 (neighbourhood of 5 × 5 modules, computed by the code). Conditions: a quarter planted dead (speed 0.05, drift 0.0003); C299's partial-death (0.1, 0.0003) and total-death (0.05, 0.003) settings. Nothing changed after the run. Disclosed: the planted cells' offsets were left near firing, so early firing in every arm.
- **Closed by OUT-166 · Outcome (partly):** Planted dead quarter: sealed 849 of 1,024 (w 0), 175 (w 0.5; rings 1 to 4 revived, rings 5 to 8 silent for the last 21,000 sweeps), 0 (w 1; all revived). Living part's activity unchanged. Partial-death settings: sealed 493 / 0 / 0. Fast drift: 3,195 / 486 / 0, the wholly shared sheet at activity 0.086 (about three times the others).
- **CLM-176 · Claim:** Shared normals keep a substrate alive: when part of a cell's normal comes from its neighbourhood, it can't seal unless its neighbourhood is silent too. Revival travels in from the border as a front whose reach depends on how much is shared: none with own history, partway with a stable living/dead border at half, all the way when wholly shared. The dead don't drag the living down. Wholly shared normals with fast drift lose their anchor upwards.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Shared normals revive the dead from the border, as far as sharing reaches; the living aren't dragged down.

### QST-105 · Question: On a substrate that learns, what do adaptive set points (own history, shared) do to things the world stops showing: do they fade, seal or stay wakeable (backlog B-52)?

- **Heat:** C299: set points following their own history can seal silent cells; C300: shared normals revive them; C297: what is shown more is restrained.
- **Experiments:** [C301](../../experiments/sketches/C301-set-points-and-forgetting/)
- **Given by hand:** C296's tire arm (local learning, no wipe) in C284's pairs world; set points fixed, drifting at 0.0003 towards own average, or towards half own and half the 5 × 5-module neighbourhood's; 1,200 episodes learning all 32 pairs, then 1,200 in which 16 pairs are never shown. Nothing changed after the run. Disclosed: the random split favoured the neglected group from the start.
- **Closed by OUT-167 · Outcome (partly):** Recall after learning (kept / neglected): fixed 6.3% / 19.5%, own 16.4% / 39.1%, shared 11.7% / 35.9% (all: 12.9%, 27.8%, 23.8%). After neglect: fixed 0.0% / 37.5%, own 3.1% / 35.2%, shared 12.5% / 33.6%. Neglected things' cells on 5.7% to 9.0% throughout the neglect; sealed cells 0, 47, 0. Offsets after neglect: kept 3.1 to 3.9, neglected 0.7 to 1.3. Neglected partner gates fell 40% to 58%; unrelated gates more than doubled.
- **CLM-177 · Claim:** On a learning substrate that replays, things the world stops showing don't fall silent, so adaptive set points don't seal them, and their recall holds even as their wiring thins: recall follows thresholds more than wiring. What the world keeps showing is restrained by self-balancing and becomes hard to recall (fixed and own-history set points; shared ones avoided it here). Set points that drift to the substrate's real level about double recall.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Neglect didn't make things fade; being shown did. Replay keeps the unshown alive.

### QST-106 · Question: Can the wiring between modules emerge link by link, with nothing grouping links by source: do bundles, tracts and recognisable organisation form, and does the dynamics sit in the band (backlog B-53)?

- **Heat:** C281: bundles relay, scattered links don't; C282, C283: structure holds a band and growth against pruning balances; the owner: emergent connectome, the loop of form and function.
- **Experiments:** [C302](../../experiments/sketches/C302-wiring-that-grows/)
- **Given by hand:** Modules given (block gates); two long gates per cell of up to 6 single links, opening at 3; growth 0.01 per sweep per on cell from an on cell within reach; pruning of unanswered links; self-balancing, tiring; reach 8, 16, 32, no input; reach 16 without pruning; reach 16 with C284's world of pairs; 50,000 sweeps. Nothing changed after the run; a check of the world arm's partner links from saved results, disclosed.
- **Closed by OUT-168 · Outcome (partly):** Gate purity at the end 0.87 / 0.74 / 0.60 (reach 8 / 16 / 32) against 0.57 / 0.30 / 0.10 at growth; without pruning 0.39. Working bundles 2,047 at reach 8. Tracts mostly reciprocal (96%, 88%, 63%). With a world, partners' modules linked 1.83 per module pair against 0.020 for unrelated, and wiring settled (about 7,000 links); without input it kept growing. Pokes never differed from unpoked controls (self-ignition), so the band test failed as designed.
- **CLM-178 · Claim:** Bundled wiring emerges from single links: growth towards activity plus pruning of the unanswered gathers links by source, because a gate needing several sources at once is answered only when they share a module. Reach shapes the form (short: a sparse, organised web of local, mostly two-way tracts; long: a mesh), and a world writes its structure into the wiring. A poke test from a cleared sheet can't measure relay on a self-balancing substrate.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Bundles grow by themselves; reach shapes the wiring's look; a world writes itself in.

### QST-107 · Question: With an energy budget in place of self-balancing's target (firing and links cost energy, energy refills at a supply rate, stored energy sets excitability), does a level of activity emerge from supply, does grown wiring settle, and does a fair test find the band (backlog B-54)?

- **Heat:** C298 to C300: set points left to themselves drifted, died or ran hot; C302: grown wiring never settled without a world; the owner: what anchors the middle?
- **Experiments:** [C303](../../experiments/sketches/C303-energy-as-the-anchor/)
- **Given by hand:** C302's grown wiring, no input; energy per cell (supply 0.0005, 0.0015, 0.0045; firing 0.02; upkeep 0.00005 per link; growth 0.05); reach 8 and 16; C302's reach-8 run as reference; damage spreading (one module nudged, same random numbers) in place of pokes. Part 1 (offset 10 × (0.5 − energy)) stayed dark in every energy arm; Part 2 (15 ×), disclosed.
- **Closed by OUT-169 · Outcome (partly):** Part 2: activity 0.009 / 0.032 / 0.111 at low / middle / high supply (no target). Links 1,796 / 3,626 / 8,415, settled at the middle supply (fixed target: 16,089, still growing). Purity 0.87 to 0.99, working bundles 21 / 81 / 378 (fixed: 2,047). Territories of dense wiring at high supply. Damage in every trial, narrow: means 133 / 440 / 551 cells (reach 16: 655; fixed target 202); never died out, never the band.
- **CLM-179 · Claim:** An energy budget anchors activity with no target: the level follows supply nearly in proportion, and silence is no longer a trap. The budget also anchors form: grown wiring settles at an amount set by supply, sparse and pure, and spare energy lets dense territories form. Excitability must reach ignition at full energy or the substrate stays dark. Damage spreading here is bounded and narrow, and confounded by shared noise.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Energy anchors the middle with no target, and settles wiring too.

### QST-108 · Question: Measured without noise, do the grown wirings of C302 (fixed target) and C303 (energy budget) carry a nudge in the band (every size), die out, or spread everywhere?

- **Heat:** C302's pokes swamped by self-ignition; C303's damage test shared random numbers, so a nudge also spread through the noise; the owner: what makes the bands?
- **Experiments:** [C304](../../experiments/sketches/C304-a-clean-band-test/)
- **Given by hand:** The eight wirings regrown exactly; damage spreading at temperature 0 (64 trials from 4 moments, one module switched on once, 30 sweeps), with and without the long links. Nothing changed after the run.
- **Closed by OUT-170 · Outcome (partly):** Fixed target: damage from none to a few hundred cells (reach 8: mean 38, 9 died, 7 bins with 1 gap; reach 16: 23, 13 died, 7 bins 1 gap; no pruning: median 2, largest 215, 8 bins no gaps, the band's mark met). Energy: a characteristic size (middle supply mean 196, high 226, none died; low: died 13 or 64 to 255 cells). Long links removed: mostly died (except high supply, 30 to 90 cells). Nothing beyond about 12% of the sheet.
- **CLM-180 · Claim:** Where grown wiring sits between order and chaos depends on the regulator it grew under: fixed-target wiring carries nudges at many sizes, near the band (the unpruned mesh meets it); energy-budget wiring carries them to a characteristic size and rarely lets them die. Grown long links do the carrying. The cleanest form is not the most balanced dynamics.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Without noise: fixed-target wiring near the band, energy wiring at a set size.

### QST-109 · Question: Does how unevenly ready resting cells are to fire explain why fixed-target wiring carried nudges at many sizes and energy wiring at one typical size (C304), and does uneven supply move energy wiring towards the band?

- **Heat:** C304: fixed target near the band, energy at a characteristic size; the reading offered: varied readiness gives every size.
- **Experiments:** [C305](../../experiments/sketches/C305-readiness/)
- **Given by hand:** C304's eight wirings regrown exactly with readiness read (resting cells' drive and offsets at four moments); energy at middle supply with each cell's own supply, lognormal spread 0.5 and 1.0. Nothing changed after the run; one relation noticed post hoc.
- **Closed by OUT-171 · Outcome (no):** Offsets' spread 1.56 to 1.88 (fixed target) against 2.25 to 2.96 (energy); uneven supply 2.87, 3.56. Breadth of damage with uneven supply 1.97 → 0.87 → 0.67, no deaths; links 3,626 → 2,505 → 1,469. Post hoc: resting cells within 1 of firing 0.7% to 2.5% (fixed; nudges died 9 to 13 of 64 except reach 32) against 5.9% to 9.8% (energy; none died).
- **CLM-181 · Claim:** Varied readiness is not what puts grown wiring near the band: energy wirings were the more varied, and uneven supply narrowed the spread of nudges and thinned the wiring. What lines up (post hoc, untested) is the density of ready cells: few, and nudges often die or vary widely; many, and they always reach a typical size, like a threshold of percolation.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Not variety in readiness: the density of ready cells, perhaps.

### QST-110 · Question: With no wiring, what identities fall out on a sheet of cells from diffusing chemicals (gradients and thresholds, Turing repeats, their composition), and is the layout the same across seeds for the same rules (backlog B-55)?

- **Heat:** The owner: brain architecture is laid down by development from compact rules, the same each time; gradients give cells positions, composed global to local. C302 to C305: activity-grown wiring didn't look recognisably structured.
- **Experiments:** [C306](../../experiments/sketches/C306-chemistry-on-the-sheet/)
- **Given by hand:** A new chemistry substrate (64 × 64, diffusion and reactions); gradients from the left and top edges (decay length 16, ±20% noise per cell) read through thresholds into 9 identities; Schnakenberg repeats (γ 1 from a calibration beforehand) free, anchored by one gradient, and sized by the other; 5 seeds. Nothing changed after the run.
- **Closed by OUT-172 · Outcome (partly):** Regions: 96.6% of cells the same identity across seeds. Repeats: 28 to 31 spots, about 12 cells apart, every seed; field correlation between seeds −0.04. Anchored: 0.26 near the source, about 0 elsewhere. Composition: patches per third down 14.8, 17.2, 19.2, sizes 30, 24, 21 cells; positions not reproducible (correlation 0.10).
- **CLM-182 · Claim:** Chemistry on the sheet encodes the plan, not the detail: gradients read through thresholds give the same regions in the same places from noisy cells; self-organised repeats give the same count and spacing but different positions; a gentle gradient pins them only near its source; composition gives regions with their own repeat size. Pinning repeats needs more (a cascade of organisers, a moving front, or small domains).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Gradients give the plan reproducibly; repeats give the rule, not the layout.

### QST-111 · Question: If region boundaries become sources of a short-range chemical (organisers), do regions get reproducible inner zones, and do self-organised repeats anchored to them land in the same places each seed (backlog B-58)?

- **Heat:** C306: gradients give a reproducible plan; Turing repeats a reproducible rule but random positions; a gentle edge gradient pins them only near its source.
- **Experiments:** [C307](../../experiments/sketches/C307-a-cascade-of-organisers/)
- **Given by hand:** C306's sheet, noise and seeds; boundary cells make C (vertical) and D (horizontal), decay length 4, read at e⁻¹ into core, rims and corners (36 identities); Turing repeats free, anchored by the edge gradient at boost 0.2, or by the organisers at boost 0.2. Nothing changed after the run.
- **Closed by OUT-173 · Outcome (yes):** Regions 96.6%, zones 90.6% agreement (cores 95.2%, corners 79.0%). Repeats: field correlation between seeds −0.04 free, 0.03 edge-anchored, 0.83 organiser-anchored; spots in the same place 17.1%, 21.7%, 75.7%. Organiser-anchored: 22 to 24 spots, one per core and rows along boundaries, stretched along them.
- **CLM-183 · Claim:** A cascade of organisers makes nested structure reproducible: boundaries of one level become sources for the next, so regions, zones and self-organised repeats come out the same each seed (correlation 0.83 against −0.04 free). Local organisers pin repeats where a global gradient of the same strength doesn't; boundaries, not gradients, carry information down the cascade.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Boundaries as organisers make nested structure the same every time.

### QST-112 · Question: Does the cascade's architecture know what it is supposed to be: does a cut piece regrow the same, and does a grafted source or organiser duplicate or rearrange it (backlog B-59)?

- **Heat:** C307: a cascade of organisers gives nested structure the same each seed; the classic grafts (second organiser, mirror digits).
- **Experiments:** [C308](../../experiments/sketches/C308-breaking-and-grafting/)
- **Given by hand:** C307's cascade, 5 seeds. A: a 20 × 20 square wiped and regrown (organiser-anchored and free repeats). B1: A made at both edges (64 wide). B2: a line of cells making C in one core. B3 (added after B1, disclosed): a second source on a 128-wide sheet.
- **Closed by OUT-174 · Outcome (yes):** Cut: repeats in the square correlate 0.97 with before (organisers) against 0.25 (free); identities 100%. Second source, wide: regions 0-1-2-1-0, mirror symmetry 0.89 (one source 0.15), seeds 0.85. Second source, narrow: A axis erased (band 0 everywhere), three horizontal bands, seeds 0.20. Grafted organiser: 0.90 inside its region, 0.97 outside.
- **CLM-184 · Claim:** Cascade-built architecture repairs and copies itself: cut out, it regrows its old layout because its information lives in sources and boundaries, not parts; a second source builds a mirror-image copy when there is room for the gradients to fall through their thresholds between the sources, and erases the axis when there isn't. A small grafted organiser is absorbed.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The cascade regrows when cut and mirrors itself when grafted.

### QST-113 · Question: With a clock in every cell and a front sweeping across that freezes each cell's phase, what stripes freeze out with exact or noisy clocks, shared or random starts, coupling or none, and does a cut heal (backlog B-60)?

- **Heat:** Somitogenesis (clock and wavefront); C308: pattern held by present sources regrows.
- **Experiments:** [C309](../../experiments/sketches/C309-clock-and-wavefront/)
- **Given by hand:** Phase clocks on the 64 × 64 sheet (period 200 steps); a straight front from step 500 at 0.05 cells a step; six arms (ideal; ±5% noise; random start; coupled K 0.02; coupled with ragged front; coupled with accelerating front), 5 seeds; a 16 × 16 square unfrozen afterwards. Nothing changed after the run.
- **Closed by OUT-175 · Outcome (partly):** Ideal: 14 straight stripes, 4.8 cells, 100% across seeds. Noisy or random: salt and pepper (straightness 0.55 to 0.62). Coupled: 13.9 stripes per row, 4.8 cells, curved and branching (straightness 0.67), 49% agreement (chance). Cut: no healing (coupled square fell into one phase, coherence 0.54 to 0.88).
- **CLM-185 · Claim:** A clock and a moving front turn time into stripes, exact when clocks are shared and exact. Clock noise without coupling destroys them; coupling restores their size but not their straightness: from a random start the clocks form waves and the front freezes their shape, giving fingerprint-like stripes, the same in kind every seed. Pattern laid down by a passing front lives in the past and doesn't regrow.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Time becomes stripes; coupled clocks make fingerprints; the past doesn't regrow.

### QST-114 · Question: Does a pacemaker straighten the stripes that noisy coupled clocks freeze into, and can clocks segment one band of the cascade's regions into a body plan (backlog B-65)?

- **Heat:** C309: coupled noisy clocks from a random start give fingerprint-like stripes; embryos' segments are straight.
- **Experiments:** [C310](../../experiments/sketches/C310-a-pacemaker/)
- **Given by hand:** C309's clocks (±5%, K 0.02) and front, with a pacemaker at the right edge (Part A); clocks only in the middle band of C307's regions (Part B); after A's null, clocks started together, a 4-column pacemaker, an 8-column pacemaker, and Part B again (Part C, disclosed). A fault found: the pacemaker's cells started at random and were uncoupled.
- **Closed by OUT-176 · Outcome (partly):** Part A: straightness 0.68 to 0.71, agreement about 49% in every arm (incoherent pacemaker). Part C: started together and coupled, straightness 0.96, agreement 93.7%; with a coherent 4-column pacemaker, 16 stripes per row (against 14), 4.1 cells wide, still 0.96. Body plan with clocks started together: 94.1% agreement, trunk stripes 0.97 straight, 92.7% the same.
- **CLM-186 · Claim:** Clocks started together and coupled keep time against noise, and a front freezes straight, reproducible stripes; started at random they form domains that a front freezes as curved stripes. A coherent pacemaker sets the spacing; an incoherent one does nothing. Clocks laid into one band of the cascade's regions give a reproducible body plan: mechanisms compose.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Started together, clocks make straight segments; regions plus segments make a body plan.

### QST-115 · Question: On a sheet that grows at one edge, can the growing tip make the clocks' front, setting segment size by growth speed, and does growth order self-organised spots (backlog B-61)?

- **Heat:** C309, C310: a hand-made front; C306: Turing spots reproducible in count, not in place.
- **Experiments:** [C311](../../experiments/sketches/C311-growing-while-patterning/)
- **Given by hand:** A 64-tall sheet growing at its right edge (a copied column every set number of steps). Part A: clocks started together, coupled, the tip making a short-range signal (decay length 4), clocks stopping where it falls below e⁻¹; a column every 20 or 10 steps. Part B: Schnakenberg spots growing from 16 to 64 columns, a column every 100, 500 or 2,000 steps, against the fixed sheet. 5 seeds. Nothing changed after the run.
- **Closed by OUT-177 · Outcome (partly):** Part A: stripes 5.1 cells (predicted 5) and 8.9 (predicted 10), straightness 1.00 and 0.99, agreement 99.9% and 98.2%. Part B: field correlation between seeds −0.04 fixed, 0.13 / 0.24 / 0.05 at a column per 100 / 500 / 2,000 steps; spots added gradually; 25 to 27 spots against 28 to 31.
- **CLM-187 · Claim:** A growing tip can make the front: its short-range signal moves with growth, and clocks in step freeze into straight, reproducible segments whose length is growth speed × half a period. Growth adds self-organised spots one by one at its edge, making a more even lattice, but orders them only along the growth direction; reproducibility rises modestly and not with slowness.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Growth makes the front: segments sized by growth and clock. Spots ordered along growth only.

### QST-116 · Question: With growth along one direction and horizontal organisers across it, do spots land in the same places every seed (backlog B-66)?

- **Heat:** C311: growth orders spots along its direction only; C307: organisers pin spots.
- **Experiments:** [C312](../../experiments/sketches/C312-growth-and-organisers/)
- **Given by hand:** C311 Part B's growing sheet (16 → 64 columns) with C307's horizontal organiser D raising the activator; fixed sheet with D, growing every 500 and 2,000 steps with D; 5 seeds. Nothing changed after the run.
- **Closed by OUT-178 · Outcome (partly):** Field correlation between seeds: 0.20 fixed with D, 0.33 growing every 500 with D, 0.37 every 2,000 with D (thirds along x 0.18, 0.33, 0.59); C311 without D 0.24 and 0.05. Rows fixed in every seed; lattices regular; positions along rows shifted between seeds.
- **CLM-188 · Claim:** Organisers across and growth along give regular lattices with fixed rows, the most orderly spots so far, but shifted along the growth direction from seed to seed: growth gives spacing, not position, and propagates whatever phase its first elements had. Each direction of freedom needs its own anchor.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Growth gives spacing, not position; each direction needs an anchor.

### QST-117 · Question: What orientation fields form on the sheet from neighbour alignment alone, a uniform cue, and cues from the cascade's organisers; where do defects sit, and are they the same each seed (backlog B-63)?

- **Heat:** Planar cell polarity; C307: organisers at boundaries pin pattern.
- **Experiments:** [C313](../../experiments/sketches/C313-orientation-fields/)
- **Given by hand:** Each cell a direction (XY alignment with four neighbours, rate 0.1, noise ±0.05), random start, 5,000 steps; cues none, uniform (G 0.2), away from C307's organisers C + D (G 0.2, 0.05); 5 seeds. Nothing changed after the run.
- **Closed by OUT-179 · Outcome (partly):** Alignment only: 4 to 10 defects, likeness between seeds −0.10. Uniform cue: no defects, order 1.00, likeness 0.99. Organiser cues: the cascade's geometry (plaid), likeness 0.75, defects at boundary crossings, 47.9% in the same place; none at core centres (predicted there). Weaker cues: likeness 0.23.
- **CLM-189 · Claim:** Orientation fields show three regimes of one rule: alignment alone gives a few chance-placed swirls; a global cue aligns everything; cues from the cascade's organisers give a field with the cascade's geometry, alike between seeds, defects gathered where boundaries cross. The plan sets where folds and defects can be; alignment smooths the rest. Weak local cues lose to alignment.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Organiser cues give orientation fields the cascade's geometry; defects mark its junctions.

### QST-118 · Question: Stacked on one sheet, do the mechanisms of C306 to C313 give recognisable structure at several levels at once, and which levels come out the same every seed (backlog B-67)?

- **Heat:** The owner's detour: global plan, then lower plans, then finer structure; C307's cascade, C310's segments, C313's orientation.
- **Experiments:** [C314](../../experiments/sketches/C314-a-composite-body/)
- **Given by hand:** 128 × 128: gradients (decay length 32) into 9 regions; region organisers; clocks started together segmenting the trunk (hand-made front, 0.06 a step); segment organisers; spots anchored to all organisers, γ 3 / 2 / 1 by band; orientation cued by the organisers; 5 seeds. Nothing changed after the run.
- **Closed by OUT-180 · Outcome (partly):** Plan 98.6% the same; 22 trunk segments every seed, 89.0%; spots correlation head 0.12, trunk 0.31, tail 0.46 (in the same place 65%, 56%, 48%); orientation likeness 0.43 (trunk 0.30), 17 to 32 defects; segments invisible to the orientation field.
- **CLM-190 · Claim:** The mechanisms compose into a body with structure at several scales: a plan, segments in one band, a texture per band, a direction field. Reproducibility falls level by level, set by how dense each level's anchors are relative to its elements; levels that share a signal can mask each other (the orientation field followed the regions and missed the segments).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A composite body: plan, segments, textures, directions; each level as fixed as its anchors.

### QST-119 · Question: If tissue grows only out of its own spots, with the chemistry living on the shape it grows, does closing the loop between pattern and shape give forms that don't read as an overlay (backlog B-68, 1)?

- **Heat:** The theory note overlay and loop: a pipeline gives an overlay; development is a closed loop.
- **Experiments:** [C315](../../experiments/sketches/C315-a-shape-that-answers-back/)
- **Given by hand:** Tissue on a 128 × 128 space from a disc; Schnakenberg on the tissue only; growth every 20 steps out of spots (loop) or anywhere at the edge (control); to 3,000 cells or 400,000 steps; 5 seeds. Parts 2, 3, 3b (disclosed): the second chemical drained at the edge; supplied at 1.8; at 1.2 (3b's note written after it ran).
- **Closed by OUT-181 · Outcome (partly):** Loop: growth stopped by itself at 733 to 1,219 cells (γ 1) and 285 to 421 (γ 2), lobed, a spot per lobe. Control: round ragged blobs to 3,000 cells. Fast growth: blobs. Part 2: no growth (the second chemical is fuel, not inhibitor). Parts 3, 3b: the activator ran away at the fed edge.
- **CLM-191 · Claim:** Closing the loop between pattern and shape gives self-limiting, lobed bodies: tissue growing out of its own spots stops by itself at a size set by the chemistry, a lobe per spot, while the open loop grows without form. Branching needs the signal held at the growing edge, which this chemistry can't do by edge exchange: its second substance is the activator's fuel, not an inhibitor.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A closed loop gives a body that stops growing by itself; branching needs a true inhibitor.

### QST-120 · Question: Does a self-limiting loop body regrow to its size after a cut (size as a target), and does a chemistry with a true inhibitor leaking at the growing edge give tips and branching (backlog B-68, 1)?

- **Heat:** C315: the closed loop gives lobed bodies that stop by themselves; no branching with Schnakenberg.
- **Experiments:** [C316](../../experiments/sketches/C316-size-and-tips/)
- **Given by hand:** Part A: C315's loop (Schnakenberg), grown to its stop, a slice cut off, 400,000 more steps (not C315's exact bodies: the growth stream is drawn differently, disclosed). Part B: Gierer–Meinhardt (γ 1 from a calibration beforehand) on growing tissue, inhibitor leaking at the edge or not; 5 seeds. Nothing changed after the run.
- **Closed by OUT-182 · Outcome (no):** Part A: back within 20% in 3 of 5 at each spot size (e.g. 772 → 536 → 761; 672 → 492 → 505). Part B with the leak: the whole rim lit (1 to 4 peaks), round blobs with fringes, 3,000 cells in about 5,500 steps; without: irregular lobed bodies, 14 to 24 peaks, no self-limiting.
- **CLM-192 · Claim:** A loop that stops where its spots are surrounded doesn't sense its size: cut, it regrows only where the cut exposes spots. An inhibitor drained along the whole edge lights the whole rim, giving growth everywhere and no tips: tip growth needs a winner at a point on the edge. A size set point would need a signal of the whole body.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Local stopping isn't size sensing; a lit rim isn't a tip.

### QST-121 · Question: With kinds of cell that each move only by their own comfort about their neighbours, does a mutual set of preferences settle while a lopsided one keeps moving with structure that persists while it moves (backlog B-69)?

- **Heat:** The owner's attraction and repulsion between kinds of cell (his particle-life experiments); the theory note settling and chasing: every loop so far shared a downhill, so it came to rest.
- **Experiments:** [C317](../../experiments/sketches/C317-settling-and-chasing/)
- **Given by hand:** Wrapped 96 × 96 sheet, three kinds plus 30% empty; preferences over 8 neighbours M = S + λ·A (S symmetric, A lopsided, random per seed); moves into empty by own comfort, swaps by both agreeing; noise T 0.2 and 0.6; λ 0, 0.5, 1, 2; 6 seeds, 3,000 sweeps; movement free. Part 2's following reading added after the first run, before it was computed (disclosed).
- **Closed by OUT-183 · Outcome (partly):** Mutual: persistence 0.89 to 0.99 at T 0.2 (0.27 to 0.95 at T 0.6), no following (|F| within 0.003 / 0.013). Lopsided: following in the direction the matrix predicts in 79 of 79 clear pairs; persistence falls with λ in every seed (to 0.02 to 0.92 at λ 2). The strongest lopsided worlds churned without form; no structure travelled as a body.
- **CLM-193 · Claim:** Mutual preferences give a shared downhill and rest, with no arrow of time; lopsided ones make kinds follow each other as the preferences say and the sheet stops settling. Lopsidedness alone doesn't give moving bodies: strong lopsidedness churns into speckle, moderate rearranges slowly. The mutual part builds structure, the lopsided part moves it; moving bodies probably need cohesion that outlasts the chase.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** No shared downhill, no rest; but no rest isn't yet a body that moves.

### QST-122 · Question: If every kind of cell strongly likes its own kind (cooperation within a body) while kinds pull on each other lopsidedly (competition between bodies), do kinds form bodies that hold together and move (backlog B-69)?

- **Heat:** C317: lopsided preferences make kinds follow each other, but strong lopsidedness churned and nothing moved as a body; the theory note cooperation and nested basins (the owner's competition and cooperation, up and down the levels).
- **Experiments:** [C318](../../experiments/sketches/C318-bodies-that-move/)
- **Given by hand:** C317's model with cohesion (S's diagonal fixed at 1 or 2), range 1 or 2 (comfort scaled by 8 / count), 50% empty; λ 0 to 2, T 0.2, seeds 1 to 4; bodies tracked by overlap (at least 12 cells, 100 sweeps, moving = 6 cells net). Part 2, added after Part 1 was read (disclosed): λ 3 and 4 at range 2.
- **Closed by OUT-184 · Outcome (partly):** Cohesion 2 froze every body up to λ 3 (0 to 2% moving). At cohesion 1, range 2: 0 to 3% moving up to λ 1, 5 to 19% at λ 2, 13 to 50% at λ 3, 19 to 62% at λ 4 with bodies dissolving (persistence down to 0.04). Range 2 moved more than range 1. Following sign-correct 114 of 114.
- **CLM-194 · Claim:** Cooperation within bodies (cohesion) turns lopsided churn into bodies; competition between kinds moves them only when the lopsided pull outweighs the cohesion by about two to four times; below, frozen droplets; above, dissolution. The ratio of competition between to cooperation within sets the regime; moving bodies are ragged, moving by losing and regaining members.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Too much cooperation freezes, too much competition dissolves; bodies move in the band between.

### QST-123 · Question: Reproducing the owner's particle experiment (charges, weighted charges, then groups with a weighted table of pulls), do mutual pulls settle and lopsided ones keep moving, and do free particles form bodies that move (backlog B-70, a tangent)?

- **Heat:** The owner, after C318: illustrate what he means with the particle experiment he ran a year ago; cells can't move like particles.
- **Experiments:** [C319](../../experiments/sketches/C319-particles-tangent/)
- **Given by hand:** Particle-life force (push inside 0.3 of range 0.1, triangular pull beyond), friction, no noise, wrapped box; A ±1 charges and B weighted charges (1,000 particles, 2 seeds each), C 6 groups with a mutual or lopsided table (1,500 particles, 4 seeds each); 3,000 steps; clusters linked under 0.04. A live page with the same rules. Nothing changed after the run.
- **Closed by OUT-185 · Outcome (yes):** Charges and mutual tables: late speed 0.0% to 1.06% of peak, no moving bodies; mutual groups froze into ringed cells, membranes and worms. Lopsided tables: 24% to 90% of peak, moving bodies in 4 of 4 worlds (2 to 17), the fastest shifting 0.38 of the box in 100 steps.
- **CLM-195 · Claim:** On free particles, mutual pulls settle (rich static form: rings, membranes, worms) and lopsided pulls keep moving, with bodies that travel as units. What the lattice lacked for moving bodies was shared motion: a particle moves by the summed pull of all its neighbours, with a little momentum, so a body's members go the same way together.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Particles reproduce the fork: mutual freezes into form, lopsided moves as bodies.

### QST-124 · Question: With typed forces acting on wiring (a table of pulls between four types over a distance profile, limited connections and room, and cooperation from the wiring itself), does the connectome take on repeated typed microcircuits and modules of modules that length cost alone doesn't give (backlog B-71)?

- **Heat:** The particle tangent (C319) and the note forces on wiring: the organic look comes from preferred distance, frustration, many neighbours and levels as the same force at a larger scale; cortical wiring is a type-by-type table with distance profiles.
- **Experiments:** [C320](../../experiments/sketches/C320-forces-on-wiring/)
- **Given by hand:** 48 × 48 wrapped, 4 random types, 6 connections each within radius 6, moved by the source's own comfort (typed pull peaking at 3.6 cells, wire cost, crowding above 6, cooperation c from returned connections and shared targets), T 0.1, 200 sweeps, 3 seeds; arms length, cooperation only, table, table + coop 0.25 / 0.5 / 1, lopsided + coop 0.5. Part 2 readings added after the run (disclosed): force layouts and beads on strings.
- **Closed by OUT-186 · Outcome (no):** Repetition of typed composition −0.05 to +0.04 in every mutual arm (lopsided up to 0.20 in one seed): no microcircuit. The realised table follows P. With cooperation: knots of about 8, 88–92% of connections inside, each linked to a median 2–3 others (beads on strings); length and table: every community touching 9–16 others. Lopsided indistinguishable from mutual.
- **CLM-196 · Claim:** Typed pulls on wiring set the mix of connections but don't organise types when every cell has plenty of choice: frustration needs scarcity. Cooperation from the wiring itself (returned connections, shared targets), a force at the wiring's own scale, turns a featureless mesh into beads on strings, visible only in the wiring's own geometry; untyped cooperation gives untyped beads.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Wiring's own cooperation strings it into beads; types need scarcity or typed cooperation to matter.

### QST-125 · Question: In the particle world, what do pulls between kinds that drift at random between −1 and 1 add, the owner's remembered detail (backlog B-70, a tangent)?

- **Heat:** The owner remembered his particle world's weights drifting with noise, which added dynamics; particle life has been the most playful and given the most interesting structures.
- **Experiments:** [C321](../../experiments/sketches/C321-drifting-pulls/)
- **Given by hand:** C319's particles, 1,000, 6 kinds, 5,000 steps; every table entry a reflected Gaussian walk with step σ 0, 0.008, 0.024, 0.064; mutual tables kept mutual (paired steps) or lopsided; seeds 1, 2.
- **Closed by OUT-187 · Outcome (partly):** Mutual tables with drift keep moving (late speed 4.7% to 53% of peak against 0.3% fixed); variety rises with drift in both kinds; slow drift gives eras of structure. Fast drift didn't blur clustering (share clustered as high as static); no clear sweet spot in drift rate with two seeds.
- **CLM-197 · Claim:** A shared downhill that moves keeps a world from settling as surely as no shared downhill: drifting mutual pulls give structures that hold while they last, in a world that never comes to rest, and carry it through eras rather than one repertoire. The drift is blind; drift that answers back would move through a structured part of table space.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A moving downhill wakes a frozen world: structures that hold, in a world that doesn't.

### QST-126 · Question: With mutual pulls, does building in phases (a first set of kinds settles and freezes, its particles spawn children of new kinds that settle around the frozen ones, repeated) give a body plan first and lower-level structure after (backlog B-70, a tangent)?

- **Heat:** The owner's idea after C321: phases that settle and freeze, then new particles that interact with the frozen ones; his hypothesis: body plan first, then lower levels.
- **Experiments:** [C322](../../experiments/sketches/C322-phases/)
- **Given by hand:** C319's force, per-pair range from the newer phase; 8 kinds, 2 per phase, one mutual table per seed; phase 1 of 120 in a central disc; 2 children per parent within 0.01; settle below 2% of peak; 4 phases; same range or shrinking (0.1 to 0.035); 3 seeds. Part 2 (a fault: the peak was the birth burst) measured the peak after step 100, minimum 400; added after Part 1, disclosed.
- **Closed by OUT-188 · Outcome (partly):** Phases 3 and 4 stay on the scaffold (79% to 100%) and build layers onto earlier bodies; phase 2 children are thrown outward (45% to 58% on the scaffold) and 69% to 98% of the final area lies outside phase 1's. A dispersed phase 1 gave a field of repeated layered cells. Shrinking range: later clusters a quarter to a third the size (dust-like); same range: 0.7 to 0.9.
- **CLM-198 · Claim:** Settling, freezing and building the next phase among the frozen structure gives levels that interweave without overlay: each phase dresses the last one's structures. The first phase acts as anchors, not an outline; many similar anchors give many copies of one layered cell, a repeated microcircuit. Children born on their parents scatter; whether gentler birth gives a filled-in body plan is untested.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Freeze and build on it: each phase dresses the last; anchors repeat cells.

### QST-127 · Question: Do particles with an orientation and sites round them, each sensitive to different kinds, assemble into structures the plain particles can't, and settle quickly (backlog B-73)?

- **Heat:** The owner's idea: receptive fields that differ by direction (poles, triangles, squares), each site sensitive to a different kind; avoid runaway; start simple and stable; settle fast.
- **Experiments:** [C324](../../experiments/sketches/C324-orientation/)
- **Given by hand:** 400 particles, 3 kinds, sites 1 (control), 2, 3, 4, sensitivities drawn per seed, 4 seeds, cap 2,000 steps. Part 1: smooth wide lobes, straight-line forces only. Part 2 (added after Part 1, disclosed): one energy per pair with exact forces and turning, narrow sites, adaptive coordination.
- **Closed by OUT-189 · Outcome (partly):** Part 1: everything clumped into spiky mixed balls; nothing settled. Part 2: two sites gave rods, chains and branching filaments, three and four gave open irregular networks; still 0 of 16 settled (oriented runs at 12% to 57% of peak speed), likely from the explicit time-step with steep angular forces.
- **CLM-199 · Claim:** Orientation adds shapes isotropic pulls can't make (rods and filaments with two sites), but only with narrow sites (about one partner each) and forces written from one energy; wide sites let every particle present its best side and everything clumps. Settling then needs a careful time-step for the steep turning forces.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Narrow sites make rods and filaments; wide sites make clumps; settling needs a better integrator.

### QST-128 · Question: Can each particle's own heat run development locally (calm long enough: spawn gently; hot long enough: burn out), giving a structure that grows, limits itself, turns over and regrows after a cut (backlog B-75)?

- **Heat:** The owner's idea: replace global phases with local settling and spawning; misfits burn out; nothing frozen; cells that exist only for a while to help make a shape.
- **Experiments:** [C325](../../experiments/sketches/C325-heat-and-burnout/)
- **Given by hand:** C319's isotropic force on an open plane; 4 kinds, mutual table with bias 0 or 0.3; 60 to start; heat = smoothed speed; cool 100 steps → spawn at the preferred distance, wait 200; hot 150 steps after age 100 → die; cap 1,500; half cut away at step 2,500 or not; 3 seeds; 4,000 steps.
- **Closed by OUT-190 · Outcome (partly):** Grew a spreading colony of small multi-kind clumps, about 30% per 500 steps (600 to 930 particles by step 4,000), never levelling off; deaths 0.2% to 1.3% of births; after the cut it kept growing and re-rounded (1.03 to 1.58 of the pre-cut size).
- **CLM-200 · Claim:** Spawning when calm grows and regrows a colony cheaply, but heat read as speed sees motion, not strain: a squeezed particle at rest reads cool, and in open space nothing stays unsettled, so nothing is a misfit and growth never stops. Selection needs heat as strain and a limit.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Calm spawns a colony; without strain and a limit, nothing is a misfit.

### QST-129 · Question: With heat read as strain (the forces a particle holds against, even at rest) instead of speed, does the owner's local rule (calm: spawn gently; hot: burn out) select, limit growth and regrow (backlog B-75)?

- **Heat:** C325: heat as speed missed strain; nothing died and growth never stopped. The owner's word was strain.
- **Experiments:** [C326](../../experiments/sketches/C326-heat-as-strain/)
- **Given by hand:** C325 with heat = smoothed sum of the sizes of the pair forces; cool below 0.3, hot above H 1.5 or 3; bias 0 or 0.3; cut or not; 3 seeds; 4,000 steps.
- **Closed by OUT-191 · Outcome (partly):** Deaths 10% to 51% of births in every run. Bias 0.3 seed 1: an irregular, lobed body levelled off at about 200 to 250 particles and regrew to 0.76 to 0.82 after a cut, into a new shape; seeds 2 and 3 burned down to 5 to 38 from a strained start; bias 0 grew without limit.
- **CLM-201 · Claim:** Heat as strain makes the local rule select: children born where they don't fit, and particles packed too tightly, burn out. The table sets a body's size (how soon its inside is strained); one table grew an irregular body that limited itself. Regrowth after a cut makes a body of the same kind, not the same shape: the rule has no memory of the outline.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Strain selects; the table sets the size; regrowth without memory makes a new shape.

### QST-130 · Question: Is there a table bias between loose and cohesive where heat-as-strain bodies limit themselves reliably (backlog B-75)?

- **Heat:** C326: bias 0 grew without limit; bias 0.3 gave one self-limiting body and two burn-outs.
- **Experiments:** [C327](../../experiments/sketches/C327-the-middle-table/)
- **Given by hand:** C326 unchanged except bias 0.1, 0.15, 0.2; H 3; seeds 1 to 6 (each seed one table, shifted by the bias); cut or not.
- **Closed by OUT-192 · Outcome (no):** Self-limiting in 1, 2, 2 of 6 seeds; each seed's table kept its character across biases (seed 6 an irregular elongated body of 60 to 100 every time; seed 1 always unlimited). Cut self-limited bodies regrew to 0.50 to 1.29.
- **CLM-202 · Claim:** Under the local heat rule, the table (the genotype) decides whether a body grows without limit, limits itself or burns out, and what shape it takes; the bias only tunes size. Finding body-making tables is a search over tables, not over a setting.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The table is the genotype: it carries the body plan; the bias only tunes size.

### QST-131 · Question: Across many random tables, which make self-limiting bodies under the heat-as-strain rule, and what do they share (backlog B-75)?

- **Heat:** C327: the table, not the bias, decides the body.
- **Experiments:** [C328](../../experiments/sketches/C328-a-survey-of-tables/)
- **Given by hand:** C327's rule at bias 0.15, 60 random tables, 4,000 steps; seven table statistics declared beforehand; a band on cross-pull added after the run with a leave-one-out check (disclosed).
- **Closed by OUT-193 · Outcome (partly):** 11 of 60 self-limiting (18%), 21 unlimited, 28 collapse. Mean cross-pull orders the outcomes (−0.01, 0.13, 0.33) but no statistic or band predicts self-limiting better than chance when checked fairly (best 0.83 against 0.82).
- **CLM-203 · Claim:** About one random table in five makes a self-limiting body; attraction between kinds orders spreading, bodies and burn-out on average, but a body comes from the whole table, not one number: it has to be searched for.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A body comes from the whole table; no one number predicts it.

### QST-132 · Question: If each particle carries its own table, inherited with small changes, and burnout selects, does the population evolve tables that make lasting bodies (backlog B-75)?

- **Heat:** The owner's distributed search, inside the simulation; C328: bodies have to be found.
- **Experiments:** [C329](../../experiments/sketches/C329-inherited-tables/)
- **Given by hand:** C327's rule with per-particle tables (pair strength the average of both particles' entries, balanced); 60 founders with random tables at bias 0.15; mutation 0.05 or none; 6,000 steps; cap 1,500; 4 seeds.
- **Closed by OUT-194 · Outcome (no):** A few lineages took over (5 to 10 of 60); selected tables moved to weaker cross-pull (about +0.15 to −0.15 to −0.26) in every growing seed; 3 of 4 worlds grew to the cap in both arms. Lineages formed sectors.
- **CLM-204 · Claim:** Selection inside the simulation finds what reproduces: with open space and success measured per particle, that is spreading, not bodies. For selection to find bodies, a body's fate must matter to its parts: a shared limit, or competition between bodies.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Selection finds the runaway unless the body's fate matters to its parts.

### QST-133 · Question: How does structure form when particles are held in rigid shapes (sticks, triangles, squares, pentagons) with kinds at their corners (backlog B-76)?

- **Heat:** The owner's idea, a different angle on orientation (C324 parked): spatial constraints; he tried it a year ago without getting far.
- **Experiments:** [C330](../../experiments/sketches/C330-assemblies/)
- **Given by hand:** Rigid assemblies with side 0.05, kinds at corners drawn per seed, C319's mutual force between particles of different assemblies, rigid-body motion with friction; single-species worlds of each shape and a mixed world; about 600 particles; 4 seeds; cap 3,000 steps.
- **Closed by OUT-195 · Outcome (yes):** 18 of 20 settled (some within a few hundred steps). Sticks with a self-attracting end and an avoiding end formed micelles across the space; same-kind sticks made a mesh or balls; triangles rosettes and ringed cells; squares and pentagons cored bodies, arcs, a lattice-like gas; mixed worlds composite rosettes.
- **CLM-205 · Claim:** Spatial constraint plus kinds gives self-assembly without new forces: rigid shapes moved by balanced particle forces settle, and the pattern of kinds on a shape decides what it builds (an amphiphilic stick makes micelles). Orientation comes from the shape, not from angular forces.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Shape plus kinds self-assembles: sticks make micelles.

### QST-134 · Question: Do longer sticks (head, middle, tail) form bilayers and closed vesicles instead of micelles (backlog B-76)?

- **Heat:** C330: two-particle sticks made micelles; real membranes are made of longer amphiphiles; compartments were where the owner's particle memories began.
- **Experiments:** [C331](../../experiments/sketches/C331-membranes/)
- **Given by hand:** C330's rigid assemblies; straight sticks of 2, 3, 4 particles (head, middles, tail), spacing 0.04; a designed amphiphile table or 4 random tables; about 600 particles; cap 3,000 steps.
- **Closed by OUT-196 · Outcome (no):** Designed: micelles at length 2, fans (half-micelles) at 3 and 4; no bilayers or vesicles. Random tables: two made connected nets (star hubs joined by sticks; bundles of parallel sticks joined at hubs).
- **CLM-206 · Claim:** Length alone doesn't make a membrane: without a medium to drive tails together and hold heads at a flat face, amphiphilic sticks knot into micelles and fans. Some tables make tissue-like nets of hubs and bundles.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A membrane needs a medium; sticks alone make knots, fans and nets.

### QST-135 · Question: With a solvent that heads like and tails avoid, do sticks form bilayers and closed vesicles (backlog B-76)?

- **Heat:** C331: without a medium, longer sticks knotted into fans; real membranes are made by water as much as by lipids.
- **Experiments:** [C332](../../experiments/sketches/C332-a-medium/)
- **Given by hand:** C331's sticks (lengths 2, 3, 4; 300 stick particles) plus 300 free solvent particles; table: heads +0.5 to solvent, middles −0.4, tails −0.8, solvent +0.3 to itself; middles' self-pull 0.5 or 0; 4 seeds; cap 3,000.
- **Closed by OUT-197 · Outcome (partly):** Bilayer strips (tails together, heads out) at every length; tails buried 100%, heads wet 92% to 100%; strips joined into branching nets partitioning space into polygons. The solvent condensed into droplets; no vesicles; 18 of 24 runs at the cap.
- **CLM-207 · Claim:** The medium makes the membrane: with a solvent that heads like and tails avoid, the same sticks that made fans form bilayers and branching nets. Closing a membrane into a compartment needs the medium everywhere; a solvent that condenses into droplets leaves empty space that doesn't penalise open edges.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The medium makes the membrane; closing it needs the medium everywhere.

### QST-136 · Question: With solvent filling the space and not attracting itself, do bilayer strips close into vesicles (backlog B-76)?

- **Heat:** C332: bilayers and nets, but the solvent condensed into droplets and nothing closed.
- **Experiments:** [C333](../../experiments/sketches/C333-a-filling-medium/)
- **Given by hand:** C332 with solvent self-pull 0, 800 or 1,200 solvent particles, middles neutral, lengths 3 and 4, 4 seeds, cap 3,000; vesicles counted by eye.
- **Closed by OUT-198 · Outcome (no):** No strip closed into a ring; 3 of 16 worlds closed a polygon of several strips round solvent (a foam cell). Tails buried and heads wet 100%. Heads gathered solvent into dense fans; 15 of 16 at the cap.
- **CLM-208 · Claim:** Bilayers form reliably with a solvent, but closing needs an even medium: when heads pull solvent strongly, it gathers in fans at strip ends and the open edges cost little. Compartments appear first as foam cells, polygons of strips, not as single vesicles.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Strips don't close while open edges are cheap; foam cells come first.

### QST-137 · Question: Does a push from each assembly's centre on everything outside it (excluded volume) stop shapes overlapping and make them meet at their edges (backlog B-76)?

- **Heat:** The owner noticed shapes overlapping (C330 to C333) and proposed a mutual push from each assembly's centre, not too strong.
- **Experiments:** [C334](../../experiments/sketches/C334-a-body-for-each-shape/)
- **Given by hand:** C330's assemblies (side 0.05) plus a linear core push of strength k from each centre within the circumradius, balanced; k 0, 0.5, 1 (Part 1), 3, 10 (Part 2, added after Part 1, disclosed); 4 seeds per shape; a corrected strictly-inside overlap reading added after Part 1 (disclosed).
- **Closed by OUT-199 · Outcome (partly):** k up to 1 barely changed overlap (squares 0.90 to 0.99). k 10: triangles 0.00 to 0.07 in 3 of 4 seeds; shapes met edge to edge (triangle nets, square tilings, pentagon tilings); some tables still stacked; settled 15 → 9 of 16 as k rose.
- **CLM-209 · Claim:** Excluded volume makes assemblies compose by their edges (nets and tilings instead of piles), but the body must be strong enough to resist the summed pull of a crowd of corners (about ten times a particle's push here); it slows settling, and strong same-kind corner attraction can still stack shapes.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A strong enough body makes shapes tile instead of pile.

### QST-138 · Question: With a body (core 10), what do shapes build at different sizes (backlog B-76)?

- **Heat:** The owner's second experiment after C334: different shapes and sizes.
- **Experiments:** [C335](../../experiments/sketches/C335-shapes-and-sizes/)
- **Given by hand:** C334's model at core 10, side 0.03, 0.05, 0.08, about 600 particles per world (a fixed count: a design confound), 4 seeds per shape.
- **Closed by OUT-200 · Outcome (partly):** Side 0.03: compact separate clusters; 0.05: edge-to-edge nets and tilings; 0.08: shapes covered nearly the whole box and crowded into mosaics, confounded with crowding.
- **CLM-210 · Claim:** Small shapes act as directional blobs and cluster compactly; mid-sized shapes compose by their edges. Comparing sizes needs the covered area held fixed, not the particle count.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Small shapes clump, mid-sized tile; compare sizes at equal area.

### QST-139 · Question: With bodies (cores), what do all four shapes build together, with single free particles among them (backlog B-76)?

- **Heat:** The owner, after C334 and C335: the same experiment with solvent (single particles) and a diversity of shapes.
- **Experiments:** [C336](../../experiments/sketches/C336-shapes-in-a-crowd/)
- **Given by hand:** C334's model: 60 sticks, 40 triangles, 30 squares, 24 pentagons in one world (side 0.05), core 0 or 10, 0 or 240 singles of random kind; 4 seeds; cap 3,000.
- **Closed by OUT-201 · Outcome (partly):** Core 10 lowered overlap in every seed; singles bound to shapes 46% to 100%; with core and singles, two seeds joined 345 to 394 of 394 assemblies into one structure, one of them a closed loop of mixed shapes round an empty region. Singles made clusters less mixed in two seeds.
- **CLM-211 · Claim:** A diversity of shapes with bodies composes larger mixed structures than any one shape; single particles mostly act as glue, tying shapes into one structure, and in one seed into a closed loop round an empty region: a boundary of many parts.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Mixed shapes with bodies and glue make bands, bodies, and once a loop.

### QST-140 · Question: What changes when each pair of kinds has a range as well as a strength (backlog B-78)?

- **Heat:** The owner: a relationship between kinds is not just strength but also range; single particles first.
- **Experiments:** [C337](../../experiments/sketches/C337-ranges/)
- **Given by hand:** 1,000 particles, 4 kinds; universal push inside 0.03; each pair's pull or push from 0.03 to its range; arms: one range 0.1; random ranges 0.05 to 0.2; a designed reference (own kind +1 at 0.06, other kinds −0.5 at 0.2); 4 seeds; cap 3,000.
- **Closed by OUT-202 · Outcome (partly):** Reference: single-kind clusters of about 45, spaced 0.21 with spacing variation 0.05 to 0.11: a near-perfect lattice. Random ranges: visibly different structure in 2 of 4 seeds (spaced dots, layered and ringed bodies), spacing not more even than one range.
- **CLM-212 · Claim:** Range is a second dimension of a relationship: strength decides who binds, range decides how far apart things stay. Short-range attraction within kinds with long-range repulsion between them makes a regular lattice of repeated, evenly spaced units; random ranges find such patterns only sometimes.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Strength decides who binds; range decides spacing.

### QST-141 · Question: Does C337's spacing rule combined with a layering table give repeated, concentric, evenly spaced bodies (backlog B-78)?

- **Heat:** C337: a lattice of evenly spaced single-kind dots; the owner recognised it from his experiment of a year ago; the combination was the next step.
- **Experiments:** [C338](../../experiments/sketches/C338-spaced-layered-bodies/)
- **Given by hand:** C337's force; three kinds (core 200, middle 300, outer 400) with short-range layering pulls and a long-range push between outer particles of strength 0, −0.25, −0.5, −1 (range 0.2); 4 seeds.
- **Closed by OUT-203 · Outcome (partly):** With the push, 27 to 30 bodies spaced evenly (variation 0.06 to 0.11 against 0.17 to 0.21 without); concentric layering only 0% to 17%: bodies layered as striped sandwiches or inverted rings.
- **CLM-213 · Claim:** A long-range push between bodies' outer kind spaces compound bodies evenly, but a shell needs its kind to hold together at short range and repel at long range; with one sign and range per pair, bodies layer as stripes or inverted rings instead of concentric cells.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Spacing transfers; shells need short pull and long push in one pair.

### QST-142 · Question: With two terms per pair (a short-range and a long-range one), does the outer kind form shells round spaced bodies (backlog B-78)?

- **Heat:** C338: one term per pair made striped bodies; a shell needs a kind that holds close and repels far.
- **Experiments:** [C339](../../experiments/sketches/C339-two-term-relationships/)
- **Given by hand:** C338's table with outer–outer short pull o 0, 0.3, 0.6, 1 (range 0.06) plus long push −0.5 (range 0.2); 4 seeds.
- **Closed by OUT-204 · Outcome (no):** 26 to 32 evenly spaced bodies (spacing variation 0.06 to 0.11) at every o; concentric layering 0% to 29%; the outer kind clumped on one side. Bodies of about 30 particles.
- **CLM-214 · Claim:** A short self-pull with a long self-push keeps bodies spaced but doesn't make shells at about 30 particles a body: too small for layers to wrap round. The push that spaces bodies limits their size; spacing and size trade off.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Spacing keeps bodies small; small bodies sandwich, not wrap.

### QST-143 · Question: What do shape assemblies (with bodies) do when relationships have ranges as well as strengths (backlogs B-78, B-76)?

- **Heat:** The owner's parked request: ranges with shapes, after C337's lattice of dots from single particles.
- **Experiments:** [C340](../../experiments/sketches/C340-shapes-with-ranges/)
- **Given by hand:** C334's assemblies (side 0.05, core 10) with C337's range-dependent force; worlds sticks, triangles, squares, mixed; arms one range, random ranges per pair, reference (own kind +1 at 0.06, others −0.5 at 0.2); 4 seeds; cap 3,000.
- **Closed by OUT-205 · Outcome (partly):** Reference: evenly spaced stripes of shapes (parallel lanes, fingerprints, a ring of squares), one spanning structure in 15 of 16 worlds, not dots. Random ranges: separate bodies (micelles, rosettes, barrels), spacing variation under 0.2 in 11 of 13 multi-cluster worlds.
- **CLM-215 · Claim:** Range carries over to shapes and gives both classic pattern families: round units under short attraction and long repulsion make spots; shapes with mixed corners make evenly spaced stripes. Random ranges with shapes often make evenly spaced bodies. Strength decides who binds, range decides spacing, shape decides spots or stripes.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Round units make spots; shapes make stripes.

### QST-144 · Question: Does limiting each particle's partners (capacity) stop particles clumping into wasted blobs (backlog B-79)?

- **Heat:** The owner: clumping has wasted most particles inside blobs; of the relationship ingredients, capacity answers it.
- **Experiments:** [C341](../../experiments/sketches/C341-capacity/)
- **Given by hand:** C337's single particles, 800, 4 kinds, tables −1 to 1 plus 0.3, range 0.1; attraction only through bonds (form on contact, break beyond range), capacity 1, 2, 3, 4 or unlimited; 4 seeds; cap 3,000.
- **Closed by OUT-206 · Outcome (partly):** Unlimited: dense blobs (17 to 42 close neighbours, 85% to 99% buried). Capacity 1 to 4: no blobs (4 to 7 close neighbours, every particle used; bonds per particle 0.9 to 3.6), but a space-filling mesh of pairs, chains, networks; none settled.
- **CLM-216 · Claim:** Capacity removes clumping and uses every particle, but alone it gives no shape: a space-filling, ever-rearranging mesh. It removes the waste and the order together; open, shaped structure needs capacity combined with something that sets shape or spacing.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Capacity ends the blobs, and the order with them.

### QST-145 · Question: Does capacity plus a long-range push give open, shaped, spaced structures with nothing wasted (backlogs B-79, B-78)?

- **Heat:** C341: capacity removed the blobs but gave a space-filling mesh.
- **Experiments:** [C342](../../experiments/sketches/C342-capacity-and-spacing/)
- **Given by hand:** C341's bonded attraction with capacity 2 or 3, plus a long push p 0 or −0.2 (range 0.2) for every pair, N 400 or 800; 4 seeds; cap 3,000.
- **Closed by OUT-207 · Outcome (partly):** With the push at N 400: small rings and knots of about 8 to 10 mixed particles, evenly spaced in 2 of 4 seeds per capacity by eye; rings at capacity 2 37 to 74 (24 to 38 without); capacity 3's largest component 14 to 61 (75 to 308 without); 12 of 16 settled with the push, 0 of 16 without. Declared spacing reading not improved (fragments).
- **CLM-217 · Claim:** Capacity and range are complementary: capacity removes waste (no particle buried), a long-range push breaks the mesh into separate units, sets their spacing and lets the world settle. Together they give small, open, evenly spaced units; making them larger without blobs is the next question.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Capacity removes waste, range sets spacing; together, open spaced units.

### QST-146 · Question: Do different capacities per kind (branch points, hubs, strands, caps) grow larger, structured units under the long push (backlog B-79)?

- **Heat:** C342: capacity plus a long push gave small open units of about 8 to 10.
- **Experiments:** [C343](../../experiments/sketches/C343-capacity-by-kind/)
- **Given by hand:** C342's model (push −0.2, N 400) with capacities 2,2,2,2 · 3,2,2,2 · 4,2,2,2 · 3,3,2,2 · 3,2,2,1; 4 seeds; cap 3,000.
- **Closed by OUT-208 · Outcome (no):** Mean unit size at most 1.3 × strands (6.2 to 8.6 against up to 10.9); layout set by the seed; rings fell and cycles rose with extra capacity (units become nets); caps cut cycles; repetition at most 0.18; settling 0 to 3 of 4.
- **CLM-218 · Claim:** Capacity sets wiring, range sets size: under a long push, per-kind valence rewires the same units (loops to nets, capped strands) but does not make them larger. Larger units need a different push range, strength or density.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Capacity sets wiring; range sets size.

### QST-147 · Question: Does a weak long-range pull above the medium push give higher-order structure mixed with local units (backlog B-78)?

- **Heat:** C342: capacity plus a 0.2 push gave a flat lattice of small units; the longest range so far was 0.2.
- **Experiments:** [C344](../../experiments/sketches/C344-ranges-at-three-scales/)
- **Given by hand:** C342 (capacity 2, push −0.2 to 0.2, N 400) plus a pull Q in a band 0.2 to 0.45 for every pair, Q 0, 0.02, 0.05, 0.1; 4 seeds; cap 3,000.
- **Closed by OUT-209 · Outcome (partly):** At Q 0.05 each world gathered into one body of distinct units (empty share 0.28 to 0.48 against 0), shapes varying by table (net of knots, band of rows, grid); never several bodies; close neighbours rose from 5 to 9 to 15 to 22 (Q 0.05) and 25 to 43 (Q 0.1): the pull bypasses capacity. The groups reading was faulty.
- **CLM-219 · Claim:** Each level of structure needs its own pull-then-push pair: a long pull gathers units into a body, but with nothing pushing at a still longer range there is one body only; and a force on every pair undoes capacity, so higher levels should act between units.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A long pull makes one body of units; several need a push beyond it.

### QST-148 · Question: With plain particles, no bonds, and a strong personal-space push, do layered bands of pull and push at widening ranges build bodies of units (backlog B-78)?

- **Heat:** C344: a long pull made one body of units and crushed them; the owner's fix from his own experiment: personal space for every particle.
- **Experiments:** [C345](../../experiments/sketches/C345-layered-ranges/)
- **Given by hand:** Personal space (linear, −5 inside 0.035); short pull by kind 0.035 to 0.1; medium push −0.2 0.1 to 0.2; long pull 0.05, 0.1, 0.2 over 0.2 to 0.32; far push 0.32 to 0.45; 1 to 4 tiers; control with a weak core; N 400; 4 seeds.
- **Closed by OUT-210 · Outcome (partly):** Personal space: open units, close neighbours 5 to 13 against 13 to 17, no lasting jiggle (all but one run settled). Layers: an even spread of about 23 units in 34 of 36 three- and four-tier runs; two gathered, into one body each; never several.
- **CLM-220 · Claim:** Personal space (a strong, soft push on every particle) prevents stacking without jiggle under heavy friction. Layered ranges need scale separation: each level a few times the one below and the world several times the top; a world five units across has no room for bodies of units.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Personal space stops stacking; layers need room.

### QST-149 · Question: If each kind pulls its own kind strongly at short range and other kinds weakly at long range, does structure build in stages into bodies of groups (backlog B-78)?

- **Heat:** C345: uniform bands balanced everywhere ("too much balance"); the owner's earlier experiments showed same-kind groups forming first, then other kinds joining once a group had mass.
- **Experiments:** [C346](../../experiments/sketches/C346-gathering-by-kind/)
- **Given by hand:** Plain particles, personal space; own kind +1 from 0.035 to 0.1; other kinds +w from 0.1 to R; w 0, 0.02, 0.05; R 0.2, 0.35; N 400; 4 seeds.
- **Closed by OUT-211 · Outcome (partly):** Rosettes: pure clumps gathered into flower-like composite bodies; own-kind share 0.75 to 0.87 at the end; R 0.2 gave 2 to 5 bodies (empty 0.24 to 0.52), R 0.35 gave 1 to 3 larger ones; without the cross pull, small clumps spread evenly. Staging not judged: the bodies reading was faulty.
- **CLM-221 · Claim:** Levels come from relationships that differ by kind and range, not from uniform bands: a strong short own-kind pull with a weak long cross-kind pull (zero at contact) gives pure parts gathered into composite bodies, several of them, spaced by the cross pull's reach, with no long push.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Own kind close, other kinds far and weak: rosettes of pure parts.

### QST-150 · Question: Does orientation as a gene of the relationship (facing: the bearing of the other particle from one's heading) give new body plans (backlogs B-73, B-78)?

- **Heat:** C346: rosettes from kind-specific ranges; C324: orientation as narrow sites never settled.
- **Experiments:** [C347](../../experiments/sketches/C347-facing/)
- **Given by hand:** C346's world (w 0.05, R 0.2) plus headings; pair energy U(d) × ½[g(α_i) + g(α_j)], g = cos²(α − φ); forces and overdamped turning from it; own/cross angles none/none, 0/none, 0/0, 0/90; 4 seeds. Part 2 after a turning-sign fault.
- **Closed by OUT-212 · Outcome (partly):** Filaments in parallel multi-kind bundles (own ends), longer frayed bundles (plus cross ends), segmented ribbons of alternating pure rods (plus cross sides); heading order 0.72 to 0.97; energy fell in all runs; none settled by 3,000 steps; two readings swamped by bundling.
- **CLM-222 · Claim:** Orientation works as a broad, energy-derived factor on a relationship: it turns pure clumps into filaments, and the relative angle between two relationships sets the body plan (ends with ends: bundles; ends with sides: segmented ribbons).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Facing angles give filaments, bundles and segments.

### QST-151 · Question: Does orientation as alignment (the angle between two particles' headings gates their relationship) change the body plan (backlogs B-73, B-78)?

- **Heat:** C347: facing gave filaments, bundles and segmented ribbons.
- **Experiments:** [C348](../../experiments/sketches/C348-alignment/)
- **Given by hand:** C346's world plus headings; pair energy U(d) × cos²(θ_i − θ_j − φ); own/cross angles none/none, none/90, 0/90, 0/0; 4 seeds.
- **Closed by OUT-213 · Outcome (yes):** Rosettes kept (bodies within ±1 of control in 3 or 4 of 4 seeds); petals became uniform heading domains (order 0.98 to 1.00); perpendicular cross relations −0.21 to −0.48 (woven bodies); parallel 1.00 (one domain per body); energy fell in all runs; 14 of 16 settled.
- **CLM-223 · Claim:** Facing shapes, alignment textures: a facing angle makes a pull directional and changes the body plan; an alignment angle gates a pull by agreement and writes heading domains inside the same plan (woven or grain-like).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Alignment writes texture inside the body plan.

### QST-152 · Question: How varied are the forms when every pair of kinds has random genes for strength, range and orientation (backlogs B-86, B-87)?

- **Heat:** C346 to C348 used a few hand-picked settings shared by whole classes of relationships.
- **Experiments:** [C349](../../experiments/sketches/C349-random-genomes/)
- **Given by hand:** 32 random genomes: per pair, strength ± log-uniform 0.02 to 1, band start 0.035 to 0.12 and width 0.03 to 0.15, orientation none, facing or alignment, two-lobed or one-sided, any angle; personal space; N 400.
- **Closed by OUT-214 · Outcome (partly):** By eye, at least six kinds of form (spirals, ringed cores, banded capsules, starbursts, wavy chains, woven bodies); 16 of 32 strongly ordered; energy fell in 31 of 32; the declared classes failed (28 of 32 'spread', as loose particles fill the empty-share grid).
- **CLM-224 · Claim:** The genome space is rich: random genomes express far more forms than hand-picked settings, and one-sided (polar) facing at oblique angles adds handedness, curling chains into rings and spirals. Surveys need body-level readings, not whole-world ones.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Random genomes are richly varied; polar oblique facing makes spirals.

### QST-153 · Question: Does polar alignment (the more two headings agree, the stronger the relationship; none when opposite) give bodies a direction (backlog B-87)?

- **Heat:** C348: two-lobed alignment gave heading domains along lines, either way.
- **Experiments:** [C350](../../experiments/sketches/C350-polar-alignment/)
- **Given by hand:** C346's world plus headings; factor (1 + cos(Δ − φ))/2; arms control, two-lobed parallel both, polar own, polar both, polar own with cross opposite (φ 180°); 4 seeds.
- **Closed by OUT-215 · Outcome (yes):** Direction order 1.00 with polar against 0.00 with two-lobed; polar both: cross direction 1.00 (whole bodies point one way); cross opposite −0.31 to −0.37; shapes unchanged; energy fell in all runs; cross opposite settled 1 of 4.
- **CLM-225 · Claim:** Polar alignment gives a body a direction it points in, which two-lobed alignment cannot; shapes stay the same. Direction becomes behaviour only with something that acts along it (polar facing, or drift along the heading).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Polar alignment: bodies that point one way.

### QST-154 · Question: Does one-sided facing (a particle senses its own kind on one side only) change the geometry of what a kind builds (backlog B-87)?

- **Heat:** C347: two-lobed facing gave filaments; C349: one-sided oblique facing appeared to make spirals.
- **Experiments:** [C351](../../experiments/sketches/C351-polar-facing/)
- **Given by hand:** C346's world plus headings; own-kind factor (1 + cos(α − φ))/2 at φ 0°, 90°, 180°, against two-lobed ends; 4 seeds.
- **Closed by OUT-216 · Outcome (yes):** Front: inward stars (inwardness 1.00 in all seeds); behind: outward bursts (−1.00); side: rings, all turning the same way (roundness +1.00 in all seeds), packed into rosettes of rings; all one-sided runs settled; energy fell in all.
- **CLM-226 · Claim:** Where a particle senses decides the geometry its kind builds: front makes centres, behind makes bursts, side makes closed rings carrying the rule's handedness. Rings are the first cell-like bounded units in the tangent, from one relationship gene.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Sense to the side: rings; in front: stars; behind: bursts.

### QST-155 · Question: Can a second kind be held inside side-sensing rings, giving filled cells (backlogs B-87, B-72)?

- **Heat:** C351: side-sensing made rings whose sensing side faces the centre.
- **Experiments:** [C352](../../experiments/sketches/C352-filled-cells/)
- **Given by hand:** Two kinds: wall (own +1, sensing own kind at 90°, one-sided), core (own +1, no angle); wall–core pull c sensed by the wall at ψ; arms ψ 90° c 0.5, c 0.2, no angle, ψ 270°, and 1 : 1 core; N 400; 4 seeds.
- **Closed by OUT-217 · Outcome (yes):** Inside: 82 to 100 % of rings filled, 63 to 70 % of core inside; no angle 13 to 23 %; outside 0 %; pull 0.2 1 to 2 %; with more core, walls grew to fit (6.5 to 8.3 core per cell, 100 % filled). All settled in 300 to 730 steps.
- **CLM-227 · Claim:** A cell-like body plan (wall around core, repeated) is expressible as three relationship genes; the angle of the wall–core relationship decides inside or outside, a threshold pull is needed, and walls grow to fit their cores.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Three genes make filled cells.

### QST-156 · Question: Can C352's cells be gathered into tissues by a pull between cells (backlogs B-87, B-78, B-72)?

- **Heat:** C352: three genes make filled cells, 15 to 19 per world, evenly spread; C346: a weak cross pull built a level above parts of different kinds.
- **Experiments:** [C353](../../experiments/sketches/C353-tissues/)
- **Given by hand:** C352's cells plus wall–wall long pull 0.02 or 0.05 over 0.1 to 0.25, or a coat kind sensed outward by the wall (sticky to itself, or reaching for itself 0.05 over 0.1 to 0.25); 4 seeds.
- **Closed by OUT-218 · Outcome (no):** No groups of 3 cells in any arm. Wall pulls fused cells (4 to 7 large thick-walled cells instead of 17 to 19); a sticky coat made pairs and short chains of distinct cells; a reaching coat fused cells into three-layered ones (core, wall, coat halo).
- **CLM-228 · Claim:** Units made of one kind have no identity: drawn together, they fuse. A level above cells needs boundaries that join without merging (a coat that holds neighbours apart, walls that push their own kind outward) or different kinds of unit.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Identical cells fuse; a level above needs identity at the boundary.

### QST-157 · Question: Does settle-freeze-spawn (each particle freezes when its own motion settles and spawns the next generation; frozen parents still act) grow layered, global-to-local forms with overlapping generations (backlog B-72)?

- **Heat:** C322 and C323: clocked phases, C323 stopped as too slow; the owner's revised idea: growth in response to each particle settling.
- **Experiments:** [C354](../../experiments/sketches/C354-growth/)
- **Given by hand:** 20 founders; freeze at age 60 when 30-step mean speed is under 10 % of own peak; 4 children each at 0.035, random directions; 3 generations, reaches 0.3, 0.15, 0.075; genomes layered, clumping, shells and 6 random.
- **Closed by OUT-219 · Outcome (partly):** Runs took seconds; overlap in 8 of 9; layered: founders spread (0.162), children (0.046), grandchildren (0.029), nested dandelion-like units; clumping collapsed into balls; random genomes mostly grew founder-with-halo units; 3 left half their founders unsettled.
- **CLM-229 · Claim:** Growth by local settling works and is cheap, and shrinking ranges by generation layer it from global to local; but a fixed birth rule (count, distance, random direction) shapes the forms more than the genes. Birth belongs in the genome.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Settle, freeze, spawn grows layers; birth must be in the genome.

### QST-158 · Question: With birth written into the genome (number of children, angle, spread, turn, child kind), does the genome shape what grows (backlogs B-72, B-87)?

- **Heat:** C354: a fixed birth rule made nearly every genome grow founder-with-halo units.
- **Experiments:** [C355](../../experiments/sketches/C355-birth-in-the-genome/)
- **Given by hand:** C354's growth with headings and one-sided sensing; genomes halo (control), ring, cell, branch, and 6 random (3 kinds, 12 founders, depth 4).
- **Closed by OUT-220 · Outcome (partly):** Ring 95 % round; cell 95 % filled and round; branch fronds, lineage spread 0.238 against halo 0.063; random: 2 grew nothing, 2 stopped early (36, 45 particles), 2 reached the cap (tangles, knots). Ring and cell geometry largely written into the birth genes.
- **CLM-230 · Claim:** Birth in the genome lets growth lay out a form that frozen structure keeps; but hand-written birth geometry is close to drawing the form, and random birth genomes are mostly unviable. A search over growth genomes needs viability first.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Birth genes shape growth; random ones rarely live.

### QST-159 · Question: With kinds on a ladder of reach (0.3 down to 0.04), does the shape of the force (hard-edged triangle, exponential, inverse square) change the structure (backlogs B-78, B-89)?

- **Heat:** The owner, seeing our force drawn: straight-line tents with hard edges, not smooth fields.
- **Experiments:** [C356](../../experiments/sketches/C356-force-shapes/)
- **Given by hand:** Random tables (C342's), personal space, N 400, all pairs; pair reach the geometric mean of the kinds' reaches; three shapes with matched depth; 4 seeds.
- **Closed by OUT-221 · Outcome (yes):** Triangle: 5 to 17 small core-and-ring spots per world; exponential and inverse square: 1 to 3 bodies (empty share 0.44 to 0.88), each kind in about one region, layered as core and rings, some with a cap on one side; smooth worlds did not settle by 3,000 steps.
- **CLM-231 · Claim:** Whether forces end decides pattern or body: hard edges tile the world into repeated units; smooth tails make it one system that gathers into a body, layered by the kinds' reaches. A random table with smooth forces already expresses a layered body.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Hard edges make patterns; smooth tails make bodies.

### QST-160 · Question: Does a table with smooth forces make the same body from different starting positions: is it a body plan (backlog B-88)?

- **Heat:** C356: smooth forces gathered worlds into bodies layered by kind; the owner recognised his experiment from a year ago.
- **Experiments:** [C357](../../experiments/sketches/C357-same-plan-every-time/)
- **Given by hand:** C356's exponential arm; four kinds (reaches 0.3 to 0.04) and six kinds (0.3 to 0.04); 4 tables × 4 starts each; readings: each kind's mean radius and offset in the main body.
- **Closed by OUT-222 · Outcome (yes):** Four kinds: 3 of 4 tables gave the same layer order in all starts (repeatability 1.00), the fourth 0.87; caps always the same kind. Six kinds: segmented bodies (lobes, bands, sectors, outer rings), repeatability 0.89, 1.00, 0.97 (fourth an artefact of two bodies). Particles packed about 3 × closer than personal space.
- **CLM-232 · Claim:** With smooth forces and a ladder of reaches, the table is a body plan: it decides core, ring order and cap, and makes the same body from any start (up to rotation); more kinds give segmented bodies. The summed smooth forces overwhelm personal space.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The table is a body plan: the same body from every start.

### QST-161 · Question: Do long-reach kinds with smooth forces (the plan) and short-reach kinds with hard-edged forces (texture) give a body with patterned regions (backlogs B-88, B-78, B-87)?

- **Heat:** C356, C357: smooth forces make repeatable bodies; hard edges make patterns.
- **Experiments:** [C358](../../experiments/sketches/C358-nested-structure/)
- **Given by hand:** Six kinds of 60 (long 0.3, 0.2, 0.15 smooth; short 0.08, 0.06, 0.04 hard-edged among themselves); personal space −30; arms all smooth, mixed, mixed with side-sensing rings; 4 tables × 2 starts.
- **Closed by OUT-223 · Outcome (no):** Short kinds scattered thinly through the bodies in every arm (texture in 2 of 8 mixed runs); no rings; the long kinds' plan repeated in 3 of 4 tables; spacing 0.014 to 0.033 (packing partly fixed).
- **CLM-233 · Claim:** A local pattern needs its kind dense where it is to form; kinds placed by smooth pulls spread over the whole body and stay too sparse to pattern. Nested texture needs local kinds concentrated in regions (by growth into the plan, or region-bound kinds).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Texture needs density where it forms.

### QST-162 · Question: If a body plan is grown, frozen, and each founder spawns a child drawn to its own region, does a texture rule among the children pattern each region (backlogs B-88, B-72, B-89)?

- **Heat:** C357: repeatable bodies; C358: texture failed because local kinds were too sparse where they should pattern.
- **Experiments:** [C359](../../experiments/sketches/C359-growing-into-the-plan/)
- **Given by hand:** C357's four-kind exponential body (tables 2, 4), frozen at step 3,000; one child per founder (texture kind per region), personal space 0.01, region pull +1 and other regions −0.5 over 0.01 to 0.04; texture rules none, spots, rings; 2,000 steps.
- **Closed by OUT-224 · Outcome (yes):** Placement 75 to 99 %; spots: 5 to 8 evenly spaced spots per region; rings: nested ring-cells in some regions (roundness 0.47 to 1.00); none: 1 to 4 blobs per region. Children pack inside their personal space; some wander out under rings.
- **CLM-234 · Claim:** Growth into a frozen plan places local material in each region, and a short texture rule among the children then patterns it: nested structure, with the plan and the texture written by separate parts of the genome.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A frozen plan plus children gives nested structure.

### QST-163 · Question: Can shape assemblies make a body plan with C357's smooth forces and ladder of reach (backlogs B-76, B-88)?

- **Heat:** C330 to C340: shapes made micelles, tilings, stripes, spaced bodies, never a body plan; C357: smooth forces make repeatable plans with particles.
- **Experiments:** [C360](../../experiments/sketches/C360-shapes-with-a-body-plan/)
- **Given by hand:** C340's assemblies (60 sticks, 40 triangles, 30 squares, 24 pentagons; cores 10) with C357's four-kind exponential relationships; corners one kind per shape or mixed; tables 2, 4; starts 1, 2; Part 2 scales smooth forces by 0.1 or 0.03.
- **Closed by OUT-225 · Outcome (no):** Full strength: perfectly repeatable layering by kind and shape (Spearman 1.00) but shapes crushed together (overlap 0.97 to 1.00). Scaled to 0.1 or 0.03: shapes intact (overlap 0 to 0.05) but unsorted in a world-wrapping slab, not repeatable, not settled.
- **CLM-235 · Claim:** The body plan survives being carried by shapes, but scale breaks it: a pull strong enough to sort crushes the shapes, a weak one leaves them unsorted, and many shapes leave no room for a round body. Fewer shapes and normalised forces are needed together.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Shapes: sorted but crushed, or intact but unsorted.

### QST-164 · Question: If a frozen body becomes passive compartments, with children at the parents' positions, of several kinds, bounded to their region and interacting only within it, what does each compartment make (backlogs B-88, B-72, B-89)?

- **Heat:** C359: children patterned a frozen plan but some wandered and parents still acted; the owner's design: hard compartments, passive parents, separate small worlds.
- **Experiments:** [C361](../../experiments/sketches/C361-compartments/)
- **Given by hand:** C357's body (tables 2, 4) frozen; regions by nearest parent's kind, closed within 0.02 (Part 2); one child per parent at its position, 3 child kinds per region, each region its own table; child forces hard, smooth or none.
- **Closed by OUT-226 · Outcome (partly):** No leaks (Part 2); control mixed at chance (0.29 to 0.36); with tables, compartments structured by their walls: table 4's core a membrane-and-nucleus cell (lining 4.14 hard, 3.06 smooth), outer regions spots and crescents; sorting predictions failed (4 of 8, 3 of 8).
- **CLM-236 · Claim:** Compartments separate levels cleanly: a frozen plan's regions become small worlds whose structure depends on their own rules and on their walls; a round compartment can make a cell with a membrane and a nucleus. The recipe repeats level by level.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Compartments: each region its own world; a core became a cell.

### QST-165 · Question: If children share one genome and express it according to a signal read from the frozen body's field, does structure follow position instead of looking arbitrary (backlogs B-89, B-88)?

- **Heat:** C361: compartments with random rules per region looked arbitrary to the owner.
- **Experiments:** [C362](../../experiments/sketches/C362-expression-by-position/)
- **Given by hand:** C357's body (tables 2, 4) frozen and passive; signal from the core kind's field; children bounded to the body; arms random (C361), flag (kind by signal band, one table), graded (pull reach by signal).
- **Closed by OUT-227 · Outcome (partly):** By eye: flag gave concentric bands following the signal; graded gave a radial, evenly spaced arrangement (small clusters at the core to crescents at the edge); random as C361. The declared coordination reading failed (graded 0.15 and 0.84; random 0.19 and 0.50).
- **CLM-237 · Claim:** Coherence across levels needs information to pass between them: walls carry shape, a field carries position. One shared genome expressed by a signal from the level above gives structure that follows the body; random rules per region do not.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One genome read by position: coordinated, not arbitrary.

### QST-166 · Question: Does a second signal, from the parent kind furthest off-centre, give children a front and a back (backlogs B-89, B-88)?

- **Heat:** C362: one signal (the core's field) gave coordinated but round structure.
- **Experiments:** [C363](../../experiments/sketches/C363-two-signals/)
- **Given by hand:** C362 with signal B from the cap kind; arms graded (C362), graded two (reach by A, size by B), flag two (four kinds by high or low A and B, one table); tables 2, 4.
- **Closed by OUT-228 · Outcome (yes):** Flag two: head (cap side), core, tail-sheath; separation 1.59 and 1.76 body radii. Graded two: front-back gradient 0.39 and 0.79, largest clusters at the cap end. Control: 0.20 and 0.81 (table 4's body lopsided already).
- **CLM-238 · Claim:** Two signals from a frozen body give children two coordinates; one shared genome then builds a polarised body (head, middle, tail) on the body's own axis: positional information arising from the body's layout.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Two signals: a front and a back.

### QST-167 · Question: Does lateral inhibition (an internal state with the Notch–Delta neighbour rule) work in our world, and does it make structure when the state decides relationships (backlogs B-81, B-89)?

- **Heat:** The owner asked how cell division ties to differentiation; lateral inhibition was the mechanism not yet tried.
- **Experiments:** [C364](../../experiments/sketches/C364-lateral-inhibition/)
- **Given by hand:** One state u per particle, u → 1 / (1 + (10 Ī)⁴) at rate 0.05; Part A: 400 on a jittered grid, reach 0.075, 0.125, 0.2; Part B: moving particles, A–A push, A–B pull, B–B weak pull blended by u; control with random A; 4 seeds.
- **Closed by OUT-229 · Outcome (partly):** Reach 0.075: salt-and-pepper, 30 % A, none touching, regularity 2.86 to 3.38 × chance. Reaches 0.125 and 0.2: no pattern (uniform). Part B: regularity 2.66 to 3.21 against 0.92 to 1.01 (control); A spaced along the rims of a branching network of B patches.
- **CLM-239 · Claim:** An internal state with a neighbour rule makes regular local spacing from nothing, a mechanism independent of forces and fields; combined with relationships it shapes the arrangement. Its rule must steepen with the number of neighbours averaged.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Lateral inhibition: spacing from neighbours alone.

### QST-168 · Question: Can a body plan be packaged as a gene (module) and composed: a small copy of itself, inside itself (backlogs B-88, B-89; the owner's idea of programming the genome)?

- **Heat:** C357: tables are repeatable body plans; C361: frozen bodies become compartments.
- **Experiments:** [C365](../../experiments/sketches/C365-genes-as-modules/)
- **Given by hand:** Module files for C357's tables 2 and 4; scaling multiplies lengths and forces; level 1 at full size, frozen; level 2 the same module free (0.25), inside the core (0.31 to 0.36) or inside the body (0.8); starts 1, 2.
- **Closed by OUT-230 · Outcome (partly):** Table 4: self-similarity 1.00 and same cap kind in all six runs (a miniature body inside the big body's core). Table 2: 0.40 in 5 of 6 (its second form, onion against lobed), 1.00 in 1.
- **CLM-240 · Claim:** A reliable body plan packaged as a module reproduces exactly at any scale when lengths and forces scale together, and composes into regions of another module, including its own: genes as composable modules work, provided each module is reliable (one outcome from any start).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A gene inside itself: a body in its own core.

### QST-169 · Question: Which genes keep their character in any environment but adapt to it (polymorphism), when placed as level-2 children in different regions of a frozen body (backlog B-90)?

- **Heat:** C365: genes compose as modules; the owner read table 2's two forms as polymorphism.
- **Experiments:** [C366](../../experiments/sketches/C366-polymorphic-genes/)
- **Given by hand:** C357 table 4's body frozen; genes body-t4, body-t2, spots, rings (module files) at scale 0.37, 100 particles, in the core, green ring, red ring, cap and open space.
- **Closed by OUT-231 · Outcome (partly):** rings: always rings (roundness 1.00 in 3 of 4 regions), count and size set by the space (one nested ring of 99 to 100 in round spaces, 3 to 4 in curved ones, 10 in open space); body-t4: order kept everywhere (Spearman 0.80 to 1.00); body-t2: form changed by region; spots: 2 to 6 blobs instead of 15 spots. Elongation reading failed.
- **CLM-241 · Claim:** Genes differ in how they respond to context: rigid (the same plan, squeezed), polymorphic (the same kind of structure, its number, size or form set by the space), plastic (reshaped). A gene library needs this label besides reliability.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Rigid, polymorphic, plastic genes.

### QST-170 · Question: Do placed genes fit their region organically when the frozen parents act on them (a soft boundary) and they are shrunk less (backlog B-90)?

- **Heat:** C366: genes in hard compartments with no force looked plonked in, not fitted (the owner).
- **Experiments:** [C367](../../experiments/sketches/C367-genes-that-fit/)
- **Given by hand:** C366's level 1 and genes; frozen parents pull a gene to its region and push it from others (C359's rule), walls only at the body's edge; scales 0.6 and 0.37; 100 particles; four regions.
- **Closed by OUT-232 · Outcome (yes):** At 0.6, body genes took their region's shape (arcs, two arms, a crescent) with layer order kept (Spearman 0.8 to 1.0); rings filled their space (roundness 0.94 to 1.00); spots blobbed and leaked; placement 0.45 to 1.00. Coverage reading uninformative; fit judged by eye.
- **CLM-242 · Claim:** Composition needs the level above to act on the level below: a boundary that pulls and pushes makes a placed gene conform to its region while keeping its character; a boundary that only contains it leaves it plonked. A gene's type depends on how its environment touches it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Genes fit when the boundary acts on them.

### QST-171 · Question: Can a body plan and textures inside its regions come out of one continuous run, cells dividing in place and switching program, with no freezing (backlog B-91)?

- **Heat:** Catalogue compositions (freeze, then run genes inside regions) looked crammed and broken; the owner: composition may only be natural if the whole thing runs together.
- **Experiments:** [C368](../../experiments/sketches/C368-one-continuous-development/)
- **Given by hand:** Cell clock (division every 400 steps, 50 to 800 cells; switch at the last division); asymmetric division for sub-kinds; body-t4 pull shared out by 100 / N; texture λ from measured spacing; textures filled-cells, spots, rings, polar-grains by region; strengths 1 and 3.
- **Closed by OUT-233 · Outcome (yes, with a trade-off):** Textures appear as patterns among packed neighbours throughout their regions (sorting 0.29 to 0.68 at w 3), integrity 0.79 to 0.86 (control 0.82 to 0.84). At w 1 the body layout holds; at w 3 the core breaks into a mosaic of compartments and regions 0 and 1 swap (2 of 4 kept).
- **CLM-243 · Claim:** In one continuous medium, composition is a balance between levels, not a nesting: the body holds density so a texture can only rearrange cells, and the texture's strength against the body decides which level shows. Strength is part of a gene, alongside scale.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Compose by switching programs in one run; balance the levels.

### QST-172 · Question: In one continuous run, is there a balance that shows both the body plan and clear textures: a middle strength, or a different texture in the core?

- **Heat:** C368: at w 3 the textures were clear but the core (spots) broke into islands and the layout changed.
- **Experiments:** [C369](../../experiments/sketches/C369-balance-of-levels/)
- **Given by hand:** C368's run (clock, asymmetric division, share-out, λ from spacing); w 2; swap: rings in the core, spots in the cap; w 2 and w 3.
- **Closed by OUT-234 · Outcome (yes, by placement):** Spots in the core break it at every strength (w 2 barely keeps rank order; islands by eye). Rings in the core keep it whole and divide it into a honeycomb of compartments; textures show in every region; integrity 0.87 to 0.89. The two middle layers swap (a pair already fragile in control); the cap's spots are faint by eye.
- **CLM-244 · Claim:** Where a gene goes matters more than its strength: a gene has a compatibility with a role. Island makers (spots) break a region that must stay whole; compartment makers (rings) keep it whole and divide it into cells.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Place genes by role: compartment makers in the core.

### QST-173 · Question: Does switching by a cell's own neighbourhood (inside its region) instead of the clock keep borders plain, hold the layout and spare the core?

- **Heat:** C368, C369: every cell switched at once on a clock set by hand.
- **Experiments:** [C370](../../experiments/sketches/C370-switch-by-signal/)
- **Given by hand:** C369's run; switch when at least 5 of 6 nearest are own region, checked every 50 steps, permanent; w 3; plain and swapped.
- **Closed by OUT-235 · Outcome (no):** Integrity lower than the clock in all 4 (0.68 to 0.80 against 0.84 to 0.89); border cells mostly switched anyway (0.58 to 0.70); the core no better protected (radius 0.104 to 0.106 against 0.108); thin layers hardly switch.
- **CLM-245 · Claim:** A region's cells must change program together: a patchy, cell-by-cell switch leaves mismatched neighbours that tear the tissue. The switching signal should be shared by the region (a community effect), not a per-cell headcount.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Switch together, not one by one.

### QST-174 · Question: Can a region-shared signal boosted by committed cells (the community effect) switch each region together, without a set time, as well as the clock?

- **Heat:** C370: a cell-by-cell switch tore the tissue; a region must change program together.
- **Experiments:** [C371](../../experiments/sketches/C371-community-switch/)
- **Given by hand:** C370's run; signal per cell relaxing to its own-region neighbourhood share (switched neighbours count double) and shared within its region; commit above a threshold (0.8; Part 2: 0.6, disclosed); signal starts at the last division.
- **Closed by OUT-236 · Outcome (yes, with the threshold tuned):** Regions switch as groups (90% within 7 to 118 steps). At 0.8 only the core and cap switch and the half-switched body tears (integrity 0.63 to 0.77). At 0.6 the swapped body switches fully and matches the clock (0.87, 0.89); with a spot-island core the green layer switches only 40 to 48%.
- **CLM-246 · Claim:** A community switch makes regions change program as groups and tests their shape for free: only thick, unbroken regions switch. Which genes sit next door decides whether a region stays whole enough to switch.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Regions switch as communities; thin ones cannot.

### QST-175 · Question: Can the community switch lose its threshold: commit when a region's own signal exceeds the strongest other region's?

- **Heat:** C371: the threshold was tuned after the fact (0.8 to 0.6), and thin layers still failed in the plain body.
- **Experiments:** [C372](../../experiments/sketches/C372-switch-by-plurality/)
- **Given by hand:** C371's run; an "other" signal (largest single other-region share, relaxing at 0.02); commit when own exceeds other; no threshold.
- **Closed by OUT-237 · Outcome (yes):** Switched 0.97 to 1.00, thin and broken layers included; integrity within 0.03 of the clock. Thick regions commit at once (spread 0); thin layers over 43 to 485 steps (13 of 16 regions under 300, predicted 14).
- **CLM-247 · Claim:** A region-relative comparison (own signal against the strongest neighbour region's) replaces a fixed threshold; the community boost matters only where a region is thin. The remaining timer is the end of growth.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Commit when your region leads; no threshold needed.

### QST-176 · Question: Can one continuous tissue make many copies of one module (same inner layers), from spaced centres, roles by distance and one program with no module identity?

- **Heat:** The owner's aim: brain-like modularity, repeated units like columns. C368 to C372 composed one texture per region.
- **Experiments:** [C373](../../experiments/sketches/C373-repeated-modules/)
- **Given by hand:** C368's growth; summed long-range lateral inhibition (g 3, L 6 sp, from a pilot judged by numbers only); roles by distance from the nearest centre (1.5 and 2.6 sp); module forces by role; Parts 2 and 3 fixed spacing measurement and signal scale.
- **Closed by OUT-238 · Outcome (no):** Every centre landed on the tissue's edge (fewer neighbours, less inhibition); no module formed inside. Spacing CV 0.01 looked perfect because points evenly spaced along an edge are regular. A second pilot with averaged, steeper inhibition stayed uniform or again chose the edge.
- **CLM-248 · Claim:** Long-range lateral inhibition picks the tissue's edge, not spaced centres in the bulk. A regularity reading can be perfect for an edge; look at pictures before trusting readings, pilots included.
- **INC-19 · Incident:** A pilot judged by printed numbers only chose parameters that put all centres on the edge; three parts of the experiment ran before a picture showed it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Look at the pilot; long-range inhibition finds the edge.

### QST-177 · Question: Can an activator–inhibitor place module centres through the bulk, and one role program then build the same layered unit at every spot?

- **Heat:** C373: long-range lateral inhibition put every centre on the tissue's edge.
- **Experiments:** [C374](../../experiments/sketches/C374-activator-inhibitor-modules/)
- **Given by hand:** C373 Part 3's run with spacing by Gierer–Meinhardt (rates and spreads from three pilots, looked at); core where the activator is above half its maximum, middle within 2 sp; C373's role forces at w 1 and 3.
- **Closed by OUT-239 · Outcome (yes):** 9 to 13 modules spread through the bulk (core share in the inner half 0.30 to 0.40 against 0.40 for all cells); layered 0.92 to 1.00 and sorting 0.81 to 0.82 at w 3. At w 1 the units are round and separate; at w 3 neighbouring units fuse into bands (seen by eye; the count misses it).
- **CLM-249 · Claim:** Repetition needs a spacing mechanism that works in the bulk (an activator–inhibitor, not long-range lateral inhibition) and a unit program weak enough not to join neighbouring copies. Roles read from the spacing signal plus one role program make repeated units with the same inner layers and no module identity.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Activator–inhibitor spots make repeated modules; keep the unit program gentle.

### QST-178 · Question: Do repeated modules carry their own size: does a bigger tissue get more units of the same size?

- **Heat:** C374 made about a dozen units in 800 cells; brains grow by adding copies of a fixed-size module.
- **Experiments:** [C375](../../experiments/sketches/C375-modules-carry-their-size/)
- **Given by hand:** C374's run at w 1 with 400, 800 and 1,600 cells; everything else unchanged.
- **Closed by OUT-240 · Outcome (yes):** Modules per 100 cells 1.25 to 1.75 and core cells per module 5.8 to 8.4 at every size; 5 to 7 units at 400 cells, 10 to 12 at 800, 22 at 1,600; spots through the bulk at every size. Drawn at one scale, the units match.
- **CLM-250 · Claim:** A module whose size is set in the genome (spreads counted in neighbours) keeps its size as the tissue grows: growth adds copies, not bigger copies.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** More tissue, more modules, same size.

### QST-179 · Question: What wiring comes for free when each repeated unit sends tips that climb the other units' signal?

- **Heat:** The owner's aim: modularity with wiring. C374 and C375 gave repeated units in continuous tissue; nothing connected them.
- **Experiments:** [C376](../../experiments/sketches/C376-first-wiring/)
- **Given by hand:** C375's tissues, fixed; signal by straight-line distance, reach 3 or 8 spacings; 3 tips per unit, pushed from home, turning towards the others' gradient, persistence and noise by hand; iteration limit 600.
- **Closed by OUT-241 · Outcome (baseline):** Every tip connects along nearly straight paths (median tortuosity 1.04 to 1.10). Short reach gives a local mesh (68 to 82% to the 3 nearest units); long reach gives hubs (top two units take 49 to 62% of arrivals; half the units get none). Crossings 20 to 37% of nearby thread pairs. No partner choice.
- **CLM-251 · Claim:** Gradient-following wiring is reliable but non-specific: the signal's reach alone switches it between a local mesh and hubs. Specific wiring needs units that differ in what they give off and what their tips seek.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Free wiring: reach makes mesh or hubs, never partners.

### QST-180 · Question: Do typed signals make wiring specific: tips that climb only their sought type's signal, connecting to whatever they touch first?

- **Heat:** C376: free wiring follows geometry (mesh or hubs); no unit chooses a partner.
- **Experiments:** [C377](../../experiments/sketches/C377-picking-partners/)
- **Given by hand:** C376's run; unit types dealt by hand; seek tables pairs (A↔B) and cycle (A→B→C→A); reach 4 and 8 spacings; contact with any unit connects.
- **Closed by OUT-242 · Outcome (yes):** All tips connect; specificity 87 to 97% (pairs) and 72 to 98% (cycle) against chance 35 to 50%. The cycle's wiring is directed (0 to 8 two-way pairs against 5 to 16 for pairs). Most errors are bumps into wrong units just outside the source. Long reach not reliably more specific; more hub-like in 2 of 4.
- **CLM-252 · Claim:** A seek table in the genome (which type each type's tips climb towards) sets the wiring graph: two-way links for pairs, a directed loop for a cycle. Errors come from contact anywhere, not from guidance.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Typed signals make wiring programmable.

### QST-181 · Question: If unit types come from development (position in a gradient, or lateral inhibition between units), does the circuit's layout follow?

- **Heat:** C377 dealt types by hand; the owner: explore wiring from biology on settled tissue snapshots.
- **Experiments:** [C378](../../experiments/sketches/C378-types-from-development/)
- **Given by hand:** C377's wiring; a position signal on the cell graph from one edge with thresholds by hand; lateral inhibition between units (C364's rule); reach 6 spacings.
- **Closed by OUT-243 · Outcome (yes):** Position gives a convergent projection onto the source side, with threads bundled along the edge; with the cycle, a short chain and a long return (C→A 24 to 28 sp against 8 to 10). Neighbours give a short alternating mesh (median 9.4 sp, specificity 88 to 96%). Position's bands were very unequal; specificity 51 to 68% (chance 12 to 19%).
- **CLM-253 · Claim:** How types arise sets the circuit's layout: a gradient makes long convergent projections (which bundle along boundaries), lateral inhibition makes short local meshes. Rare, distant targets cost specificity.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Development decides the layout: projections from gradients, meshes from neighbours.

### QST-182 · Question: Does matching graded tags (chemoaffinity) make an ordered map between two sheets of units?

- **Heat:** C378 used a gradient for bands; vision wires one sheet to another in order.
- **Experiments:** [C379](../../experiments/sketches/C379-topographic-map/)
- **Given by hand:** C378's setting; sources left, targets right; tag from a top-edge signal; targets weighted by tag match (width 0.5); control unweighted; Part 2 inverted match added after seeing the control.
- **Closed by OUT-244 · Outcome (partly):** Adjacent sheets map in order for free (control 0.82, 0.84); matching gives 0.80, 0.93 and halves tag error. Inverted matching reverses the order (−0.63, −0.23) via detours round the edge. Only the targets nearest the midline are reached (first contact).
- **CLM-254 · Claim:** Geometry gives a coarse ordered map between adjacent sheets for free; graded matching tightens it and can override geometry (an inverted map). Coverage needs synapses only on a match, or limited inputs per target.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Maps come cheap from geometry; matching sets their direction.

### QST-183 · Question: If the rim tissue is made the open ground and signals spread through it, do threads run through the tissue between units instead of round its edge?

- **Heat:** The owner: threads detour round the edge while the grey rim tissue (white matter, in effect) is unused.
- **Experiments:** [C380](../../experiments/sketches/C380-highways-through-rim/)
- **Given by hand:** C377's pairs wiring at reach 6; cell ownership (core, middle to nearest unit, rest rim); tissue signals per type carried by rim and that type's units; highways: steps only onto rim, own or sought units; Part 2 changed how tips read the signal (log direction, fading home push).
- **Closed by OUT-245 · Outcome (partly):** Inside the tissue, threads follow the corridors between units; 100% correct, no longer paths (9 to 10.5 sp). Outer-edge share rose (35 to 40% against 2 to 4%): outer units' tips wander in the broad faint outer band. Part 1 (raw-level steering) tangled tips at the edge.
- **CLM-255 · Claim:** The rim can serve as white matter without changing any cell: ground rules plus signals that travel through the ground route wiring along the corridors between units. Tips need to read signals scale-free (log direction) and should not be sent outward into wide, faint ground.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Highways work inside; the outer band is a trap.

### QST-184 · Question: On the frozen composite tissue, do highways keep long-range wiring (each inner-layer unit to the opposite unit) off the outer edge, alongside local wiring in the core?

- **Heat:** The owner: use a composite tissue for wiring; C380 tested highways where the baseline barely used the edge.
- **Experiments:** [C381](../../experiments/sketches/C381-wiring-the-composite-tissue/)
- **Given by hand:** The try's composite tissues, frozen; units as same-region, same-sub-kind clusters; angle round the centre given; highways: closed units, per-source signals through ground and targets, log steering, inward launch.
- **Closed by OUT-246 · Outcome (yes):** Outer-edge share 0 to 3% with highways against about 50%; 71 to 86% land on layer units (baseline 52 to 62%); angle error 14 to 28°. Long-range fibres go round the closed core in bundles (a ring tract). Local wiring connects at once. The core-crossing reading was flawed (inflated radius).
- **CLM-256 · Claim:** With closed regions and signals through the open ground, long-range fibres route round obstacles and bundle where the open path narrows: tracts can come from the ground's shape alone, before trail following.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Closed regions make fibres bundle into tracts.

### QST-185 · Question: Do scouts that explore first and lay a trace let many later connections follow one crafted route, for straighter, cheaper, more bundled wiring?

- **Heat:** The owner's idea: pioneer-like scouts find the highways once; hundreds of connections follow.
- **Experiments:** [C382](../../experiments/sketches/C382-scouts-lay-highways/)
- **Given by hand:** C381's composite tissue and highway rules; 12 noisy scouts per unit; the best scout's trace rising towards its target; 20 connections per unit following it (C381's signal off the trace); Part 2 judged scouts by target first, then length.
- **Closed by OUT-247 · Outcome (no gain here):** Followers as accurate and more reliable (88 to 93% reach the layer against 66 to 85%), but not shorter (51 and 33 sp against 42.5 and 37), cost about twice the steps, and no tighter. The control already bundles: the spreading signal explores all routes at once. Scout traces are wiggly and followers copy them. Part 1's shortest-scout rule led every connection to the unit next door.
- **CLM-257 · Claim:** A signal spreading through open ground is itself a scout: it explores every route at once and all readers share the result. Individual scouts pay only where targets do not broadcast far or routes must outlast the signal; their traces need reinforcement to straighten, and must be judged by the right target before length.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The spreading signal already scouts.

### QST-186 · Question: With scouts identical to connections, does the best scout as a prototype route serve its followers better than each finding its own way, at long and short signal reach?

- **Heat:** C382: noisy scouts left wiggly traces; the owner: scouts should be ordinary connections sent ahead.
- **Experiments:** [C383](../../experiments/sketches/C383-best-scout-as-prototype/)
- **Given by hand:** C382 Part 2's run with scouts identical to connections; a sensing limit (Part 2: 1e-9, set after Part 1's 0.001 blinded every tip); losses 0.002 and 0.05; 20 connections per unit.
- **Closed by OUT-248 · Outcome (no):** Prototype routes smooth; followers keep to them with paths as short or shorter, but reach opposite less often (34 to 46% against 44 to 56%) and cost more per success at both reaches. Failures: contact with units the route skirts, and one bet per unit. The short reach still guided tips (control 44%).
- **CLM-258 · Claim:** A shared route only helps followers if following it cannot go wrong: with contact-anywhere connections, a route that skirts other units hands followers to them. Prototypes need matching contact, and more than one bet per source.
- **INC-20 · Incident:** A third experiment in which a comment written on the same line as code silently disabled it (here the scouts' cost and records). Comments go on their own line or in block form.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Prototypes need partners that only match the right fibre.

### QST-187 · Question: With matching contact (connect only to a matching unit), do the owner's prototypes pay, and do three prototypes beat one?

- **Heat:** C383: followers lost out because any contact connected; one prototype is one bet.
- **Experiments:** [C384](../../experiments/sketches/C384-prototypes-with-matching/)
- **Given by hand:** C383 Part 2's run at long reach; matching contact (weight at least half the best); control, one prototype, three prototypes; 20 connections per unit.
- **Closed by OUT-249 · Outcome (yes, modestly):** Matching lifts connections to 92 to 100%. Followers match or beat lone connections (100 = 100%; 99 and 98% against 92%), with fewer steps each (99 to 123 against 125 and 161), and rescue a unit stuck at home. Paths no shorter; three prototypes add nothing; scouts not repaid at 20 followers.
- **CLM-259 · Claim:** Matching contact is the main fix for wiring errors. With it, prototype routes give consistency and rescue stuck sources at lower per-connection cost; their overall cost is repaid only when many connections follow.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Match on contact; then prototypes help.

### QST-188 · Question: Does local wiring (each cell to its six nearest allowed cells by touch, with or without a role table) stay inside units with no unit identity?

- **Heat:** The owner: from global to local wiring.
- **Experiments:** [C385](../../experiments/sketches/C385-wiring-inside-units/)
- **Given by hand:** The frozen composite tissue; roles centre, wall, ring, other; walls to the nearest centre's unit within 3 sp; budget of 6; reach 1.5 and 3 sp; role table by hand.
- **Closed by OUT-250 · Outcome (yes):** Touch alone keeps 93 to 94% inside units (compact units), the table 99 to 100%; modularity 0.88 to 0.95; clustering 0.37 to 0.60. Reach does not change the inside share (budget fills first). Wiring is like-to-like: centre–centre 467 to 559 edges, centre–wall 72 to 172.
- **CLM-260 · Claim:** Local modular wiring comes from the tissue's form: compact units keep proximity wiring inside them without identity. Proximity is like-to-like; joining layers (column-style) needs rules that prefer unlike partners.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Compact units wire themselves; joining layers needs unlike-first rules.

### QST-189 · Question: Does an unlike-first local rule make column-like circuits, and does adding long-range bundles to local wiring make a small world?

- **Heat:** C385: local wiring like-to-like; centre-to-wall links rare.
- **Experiments:** [C386](../../experiments/sketches/C386-columns-and-small-world/)
- **Given by hand:** C385's tissue, roles, units, budget 6, reach 3 sp; unlike-first (up to 3 choices from the other role); C384's control connections as long edges.
- **Closed by OUT-251 · Outcome (yes):** Unlike-first raises centre–wall links about four-fold (466 and 538 against 116 and 130) with 99 to 100% inside units. 32 to 41 long edges (under 1%) cut mean path from about 17 to 12 hops (28 to 29%) with clustering unchanged (0.44); σ from 24 to 33.
- **CLM-261 · Claim:** The role a cell reaches for sets local circuit shape (like-to-like meshes or unlike-first columns); a few long links on dense local wiring make a small world, cutting paths by over a quarter at under 1% of edges.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Columns from unlike-first; a small world from a few long links.

### QST-190 · Question: What does combining local and global wiring look like, with fibres arriving on an input layer (the wall) as in cortex?

- **Heat:** The owner: combine the local wiring with the earlier global wiring.
- **Experiments:** [C387](../../experiments/sketches/C387-local-meets-global/)
- **Given by hand:** C386's unlike-first local wiring; C384's routed fibres (one-prototype arm) from a source centre cell to the target's wall or centre; a fibre counts one hop.
- **Closed by OUT-252 · Outcome (yes):** Centre to far centre in 1 to 2 hops with fibres against 15 to 22 through local wiring; wall endings cost exactly one extra hop; clustering and mean path unchanged between endings.
- **CLM-262 · Claim:** Local and global wiring plug together when fibres leave from one layer and arrive on another: the local column joins input to output, one hop, giving each unit a defined way in and way out.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** In by the wall, out from the centre.

### QST-191 · Question: On a connectome built from the grown wiring, how does a pulse spread through local circuits and fibres, and what do fibre delays do?

- **Heat:** The owner: run activity on an abstraction of the wiring and draw it back onto the tissue.
- **Experiments:** [C388](../../experiments/sketches/C388-first-pulses/)
- **Given by hand:** Connectome generated from C387 (local links delay 1; fibres one way, weight = fibre count, delay = length / 3 sp); Greenberg–Hastings cells (refractory 8); start in one unit; thresholds 1 and 2; local, delayed fibres, fast fibres.
- **Closed by OUT-253 · Outcome (no balance):** Threshold 1: everything fires; delayed fibres speed the wave 9 to 19%, fast fibres 35 to 44%; with fibres activity never stops (delayed pulses re-ignite recovered tissue). Threshold 2: activity dies within about 5 steps (5 to 7% fire).
- **CLM-263 · Claim:** Excitation alone either dies or runs away on this wiring; delayed fibres act as feedback loops that outlast refractoriness and make activity self-sustaining. Containing it needs inhibition. Fast fibres are what make long-range wiring speed things up.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Flood or silence: inhibition needed.

### QST-192 · Question: Does local inhibition (a fifth of cells, or every unit's wall, quietening their neighbours) contain a pulse on the grown connectome?

- **Heat:** C388: excitation alone floods (and reverberates with fibres) or dies.
- **Experiments:** [C389](../../experiments/sketches/C389-local-inhibition/)
- **Given by hand:** C388's connectome and model at threshold 1 with delayed fibres; inhibitory cells sprinkled (20%) or walls, −g to neighbours for 3 steps; g 1, 2 (Part 2: 4, 8, added after Part 1).
- **Closed by OUT-254 · Outcome (no):** No run contained: 91 to 98% fire at every g; reverberation stops only with wall inhibition in tissue 1. Strength makes no difference past g 2. Walls slow the wave about two-fold.
- **CLM-264 · Claim:** Inhibition limited to an inhibitory cell's own neighbours cannot contain an easily triggered wave: coverage and timing limit it, not strength. Brains' inhibition reaches wider than excitation and is driven by the same input (feedforward).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Inhibition must reach wider and arrive with the input.

### QST-193 · Question: Does inhibition that reaches wider (two or three hops), or a global brake on thresholds, contain a pulse on the grown connectome?

- **Heat:** C389: neighbour-only inhibition failed on coverage and timing.
- **Experiments:** [C390](../../experiments/sketches/C390-inhibition-that-reaches/)
- **Given by hand:** C389's model and connectome; inhibition within H hops (2, 3); a brake (threshold 1 + β × share fired); Part 2 graded inputs (0.35 per link), added after Part 1.
- **Closed by OUT-255 · Outcome (partly):** Wide inhibition at 3 hops contained the pulse in one tissue (8% fire, 2 far units, then quiet), not the other (25%, still firing). The brake and graded inputs flip the tissue from flood to death: with six or seven local links per cell, waves needing several coincident inputs cannot propagate (even with no inhibition).
- **CLM-265 · Claim:** With few links per cell, activity is all-or-nothing: one input fires a cell (flood) or several are needed (death). Controllable spreading needs many inputs per cell, so that "several of many" is robust and inhibition can tune it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Too few links per cell: no middle ground.

### QST-194 · Question: With many links per cell (about 22) and a several-of-many threshold (4), does spreading become graded so that a brake or inhibition can tune it?

- **Heat:** C390: with six or seven links per cell, activity is all-or-nothing.
- **Experiments:** [C391](../../experiments/sketches/C391-dense-wiring/)
- **Given by hand:** Dense connectomes built on the composite tissue (budget 20, reach 5 sp, unlike-first half); C384's fibres; threshold 4; brake and wide inhibition (Part 2: much weaker settings, added after Part 1).
- **Closed by OUT-256 · Outcome (no):** With no control the pulse spreads (91 to 99%) and ends by itself (no reverberation). Every brake (down to β 1) and inhibition (down to 0.1) stops the wave at the start (4 to 7%): with whole-number inputs any raise means five neighbours instead of four.
- **CLM-266 · Claim:** Dense wiring makes a single pulse spread and end by itself, but deterministic whole-number thresholds keep the tissue on a knife edge: any brake kills it. Graded control needs probabilistic firing.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The cliff moved; noise is needed to smooth it.

### QST-195 · Question: With probabilistic cells (firing chance rising smoothly with input), do a brake and inhibition become dials that set how far a pulse spreads?

- **Heat:** C391: deterministic cells on dense wiring sit on a knife edge.
- **Experiments:** [C392](../../experiments/sketches/C392-probabilistic-cells/)
- **Given by hand:** C391's dense connectomes; firing probability 1 / (1 + e^-(x - 4) / 0.5); brake β 5 to 40; wide inhibition g 0.5 to 2; three repeats.
- **Closed by OUT-257 · Outcome (yes):** The brake is graded: share fired 18, 10, 8, 5% (tissue 1) and 28, 16, 12, 8% (tissue 2). With no brake a pulse fires 29 to 35% of cells, reaches 3.3 to 4.3 of 6 far units and ends (contained in 5 of 6 runs). Wide inhibition at the carried-over strengths stops everything.
- **CLM-267 · Claim:** Probabilistic firing turns the cliff into a slope: brakes become dials, and on dense wiring single pulses spread, reach far units and end by themselves. Inhibition must be scaled to how many cells it reaches.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Chance makes activity tunable.

### QST-196 · Question: Does a one-way ring of units, driven by contained bursts, carry activity round in order and keep a rhythm?

- **Heat:** C392 gave contained bursts; C377 showed seek rules make one-way loops.
- **Experiments:** [C393](../../experiments/sketches/C393-a-loop-rhythm/)
- **Given by hand:** Ring fibres grown by C384's rules seeking the next unit anticlockwise; C391's dense local wiring; C392's probabilistic cells and brake; Part 2 fibre arbors of 6, added after Part 1 (single-cell endings could not ignite units).
- **Closed by OUT-258 · Outcome (yes, in one tissue):** Tissue 2 with brake β 20: 96 to 100% in order, 6 to 10 laps in 600 steps, period 51 to 58 steps, still going at the end. Tissue 1's ring has a weak closing link and never sustains. Without arbors no unit is ignited. The two-way control ping-pongs with period about 27.
- **CLM-268 · Claim:** A one-way ring of units with branching fibre endings and a brake keeps a self-sustaining rhythm set by its wiring (delays plus local spread per unit); a weak link breaks it, and two-way pairs give a ping-pong rhythm instead.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A grown ring keeps a rhythm.

### QST-197 · Question: What happens when two grown rhythms share units: coexist, lock or take over?

- **Heat:** The owner: see rhythms interact. C393: a seven-unit ring keeps a rhythm.
- **Experiments:** [C394](../../experiments/sketches/C394-rhythms-interacting/)
- **Given by hand:** C393's tissue 2 and ring A; ring B (three of the units, clockwise) grown by named targets; dense wiring, arbors, probabilistic cells, brake β 20; start in a shared unit; 3 repeats × 1,000 steps.
- **Closed by OUT-259 · Outcome (runaway):** Alone: A keeps going (one to several bursts; 56-step laps when one), B steadily (48-step laps). Together: order collapses (9 to 15% for each ring) and every unit fires every 10 steps, the fastest recovery allows.
- **CLM-269 · Claim:** Two rhythms sharing units at full strength merge into a runaway at the refractory limit; coupling needs weaker links or activity-driven inhibition at the meeting points. All units at the refractory rate is a simple runaway alarm.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Coupled at full strength, rhythms run away together.

### QST-198 · Question: As a one-way bridge between two separate rhythms is strengthened, does the follower keep its beat, lock or run away?

- **Heat:** C394: rings sharing units at full strength run away. The owner chose a coupling sweep.
- **Experiments:** [C395](../../experiments/sketches/C395-coupling-sweep/)
- **Given by hand:** Tissue 2; ring P (3 units) and ring Q (4 units), no shared units; bridge 25 → 27 at 0, 2, 5, 10, 20 of 20 grown connections; reverse bridge at 20; C394's cells and brake; 3 repeats × 1,000 steps.
- **Closed by OUT-260 · Outcome (locks):** P (lap 38) dies alone; Q (lap 41) is steady and leads. From 5 connections up, P locks to Q's beat (one lap per Q lap, about 5 steps behind) in all 7 surviving runs; below 5 it misses half the laps. No runaway. P driving Q does not lock: Q gains extra circulating bursts. 3 of 18 two-ring runs died.
- **CLM-270 · Claim:** One-way coupling from a steady ring locks a weaker ring to its beat without runaway; the steady ring leads, not the faster. A follower that can hold several bursts turns off-beat input into extra bursts instead of locking.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A steady rhythm can pace another through a one-way bridge.

### QST-199 · Question: Can a growing tissue lay down repeated segments with a clock and a front, segment length set by growth speed × period?

- **Heat:** The owner asked what the wiring and activity work suggests for growing tissue; first of four ideas (B-107 to B-110).
- **Experiments:** [C396](../../experiments/sketches/C396-clock-and-wavefront/)
- **Given by hand:** New minimal model: a strand grown from a moving tail (6 wide, about 100 long); a clock in every cell (±10% rates, neighbour coupling); a signal from the tail whose fall below a threshold freezes each clock; periods 150, 300, 600; control without coupling; 2 seeds.
- **Closed by OUT-261 · Outcome (segments):** Regular segments, one per tick: 3.0, 6.1 to 6.3 and 12.4 to 12.5 cells for expected 3, 6, 12; 85 to 100% full width; away from the ends, size CV 0.03 to 0.07 (0.20 to 0.39 at period 150). Without coupling, segments break up (slanted or salt and pepper; 41% and 75% full width) though the mean spacing survives.
- **CLM-271 · Claim:** A coupled clock and a front trailing growth lay down modules in sequence, at a spacing of speed × period: a second route to repeated modules, with size as a knob and an order built in. Neighbour coupling is needed to keep segments whole.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A clock and a front lay down segments one tick at a time.

### QST-200 · Question: Do the clock's segments become modules when their halves take roles (core and border) that set adhesion?

- **Heat:** C396: a clock and front lay down segments. The owner: make them modules.
- **Experiments:** [C397](../../experiments/sketches/C397-segments-into-modules/)
- **Given by hand:** C396's strand; roles from the frozen half, adhesion core–core 0.4, border–border 0.2, core–border 0.05; periods 300 and 600, coupled; period 300 uncoupled; roles on and off; 2 seeds.
- **Closed by OUT-262 · Outcome (sharpened):** One core module per tick with roles (10–11 of 10.8; 6 of 5.4), but equally without. Roles straighten edges and even sizes (stripe CV 0.11–0.21 from 0.28–0.60); sorting barely rises (+0.004 to +0.03). At the free end the first core rounds and pinches off (2–3 pieces). No rescue of an uncoupled clock.
- **CLM-272 · Claim:** The clock decides the modules; role adhesion decides their shape and separation. At a free end a self-sticky core buds off its border: a route to separate units from a strand.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Roles shape the clock's segments; at a free end they bud.

### QST-201 · Question: Does every segment come away when the core–border glue is cut, or does separation need a push?

- **Heat:** C397: the first core buds off at the free end. The owner: go on.
- **Experiments:** [C398](../../experiments/sketches/C398-segments-bud-off/)
- **Given by hand:** C397's strand with roles, 6,000 steps after growth; core–border adhesion 0.05 or 0 (Part 1), repulsion −0.1 or −0.3 (Part 2, the one fix); periods 300 and 600; 2 seeds.
- **Closed by OUT-263 · Outcome (push separates):** Cutting the glue changes nothing: only the first core is isolated (1 of 8; 0 of 15). A boundary push separates every core at both strengths and periods (all isolated; 16 to 32 pieces), keeping the clock's spacing.
- **CLM-273 · Claim:** Separation needs an active push at the boundary, not a lack of glue. Clock, front, roles and boundary repulsion make a growing strand into an ordered row of separate units.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A push at the boundary, not missing glue, makes segments come away.

### QST-202 · Question: With a segment identity and a push only between segments, does each piece become a whole module (core wrapped by its own border)?

- **Heat:** C398: a boundary push separates every half segment; borders do not wrap their cores. The owner: try identity.
- **Experiments:** [C399](../../experiments/sketches/C399-whole-modules/)
- **Given by hand:** C398's strand; identity by tick count or a second clock at twice the period; push between segments −0.3 (Part 1) or −0.1 (Part 2, the one fix); inside a segment core–core 0.4, core–border 0.3, border–border 0.2; periods 300 and 600; 2 seeds.
- **Closed by OUT-264 · Outcome (whole at 300):** Period 300: 93 to 100% of cores in whole, round modules (wrap offset 0.08 to 0.32) at both pushes and identities. Period 600: at −0.3 half the borders leave (50 to 85% whole); at −0.1 borders stay (64 to 100%) but modules mostly have not rounded in the time.
- **CLM-274 · Claim:** Clock, front, roles and identity plus a push between segments make an ordered row of whole modules. Each border sits between its core's pull and the next core's push; the balance sets whether borders stay, and big modules round slowly.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** An identity per segment turns pieces into whole modules, in order.

### QST-203 · Question: What makes the 2D field of clock-made modules settled (still and packed) instead of jostling and clumping?

- **Heat:** The 2D try of C399's rules: rings bead into modules, but the field is loose and cores clump. The owner: what makes cells settle?
- **Experiments:** [C400](../../experiments/sketches/C400-settled-modules/)
- **Given by hand:** 2D ring-tail growth, period 300, shared tail clock; arms: C399 rules; settle (border glue across segments, maturation halving mobility every 1,000 steps, ranking 0.5/0.25/0.2); sheet (Part 2 fix: push only core to core across segments); one seed each.
- **Closed by OUT-265 · Outcome (still, not packed):** Maturation stills the field (movement 0.024 and 0.105 against 1.27); the ranking gives one round core per module. Not a sheet: 77 pieces (settle), 46 (sheet), against 76: rings bead and gaps open before glue can hold.
- **CLM-275 · Claim:** Settling has two parts: still (maturation gives it) and packed (needs something filling space, such as growth pressure or the body force). Glue between modules cannot close gaps that open as rings bead.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Maturing stills the modules; packing them needs pressure.

### QST-204 · Question: What traffic does the settled tissue carry when pulses pass only between touching neighbours?

- **Heat:** The owner: branch from the settled tissue (no connections); pulses through neighbours that will later change the tissue (B-111 to B-115).
- **Experiments:** [C401](../../experiments/sketches/C401-waves-on-the-tissue/)
- **Given by hand:** The two settled composite tissues; neighbours within 1.5 × spacing; excitable cells (8 resting steps); random patch starts, stopped halfway; fire on 1 or 2 firing neighbours; 2 seeds.
- **Closed by OUT-266 · Outcome (threshold selects):** θ 1: every wave floods the connected tissue (0.98 to 1.0 of the main piece), all parts firing equally. θ 2: only the dense ring texture conducts (2.6 to 2.8 × the mean rate; reach 1% to 2%). No self-sustained activity. About 15% of cells lie outside the connected tissue.
- **CLM-276 · Claim:** On touching neighbours alone, the firing threshold selects between a uniform medium and conduction confined to the densest genome-made texture; the tissue's parts matter only when firing needs more than one neighbour.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The threshold decides whether the tissue is one medium or one conducting organ.

### QST-205 · Question: If touching cells that fire in step pull closer and out-of-step ones drift apart, does the tissue reorganise round its own activity?

- **Heat:** C401: θ 2 confines waves to the dense ring texture; θ 1 floods. The owner: on to cells that fire together stick together.
- **Experiments:** [C402](../../experiments/sketches/C402-fire-together-stick-together/)
- **Given by hand:** C401's tissues and waves; touching pairs as springs (rest = start); in step: rest towards 0.7, out of step: towards 1.3; arms θ 2 learn, shuffled (partner delayed 10–30), none, θ 1 learn; 6,000 steps; 2 tissues.
- **Closed by OUT-267 · Outcome (reorganises):** θ 2 learn: the ring texture's links shorten 42–44%, its boundary stretches 35–36%, elsewhere −3%: the conducting region condenses and pulls away. Shuffled: the region swells (+21%). None: still. θ 1 learn: everything shortens unevenly and the tissue splits into clumps by region. The module pattern inside the region is squeezed out.
- **CLM-277 · Claim:** Timing-based learning on touching neighbours writes activity into shape: what fires in step gathers, what does not separates. Without a counterweight it runs to one condensed blob and erases the modules.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** What fires together gathers; unchecked, it erases the modules.

### QST-206 · Question: On the particle world's own physics, if cells crawl towards where waves come from, does a pacemaker reorganise the tissue?

- **Heat:** C402 changed only distances between touching cells and stripped the physics. The owner: whole-tissue reorganisation, keeping the particle physics intact.
- **Experiments:** [C403](../../experiments/sketches/C403-crawl-towards-the-waves/)
- **Given by hand:** Tissue 2 resumed on its own physics; C401's waves (θ 1); crawl 0.02 for 10 steps towards earlier-firing neighbours; arms: one pacemaker, two opposing, random starts, scrambled directions, no crawl; 3,000 steps.
- **Closed by OUT-268 · Outcome (travels, not reorganised):** A pacemaker draws the whole tissue towards it (−19.9%; two opposing: −18.6%) as one body: region centres shift together, spread and integrity unchanged. Random, scrambled and no crawl: under 1%.
- **CLM-278 · Claim:** On the particle physics, directed crawling moves the body before it changes the layout: cohesion keeps the tissue whole. Reorganisation needs cells to respond differently to the waves or a crawl that beats cohesion.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Waves make the body travel; cohesion keeps its layout.

### QST-207 · Question: If only some cell types respond to a pacemaker (attracted or repelled, by signal), do they sort through the body?

- **Heat:** C403: when all cells crawl, the body travels as one. The owner: only particular types receptive, several pacemakers, attraction or repulsion.
- **Experiments:** [C404](../../experiments/sketches/C404-receptive-cells/)
- **Given by hand:** C403's physics, waves and crawl; signalled pacemakers A (right) and B (left); response table by region; arms one type, attract–repel, two signals, random responders; Part 2: alternating beats, a five-times-stronger crawl.
- **Closed by OUT-269 · Outcome (no sorting):** In every arm the responsive type moves with the whole body (relative shifts within 0.003; tissue shifts 0.009 to 0.024). A stronger crawl pulled the pacemaker off the tissue. Two pacemakers on one beat blocked each other (fixed by alternating).
- **CLM-279 · Claim:** On the particle physics the body gene's long-reaching forces between regions hold the layout: a responsive type drags the body rather than sorting through it. Sorting by activity needs activity to change how cells stick, not only push them.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pushing a type moves the body; sorting needs a change in stickiness.

### QST-208 · Question: Where can pulses naturally start, what do several sources look like spreading at once, and do waves have to cancel?

- **Heat:** The owner, after C404: pacemakers were at arbitrary places; pulses as signals between parts, colours by source, a code for where to go.
- **Experiments:** [C405](../../experiments/sketches/C405-natural-sources/)
- **Given by hand:** Settled tissue 2 (fixed); sources from the genome's units (7 module centres or 24 ring compartments), random periods 60–120; waves shared (cancel) or per-source channels (pass through); 3,000 steps.
- **Closed by OUT-270 · Outcome (patches or a map):** Shared: sources carve patches; with modules, collisions birthed a self-sustaining circulating wave that took over everything; with rings, a mosaic (fastest 2%). Channels: every source reaches every cell; arrival times locate 93% (modules) and 86% (rings) of cells to within 2 spacings.
- **CLM-280 · Claim:** The genome's units serve as natural pulse sources. One kind of wave gives territories (and can breed a circulating wave that silences the sources); a channel per source gives a positional code in arrival times, a basis for pulse-guided wiring or migration.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Separate signals turn pulses into a map of the tissue.

### QST-209 · Question: Can a growth tip find a named target by moving towards the arrival delays the target hears from several pulse sources?

- **Heat:** C405: per-source waves give a positional code. The owner: pulses as a code that wiring can follow.
- **Experiments:** [C406](../../experiments/sketches/C406-wiring-by-pulses/)
- **Given by hand:** C405's channels on settled tissue 2; delays measured from waves; targets (6 modules, 24 ring compartments) named by their delays; greedy tips cell to cell, 200-step limit; 7 sources, 3 sources, random walk; 210 tries each.
- **Closed by OUT-271 · Outcome (pulses guide wiring):** 7 sources: 97% reached (rings 99%, modules 86%) by shortest paths; 3 sources: 63% (77 dead ends); random walk: 22%. Delays equal graph distances to the sources.
- **CLM-281 · Claim:** Pulses from the genome's modules act as landmarks: a tip seeking a target's delays reaches it by the shortest path, with nothing laid down. A target is a list of delays, nameable by a genome; enough sources are needed to avoid dead ends.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulses from the modules are landmarks a wire can steer by.

### QST-210 · Question: On the particle physics, can a group of cells let go of the tissue and migrate to a place named by pulse delays?

- **Heat:** C406: tips steer by pulse delays. The owner: migration (cells that receive a signal let go and move).
- **Experiments:** [C407](../../experiments/sketches/C407-migration-by-pulses/)
- **Given by hand:** Tissue 2 on its physics; module 27's cells as migrants; 6 module sources on channels on the live tissue; target named by delays across the tissue; arms held, free (only contact with others), loose (grip 0.3, Part 2), with and without seeking; 3,000 steps.
- **Closed by OUT-272 · Outcome (held or ejected):** Held: stays put (+1%). Free or loose: pushed out of the tissue within about 100 steps, before seeking could act (+12% to +19%); seeking made no difference.
- **CLM-282 · Claim:** In the packed, balanced tissue, holding on fixes a group and letting go (even partly) ejects it outwards. Migration through tissue needs grip that moves (hold at the front, release at the back) and contact with the pulse-carrying tissue.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Letting go ejects; migration needs grip that moves.

### QST-211 · Question: With type-blind physics (all cells mildly attract, push for personal space), can pulses alone (each type moving towards its own type's waves) organise a randomly mixed tissue?

- **Heat:** The owner: a new paradigm, organisation by pulses and movement instead of charges between types.
- **Experiments:** [C408](../../experiments/sketches/C408-pulses-instead-of-charges/)
- **Given by hand:** New minimal model: 600 cells, 3 types at random; one channel per type; random wave starts; crawl towards where own-type waves come from; relay all or own; scrambled and no-pulse controls; Part 2 fix: a crawl strong enough to pass neighbours.
- **Closed by OUT-273 · Outcome (sorts):** All relay: complete sorting (0.83, 0.85), one domain per type, a three-lobed clover. Own relay: slower patchwork (0.30, 0.42, rising). Scrambled: no sorting, tissue torn into 19 to 24 pieces. No pulses: none. Part 1's weak crawl moved nothing.
- **CLM-283 · Claim:** Pulses and movement alone, with no forces by type, sort a mixed tissue into one domain per type: crowds start more waves and draw more of their kind (slime-mould aggregation). Relay by every cell works best; the response table is the genome of this paradigm.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulses, not charges, can sort a tissue.

### QST-212 · Question: In the pulse paradigm, what shapes do different response tables (towards, away from, or ignoring each type's pulses) make?

- **Heat:** C408: each type towards its own pulses sorts into a clover. The owner: try other tables.
- **Experiments:** [C409](../../experiments/sketches/C409-response-tables/)
- **Given by hand:** C408's model, all relay; named tables self, flee, chase, cycle, cycle + self (2 seeds); 12 random tables (1 seed); 4,000 steps.
- **Closed by OUT-274 · Outcome (tables shape):** Clover (self); cores with shells (chase s2, random 2, 6, 7, 9, 12); cores with islands (random 3, 4, 8, 10); shattered (random 1, 5, 11); still mixture (cycle, sorting 0.04). Many tables tear the tissue (4 to 38 pieces). No lasting motion.
- **CLM-284 · Claim:** The response table is a readable genome: a type's response to its own pulses decides gathering or dispersal; its responses to others decide inside, round or outside. Repelling responses tear the tissue; cyclic pulls cancel; pure pulse-following settles.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The response table decides gather, disperse, inside or outside.

### QST-213 · Question: In the pulse paradigm, what happens if pulses also decide birth (a cell divides after enough waves of its trigger type)?

- **Heat:** The owner: bring in cell birth with a condition.
- **Experiments:** [C410](../../experiments/sketches/C410-birth-by-pulses/)
- **Given by hand:** C409's model with self movement; growth from 60 to 600 cells; birth after 6 waves of own type (own) or the next type in a cycle (cycle); random birth at a matched rate; 2 seeds.
- **Closed by OUT-275 · Outcome (grows in doublings):** All arms grow in one piece and sort (0.64 to 0.91); cycle s1 lines up as a chain. Pulse-triggered birth is synchronised (a whole type divides on one wave), so growth comes in doublings; final shares 13% to 53% (own, cycle) against 30% to 37% (random); no type took over.
- **CLM-285 · Claim:** When every pulse reaches every cell, pulse-triggered birth synchronises a whole type: growth in doublings, balance set by their order and the cap. Local growth needs a local birth condition (crowding, local relay, fading waves).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulses that reach everyone make a whole type divide at once.

### QST-214 · Question: If pulse-triggered birth also needs room (fewer than 5 touching neighbours), does growth become local and shape the tissue?

- **Heat:** C410: pulse-triggered birth is synchronised and global. The owner: go on with the local condition.
- **Experiments:** [C411](../../experiments/sketches/C411-room-to-grow/)
- **Given by hand:** C410's model; birth only with fewer than 5 touching neighbours; own, cycle and random triggers; 2 seeds; up to 25,000 steps.
- **Closed by OUT-276 · Outcome (local but round):** 95% to 100% of births at the outline; each type grows into a smooth round body; bodies often separate (1 to 3 pieces); sorting 0.96 to 1.00; no lobes or arms. The outline-ratio reading was biased by tighter packing; judged by eye.
- **CLM-286 · Claim:** Local growth at a smooth front gives round bodies: nothing amplifies bumps. Branching needs growth that tips get more of (a consumed nutrient, outside signals).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Growing at the edge alone keeps bodies round.

### QST-215 · Question: Do colonies branch when birth is fed by a nutrient that seeps in from far away and is eaten by the cells?

- **Heat:** C411: growth at a smooth front stays round. The owner: steer towards patterns seen in nature, starting with branching.
- **Experiments:** [C412](../../experiments/sketches/C412-branching/)
- **Given by hand:** New minimal model: one type, type-blind physics, room for birth; nutrient diffusing from a rim at n₀ (1, 0.2, 0.05); birth after eating 1; daughter towards the nutrient (Part 2 fix: by gradient, any angle); 19 to 1,500 cells; 2 seeds.
- **Closed by OUT-277 · Outcome (branches):** n₀ 1: round with a ruffled edge (compactness 0.56, 0.58); n₀ 0.2: fine branching fingers (0.15, 0.16); n₀ 0.05: a few thick arms (0.20, 0.29). Part 1's 8-neighbour placement grew grid-shaped Xs and squares.
- **CLM-287 · Claim:** Consumed nutrient from outside makes colonies branch: tips reach it first and pull ahead; smoothing by attraction thickens fingers when growth is slow. Fine branching peaks at middling scarcity. Directions must come from gradients, not grid-neighbour picks.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Scarce food from outside makes colonies branch.

### QST-216 · Question: On the main line (a catalogue gene expressed by the engine, with a signal section), do pulses on a tissue of two kinds with different recovery times break into self-sustaining spirals?

- **Heat:** The owner: patterns from nature (spirals), pulses back in, and fit with genome → expression engine → phenotype.
- **Experiments:** [C413](../../experiments/sketches/C413-spirals/)
- **Given by hand:** Gene genes/spiral-medium.json (type-blind cohesion, two kinds, signal section) expressed by engine.express (opt-in noSettle) with the signal layer through its hook; 1,500 cells; one shared channel; rests 8/8 or 8/16; crawl arm; Part 2 fix: starts 5 × as often.
- **Closed by OUT-278 · Outcome (no spirals):** Activity after starts stop: 0 to 39 steps in every arm (uniform 7, 11; mixed 39, 0; moving 0, 13). Fronts heal round small slow patches. The main-line route (gene → engine → signal layer) works.
- **CLM-288 · Claim:** Salt-and-pepper differences in recovery do not break waves: fronts heal round small obstacles. Spirals need obstacles at the wave's scale (sorted domains, modules). Pulses can run on the main line through the engine's per-step hook, with a signal section in the gene.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Small obstacles don't break waves; spirals need large ones.

### QST-217 · Question: On the main line, if pulses first sort two kinds into domains, do waves through fast and slow domains break at the boundary into self-sustaining spirals?

- **Heat:** C413: salt-and-pepper differences do not break waves; spirals need obstacles as large as the wave.
- **Experiments:** [C414](../../experiments/sketches/C414-anchored-spirals/)
- **Given by hand:** Gene genes/sort-then-pulse.json (staged signal section) expressed by the engine; stage 1 sort by own-kind pulses (or no movement); stage 2 shared medium, rests 8 and 16, starts then none; 2 seeds.
- **Closed by OUT-279 · Outcome (holes, not boundaries):** Sorting 0.87, 0.89 on the main line; sorted tissue's waves died (10, 0 steps). An unsorted tissue with holes kept a wave circling them for all 2,000 steps (seed 1; seed 2 died at 44).
- **CLM-289 · Claim:** A boundary between fast and slow domains does not break waves; a non-conducting hole of the right size anchors a lasting circling wave (re-entry, as round a scar). The tissue's shape makes its rhythms: holes are pacemakers.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Holes, not boundaries, keep waves circling.

### QST-218 · Question: Can growth from a tip with lateral inhibition between organs make spirals in form (as in sunflower heads), and do pulses help?

- **Heat:** The owner: spirals in form, as in plants (with branching later), compatible with the engine; do pulses help or is it another mechanic?
- **Experiments:** [C415](../../experiments/sketches/C415-spiral-form/)
- **Given by hand:** Geometric model: organs made on a rim where inhibition e^(−d/λ) is lowest, drifting outward with growth; inhibition as a field or carried by pulses; Part 2: reach λ 0.5, 0.25, 0.12 (Part 1 varied growth rate, a design error; pulse timing bug fixed).
- **Closed by OUT-280 · Outcome (golden spirals):** Field, reach 0.25: divergence 137.7°, 137.0° with interlocking spiral families; reach 0.5: a 167°–169° cycle; 0.12: irregular (103°, 118°). Pulses: organs in bunches (about 3°): averaged pulses arrive too late.
- **CLM-290 · Claim:** Spirals in form come from growth at a tip plus promptly felt lateral inhibition, with its reach about a quarter of the tip's radius. Pulses carrying inhibition arrive too late and bunch organs. The engine has lateral inhibition but not growth at a tip.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A tip and prompt inhibition make the golden spiral.

### QST-219 · Question: On the core mechanics (type-blind cohesion expressed by the engine) with pulses, can a rotating wave and crawling cells make spiral structure in the tissue's form?

- **Heat:** The owner: stick to the core mechanics; can pulses make spiral form (not a separate geometric scheme as C415)?
- **Experiments:** [C416](../../experiments/sketches/C416-spiral-streams/)
- **Given by hand:** One-kind gene, 3,000 cells, engine-expressed; one shared pulse channel (rest 12); crawl towards wave sources; rotating wave started by a one-off half-line stimulus (Part 2 fix) or a central pacemaker; still control; 2 seeds.
- **Closed by OUT-281 · Outcome (spiral wave, round form):** The spiral wave turned for all 6,000 steps (both seeds). With crawling, cells gathered 65% closer into a compact round mound with the spiral inside; no spiral streams. Target rings: a round mound too.
- **CLM-291 · Claim:** A spiral wave can live in an engine-expressed tissue, but crawling towards it only contracts the tissue: spiral form needs density-dependent relay (crowds relay more), which turns even gathering into streams.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A spiral wave alone makes a mound, not spiral arms.

### QST-220 · Question: Can pulses build cell groups (types and relationships) that the genome does not specify: state from wave timing, a push between different states?

- **Heat:** The owner: segmentation by pulses; groups made by the dynamics, not fixed up front by the genome.
- **Experiments:** [C417](../../experiments/sketches/C417-segments-from-pulses/)
- **Given by hand:** One-kind gene with a blend push between states (engine feature), engine-expressed; state from wave timing (half cycle) through the signal layer (hook now passes the state); pacemaker or spiral wave; random fixed states as control; Part 2: larger world, tissue started in the original disc.
- **Closed by OUT-282 · Outcome (groups, not segments):** Pulse-made states group (0.90): patches under a pacemaker, winding stripes about 5 cells wide under a spiral; one piece in every run. Random fixed states sort completely (1.00) and split (34 pieces).
- **CLM-292 · Claim:** Pulses can make groups, but a state read from wave timing belongs to the place, not the cell, so moving cells change group and groups never separate. Segmentation by pulses needs commitment: read the timing, then keep the state.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulse-made groups need to commit before they can separate.

### QST-221 · Question: On the core mechanics, can birth (with room, after enough waves) and death (a lifespan counted in waves) make patterns such as rings?

- **Heat:** The owner: structure from the interplay of birth and death, orchestrated by pulses.
- **Experiments:** [C418](../../experiments/sketches/C418-birth-and-death/)
- **Given by hand:** One-kind gene, engine-expressed; birth and death emulated through the hook by parking cells; birth after 4 waves with room; death after 12 or 6 waves, none, or random (mean 12); 300 cells to start; 2 seeds.
- **Closed by OUT-283 · Outcome (rings and runaways):** No death: a full colony. Lifespan 12: a ring round a hollow centre (s1, about 300 cells, steady) or runaway loose growth (s2, 1,386 and rising). Lifespan 6: dies down to 23 and 29 cells. Random death: ragged rings and arcs. Ring index reads low for small thick rings.
- **CLM-293 · Claim:** Birth with room plus lifespan death hollows colonies (old cells in the middle die; room is at the edge) and can tip into runaway growth when the tissue thins. Pulse-counted lifespans did no better than random death at making rings; expanding rings need birth fed at the front.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Death hollows the middle; birth needs a reason to favour the front.

### QST-222 · Question: If cells stop reacting to pulses after a while (their pulse-made state fixed), do the groups the waves drew separate into form?

- **Heat:** C417: pulse-made groups never separate (state tied to place). The owner: some cells stop reacting, a balance of settled and unsettled.
- **Experiments:** [C419](../../experiments/sketches/C419-settling/)
- **Given by hand:** C417 Part 2 plus settling after 60 waves (all) or 30 to 300 each (some); settled cells still relay; pacemaker or spiral wave; 2 seeds.
- **Closed by OUT-284 · Outcome (spiral strips):** Spiral, all settle: nested spiral strips separated along the wave's lines (grouping 0.99; 2 and 5 pieces, strips touching in places). Target, all settle: wide arcs, one piece. Some settle: strips break into blobs (11, 15 pieces) or salt and pepper (target, grouping 0.52).
- **CLM-294 · Claim:** Settling turns pulse-drawn groups into cells' own groups, which then separate: under a rotating wave, a spiral form (nested strips) from pulses on the core mechanics. Settling together keeps the pattern clean; scattered settling breaks it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulses draw the pattern; settling makes it form.

### QST-223 · Question: Can pulsing go from global to local on its own (new pacemakers arising in each piece as the tissue comes apart), and what does attending or ignoring pulses do?

- **Heat:** The owner: pulses ignored versus attended; global to local pulsing, new pulses forming organically in separated parts.
- **Experiments:** [C420](../../experiments/sketches/C420-local-pacemakers/)
- **Given by hand:** C417's random-state tissue (sorts and splits), engine-expressed; pulses only from escape (a cell fires if no wave reaches it within its own 80 to 120 steps); attending cells crawl towards wave sources; all, half or none attend; 2 seeds.
- **Closed by OUT-285 · Outcome (local pacemakers):** At the end, pieces of 20 or more with their own pacemaker: 4/5, 6/6 (all attend), 7/7, 9/9 (half), 21/21, 24/24 (none), and nearly all at every check. Attending held the tissue in few bodies (5, 6) against many (21, 24) when ignored; half attending left ignorers outside.
- **CLM-295 · Claim:** With escape timers, pulsing goes from global to local by itself: each cut-off piece's fastest cell becomes its pacemaker. Attending to pulses is glue (few bodies); ignoring lets other forces split the tissue; it is a per-cell choice a gene could make.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Cut-off pieces find their own beat.

### QST-224 · Question: Does a growing body split in two by its own rhythm once it is wider than one beat can cover?

- **Heat:** C420: attending holds a body round its own beat; chosen while the owner was away.
- **Experiments:** [C421](../../experiments/sketches/C421-fission-by-rhythm/)
- **Given by hand:** C418's one-kind engine tissue, growing by birth (after 3 waves, with room) to 3,200 cells; pulses only from escape timers (30 to 40 or 200 to 250 steps); attend or ignore; 2 seeds.
- **Closed by OUT-286 · Outcome (no fission):** Every run stayed one piece at every check. Attending pulled cells into the leading region: a dense core sending rings out, lobes at the rim; it halved self-starting cells (100, 86 against 237, 209 ignoring). Ignoring gave a round disc. The long beat grew to only 600 cells (birth tied to waves; confounded).
- **CLM-296 · Claim:** On the core mechanics, attending to one's own rhythm gathers a body round a centre rather than splitting it: the leader's region gets denser and keeps leading. Separation needs a push (types or states), not rhythm alone.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Rhythm gathers; it does not divide.

### QST-225 · Question: When two bodies with different rhythms touch, does the faster one take over the slower, and does attending pull the slower body in?

- **Heat:** C405 (highest frequency wins), C420, C421; chosen while the owner was away.
- **Experiments:** [C422](../../experiments/sketches/C422-rhythm-competition/)
- **Given by hand:** Two touching discs of 1,000 cells, identical type-blind cohesion, engine-expressed; kinds differ only in escape period (30 to 35 against 60 to 70, or equal); attend or ignore; 2 seeds.
- **Closed by OUT-287 · Outcome (the fast beat leads; the slow body follows):** Fast vs slow: the slow kind stopped firing on its own within 1,000 steps (100% of own-firing by the fast kind at the end, both seeds, attend or ignore). Attending: centres closed to 0.35 and 0.39 of start; the slow body flattened against the fast one, joined along a straight line without mixing (0.05). Equal: 48% and 52%, centres 0.98 and 1.01. Ignore: centres 0.99.
- **CLM-297 · Claim:** The shortest inner period rules every body it touches; with attending, the led body is pulled against the leader, making one two-part body with a straight interface: leadership and an axis set by one gene value.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The fastest beat leads; the others follow.

### QST-226 · Question: If one kind crawls away from waves and the other towards them (identical cohesion), does a mixed tissue sort and split by rhythm?

- **Heat:** C421: towards gathers but does not split; C422: the fastest beat rules. Chosen by me.
- **Experiments:** [C423](../../experiments/sketches/C423-rhythm-as-a-push/)
- **Given by hand:** C422's two kinds (fast 30 to 35, slow 60 to 70), engine-expressed; response +1 (fast) and −1 (slow); a mixed disc, a mixed control (both +1), and two touching discs; 2 seeds.
- **Closed by OUT-288 · Outcome (sorts, does not split):** Mixed, away: mixing 0.085 (seed 1: a dense fast core inside a lacy slow web) and 0.29 (seed 2: a fast ring round a hole); most slow cells stayed attached (685, 804 of 1,000), small pure-slow fragments only. Mixed, towards: 0.50, torn into mixed pieces. Pair, away: the slow body thinned into a net beside the fast one; centres 0.79 and 0.86 of start.
- **CLM-298 · Claim:** The sign of a kind's response to pulses sorts kinds with identical cohesion (towards inside, away outside), but fleeing pulses loosens a kind (its own cells flee each other) rather than moving it off: a net round a core, not fission.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fleeing the beat loosens; it does not leave.

### QST-227 · Question: If each kind follows its own kind's waves and flees the other's, does a tissue split by rhythm?

- **Heat:** C423: fleeing every wave loosens a kind instead of moving it. Chosen by me.
- **Experiments:** [C424](../../experiments/sketches/C424-follow-your-own/)
- **Given by hand:** C423's two kinds, engine-expressed, identical cohesion. Part 1: response by the kind of the relaying neighbour. Part 2 (one fix): waves carry their source's kind, relayed only by that kind; the other kind's waves are sensed and fled. Mixed disc and two touching discs; 2 seeds.
- **Closed by OUT-289 · Outcome (separate beats, sorting, no fission):** Part 1: all predictions failed; one piece every run; the pair pulled together (0.39, 0.37); mixing 0.39 to 0.44 (the fast beat still crossed everything, through slow cells). Part 2: the slow kind kept its own beat; mixed discs coarsened to 0.175 and 0.174 without pure large pieces; the pair held its distance (0.99, 1.02), neither merging nor parting.
- **CLM-299 · Claim:** Rhythm can only act between groups that have their own beats: under one beat a tissue is one signalling body. Waves coloured by their source's kind, passed on only by that kind (a relay table), keep separate beats; fleeing the other's wave then sorts steadily and stops merging, but at crawl 0.1 it does not beat cohesion.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Separate beats first; then rhythm can sort.

### QST-228 · Question: When a wave passes and the excited cells compete (each holding back its neighbours), and only winners act, what does the combination make?

- **Heat:** The owner: pulses plus local dynamics; winners switch type, pull or push.
- **Experiments:** [C425](../../experiments/sketches/C425-winners-of-the-wave/)
- **Given by hand:** C416's one-kind engine tissue, 3,000 cells; a central pacemaker every 40 steps; competition among cells firing within 1 step (quick), 10 steps, or all at once (no wave), reach 0.105; winners switch (label), pull or push neighbours; 2 seeds.
- **Closed by OUT-290 · Outcome (no rows; the wave orders the competition):** Switch: 130, 137 winners with the wave against 106, 103 all at once, spacing spread 0.15 to 0.17 against 0.21; row alignment 0.35, 0.34 (random 0.33). The 10-step window matched no wave exactly (design flaw). Pull with the wave emptied the centre into a ring of lobes; without, blobs. Push: a smooth solid disc.
- **CLM-300 · Claim:** A wave sequences local competition: the same inhibition rule run in wave order packs winners tighter and more evenly than run all at once, and winners acting wave by wave reshape tissue round the source. Rows need winners laid only at a moving edge.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The wave sets the order; the order sets the pattern.

### QST-229 · Question: Can cells set (bond and stop flowing) as a gene state while other parts keep moving, and what does a tissue that sets behind a growing rim become?

- **Heat:** The owner: setting as a primitive for nature's patterns (B-123), not freezing particles from outside.
- **Experiments:** [C426](../../experiments/sketches/C426-setting/)
- **Given by hand:** C418's growing one-kind engine tissue; cells set (state u = 1) after 6 or 12 waves since birth; a blend bond between set cells; set cells stop dividing. Part 1: bond a = 2.0 to 0.06; Part 2 (one fix): a = 0.8 over 0.033 to 0.043; 2 seeds.
- **Closed by OUT-291 · Outcome (works, little to stop):** Part 1: set cells crushed into jittering knots (moved 0.20, 0.16 per 500 steps against the control's 0.0007), 5 to 7 pieces; setting after 6 stopped growth at about 300 cells. Part 2: one piece; set cells moved about 40 to 50% of the control's while growing; outline 1.28 times the control's; a slightly lumpier disc. The fluid control was itself nearly still once growth stopped.
- **CLM-301 · Claim:** Setting fits the engine as a state and a blend bond, if the bond is a narrow well at the touching distance. But on the core mechanics a tissue moves only while driven, so setting shows only next to a driver (pulses with crawl, sorting, growth).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Nothing to stop: setting needs motion.

### QST-230 · Question: In a tissue that keeps moving, does setting hold old parts while young parts flow, and what form does it leave?

- **Heat:** C426: setting works but had little to stop in a still tissue.
- **Experiments:** [C427](../../experiments/sketches/C427-setting-in-motion/)
- **Given by hand:** C421's growing colony crawling towards wave sources, engine-expressed; cells set after 12 or 24 waves (C426's narrow blend bond, stop dividing, stop crawling); a fluid control; 2 seeds.
- **Closed by OUT-292 · Outcome (a skeleton that records the motion):** Set after 24: set cells moved about 25 to 35% as far as fluid cells in the same window; set after 12: about 20 to 30% of the control's. No dense knots (the control crushes into one or two). Set early: even loose tissue with frozen flow lines; later: held lobes round denser centres. Outline 1.03 to 1.24 times the control's (not 1.3).
- **CLM-302 · Claim:** In a driven tissue, setting holds old parts while young parts flow and keeps a record of the motion (grain, lobes); the setting time is one gene value spanning soupy knots, held lobes and a grained solid. Set parts are rigid but still drift as bodies.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Set parts remember the motion.

### QST-231 · Question: Can a pattern drawn by pulses and recorded by settling become a lasting skeleton inside tissue that keeps moving?

- **Heat:** The day's three findings joined: pulses draw (C417), settling records (C419), setting holds (C426, C427). Chosen by me.
- **Experiments:** [C428](../../experiments/sketches/C428-a-skeleton-from-a-pattern/)
- **Given by hand:** C419's spiral-wave groups, engine-expressed; after all cells settle, state-0 cells crawl towards each wave's source; a narrow blend bond between state-1 cells in one arm; 8,000 pulse steps; 2 seeds.
- **Closed by OUT-293 · Outcome (the moving group walks out; the still group is the frame):** Churn: grouping rose (0.956 → 0.991, 0.945 → 0.982); state-1 cells moved 19% and 31% as far as state-0; state-0 cells gathered into one to three dense balls, the strips stayed as a frame. Churn + bond: worse (grouping 0.948, 0.930; state 1 moved 0.36): the bond, weighted by the gradual state, clumped strips while the pattern formed. Still: as C419.
- **CLM-303 · Claim:** On the core mechanics a skeleton is what stops being driven: after pulses draw and settling records two groups, letting one group keep responding makes it leave the pattern and gather, while the other stays as a frame, with no bond needed. Separation comes from a difference in who is driven.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A skeleton is what stops moving.

### QST-232 · Question: Do bonds to specific partners (formed on touch, held at formation distance, broken past a strain) make the tissue behave like a liquid, an elastic solid or a plastic material?

- **Heat:** The owner: make the tissue more like a material than a fluid; an engine extension agreed as a new category (per-pair state).
- **Experiments:** [C429](../../experiments/sketches/C429-bonds-that-remember/)
- **Given by hand:** An engine bonds section; one-kind type-blind cohesion; liquid (no bonds), elastic (never break), plastic (0.25), soft (0.08). Part 1: 800 cells pulled apart and released. Part 2 (one fix): C427's driven growing colony. 2 seeds.
- **Closed by OUT-294 · Outcome (never a liquid; bonds resist the driving):** Part 1: all stretched alike (0.22 to 0.25); the liquid kept its stretch (kept 1.09, 1.01) and tore holes; elastic sprang back about 20%; neighbours kept 0.96 (elastic), 0.95 (plastic), 0.89 (soft), 0.83 to 0.86 (none). Part 2: elastic stopped the crush into knots; plastic and soft still knotted; all bonded tissues had smoother outlines (0.46 to 0.51 against 0.64, 0.74).
- **CLM-304 · Claim:** At rest the core-mechanics tissue is a soft jammed solid, not a liquid; its soupiness is driving. Bonds to specific partners keep neighbours and smooth outlines, and never-breaking bonds stop a driven tissue crushing itself; per-pair state is now in the engine.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** It was never a liquid; it was being stirred.

### QST-233 · Question: How do the bond settings look when a small tissue is bent, as tissues are in development?

- **Heat:** The owner: show it as a video, with few cells, under bending; do not tune it to work.
- **Experiments:** [C430](../../experiments/sketches/C430-bending/)
- **Given by hand:** C429's four bond genes, 260 cells as a strip; ends pushed up and inwards, then released. Part 1 push too weak (nothing folded); Part 2 (one fix): thinner, longer strip, firmer and longer push. 2 seeds.
- **Closed by OUT-295 · Outcome (unbreakable bonds bend; the rest tear):** Part 2: never-breaking bonds folded into a clean U in one piece and stayed bent after release (ends 0.33 → 0.35); no bonds, and bonds breaking at 0.25 or 0.08, tore the ends off at the neck (2 or 3 pieces) and the strip stayed flat.
- **CLM-305 · Claim:** Bending from outside concentrates strain at the neck of the bend, so breakable bonds fail there and a fold becomes a tear; only unbreakable bonds fold, and the fold holds through bonds formed while bent, not springiness.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pulled into a bend, only what cannot break will fold.

### QST-234 · Question: Can a strip with never-breaking bonds bend or curl from inside, by cells on one side changing their bonds' rest lengths (steadily or with pulses)?

- **Heat:** The owner: take the never-breaking bonds forward; find a mechanic that bends and curls the tissue and see how it behaves.
- **Experiments:** [C431](../../experiments/sketches/C431-curling-from-inside/)
- **Given by hand:** C430's elastic strip, 260 cells; the hook rewrites rest lengths. Part 1: one side squeezes (up to 30%); Part 2 (one fix): one side swells (up to 40%); steady, pulsed one side, pulsed all; 2 seeds.
- **Closed by OUT-296 · Outcome (no curl):** Turn between the ends at most 19° (steady squeeze, s1), otherwise 5° to 10°; strips stayed straight in one piece. Squeezing is blocked by personal space; swelling loosened the swollen side, helped by a flaw (new bonds formed during swelling are swollen again).
- **CLM-306 · Claim:** Changing rest lengths on one side of a ragged strip does not curl this tissue: it takes the change up locally. Squeezing needs personal space to shrink too; swelling must act only on bonds that existed before the change; the layers must be real.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The tissue took the change up locally instead of bending.

### QST-235 · Question: In the bond medium, does organising first with pull bonds and then turning distant bonds into holding bonds give a body that is both organised and a material?

- **Heat:** The owner's bond medium (sandbox): holding bonds from the start blocked sorting.
- **Experiments:** [C432](../../experiments/sketches/C432-organise-then-hold/)
- **Given by hand:** 300 cells, personal space plus pull-to-touch bonds (6 near, 4 distant within 0.3) with a core-and-shell table; distant bonds pull throughout, hold from the start, or hold after step 1,500; squeeze and release; 3 seeds.
- **Closed by OUT-297 · Outcome (the order works; the medium is a liquid; fixed partners limit sorting):** Every arm sprang back after the squeeze (kept 0.015 to 0.069). Hold after squeezed half as far (0.12 to 0.15 against 0.24 to 0.29) and kept its organisation. Shell over core: 1.06 to 1.12 (never, after), 1.01 (start).
- **CLM-307 · Claim:** In the bond medium, pull-to-touch bonds give surface tension (bodies round back) and holding bonds give stiffness; holding after organising keeps the organisation and doubles stiffness, holding from the start freezes the mess. Fixed partners stop sorting short.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Organise, then hold.

### QST-236 · Question: In the bond medium, does handing near partners over to nearer cells let sorting go further?

- **Heat:** C432: fixed partners stopped sorting short.
- **Experiments:** [C433](../../experiments/sketches/C433-partner-swapping/)
- **Given by hand:** C432's medium (pull-to-touch, core-and-shell table, no holding); near partners swapped at rate 0, 1/200 or 1/20 per cell per step; squeeze and release; 3 seeds.
- **Closed by OUT-298 · Outcome (swapping barely helps):** Shell over core 1.04 to 1.05 (none), 1.06 to 1.08 (slow), 1.07 to 1.10 (fast); swaps ran out (about 3,000 of 80,000 attempts happened). All sprang back (kept 0.05 to 0.14).
- **CLM-308 · Claim:** A pull-to-touch bond carries no force at contact, so in a packed body the type table's pull strengths cannot sort: there is no stickiness. Sorting by strength needs a bond that keeps a small grip at contact; swapping alone only keeps partners local.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** No grip at contact, no sorting.

### QST-237 · Question: In the bond medium, does a grip at contact (pull bonds keeping 20% of their strength when cells touch) let the core-and-shell table sort, with or without partner swapping?

- **Heat:** C433: pull-to-touch bonds carry no force at contact, so no stickiness to sort by.
- **Experiments:** [C434](../../experiments/sketches/C434-grip/)
- **Given by hand:** C433's medium; grip 0 or 0.2; swapping none, 1/200 or 1/20; squeeze and release; 3 seeds.
- **Closed by OUT-299 · Outcome (grip makes no difference):** Shell over core: no grip 1.07 to 1.14; grip 1.06 to 1.14; grip with swapping 1.09 to 1.20. Bodies packed within a few hundred steps and then hardly rearranged. All sprang back (kept 0.03 to 0.10).
- **CLM-309 · Claim:** With no random motion, a packed body in the bond medium is jammed: stickiness can only sort if cells can try out positions. Agitation is a missing ingredient; fixed distant bonds to random partners also hold the starting mix.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Sticky is not enough; cells must be able to move.

### QST-238 · Question: Added to the particle world (not replacing it), how does fiber density (the share of touching pairs joined) shape a body, within one class and between two?

- **Heat:** The owner: fibers as an extra mechanism, like pulses; explore the spectrum from sparse to dense.
- **Experiments:** [C435](../../experiments/sketches/C435-fibers/)
- **Given by hand:** Two kinds with identical type-blind cohesion (engine), fibers (never break) at density 0, 25, 50, 100% for one class, and four two-class patterns; pull apart and release; 400 cells; 2 seeds.
- **Closed by OUT-300 · Outcome (density is a dial; kinds interpenetrate):** One class: 0% tore into 3 or 4 pieces (kept 1.05); 25% held in 1 or 2 (kept 1.07); 50% held (kept 0.92); 100% one piece, sprang back (kept 0.52, 0.64). Two classes: no piece separated by kind; across-only held like 50%.
- **CLM-310 · Claim:** Fibers added to the particle world give a dial from crumbly (0%) through a holding net (25 to 50%) to an elastic body (100%), without changing self-organisation. With kinds mixed, each kind's fiber network runs through the whole body and they lock together: a seam needs sorting first.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Density decides: crumbly, netted, elastic.

### QST-239 · Question: What happens when a class pushes itself apart but fibers hold it together, coupled to a gathering class; and with three interconnected classes?

- **Heat:** The owner: repulsion within a class with fibers as the counterforce; tension between opposite dynamics.
- **Experiments:** [C436](../../experiments/sketches/C436-tension/)
- **Given by hand:** Particle world plus fibers formed at once in a packed mixed start (density and stiffness by pair); contract, expand, coupled (and soft), chain of three classes with and without fibers; 400 cells; 2 seeds; no load.
- **Closed by OUT-301 · Outcome (tension makes lattices and webs):** Expand: an even taut lattice (spread 0.34 against 0.22), still. Coupled: orange islands in a stretched blue net (mixing 0.36). Chain without fibers: banded stripes (mixing 0.50); with fibers from the start: frozen mix (0.64).
- **CLM-311 · Claim:** A self-repelling class held by fibers becomes a tensioned, even lattice; coupled to a gathering class it holds islands in a stretched web, a structure neither makes alone. Fibers made before rearranging freeze the start.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Tension makes webs; gathering fills them.

### QST-240 · Question: If one fibered clump swells (cells pushing each other apart), does it stretch a separate clump joined to it, like a membrane?

- **Heat:** The owner: clumps side by side, not interwoven; does one class's force stretch the other?
- **Experiments:** [C437](../../experiments/sketches/C437-stretching-a-membrane/)
- **Given by hand:** Blue (self-repelling, fully fibered) and orange (pulling together, fibered) as clumps joined by fibers: side by side; core in a ring; weak ring; non-swelling comparison. 400 cells; no load.
- **Closed by OUT-302 · Outcome (yes, modestly):** Ring: orange fibers held at 1.00 of their length against 0.91 without swelling; the ring thinned, no tear. Weak ring: 0.96, ragged, no tear. Side by side: blue spread 0.26, orange squashed into a crescent cap (0.92).
- **CLM-312 · Claim:** Fibers carry force between separate tissues: a swelling clump stretches a ring round it (about 10%) and curves a neighbour into a cap; core and ring settle in balance.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One tissue's swelling is another's shape.

### QST-241 · Question: What does a stronger push do to a swelling core in a ring; and what happens with expanding, neutral and contracting clumps in a row?

- **Heat:** The owner's two questions after C437.
- **Experiments:** [C438](../../experiments/sketches/C438-stronger-push-and-three-clumps/)
- **Given by hand:** C437's ring with blue's push at 1x, 2x, 4x, 8x; three clumps (blue expanding, grey neutral, orange contracting) at 1x and 4x; 400 cells; one run each (deterministic).
- **Closed by OUT-303 · Outcome (a dial for size and tension; passive tissue bent by neighbours):** Ring: core spread 0.21, 0.23, 0.25, 0.32; ring fibers 1.00, 1.03, 1.07, 1.19 of their length; no tear; at 8x the core lattice melted and kept moving. Three clumps: the neutral band squeezed into a curved band round blue, more curved at 4x (blue spread 0.23 to 0.30).
- **CLM-313 · Claim:** Push strength sets how far a fibered core swells and how far its membrane stretches; past a point the core turns disordered, held only by the membrane. A neutral tissue between expanding and contracting ones is curved by them: shape assigned by neighbours.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Passive tissue takes the shape its neighbours give it.

### QST-242 · Question: Can a strip with a contracting layer on one face and an expanding layer on the other, fibered together, curl (even spiral)?

- **Heat:** The owner, after C438's bent neutral band.
- **Experiments:** [C439](../../experiments/sketches/C439-curling-by-layers/)
- **Given by hand:** Layered strips (contracting orange top, expanding blue bottom, optional neutral middle), engine fibers; push x1, x4, x8; longer, thinner; one 12,000-step run; one run each.
- **Closed by OUT-304 · Outcome (bends from the ends; no full curl):** Total turn 53, 73, 116 degrees (x1, x4, x8), still slowly turning; longer or thinner at x4: 54 to 56; thin x8 for 12,000 steps: 131, both ends hooked, the middle buckled into a fold. Bending gathers at the free ends; the middle stays straight.
- **CLM-314 · Claim:** Differential swelling between fibered layers bends tissue from inside, towards the contracting face, with push setting how tightly; the curl starts at free ends and the held middle buckles instead: where folds appear depends on where the tissue is free.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Curls start where the tissue is free.

### QST-243 · Question: Does a thicker expanding layer overpower a thinner contracting one and make the strip curl more and faster?

- **Heat:** The owner, after C439.
- **Experiments:** [C440](../../experiments/sketches/C440-thickness-ratio/)
- **Given by hand:** C439's two-layer strip at push x8; orange : blue rows 3:3, 2:4, 1:5, 1:3, 2:8, 4:2; one run each.
- **Closed by OUT-305 · Outcome (the opposite: the contracting layer is the backbone):** Total turn 116 (3:3), 88 (2:4), 51 (1:5), 90 (1:3), 47 (2:8), 119 (4:2), all towards orange; more blue made a swollen slab, the thin orange row stretched along it; more orange curled tighter and faster.
- **CLM-315 · Claim:** A curl needs a layer that holds its length: a thick contracting layer lets even a thin swelling layer bend the strip round it; a thick swelling layer adds bulk and stiffness, not curl.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Curl round a firm spine, not a fat cushion.

### QST-244 · Question: If the contracting layer's cells attract each other more strongly or further, does the bend run away into a curl?

- **Heat:** The owner: a convex swelling face brings the inner layer's cells closer, so a stronger pull there should amplify the curl.
- **Experiments:** [C441](../../experiments/sketches/C441-attracting-spine/)
- **Given by hand:** C440's 3:3 strip at push x8; orange own pull 0.25 or 1.0, reaching 0.07, 0.15 or 0.3; one run each.
- **Closed by OUT-306 · Outcome (runs away into beads and rosettes):** Total turn 116 (as before), 350 (x4), 346 (reach 0.15), 342 (both), 277 (reach 0.3). The orange layer beaded into knots; blue rolled round each into a rosette; the longest reach rolled the whole strip into one.
- **CLM-316 · Claim:** A strongly self-attracting layer beads along its length (like a thread breaking into drops); a fibered swelling layer rolls round each bead into a rosette. The run-away happened along the layer, not across it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pull too hard and the spine breaks into beads.

### QST-245 · Question: Can pulses orchestrate swelling: do pulsed strips ripple, and does a pulsed core in a ring beat?

- **Heat:** The owner: pulses orchestrating expansion and contraction.
- **Experiments:** [C442](../../experiments/sketches/C442-pulsed-swelling/)
- **Given by hand:** Blue's self-push in the blend section, switched per cell by pulse-set state (on, decaying over 40 steps); strip steady, pulsed every 120 or 60; core in a ring pulsed every 200; one run each.
- **Closed by OUT-307 · Outcome (the ring beats; strips ratchet):** Steady 73 degrees; pulsed 32 (every 120) and 48 (every 60), rising steadily, no ripple; ring core spread 0.176 to 0.184 every beat (about 5%), steady; no body moved its centre.
- **CLM-317 · Claim:** Pulses can switch swelling cell by cell through the engine's state and blend: a pulsed core makes a beating sac. On a strip, brief pulses ratchet a bend (fibers keep part of each swelling). With mutual forces and even drag, nothing can crawl.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A pulse makes a heartbeat.

### QST-246 · Question: With the number of fibers per cell fixed, what does letting some reach beyond the nearest cells (reach and spread) do to the material?

- **Heat:** The owner: scatter a cell's fibers over a range of distances without adding fibers.
- **Experiments:** [C443](../../experiments/sketches/C443-fiber-reach/)
- **Given by hand:** Engine fibers.layout (6 per cell, spread 0 to 5/6, reach 0.12 or 0.25); C440's curling strip at push x8 and C438's swelling core in a ring; one run each. Part 1 let cells exceed 6 fibers; Part 2 (one fix) capped them.
- **Closed by OUT-308 · Outcome (reach sets stiffness and spreads the bend):** Part 2: strip turn 115 (nearest), 97 and 112 (1 of 6), 45 and 33 (3 of 6), 26 and 18 (5 of 6); ring core spread 0.249, 0.206, 0.196, ring stretch 1.071, 1.035, 1.019, boundary mixing 0.12 to 0.18; at low spread the strip bent in a wave along its length.
- **CLM-318 · Claim:** With fiber count fixed, the share of fibers reaching beyond the nearest cells is a stiffness dial: more reach, less curl and swelling. A little reach spreads bending along the whole tissue; much reach disorders swelling layers and knits layers together.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Where the fibers go sets how stiff it is.

### QST-247 · Question: If reaching fibers favour a direction (along or across a tissue, or one axis) rather than random, what does it do to the material?

- **Heat:** The owner, after C443.
- **Experiments:** [C444](../../experiments/sketches/C444-fiber-direction/)
- **Given by hand:** Engine layout axis and window (20 degrees); C440's curling strip with far fibers random, along or across (3 of 6 to 7 cells; 1 of 6 to 3 cells); C436's swelling disc with far fibers nearest, random or horizontal; one run each.
- **Closed by OUT-309 · Outcome (direction is a grain):** Strip turn: random 53 and 82; along 17 and 72; across 92 and 125, folding into waves along the strip. Disc width over height: nearest 1.00, random 1.00, horizontal 0.64 (an upright oval).
- **CLM-319 · Claim:** Fiber direction gives a material a grain: stiff along the fibers, free across. Fibers along a layered strip lock it straight; across it they lock its thickness so a swelling face folds into waves; a swelling disc grows across its fibers into an oval.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fibers give the grain; the grain gives the shape.

### QST-248 · Question: Do the folds of an across-fibered layered strip have their own wavelength, set by thickness rather than length?

- **Heat:** C444: across-fibers made a swelling strip fold into waves.
- **Experiments:** [C445](../../experiments/sketches/C445-fold-wavelength/)
- **Given by hand:** C444's across strip (push x8) at 44, 88, 132 columns (6 rows) and 44, 88 (10 rows); one run each.
- **Closed by OUT-310 · Outcome (a wavelength, set by thickness):** 6 rows: 5, 9, 15 folds (5, 4.5, 5 per 44 columns); 10 rows: 3 and 8 (3, 4 per 44), wider and deeper (93 to 160 degrees). Regular meanders along the whole strip.
- **CLM-320 · Claim:** A layered strip with a swelling face, a firm face and fibers across its thickness folds with a fixed wavelength: longer strips make more folds of the same size; thicker strips make fewer, wider, deeper folds.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The tissue sets its own fold size.

### QST-249 · Question: What does a swelling sheet do when its fiber grain differs from region to region?

- **Heat:** C444: a swelling disc with horizontal grain grew into an oval.
- **Experiments:** [C446](../../experiments/sketches/C446-grain-by-region/)
- **Given by hand:** C436's swelling cells, far fibers along each region's grain (engine axisBy); a disc with halves of different grain; bars with a different middle third, and alternating sixths; one run each.
- **Closed by OUT-311 · Outcome (grain writes the shape):** Disc halves: horizontal-grain half 0.40 to 0.54 tall, vertical-grain half 0.20 to 0.33 wide (lopsided). Bar with a horizontal middle: middle length unchanged, height 0.13 to 0.20 (a bulge). Alternating: thick segments 0.19, waists 0.14 (segmented).
- **CLM-321 · Claim:** With uniform swelling, the grain pattern alone decides where a tissue bulges and where it lengthens: regions of different grain make lopsided growth, a bulge, or, alternating, a segmented body.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Alternate the grain, get segments.

### QST-250 · Question: What happens when fibers pull while the forces between cells push, or fibers push while the forces pull?

- **Heat:** The owner: an imbalance between fibers and forces.
- **Experiments:** [C447](../../experiments/sketches/C447-fibers-against-forces/)
- **Given by hand:** Engine fibers.restScale; one class, 400 cells, 6 fibers per cell (nearest or half reaching to 0.25); fibers at 0.7 against push 1.0, at 1.4 against pull 0.5, and each alone; one run each.
- **Closed by OUT-312 · Outcome (the imbalance makes texture):** Pulling fibers vs push: nearest an even swollen lattice (0.26 to 0.38), reaching a foam (0.28). Pushing fibers vs pull: nearest a collapsed churning clump (0.05, likely numerical), reaching about 8 knots joined by fiber bundles. Alone: pulling shrank (0.21), pushing swelled (0.36).
- **CLM-322 · Claim:** Fibers pulling or pushing against the cells' forces make texture: lattice, foam, or, with pushing reaching fibers against attraction, dense knots spaced apart and linked by fiber struts (near gathering, far spacing).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Gather near, push far: nodes and struts.

### QST-251 · Question: What do C447's imbalances between fibers and forces do when the reaching fibers have a grain?

- **Heat:** The owner: combine the imbalance with fiber direction.
- **Experiments:** [C448](../../experiments/sketches/C448-imbalance-with-grain/)
- **Given by hand:** C447's two reaching arms, reaching fibers random or horizontal (within 20 degrees); one run each.
- **Closed by OUT-313 · Outcome (grain arranges the pattern):** Pushing fibers vs attraction: random about 8 knots in a 2D network; horizontal three knots in a row joined by a fiber band (width over height 6.4). Pulling fibers vs push: random a round foam (1.05); horizontal a tall body (0.45).
- **CLM-323 · Claim:** A near-gather, far-space imbalance between attracting cells and pushing reaching fibers makes knots; their arrangement follows the grain: a 2D network with random fibers, a row of beads on a string with one grain.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One grain, a string of beads.

### QST-252 · Question: Do C448's beads on a string have their own spacing, and does fiber reach set it?

- **Heat:** C448: three knots in a row from a disc with horizontal pushing fibers against attraction.
- **Experiments:** [C449](../../experiments/sketches/C449-bead-spacing/)
- **Given by hand:** C448's settings on bars about 7 rows thick: 200, 400, 600 cells (reach 0.25), and 400 at reach 0.15; one run each.
- **Closed by OUT-314 · Outcome (no clear spacing):** Knots 1, 3, 3 of very unequal size (42 to 315 cells), uneven gaps; bars stayed lumpy ropes; reach 0.15 collapsed into one ball.
- **CLM-324 · Claim:** The knots of the pushing-fiber imbalance need a body wide across the grain to gather; a thin bar only bulges. Too little reach and attraction wins outright.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** No width, no beads.

### QST-253 · Question: On a body wide across the grain, does the pushing-fiber imbalance make a row of beads with its own size and spacing?

- **Heat:** C449: thin bars only bulged; C448's beads came from a wide disc.
- **Experiments:** [C450](../../experiments/sketches/C450-wide-band/)
- **Given by hand:** C449's settings on a 22-row band: 900 and 1,800 cells (reach 0.25), 900 at reach 0.4; one run each.
- **Closed by OUT-315 · Outcome (a string of pearls):** 900 cells: 6 large knots (100 to 184 cells); 1,800 cells: 13 (108 to 173), gaps mostly 0.21 to 0.26; reach 0.4: 6 large knots staggered in a zig-zag, uneven gaps.
- **CLM-325 · Claim:** A band wide across its grain, with attracting cells and long pushing fibers along the grain, breaks into a row of similar beads of a set size (about 140 cells here): a longer band makes more beads, not bigger ones.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Longer body, more beads.

### QST-254 · Question: What does fiber strength that depends on direction (stiffer along one axis, fibers in every direction) do?

- **Heat:** The owner: length and direction have been varied; strength by direction has not.
- **Experiments:** [C451](../../experiments/sketches/C451-strength-by-direction/)
- **Given by hand:** Engine stiffnessByAxis (60 within 30 degrees of an axis, 10 otherwise); a swelling disc, a curling strip (stiff along or across), a wide band of knots with random reaching fibers; one run each.
- **Closed by OUT-316 · Outcome (a milder grain that orders into rows):** Disc width over height 0.99 uniform, 0.74 horizontal-stiff (cells in rows). Strip turn 115 uniform, 66 along-stiff, 173 across-stiff. Band: 15 knots in a network (uniform), 17 knots in about three rows (horizontal-stiff).
- **CLM-326 · Claim:** Making fibers stiffer along one direction, with fibers in every direction, gives a grain like placing fibers one way but milder, and orders cells and knots into rows.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Stronger one way: grain and rows.

### QST-255 · Question: What happens when a property changes gradually along a tissue (push, fiber stiffness, grain, fiber length)?

- **Heat:** The owner: gradients had not been tried; everything was uniform or stepped.
- **Experiments:** [C452](../../experiments/sketches/C452-gradients/)
- **Given by hand:** C443's curling strip, 66 long; push gradient (state and blend), stiffness 10 to 60, grain along to across, fiber length 1.0 to 1.3; one run each.
- **Closed by OUT-317 · Outcome (shapes that change along their length):** Uniform: hooks at both ends (-96). Push gradient: a tapering strip hooked only at its strong end (-36), no spiral. Grain gradient: a gentle arc (-7 to -13 per stretch) turning into folds (38, -64, 70, -43). Stiffness: soft end slightly more curled (-42 against -36). Length: as uniform.
- **CLM-327 · Claim:** Gradients along a tissue make shapes that change along their length: a push gradient tapers a strip, a grain gradient turns a smooth arc into folds. A push gradient alone does not make a spiral: curl still gathers at free ends.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Change it gradually, and the shape changes along its length.

### QST-256 · Question: What happens when the field forces have a direction (a force grain), and when it differs from the fiber grain?

- **Heat:** The owner: only fibers had ever had a direction; forces were the same all round.
- **Experiments:** [C454](../../experiments/sketches/C454-force-grain/)
- **Given by hand:** C448's two imbalances (A: pulling fibers, pushing cells; B: pushing fibers, attracting cells), 400 cells, 3,000 steps, three seeds; force grain 1.6 along, 0.4 across; alone, aligned with horizontal fibers, at 45, crossed.
- **Closed by OUT-318 · Outcome (a force grain is a stretch; grains add):** A: force horizontal widened the body (w/h 1.24) with vertical rows; crossed made it tallest (0.36); aligned 0.56; 45 leaned 6 to 8 degrees. B: strong sideways pull made vertical bars (0.39); crossed made one horizontal rod (elongation 11, one piece); at 45 one rod across the force axis (137 degrees).
- **CLM-328 · Claim:** A force grain acts like a stretch along one axis: push that is strong along a direction spreads the tissue along it; pull that is strong along a direction squeezes it thin there, so the shape lies across it. Fiber grain and force grain add: reinforcing they make the longest shapes yet, opposed they partly cancel. Pulling fibers against pushing cells: fibers win; pushing fibers against attracting cells: forces win.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pull along, thin along; grains add.

### QST-257 · Question: What happens when only some cells carry fibers, the rest identical but fiber-free?

- **Heat:** The owner: every cell had fibers in the recent runs; C435 thinned connections, not cells.
- **Experiments:** [C455](../../experiments/sketches/C455-some-cells-fibered/)
- **Given by hand:** C447/C448's two tissues (A: pulling fibers, pushing cells; B: pushing fibers, attracting cells), 400 cells, 3,000 steps, three seeds; 100, 50, 25% fibered, scattered or bunched, with or without grain; fibered cells keep their count of fibers.
- **Closed by OUT-319 · Outcome (core and rind; kept and lost):** B: every knot a free core in a fibered rind (fibered cells 1.4 to 2 times further out); 7, 7, 6 knots at 100, 50, 25%; bunched: a bare free ball apart in two seeds. A: one fibered body with a quarter of the free cells trapped; the rest escape as a gas.
- **CLM-329 · Claim:** When only some cells carry pushing fibers in an attracting tissue, the tissue sorts into knots with free cores and fibered rinds, a skin without a skin rule; the knot count is set by fiber reach, not by the share fibered. In a pushing tissue with pulling fibers, the fibered cells are what stays: most free cells escape.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fibers outside, free inside.

### QST-258 · Question: What happens to the layered strips (contracting over expanding) when fibers can break?

- **Heat:** The owner: move on to fibers that break; fibers had never broken since C432.
- **Experiments:** [C456](../../experiments/sketches/C456-strips-that-tear/)
- **Given by hand:** C443's plain curling strip (6 x 44) and C445's meander (6 x 88); breaking past 120, 100, 60, 30% strain or never; no new fibers; 4,000 steps; two seeds (the plain strip deterministic).
- **Closed by OUT-320 · Outcome (the swelling layer tears and the bend goes):** Blue fibers (stretched to about double) break first, in a burst in the first 250 steps, then breaking stops. Plain: turn -115 (never), -44 (120%, blue left as a torn lace), -53 (100%), -48 (60%), -15 (30%), blue cells loose. Meander: 9 folds kept down to 100%; shallower at 60%; none at 30% when across fibers break.
- **CLM-330 · Claim:** In a strip held between push and pull, the swelling layer's fibers carry the strain; when they can break they tear in an early burst, the swelling cells come loose and the strip loses its bend. Breaking acts as a strain limit; folds held by fibers across the strip survive until those break.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The push tears loose; the pull remains.

### QST-259 · Question: What if fibers weaken with stretch (like a muscle whose small strands break one by one) instead of snapping?

- **Heat:** The owner: a soft model of breaking, stretch only, strength falling past a soft threshold.
- **Experiments:** [C457](../../experiments/sketches/C457-fibers-that-weaken/)
- **Given by hand:** C456's strips; strength = share of strands intact given the worst stretch so far (logistic, half at 120, 100, 60, 30%, width 0.2 x that); squashing ignored; no recovery; 4,000 steps.
- **Closed by OUT-321 · Outcome (soft failure runs away to a switch):** Blue-blue strength 0.00 to 0.22; final strengths mostly near full or none (6 to 20% in between). Plain turn -56, -44, -34, -22 (C456: -44, -53, -48, -15). Meander folds 9-10, 8, 4-5, 0-2 (C456: 9, 9, 7-9, 0-3). Blue cells still scatter.
- **CLM-331 · Claim:** Fibers that weaken with stretch behave almost like fibers that break: weaker means more stretch means weaker, so loaded fibers run to near zero and strengths split into whole and gone. Softening the failure curve alone does not make a soft material; it also takes strength from moderately loaded fibers.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Soft failure, hard outcome.

### QST-260 · Question: What if the contracting top layer is sparse (fewer cells, wider spacing) over a dense expanding bottom?

- **Heat:** The owner: combine density with contraction and expansion in the strip.
- **Experiments:** [C458](../../experiments/sketches/C458-density-strip/)
- **Given by hand:** The plain layered strip, top spaced 1.5x or 2x (29 or 22 per row against 44); top fibers hold the spacing or are set to the normal spacing; orange attraction reaching 0.1 in all arms; 12,000 steps (Part 2).
- **Closed by OUT-322 · Outcome (a sparse contracting layer is a weak one):** Turn: equal -392 (ends rolled into scrolls round orange knots); hold 1.5x -259, 2x -174 (orange layer stretched to 1.07 and 1.24x); pull 1.5x -395, 2x -320 with a middle buckle.
- **CLM-332 · Claim:** Spacing out the contracting layer weakens it: fewer cells pull less, the expanding layer stretches it and the strip curls less. Pre-stretched fibers only restore equal-density curl. Strong curl comes from the contracting layer gathering into knots at the free ends, round which the ends roll like scrolls.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Room to contract is not pull to contract.

### QST-261 · Question: What if the contracting top is dense and the expanding bottom sparse (the reverse of C458)?

- **Heat:** The owner: try the reverse of C458.
- **Experiments:** [C459](../../experiments/sketches/C459-dense-top-sparse-bottom/)
- **Given by hand:** C458's strip (orange attraction reaching 0.1), bottom spaced 1.5x or 2x (29 or 22 per row against 44), fibers holding the spacing; 12,000 steps; deterministic.
- **Closed by OUT-323 · Outcome (tighter scrolls, then an even arc):** Equal -391 (scrolls round orange knots). 1.5x: -409, tighter scrolls, orange shortened 1.48 to 0.67. 2x: -137, a smooth even arc (-12 to -19 degrees per eleventh), orange an intact band, no knots.
- **CLM-333 · Claim:** The contracting layer knots only when the expanding layer stretches it thin; under a weak (2x sparse) expanding layer it stays an intact band and bends the strip into an even arc, the first even curvature in the strip work. A moderately sparse expanding layer (1.5x) gives the tightest scrolls. The two layers' densities do not play symmetric roles.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A weak push gives an even bend.

### QST-262 · Question: Can C459's even arc bend further if the contracting top's fibers want to be shorter?

- **Heat:** C459: an even arc to -137; the owner asked what stops it bending more.
- **Experiments:** [C460](../../experiments/sketches/C460-tighter-arc/)
- **Given by hand:** C459's 2x strip; orange fibers' set point 90, 80, 70, 60% of formation length (100% reference); 12,000 steps; deterministic.
- **Closed by OUT-324 · Outcome (the arc tips into one knot):** Every shortened arm is an even arc for about 1,000 steps (-57 to -80 against -54), then a knot starts at a free end and reels in the orange band until it is one ball wrapped by blue (orange length 0.26 of 1.48). Sooner at shorter set points.
- **CLM-334 · Claim:** An even arc made by an intact contracting band is near a tipping point: a little more pull (fibers wanting 90% of their length) makes the band knot instead of shortening evenly. The knot starts at a free end and travels, reeling in the band; while it travels the strip is a curl tightening towards one end.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pull harder, and the band winds up from its end.

### QST-263 · Question: Can a thin patterned top layer (dots) let the strip bend but stop it winding into a ball?

- **Heat:** C460: a little more pull tips the even arc into a ball; the owner proposed a dotted cap (a solid one would be rigid).
- **Experiments:** [C461](../../experiments/sketches/C461-dotted-top/)
- **Given by hand:** C460's 80% strip; a one-row cap of neutral cells fibered to their neighbours: none, solid, dots of 2 every 4, 6, 10 columns; 12,000 steps; deterministic.
- **Closed by OUT-325 · Outcome (solid holds; dots only slow):** Solid cap: an even arc (-123, -12 to -16 per eleventh), orange length 1.25. Dots: knots still start at the ends and carry the dots in; two balls (every 4, 6) or one (every 10); winding slowed (step 5,000: -143, -174, -186 against -265).
- **CLM-335 · Claim:** A cap holds a contracting band from knotting only if it is continuous (fibers along its length). Separate stiff dots ride on the band and are carried into the knots; to act as stops, dots would need to push on each other when they meet or be linked.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Dots ride along; only a continuous cap holds.

### QST-264 · Question: Can motifs of strong local and weaker, longer-range forces (no fibers) give a material structure, flexible but structured?

- **Heat:** The owner: fibers are too rigid; the particle world was flexible; patterns of local and global forces had never been tried.
- **Experiments:** [C462](../../experiments/sketches/C462-force-motifs/)
- **Given by hand:** 16 motifs (two-reach pair terms carried by node cells), 300 cells, strengths scaled 0.25; Part 1 from a packed lattice with nodes on a sub-lattice; Part 2 from a random half-density start; stretch test; two seeds.
- **Closed by OUT-326 · Outcome (textures, not elasticity):** Near pull, far push: lace (0.15), threads (0.25), a coiled band from a lattice. Near and far pull: one body. Node pulls (a quarter of cells): chains and rings. Sorted kinds: cores. Many long pulls: a collapse. No motif sprang back (kept 0.61 to 1.1); none flowed once settled; from a lattice most motifs stayed a crystal.
- **CLM-336 · Claim:** Force motifs give textures (lace, threads, coiled bands, chains, cores) but not elasticity: every motif ends a jammed, plastic solid, because forces don't remember partners. Springback needs a memory of partners, which is what fibers add; flexible and elastic may need both together.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Forces give texture; memory gives spring.

### QST-265 · Question: If each cell holds a charge that drains through its neighbours and fires at a threshold, does the shape make its own pacemakers, and does firing that acts on the body close a loop?

- **Heat:** The owner: structure gave rise to pulses and pulses to structure was never closed; cells holding a value like a voltage.
- **Experiments:** [C463](../../experiments/sketches/C463-charge-that-fires/)
- **Given by hand:** Charge gains 0.01 per step, drains 0.002 x charge per touching cell, fires at 1 (rest 40, kick 0.3); firing adds an equal-and-opposite pull or push (0.05, then 0.2) for 15 steps; disc of 300, strip of 6 x 44; 8,000 steps; two seeds.
- **Closed by OUT-327 · Outcome (self-made pacemakers; pull kneads, push explodes):** No effect: 3 or 4 rim cells with 3 neighbours become pacemakers, waves every 200 steps. Pull 0.2: pacemaking moves (87 to 110 cells over the run), contacts 78 to 93% replaced; the strip splits into 4 balls. Push 0.2: break-up into single cells, nearly all their own pacemakers. At 0.05 little change.
- **CLM-337 · Claim:** A charge that drains through each touching cell turns the cells with fewest neighbours into pacemakers: the shape sets the rhythm's sources, and the fastest silence the rest. Firing that pulls is a negative loop (pacemaking moves, the body churns, a strip splits into balls); firing that pushes is a positive loop (the body disperses). Neither holds a shape.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The shape picks the pacemakers.

### QST-266 · Question: What if the genome's pair forces between classes are multiplied by the cells' charge (voltage)?

- **Heat:** The owner, building on C463: high voltage, full strength; no voltage, no force.
- **Experiments:** [C464](../../experiments/sketches/C464-charged-forces/)
- **Given by hand:** Two classes, own 0.25, cross 0.05 (differential adhesion), disc of 300 mixed; forces x the pair's mean charge (engine stateScaled); C463's charge; constant, charged, A charging twice as fast, steady (no firing); 8,000 steps; two seeds.
- **Closed by OUT-328 · Outcome (a weaker gene on average):** Sorted 0.79 (constant), 0.72 (charged), 0.68 (A faster), 0.78 (steady); body 7% looser when charged; size swing per wave 0.5%; A leads every wave but both classes fire together; no core or shell.
- **CLM-338 · Claim:** Multiplying the genome's forces by a firing charge acts mostly like turning the genes down by the charge's average: slower sorting, a looser body, little breathing. Waves synchronise all classes, so a faster-charging class only decides who leads. Charge needs to differ across the body for long enough to shape it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A pulsing grip is a weaker grip.

### QST-267 · Question: If a firing cell kicks only its own class, do the classes keep their own rhythms, and does that shape the body?

- **Heat:** C464: shared waves synchronised the classes, so charged forces were just a weaker gene.
- **Experiments:** [C465](../../experiments/sketches/C465-own-rhythms/)
- **Given by hand:** C464's two classes with forces x mean charge; kicks to every class, only own class, or own class with A charging twice as fast; disc of 300; 8,000 steps; two seeds.
- **Closed by OUT-329 · Outcome (own rhythms, same body):** Charge correlation between classes 1.0 (shared), 0.12 and 0.34 (own), 0.15 and 0.06 (own, A faster); local pacemakers about 20 to 25 per class per 500 steps; A fires 2.4 to 2.8 times as often when faster. Sorted 0.71 to 0.75 in all; A over B distance 1.00 to 1.03.
- **CLM-339 · Claim:** Kicks within a class give each class its own rhythm (out of step, patchy waves), but a grip that pulses every hundred or so steps averages out in a packed body: sorting and arrangement don't change. Shaping by charge needs slower beats, a looser body, or larger forces.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Own clocks, same body.

### QST-268 · Question: Can pulses change cells' types, the new types change the pulses and the form, and the loop unfold from one class?

- **Heat:** The owner: global structure from pulses, cells receptive to pulses change type, dynamics change because form changes.
- **Experiments:** [C466](../../experiments/sketches/C466-pulses-change-type/)
- **Given by hand:** One class; C463's charge; a slow tally of firing neighbours (about 3,000 steps) turns cells type 1 above 26 per 1,000 steps, back below 22; type 1 relays weakly (kick 0.1), sticks more (0.4), or both; disc 300, strip 6 x 44; 12,000 steps; two seeds.
- **Closed by OUT-330 · Outcome (a ring nobody laid down):** Inside turns type 1 between steps 4,000 and 5,000 in every arm. Relay only (disc): the centre is cut off and turns back, leaving a ring of 73 then 96 type-1 cells inside the rim. Forces only: runaway to 273 of 300, disc halves (over-packed). Both: ring of 94 to 117, small changes continue. Strips: no ring.
- **CLM-340 · Claim:** A type that blocks waves, chosen by a slow memory of the waves, makes a ring: it cuts off what lies behind it, which reverts. Feedback through the waves is negative and patterns; feedback through stickiness is positive and runs away. A body too thin to cut off makes no ring.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Insulation draws a ring.

### QST-269 · Question: In bigger bodies, do pulses that change type make several rings, or one?

- **Heat:** C466's ring in a disc of 300 and no ring in a strip 6 wide; its prediction was concentric rings in a bigger disc.
- **Experiments:** [C467](../../experiments/sketches/C467-bigger-bodies/)
- **Given by hand:** C466's rule and genes, unchanged; a disc of 700 and a strip 12 x 50; relay only and both; 12,000 steps; six seeds.
- **Closed by OUT-331 · Outcome (one layer; stickiness seals it):** Strip: a frame of type 1 one row in from the outline, 12 of 12. Disc with both: a single ring, 6 of 6. Disc with relay only: ring in 2 seeds, whole disc green in 2 (centre refilled), mixed in 2. No concentric rings; cells firing on their own stay on the rim.
- **CLM-341 · Claim:** With waves coming only from the outline, a blocking type makes one layer that follows the outline (a ring, a frame). The layer holds only if it is whole: alone it sometimes leaks and the centre refills; with stickiness it holds every time. Two feedbacks together are more robust than either.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One source, one layer.

### QST-270 · Question: If cells divide where the activity is, do form and rhythm reshape each other as the body grows?

- **Heat:** The owner, stepping back from target-chasing: growth (B-128). C411: growth with room is round; branching needs tips that get more of what drives growth.
- **Experiments:** [C468](../../experiments/sketches/C468-growth-at-the-heartbeat/)
- **Given by hand:** One class; C463's charge; every firing on its own makes one division, at the pacemaker, where the last wave ended, or at random; room rule; 40 to 400 cells; three seeds.
- **Closed by OUT-332 · Outcome (the heartbeat grows a finger):** Pacemaker: a long meandering finger in every seed, its tip renewing itself (86 to 89% of divisions from the 5 newest cells); new fingers start when the heartbeat jumps to another thin spot. Wave-end and random: compact round bodies.
- **CLM-342 · Claim:** Growth where a shape-made heartbeat starts amplifies bumps: a tip has the fewest neighbours, so it beats first, grows, and makes a new tip. Branches come from the heartbeat changing place. Growth away from the heartbeat has no fixed place and stays round.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Where it beats, it grows.

### QST-271 · Question: Can activity carve a body: cells letting go where waves meet, or where the heartbeat is?

- **Heat:** The owner's second backlog direction (B-129): letting go, forms made by taking away.
- **Experiments:** [C469](../../experiments/sketches/C469-letting-go/)
- **Given by hand:** One sticky class with C463's charge; a cell that lets go attracts nothing and leaves the charge network; at collisions (driven from opposite sides 3 times), at the heartbeat (3 firings on its own), random (matched count), none; strip 6 x 60 and disc 300; three seeds. Part 1's collision test caught every wavefront; Part 2 tests at firing.
- **Closed by OUT-333 · Outcome (a seam behind the heartbeat):** Disc: collisions lie on a straight seam from the centre to the rim opposite the heartbeat (49 to 82% of events on one line); letting go there opens a short slit, then stops. Strip: cut in two in 1 of 3 seeds. Heartbeat: a quarter of the disc eaten away from one side. Random: scattered gaps.
- **CLM-343 · Claim:** A body's rhythm marks where it would split (a seam where its wave meets itself). Cutting there removes the meeting, so carving stops by itself. Removing the heartbeat erodes the body from the side it beats on, the reverse of growth at the heartbeat.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The cut removes its own cause.

### QST-272 · Question: If a body grows at its heartbeat and loses cells where its wave ends, does it travel?

- **Heat:** C468 built at the heartbeat, C469 found the wave's far side; chosen by me when the owner asked what I'd most like to do next.
- **Experiments:** [C470](../../experiments/sketches/C470-a-body-that-travels/)
- **Given by hand:** One class, C463's charge, disc of 150; each firing on its own: one birth (at the heartbeat or random) and one removal (where the wave ends or random); 60,000 steps; three seeds.
- **Closed by OUT-334 · Outcome (not as a whole: it scatters):** Growth at the heartbeat outruns removal: the body stretches into a finger, breaks, and every thin piece gets its own heartbeat; it ends as 40 to 58 pieces of 5 to 9 cells, each adding at its head and losing at its tail, scattering from 0.14 to 1 to 1.9. Random growth: round and still whatever the removal.
- **CLM-344 · Claim:** Where growth happens decides the form; where removal happens is secondary. A self-renewing heartbeat at a thin tip outruns removal elsewhere, and breaking multiplies heartbeats, so the body turns into a swarm of small travellers rather than travelling as one.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** It travels only when it's small.

### QST-273 · Question: When two bodies with their own rhythms meet, do they take over, fall into step, hold on, or stay apart?

- **Heat:** The owner's fourth backlog direction (B-131): two bodies meeting, and recognition by rhythm.
- **Experiments:** [C471](../../experiments/sketches/C471-two-bodies-meeting/)
- **Given by hand:** Two bodies of 150, own pace each (B the same, 5% or 30% faster); waves across the face weak (0.1) or strong (0.3); holding on in proportion to being in step; Part 2 blocks face to face (Part 1 discs touched at a point); three seeds.
- **Closed by OUT-335 · Outcome (the beat is the label):** Same beat: in step, held, face zipped. 5% or 30% faster with weak waves across: not in step, not held. Strong waves across: the faster body silences the slower one's heartbeats for the whole run; one rhythm, held. No merging beyond the face (jammed blocks).
- **CLM-345 · Claim:** If holding on depends on being in step, a body's beat works as its identity: same beat joins, a different beat stays apart. How strongly waves cross decides between keeping both rhythms (apart) and the faster taking over (joined).
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The beat is the label.

### QST-274 · Question: Does growth at the heartbeat plus a cut where waves meet make a body bud?

- **Heat:** C468's fingers and C469's seam pointed at each other; the owner agreed to try budding after stepping back for novelty.
- **Experiments:** [C472](../../experiments/sketches/C472-budding/)
- **Given by hand:** C468's growth plus C469 Part 2's cut (a cell driven from opposite sides 3 times is removed); 60 to 500 cells; 60,000 steps; three seeds. Part 1 kick 0.3; Part 2 kick 0.15 (from a pilot).
- **Closed by OUT-336 · Outcome (no budding; a finger-to-lobes dial):** Strong waves: one heartbeat at the tip, nothing meets, one long finger. Weaker waves: several heartbeats grow a three- or four-lobed body, meetings are scattered, cuts make holes. One piece in every arm and seed; random cuts also leave it whole.
- **CLM-346 · Claim:** Budding needs a meeting line across a thin part: strong waves give one heartbeat and no meeting; weak waves give many heartbeats and scattered meetings. How strongly waves carry sets how many heartbeats a growing body keeps, and so whether it grows a finger or lobes.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** No line, no bud.

### QST-275 · Question: How does the form of a body grown at its heartbeat change with how strongly cells pass the beat on?

- **Heat:** C472 found by accident a finger at kick 0.3 and lobes at 0.15; a cheap map before letting the body set the kick itself (C474).
- **Experiments:** [C473](../../experiments/sketches/C473-finger-to-lobes/)
- **Given by hand:** C472's sim, grow-only; kicks 0.12 to 0.3 (seven values); 60 to 400 cells; two seeds.
- **Closed by OUT-337 · Outcome (one number, a body plan):** Weak to strong: a star with 4 or 5 broad lobes, a cross, thick branching arms, two opposite arms (0.2, both seeds), one arm, one long thin finger. Arms fewer and thinner, growth slower (4,500 to 42,000 steps to 400 cells), spread 0.24 to 1.35. Gradual, overlapping between seeds.
- **CLM-347 · Claim:** How far a heartbeat's beat reaches before another takes hold sets the number of arms, their thickness and the growth rate together: a body grown at its heartbeats is a set of growing points sharing the beat.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The reach of the beat is the body plan.

### QST-276 · Question: If each cell sets how strongly it passes the beat on from its own state, does the body make forms no fixed setting makes?

- **Heat:** C473 mapped a fixed kick against form; the owner agreed to let the body set the dial itself (a new loop: beat shapes body, body shapes how the beat travels).
- **Experiments:** [C474](../../experiments/sketches/C474-the-body-sets-its-beat/)
- **Given by hand:** C473's growth at the heartbeat, 60 to 500 cells; each firing cell's kick 0.15 to 0.3 from its age (weakening or strengthening over 10,000 steps) or its tally of firing neighbours (strengthening or tiring); fixed 0.2 as reference; two seeds.
- **Closed by OUT-338 · Outcome (conduction as a body plan):** Old cells pass weakly, or busy cells tire: a dense hub with thin tendrils (weak cells inside). Old cells pass strongly: a rosette (strong core, weak lobed rim), reaching 500 cells in 10,000 steps. Busy cells pass strongly: thick limbs with knobbed ends. Fixed 0.2: two or three arms.
- **CLM-348 · Claim:** The arrangement of strong and weak conduction across a body grown at its heartbeats sets its plan: weak inside and strong outside gives a hub with tendrils; strong core and weak front gives a rosette; paths that wear in give limbs. Different cell rules reaching the same arrangement give the same form.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Where the beat carries, it grows thin.

### QST-277 · Question: Can a stem grown at its heartbeat, with cells that pass the beat on more weakly as they age, make nodes at regular intervals?

- **Heat:** The owner's global aim: organic, modular structure. The beat's reach (C473) as an intrinsic spacing; cell ageing as the clock; growth at the heartbeat as the front.
- **Experiments:** [C475](../../experiments/sketches/C475-stem-and-nodes/)
- **Given by hand:** C474's growth at the heartbeat; kick 0.3 falling to 0.15 over 5,000, 10,000 or 20,000 steps; 60 to 700 cells; two seeds. Part 2 adds setting (a fully aged cell can't divide).
- **Closed by OUT-339 · Outcome (a hub, not a stem with nodes):** Both parts: a weak hub with 3 to 5 tendrils at every ageing time; no regularly spaced nodes along tendrils (spacing variation 0.6 to 0.8); setting doesn't change it, because the hub forms while young. Never-weakening cells: long fingers.
- **CLM-349 · Claim:** A new heartbeat needs a broad, weakly carrying region; a thin stem carries its tip's beat whatever its age. The beat's reach spaces growing points round a hub, not along a stem: nodes along a stem would need a stem broad enough for a second heartbeat to take hold.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A thin stem has no room for a second beat.

### QST-278 · Question: Can rhythm divide a broad tissue into stable units, each a heartbeat and its patch?

- **Heat:** The owner's global aim (modular structure) and a shift: rhythm as what carves a tissue into parts, not what drives growth.
- **Experiments:** [C476](../../experiments/sketches/C476-domains-of-rhythm/)
- **Given by hand:** A disc of 600, one class, no growth; C463's charge with a 2% per-cell gain spread; each firing traced to its heartbeat; Part 1 drain through touching cells; Part 2 a flat leak (every cell can beat), kicks 0.06 to 0.2, spreads 0.5% to 8%; two seeds.
- **Closed by OUT-340 · Outcome (a stable tiling, if no place has an edge):** Part 1: rim heartbeats only; wedges that merge (strong kicks) or churn (weak). Part 2: 12 to 23 fairly even domains (size variation 0.35 to 0.5) with heartbeats throughout, unchanged after step 2,000; the kick has no effect; more alike cells give more, smaller domains (1%: 21 to 23; 4%: 6 to 9; 8%: 1 or 2).
- **CLM-350 · Claim:** A tissue can tile itself into stable units by rhythm (a heartbeat and the patch its waves reach first, borders where waves meet), but only if no place has a built-in advantage; then how alike the cells are sets the unit size.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fair chances make many units.

### QST-279 · Question: Can the units of a rhythm-tiled tissue get physically different borders, so the units show in the body?

- **Heat:** C476's stable tiling existed only in timing; agreed test with the owner: a visible honeycomb, quickly, or call it diminishing returns.
- **Experiments:** [C477](../../experiments/sketches/C477-outlined-units/)
- **Given by hand:** C476 Part 2's tissue (600 cells, every cell can beat); a cell regularly among the last its wave reaches (85% of touching cells already fired) becomes a border type; border cells mark only, stick weakly, let go, or pull together; spreads 1% and 2%; two seeds. Part 1's opposite-sides signal found only points.
- **Closed by OUT-341 · Outcome (a broken honeycomb):** 105 to 195 border cells, 85% to 95% on unit seams, outlining the units in a visible honeycomb, but covering about a third of each seam. Unit cells stay one piece in every run; loosening, letting go or tightening border cells doesn't separate units or visibly change the form.
- **CLM-351 · Claim:** Where a wave ends is a local marker of a unit's border, and laying a second type there outlines rhythm units in a honeycomb. Marked only where waves meet in step, the outline is broken, and broken outlines don't turn units into separate pieces; closing them needs a second process along the line.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** An outline with gaps holds nothing apart.

### QST-280 · Question: Can C477's broken outlines close themselves, so letting them go parts the tissue into unit-sized pieces?

- **Heat:** The cheap next step agreed with the owner after C477; diminishing returns if it fails.
- **Experiments:** [C478](../../experiments/sketches/C478-closing-the-outline/)
- **Given by hand:** C477 Part 2 plus recruitment (a unit cell between two border cells over 120 degrees apart becomes one, for good, every 50 steps); mark, and let go from step 8,000; spreads 1% and 2%; two seeds.
- **Closed by OUT-342 · Outcome (floods, does not close):** Border cells spread from the outlines across the inside (359 to 527 of 600); only small units near the rim keep their cells. Letting go leaves 3 to 5 remnant groups (10 to 39 cells) among loose cells, not a tissue parted into units.
- **CLM-352 · Claim:** In a packed sheet a local fill-the-gap rule spreads as a front: it can't tell a gap in a line from a patch's edge. Rhythm tiles and outlines a tissue, but local rules didn't turn the outlines into separate modules: diminishing returns for this route.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Filling gaps floods.

### QST-281 · Question: On the body plan's module tissue, does each module keep its own beat if the tissue between modules carries the beat poorly?

- **Heat:** The owner: put the body plan (regular, resilient) in charge of the layout and run the heartbeat (lively, novel) inside it.
- **Experiments:** [C479](../../experiments/sketches/C479-modules-keep-their-beat/)
- **Given by hand:** C375's settled 800-cell tissue held still (13 and 9 modules); C476's flat-leak charge; rim conduction 1 to 0. Part 1: the rim's charge scaled too; Part 2: the rim keeps its charge.
- **Closed by OUT-343 · Outcome (only when the rim is silent):** Full conduction: one beat, all periods equal. Silent rim: each module keeps its own beat and phase (own-beat share 0.8 to 0.95), but the modules are cut apart. A rim that beats locks everything at conduction down to 0.25, and drives the modules.
- **CLM-353 · Claim:** Same-pace oscillators lock even with weak coupling. A layout alone doesn't give units their own beat; it needs pace differences (units that set their own pace) and in-between tissue that passes beats on without making its own.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A layout can't keep beats apart if everything beats alike.

### QST-282 · Question: If cores pace their modules and the rim only passes beats on, do the body plan's modules keep their own rhythm while still feeling each other?

- **Heat:** C479: modules kept their own beat only when the rim was silent; a beating rim locked everything.
- **Experiments:** [C480](../../experiments/sketches/C480-cores-set-the-pace/)
- **Given by hand:** C375's 800-cell tissue held still; core gain 0.0145 ± 5%, middle 0.013 ± 2%, rim 0.011 ± 2% (below its leak: fires only when kicked); rim conduction 1, 0.6, 0.4, 0.25; two seeds.
- **Closed by OUT-344 · Outcome (yes, over a range):** At full conduction the fastest core runs the body (25 of 27 and 14 of 17 neighbour pairs locked). Lowering conduction raises own-beat share step by step (to 0.76 and 0.87 at 0.25) and unlocks neighbours (4 of 27, 1 of 17), while the rim still fires and waves still cross. Modules without rim between them are driven by a neighbour.
- **CLM-354 · Claim:** Units keep their own rhythm and still feel each other when each has its own pacemaker and the tissue between them relays rather than beats. The body plan then decides both where the units are and which are independent.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Pacemakers in the units, relays between them.

### QST-283 · Question: If each module's own beat drives growth (one cell where its wave ends), does the body grow one outgrowth per module instead of one finger?

- **Heat:** C480 gave the body plan's modules their own rhythm; the owner's aim is regular, modular structure with some irregularity.
- **Experiments:** [C481](../../experiments/sketches/C481-growth-per-module/)
- **Given by hand:** C375's 400-cell tissue in the expression engine, free to move, growing to 800 by parking; C480's charge per role; rim conduction 1, 0.4, 0.25 and random place; two seeds. Part 2 pulls loose cells in while settling (Part 1 came apart).
- **Closed by OUT-345 · Outcome (one outgrowth per pacemaker):** c = 1: one module paces the body and grows one long finger (elongation 2.5, 2.8). c = 0.4 and 0.25: two modules keep their own pace in each seed, and the body grows two outgrowths (a finger and a lobe, two arms). Random place stays round (1.1). Only 2 of 7 or 8 modules stayed independent.
- **CLM-355 · Claim:** The number of growing points follows the number of independent pacemakers, and the body plan only offers candidates: which modules win their own beat decides. A row of outgrowths needs more units that stay independent.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One outgrowth per pacemaker.

### QST-284 · Question: On a bigger module tissue, and with forces holding modules together, does growth per module give a row of outgrowths?

- **Heat:** C481: one outgrowth per independent pacemaker, but only 2 of 7 or 8 modules stayed independent.
- **Experiments:** [C482](../../experiments/sketches/C482-a-row-of-outgrowths/)
- **Given by hand:** C481's growth on C375's 800-cell tissue to 1,400 cells; rim 0.25 with and without C374's role forces (scale 0.05); one beat and random place with the forces (seed 1).
- **Closed by OUT-346 · Outcome (partly):** Without forces: 3 to 4 modules pace; seed 2 grows three lobes spaced around the body, fed by four modules about equally. With forces: the body is squeezed as it grows (contact neighbours 20 to 37 against 6) and grows knobs of core cells, but so does the random control.
- **CLM-356 · Claim:** More independent pacemakers give more growing points, as lobes where a wave ends along a stretch of surface. Forces that hold units together must be shared out as a body grows, or they squeeze it and make their own structure.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** More pacemakers, more lobes; fixed forces squeeze a growing body.

### QST-285 · Question: If the heartbeat has its own reach (firing pacemakers hold off would-be pacemakers within a distance), do units, rhythms and form come from one dynamic in one growing body?

- **Heat:** C479 to C482 grafted the beat onto a loaded body plan and most trouble came from the joins; the owner agreed to step sideways.
- **Experiments:** [C483](../../experiments/sketches/C483-pacemakers-keep-their-distance/)
- **Given by hand:** One growing body, 40 to 600 cells, one kind; gain = base + drive; drive held off within R = 0.3 by own firings; waves fade after H = 8 relays; growth at each region's last wave end. Arms full, no fade, no hold-off, random place; two seeds; 150,000 steps.
- **Closed by OUT-347 · Outcome (yes):** Pacemakers rise from 1 to 6 or 7 as the body grows, spaced about R apart (0.30, 0.24; 0.31 without fading), cells per pacemaker within roughly 50 to 130 throughout; territories tile the body. Fading waves: several arms; no fading: a long strand divided into territories in a row (elongation 3.8, 3.1). No hold-off: 20 to 30 crowded pacemakers. Random place: round.
- **CLM-357 · Claim:** Give the beat a reach and it makes its own units: pacemakers that hold each other off space themselves, and a growing body adds units of the same size. The units come from the hold-off; the form comes from where growth goes and how far waves travel.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** A heartbeat with a reach makes its own units.

### QST-286 · Question: If pacemakers differ in pace (inherited by lineage), do fast units swallow slow ones, and do fading waves protect them?

- **Heat:** C483's units coexisted partly because all paces were equal; backlog B-132.
- **Experiments:** [C484](../../experiments/sketches/C484-uneven-paces/)
- **Given by hand:** C483's growing body; pace factor per cell, founders 1 ± 0.2, inherited ±1%; arms even, uneven with no fade, H 8, H 4; two seeds.
- **Closed by OUT-348 · Outcome (units yes, slow units no):** No fade: one territory owns the body in both seeds. H 8: 7 and 8 territories, all fast (mean pace 1.09 to 1.20), 94 to 95% of the body from the fastest third of founders. H 4: growth stops at 81 to 97 cells. Even: C483's 7 territories again.
- **CLM-358 · Claim:** Fading waves keep a body divided into units when paces differ, but fast units grow faster and pass on their pace, so the body becomes the fast lineages: rhythm competition becomes lineage selection through growth.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Fading keeps the units; growth selects the fast.

### QST-287 · Question: If cells inherit an axis and waves fade only across it, does one body grow a strand of segments with a limb per segment?

- **Heat:** C483: fading waves gave arms, unfading waves a segmented strand; backlog B-133.
- **Experiments:** [C485](../../experiments/sketches/C485-segments-with-limbs/)
- **Given by hand:** C483's growing body, paces even; an axis per cell (founders along x, inherited ±0.05 rad); a wave budget costing cos²φ/H_along + sin²φ/H_across per kick; arms polar (∞, 8), polar16 (16, 8), even8, nofade; two seeds.
- **Closed by OUT-349 · Outcome (segments, no limbs):** Part 1: polar gives a strand along the axis (1.84 × 0.82, 1.63 × 0.92) with three territories in a row in both seeds; nofade's strand points in a chance direction; no limbs, growth goes to the tips. Part 2 (growth at a random local wave end): every arm grows a broad lobed body, the strand and segments gone, still no limbs; one run stalled.
- **CLM-359 · Claim:** Fading across an inherited axis sets the direction of a segmented strand, but only while growth goes to the tips. Spreading growth over every local wave end gives lobes everywhere. Form follows where growth concentrates; limbs need a few persistent growing places.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Form follows where growth concentrates.

### QST-288 · Question: If each heartbeat territory reads its beat's delay as position (core near the pacemaker, middle, rim) and kinds set stickiness, does a growing body add layered modules?

- **Heat:** The owner asked to combine checkpoint 19 (body plans, modules) with checkpoint 20 (a heartbeat with a reach makes units).
- **Experiments:** [C486](../../experiments/sketches/C486-territories-become-body-plans/)
- **Given by hand:** C483's growing body (R 0.3, H 8, even paces); kind from the average relay number (core < 1.5 < middle < 4.5 < rim); short-range stickiness by kind; arms labels, layers, strong; two seeds.
- **Closed by OUT-350 · Outcome (yes):** Every territory becomes a layered unit; 6 to 8 units of 75 to 100 cells by 600 cells, joined by a branching rim network. Stickiness tightens cores (compactness 0.37 to 0.45 labels, 0.71 to 0.81 layers, 0.94 to 0.97 strong) without merging units (contacts 5.7 to 7.7). Layering is largely drawn by the delay.
- **CLM-360 · Claim:** A beat's delay is a positional signal centred on each pacemaker: reading it gives every unit its own body plan, so a growing body adds layered modules from one mechanism. Short-range stickiness sharpens the layers without squeezing.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** The beat's delay is each unit's map.

### QST-289 · Question: If the kinds a territory reads from its beat also set the beat (cores faster, rim relaying), do plan and rhythm shape each other?

- **Heat:** C486: territories read the beat as a plan, but the plan never acted back.
- **Experiments:** [C487](../../experiments/sketches/C487-plan-and-beat-shape-each-other/)
- **Given by hand:** C486's strong arm; pace by kind (core 1.1; rim 0 in Part 1, 1 in Part 2), rim conduction 1 or 0.5; arms plan only, pace, pace + weak rim; two seeds.
- **Closed by OUT-351 · Outcome (froze, then mild):** Part 1: rim that can't pace freezes the plan (one unit; growth stalls at 162 to 374 cells). Part 2: faster cores change little (6 or 7 units); a weak rim gives bigger, rounder, fuller units (cores 96 and 121 cells against 67 and 86) around a rim-filled centre, contacts 9 to 12.
- **CLM-361 · Claim:** In a growing body, the kind new tissue is born as must be able to start beats, or no new units form. Once that holds, kinds acting on the beat reshape units mildly: weak relaying between units makes them fuller and rounder.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** New tissue must be able to beat.

### QST-290 · Question: If the same rule runs twice at two scales (a fast beat for units, a slow beat with three times the reach for groups), does a growing body get units of units?

- **Heat:** The owner chose levels as the first way toward more complex emergent structure.
- **Experiments:** [C488](../../experiments/sketches/C488-units-of-units/)
- **Given by hand:** C486's strong arm at a smaller scale (R 0.18, H 6), 1,000 cells; a slow channel with times ×3 and reaches ×3 (R 0.54, H 18); kind + role from the two delays; arms one level, two levels, two with outer rim weak; two seeds.
- **Closed by OUT-352 · Outcome (yes, two levels):** About 20 units of about 50 cells in every arm; the slow beat groups them into 2 or 3 groups of 6 to 14 units; 75% to 85% of units nested in one group; each group has 5 to 7 inner and 13 to 16 outer units. Weak outer rim loosened most of the body rather than creasing group edges. Bodies stay round.
- **CLM-362 · Claim:** The hold-off rule is scale-free: repeated with a longer reach it groups the units it made, mostly nesting them. A level acts on form only through a marker of its boundaries, not through a role inside it.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** One rule twice: units of units.

### QST-291 · Question: If cells commit to the kind their beat gives them, and checkpoint 19's force table (smooth, ladder of reach) acts on the kinds, does the body settle and take form from the forces?

- **Heat:** The owner: kinds keep bubbling, no payoff yet, perhaps too purist; lean back on the particle physics.
- **Experiments:** [C489](../../experiments/sketches/C489-commit-and-the-force-table/)
- **Given by hand:** C486's growing body; commitment after 8 identical readings; an exponential table (core–core 1, core–middle 0.5, core–rim −0.3, middle–middle 0.6, middle–rim 0.3, rim–rim 0.5; reaches 0.06, 0.1, 0.16) at 0.05 from a 40-cell pilot; arms commit, commit + table, table; two seeds.
- **Closed by OUT-353 · Outcome (commit yes, table no):** Commitment: switches 0.04 against 2.4 per cell per 10,000 steps, units and form as C486. The table sorted the whole body into one crushed disc (46 to 49 contacts), rim inside a middle ring, cores pushed out as separate clumps; units fell to 2 to 5.
- **CLM-363 · Claim:** Commitment settles kinds. A body-wide sorting table erases units set by the beat and runs away as density rises; forces need a per-unit job, and a pilot must check density at the final size.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Commit, yes; a body-wide table, no.

### QST-292 · Question: If forces act only within each unit (cells of the same wave), and optionally push neighbouring units' rims apart, does the body take lobed form from forces?

- **Heat:** C489: a body-wide force table erased the units; the physics needs a per-unit job.
- **Experiments:** [C490](../../experiments/sketches/C490-forces-within-each-unit/)
- **Given by hand:** C489's commit arm; smooth positive pulls by kind between same-wave cells beyond contact (0.05 strength); arm apart adds a rim push between units (−0.1, 0.035 to 0.1); two seeds.
- **Closed by OUT-354 · Outcome (round, or split into units):** Pulls within units: one round compact body (solidity 0.96 against 0.80). Plus the rim push: the body splits into 7 and 8 pieces, each piece of 10+ cells a single unit (11 of 12), most with their own core, from steps 20,200 and 41,450.
- **CLM-364 · Claim:** Forces that respect the units the beat makes reshape the body: pulls within units round it, and a push between units divides it into separate one-unit bodies. Lobes need a push weaker than the hold across seams.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Hold within, push between: the body divides into its units.

### QST-293 · Question: With pulls within each unit, does a weaker push between units crease the body into lobes without splitting it?

- **Heat:** C490: no push gave one round body; a push of −0.1 split it into one-unit pieces.
- **Experiments:** [C491](../../experiments/sketches/C491-creases-between-units/)
- **Given by hand:** C490's apart arm with the rim push at −0.03, −0.05, −0.07; two seeds.
- **Closed by OUT-355 · Outcome (yes, a dial):** −0.03: shallow lobes, one piece. −0.05: deep lobes, one piece (seed 1: five round lobes, each a unit). −0.07: splits late (2, 3 pieces from steps 83,000, 81,000). With C490: round, lobed, split late, split early. Seed 2's fewer, larger units lobe less and squeeze (contacts 14 to 16).
- **CLM-365 · Claim:** The balance of hold within units against push between them dials a body from round to lobed to separate bodies; the lobes are the units the beat makes, so their number comes from growth, not the genome.
- **Contract:** shaped CTR-1 DEF-2
- **Lesson:** Hold within, push gently between: lobes.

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
| [C281](../../experiments/sketches/C281-modules-inside-modules/) | QST-84, QST-85 |
| [C282](../../experiments/sketches/C282-bundles-that-sometimes-fail/) | QST-86 |
| [C283](../../experiments/sketches/C283-growth-and-pruning/) | QST-87 |
| [C284](../../experiments/sketches/C284-the-world-prunes/) | QST-88 |
| [C285](../../experiments/sketches/C285-growth-follows-co-activity/) | QST-89 |
| [C286](../../experiments/sketches/C286-learning-with-self-balancing/) | QST-90 |
| [C287](../../experiments/sketches/C287-the-learned-substrate-left-alone/) | QST-91 |
| [C288](../../experiments/sketches/C288-consolidation-at-rest/) | QST-92 |
| [C289](../../experiments/sketches/C289-sequences/) | QST-93 |
| [C290](../../experiments/sketches/C290-a-gradient-across-the-sheet/) | QST-94 |
| [C291](../../experiments/sketches/C291-modulation-from-discomfort/) | QST-95 |
| [C292](../../experiments/sketches/C292-gentle-modulation/) | QST-96 |
| [C293](../../experiments/sketches/C293-local-modulation/) | QST-97 |
| [C294](../../experiments/sketches/C294-local-learning/) | QST-98 |
| [C295](../../experiments/sketches/C295-modulation-on-a-learned-substrate/) | QST-99 |
| [C296](../../experiments/sketches/C296-separating-moments/) | QST-100 |
| [C297](../../experiments/sketches/C297-overlapping-associates/) | QST-101 |
| [C298](../../experiments/sketches/C298-set-points-that-drift/) | QST-102 |
| [C299](../../experiments/sketches/C299-two-speeds/) | QST-103 |
| [C300](../../experiments/sketches/C300-shared-normals/) | QST-104 |
| [C301](../../experiments/sketches/C301-set-points-and-forgetting/) | QST-105 |
| [C302](../../experiments/sketches/C302-wiring-that-grows/) | QST-106 |
| [C303](../../experiments/sketches/C303-energy-as-the-anchor/) | QST-107 |
| [C304](../../experiments/sketches/C304-a-clean-band-test/) | QST-108 |
| [C305](../../experiments/sketches/C305-readiness/) | QST-109 |
| [C306](../../experiments/sketches/C306-chemistry-on-the-sheet/) | QST-110 |
| [C307](../../experiments/sketches/C307-a-cascade-of-organisers/) | QST-111 |
| [C308](../../experiments/sketches/C308-breaking-and-grafting/) | QST-112 |
| [C309](../../experiments/sketches/C309-clock-and-wavefront/) | QST-113 |
| [C310](../../experiments/sketches/C310-a-pacemaker/) | QST-114 |
| [C311](../../experiments/sketches/C311-growing-while-patterning/) | QST-115 |
| [C312](../../experiments/sketches/C312-growth-and-organisers/) | QST-116 |
| [C313](../../experiments/sketches/C313-orientation-fields/) | QST-117 |
| [C314](../../experiments/sketches/C314-a-composite-body/) | QST-118 |
| [C315](../../experiments/sketches/C315-a-shape-that-answers-back/) | QST-119 |
| [C316](../../experiments/sketches/C316-size-and-tips/) | QST-120 |
| [C317](../../experiments/sketches/C317-settling-and-chasing/) | QST-121 |
| [C318](../../experiments/sketches/C318-bodies-that-move/) | QST-122 |
| [C319](../../experiments/sketches/C319-particles-tangent/) | QST-123 |
| [C320](../../experiments/sketches/C320-forces-on-wiring/) | QST-124 |
| [C321](../../experiments/sketches/C321-drifting-pulls/) | QST-125 |
| [C322](../../experiments/sketches/C322-phases/) | QST-126 |
| [C323](../../experiments/sketches/C323-phase-one/) | — |
| [C324](../../experiments/sketches/C324-orientation/) | QST-127 |
| [C325](../../experiments/sketches/C325-heat-and-burnout/) | QST-128 |
| [C326](../../experiments/sketches/C326-heat-as-strain/) | QST-129 |
| [C327](../../experiments/sketches/C327-the-middle-table/) | QST-130 |
| [C328](../../experiments/sketches/C328-a-survey-of-tables/) | QST-131 |
| [C329](../../experiments/sketches/C329-inherited-tables/) | QST-132 |
| [C330](../../experiments/sketches/C330-assemblies/) | QST-133 |
| [C331](../../experiments/sketches/C331-membranes/) | QST-134 |
| [C332](../../experiments/sketches/C332-a-medium/) | QST-135 |
| [C333](../../experiments/sketches/C333-a-filling-medium/) | QST-136 |
| [C334](../../experiments/sketches/C334-a-body-for-each-shape/) | QST-137 |
| [C335](../../experiments/sketches/C335-shapes-and-sizes/) | QST-138 |
| [C336](../../experiments/sketches/C336-shapes-in-a-crowd/) | QST-139 |
| [C337](../../experiments/sketches/C337-ranges/) | QST-140 |
| [C338](../../experiments/sketches/C338-spaced-layered-bodies/) | QST-141 |
| [C339](../../experiments/sketches/C339-two-term-relationships/) | QST-142 |
| [C340](../../experiments/sketches/C340-shapes-with-ranges/) | QST-143 |
| [C341](../../experiments/sketches/C341-capacity/) | QST-144 |
| [C342](../../experiments/sketches/C342-capacity-and-spacing/) | QST-145 |
| [C343](../../experiments/sketches/C343-capacity-by-kind/) | QST-146 |
| [C344](../../experiments/sketches/C344-ranges-at-three-scales/) | QST-147 |
| [C345](../../experiments/sketches/C345-layered-ranges/) | QST-148 |
| [C346](../../experiments/sketches/C346-gathering-by-kind/) | QST-149 |
| [C347](../../experiments/sketches/C347-facing/) | QST-150 |
| [C348](../../experiments/sketches/C348-alignment/) | QST-151 |
| [C349](../../experiments/sketches/C349-random-genomes/) | QST-152 |
| [C350](../../experiments/sketches/C350-polar-alignment/) | QST-153 |
| [C351](../../experiments/sketches/C351-polar-facing/) | QST-154 |
| [C352](../../experiments/sketches/C352-filled-cells/) | QST-155 |
| [C353](../../experiments/sketches/C353-tissues/) | QST-156 |
| [C354](../../experiments/sketches/C354-growth/) | QST-157 |
| [C355](../../experiments/sketches/C355-birth-in-the-genome/) | QST-158 |
| [C356](../../experiments/sketches/C356-force-shapes/) | QST-159 |
| [C357](../../experiments/sketches/C357-same-plan-every-time/) | QST-160 |
| [C358](../../experiments/sketches/C358-nested-structure/) | QST-161 |
| [C359](../../experiments/sketches/C359-growing-into-the-plan/) | QST-162 |
| [C360](../../experiments/sketches/C360-shapes-with-a-body-plan/) | QST-163 |
| [C361](../../experiments/sketches/C361-compartments/) | QST-164 |
| [C362](../../experiments/sketches/C362-expression-by-position/) | QST-165 |
| [C363](../../experiments/sketches/C363-two-signals/) | QST-166 |
| [C364](../../experiments/sketches/C364-lateral-inhibition/) | QST-167 |
| [C365](../../experiments/sketches/C365-genes-as-modules/) | QST-168 |
| [C366](../../experiments/sketches/C366-polymorphic-genes/) | QST-169 |
| [C367](../../experiments/sketches/C367-genes-that-fit/) | QST-170 |
| [C368](../../experiments/sketches/C368-one-continuous-development/) | QST-171 |
| [C369](../../experiments/sketches/C369-balance-of-levels/) | QST-172 |
| [C370](../../experiments/sketches/C370-switch-by-signal/) | QST-173 |
| [C371](../../experiments/sketches/C371-community-switch/) | QST-174 |
| [C372](../../experiments/sketches/C372-switch-by-plurality/) | QST-175 |
| [C373](../../experiments/sketches/C373-repeated-modules/) | QST-176 |
| [C374](../../experiments/sketches/C374-activator-inhibitor-modules/) | QST-177 |
| [C375](../../experiments/sketches/C375-modules-carry-their-size/) | QST-178 |
| [C376](../../experiments/sketches/C376-first-wiring/) | QST-179 |
| [C377](../../experiments/sketches/C377-picking-partners/) | QST-180 |
| [C378](../../experiments/sketches/C378-types-from-development/) | QST-181 |
| [C379](../../experiments/sketches/C379-topographic-map/) | QST-182 |
| [C380](../../experiments/sketches/C380-highways-through-rim/) | QST-183 |
| [C381](../../experiments/sketches/C381-wiring-the-composite-tissue/) | QST-184 |
| [C382](../../experiments/sketches/C382-scouts-lay-highways/) | QST-185 |
| [C383](../../experiments/sketches/C383-best-scout-as-prototype/) | QST-186 |
| [C384](../../experiments/sketches/C384-prototypes-with-matching/) | QST-187 |
| [C385](../../experiments/sketches/C385-wiring-inside-units/) | QST-188 |
| [C386](../../experiments/sketches/C386-columns-and-small-world/) | QST-189 |
| [C387](../../experiments/sketches/C387-local-meets-global/) | QST-190 |
| [C388](../../experiments/sketches/C388-first-pulses/) | QST-191 |
| [C389](../../experiments/sketches/C389-local-inhibition/) | QST-192 |
| [C390](../../experiments/sketches/C390-inhibition-that-reaches/) | QST-193 |
| [C391](../../experiments/sketches/C391-dense-wiring/) | QST-194 |
| [C392](../../experiments/sketches/C392-probabilistic-cells/) | QST-195 |
| [C393](../../experiments/sketches/C393-a-loop-rhythm/) | QST-196 |
| [C394](../../experiments/sketches/C394-rhythms-interacting/) | QST-197 |
| [C395](../../experiments/sketches/C395-coupling-sweep/) | QST-198 |
| [C396](../../experiments/sketches/C396-clock-and-wavefront/) | QST-199 |
| [C397](../../experiments/sketches/C397-segments-into-modules/) | QST-200 |
| [C398](../../experiments/sketches/C398-segments-bud-off/) | QST-201 |
| [C399](../../experiments/sketches/C399-whole-modules/) | QST-202 |
| [C400](../../experiments/sketches/C400-settled-modules/) | QST-203 |
| [C401](../../experiments/sketches/C401-waves-on-the-tissue/) | QST-204 |
| [C402](../../experiments/sketches/C402-fire-together-stick-together/) | QST-205 |
| [C403](../../experiments/sketches/C403-crawl-towards-the-waves/) | QST-206 |
| [C404](../../experiments/sketches/C404-receptive-cells/) | QST-207 |
| [C405](../../experiments/sketches/C405-natural-sources/) | QST-208 |
| [C406](../../experiments/sketches/C406-wiring-by-pulses/) | QST-209 |
| [C407](../../experiments/sketches/C407-migration-by-pulses/) | QST-210 |
| [C408](../../experiments/sketches/C408-pulses-instead-of-charges/) | QST-211 |
| [C409](../../experiments/sketches/C409-response-tables/) | QST-212 |
| [C410](../../experiments/sketches/C410-birth-by-pulses/) | QST-213 |
| [C411](../../experiments/sketches/C411-room-to-grow/) | QST-214 |
| [C412](../../experiments/sketches/C412-branching/) | QST-215 |
| [C413](../../experiments/sketches/C413-spirals/) | QST-216 |
| [C414](../../experiments/sketches/C414-anchored-spirals/) | QST-217 |
| [C415](../../experiments/sketches/C415-spiral-form/) | QST-218 |
| [C416](../../experiments/sketches/C416-spiral-streams/) | QST-219 |
| [C417](../../experiments/sketches/C417-segments-from-pulses/) | QST-220 |
| [C418](../../experiments/sketches/C418-birth-and-death/) | QST-221 |
| [C419](../../experiments/sketches/C419-settling/) | QST-222 |
| [C420](../../experiments/sketches/C420-local-pacemakers/) | QST-223 |
| [C421](../../experiments/sketches/C421-fission-by-rhythm/) | QST-224 |
| [C422](../../experiments/sketches/C422-rhythm-competition/) | QST-225 |
| [C423](../../experiments/sketches/C423-rhythm-as-a-push/) | QST-226 |
| [C424](../../experiments/sketches/C424-follow-your-own/) | QST-227 |
| [C425](../../experiments/sketches/C425-winners-of-the-wave/) | QST-228 |
| [C426](../../experiments/sketches/C426-setting/) | QST-229 |
| [C427](../../experiments/sketches/C427-setting-in-motion/) | QST-230 |
| [C428](../../experiments/sketches/C428-a-skeleton-from-a-pattern/) | QST-231 |
| [C429](../../experiments/sketches/C429-bonds-that-remember/) | QST-232 |
| [C430](../../experiments/sketches/C430-bending/) | QST-233 |
| [C431](../../experiments/sketches/C431-curling-from-inside/) | QST-234 |
| [C432](../../experiments/sketches/C432-organise-then-hold/) | QST-235 |
| [C433](../../experiments/sketches/C433-partner-swapping/) | QST-236 |
| [C434](../../experiments/sketches/C434-grip/) | QST-237 |
| [C435](../../experiments/sketches/C435-fibers/) | QST-238 |
| [C436](../../experiments/sketches/C436-tension/) | QST-239 |
| [C437](../../experiments/sketches/C437-stretching-a-membrane/) | QST-240 |
| [C438](../../experiments/sketches/C438-stronger-push-and-three-clumps/) | QST-241 |
| [C439](../../experiments/sketches/C439-curling-by-layers/) | QST-242 |
| [C440](../../experiments/sketches/C440-thickness-ratio/) | QST-243 |
| [C441](../../experiments/sketches/C441-attracting-spine/) | QST-244 |
| [C442](../../experiments/sketches/C442-pulsed-swelling/) | QST-245 |
| [C443](../../experiments/sketches/C443-fiber-reach/) | QST-246 |
| [C444](../../experiments/sketches/C444-fiber-direction/) | QST-247 |
| [C445](../../experiments/sketches/C445-fold-wavelength/) | QST-248 |
| [C446](../../experiments/sketches/C446-grain-by-region/) | QST-249 |
| [C447](../../experiments/sketches/C447-fibers-against-forces/) | QST-250 |
| [C448](../../experiments/sketches/C448-imbalance-with-grain/) | QST-251 |
| [C449](../../experiments/sketches/C449-bead-spacing/) | QST-252 |
| [C450](../../experiments/sketches/C450-wide-band/) | QST-253 |
| [C451](../../experiments/sketches/C451-strength-by-direction/) | QST-254 |
| [C452](../../experiments/sketches/C452-gradients/) | QST-255 |
| [C454](../../experiments/sketches/C454-force-grain/) | QST-256 |
| [C455](../../experiments/sketches/C455-some-cells-fibered/) | QST-257 |
| [C456](../../experiments/sketches/C456-strips-that-tear/) | QST-258 |
| [C457](../../experiments/sketches/C457-fibers-that-weaken/) | QST-259 |
| [C458](../../experiments/sketches/C458-density-strip/) | QST-260 |
| [C459](../../experiments/sketches/C459-dense-top-sparse-bottom/) | QST-261 |
| [C460](../../experiments/sketches/C460-tighter-arc/) | QST-262 |
| [C461](../../experiments/sketches/C461-dotted-top/) | QST-263 |
| [C462](../../experiments/sketches/C462-force-motifs/) | QST-264 |
| [C463](../../experiments/sketches/C463-charge-that-fires/) | QST-265 |
| [C464](../../experiments/sketches/C464-charged-forces/) | QST-266 |
| [C465](../../experiments/sketches/C465-own-rhythms/) | QST-267 |
| [C466](../../experiments/sketches/C466-pulses-change-type/) | QST-268 |
| [C467](../../experiments/sketches/C467-bigger-bodies/) | QST-269 |
| [C468](../../experiments/sketches/C468-growth-at-the-heartbeat/) | QST-270 |
| [C469](../../experiments/sketches/C469-letting-go/) | QST-271 |
| [C470](../../experiments/sketches/C470-a-body-that-travels/) | QST-272 |
| [C471](../../experiments/sketches/C471-two-bodies-meeting/) | QST-273 |
| [C472](../../experiments/sketches/C472-budding/) | QST-274 |
| [C473](../../experiments/sketches/C473-finger-to-lobes/) | QST-275 |
| [C474](../../experiments/sketches/C474-the-body-sets-its-beat/) | QST-276 |
| [C475](../../experiments/sketches/C475-stem-and-nodes/) | QST-277 |
| [C476](../../experiments/sketches/C476-domains-of-rhythm/) | QST-278 |
| [C477](../../experiments/sketches/C477-outlined-units/) | QST-279 |
| [C478](../../experiments/sketches/C478-closing-the-outline/) | QST-280 |
| [C479](../../experiments/sketches/C479-modules-keep-their-beat/) | QST-281 |
| [C480](../../experiments/sketches/C480-cores-set-the-pace/) | QST-282 |
| [C481](../../experiments/sketches/C481-growth-per-module/) | QST-283 |
| [C482](../../experiments/sketches/C482-a-row-of-outgrowths/) | QST-284 |
| [C483](../../experiments/sketches/C483-pacemakers-keep-their-distance/) | QST-285 |
| [C484](../../experiments/sketches/C484-uneven-paces/) | QST-286 |
| [C485](../../experiments/sketches/C485-segments-with-limbs/) | QST-287 |
| [C486](../../experiments/sketches/C486-territories-become-body-plans/) | QST-288 |
| [C487](../../experiments/sketches/C487-plan-and-beat-shape-each-other/) | QST-289 |
| [C488](../../experiments/sketches/C488-units-of-units/) | QST-290 |
| [C489](../../experiments/sketches/C489-commit-and-the-force-table/) | QST-291 |
| [C490](../../experiments/sketches/C490-forces-within-each-unit/) | QST-292 |
| [C491](../../experiments/sketches/C491-creases-between-units/) | QST-293 |
| [gallery](../../experiments/sketches/gallery/) | — |
| [sandbox](../../experiments/sketches/sandbox-bond-medium/) [sandbox](../../experiments/sketches/sandbox-contract-into-expand/) | — |
| [try](../../experiments/sketches/try-clock-in-2d/) [try](../../experiments/sketches/try-everything-together/) [try](../../experiments/sketches/try-texture-in-body/) | — |

## Index forward: contract clauses

What shaped each clause. A clause with no entries hasn't been tested or argued for yet.

| Clause | | Entries |
|---|---|---|
| CTR-1 DEF-1 | Energy: the cost of the whole description: what the machine keeps (DEF-4) plus what it costs to ex | PRB-1 (created), PRB-18 (confirmed), PRB-20 (confirmed) |
| CTR-1 DEF-2 | Heat: energy that a better description could remove: anything not yet cheaply explained. | QST-1 (shaped), HYP-60 (confirmed), QST-60 (challenged), QST-61 (shaped), QST-62 (shaped), QST-63 (shaped), QST-64 (shaped), QST-65 (shaped), QST-66 (shaped), QST-67 (shaped), QST-68 (shaped), QST-69 (shaped), QST-70 (shaped), QST-71 (shaped), QST-72 (shaped), QST-73 (shaped), QST-74 (shaped), QST-75 (shaped), QST-76 (shaped), QST-77 (shaped), QST-78 (shaped), QST-79 (shaped), QST-80 (shaped), QST-81 (shaped), QST-82 (shaped), QST-83 (shaped), QST-84 (shaped), QST-85 (shaped), QST-86 (shaped), QST-87 (shaped), QST-88 (shaped), QST-89 (shaped), QST-90 (shaped), QST-91 (shaped), QST-92 (shaped), QST-93 (shaped), QST-94 (shaped), QST-95 (shaped), QST-96 (shaped), QST-97 (shaped), QST-98 (shaped), QST-99 (shaped), QST-100 (shaped), QST-101 (shaped), QST-102 (shaped), QST-103 (shaped), QST-104 (shaped), QST-105 (shaped), QST-106 (shaped), QST-107 (shaped), QST-108 (shaped), QST-109 (shaped), QST-110 (shaped), QST-111 (shaped), QST-112 (shaped), QST-113 (shaped), QST-114 (shaped), QST-115 (shaped), QST-116 (shaped), QST-117 (shaped), QST-118 (shaped), QST-119 (shaped), QST-120 (shaped), QST-121 (shaped), QST-122 (shaped), QST-123 (shaped), QST-124 (shaped), QST-125 (shaped), QST-126 (shaped), QST-127 (shaped), QST-128 (shaped), QST-129 (shaped), QST-130 (shaped), QST-131 (shaped), QST-132 (shaped), QST-133 (shaped), QST-134 (shaped), QST-135 (shaped), QST-136 (shaped), QST-137 (shaped), QST-138 (shaped), QST-139 (shaped), QST-140 (shaped), QST-141 (shaped), QST-142 (shaped), QST-143 (shaped), QST-144 (shaped), QST-145 (shaped), QST-146 (shaped), QST-147 (shaped), QST-148 (shaped), QST-149 (shaped), QST-150 (shaped), QST-151 (shaped), QST-152 (shaped), QST-153 (shaped), QST-154 (shaped), QST-155 (shaped), QST-156 (shaped), QST-157 (shaped), QST-158 (shaped), QST-159 (shaped), QST-160 (shaped), QST-161 (shaped), QST-162 (shaped), QST-163 (shaped), QST-164 (shaped), QST-165 (shaped), QST-166 (shaped), QST-167 (shaped), QST-168 (shaped), QST-169 (shaped), QST-170 (shaped), QST-171 (shaped), QST-172 (shaped), QST-173 (shaped), QST-174 (shaped), QST-175 (shaped), QST-176 (shaped), QST-177 (shaped), QST-178 (shaped), QST-179 (shaped), QST-180 (shaped), QST-181 (shaped), QST-182 (shaped), QST-183 (shaped), QST-184 (shaped), QST-185 (shaped), QST-186 (shaped), QST-187 (shaped), QST-188 (shaped), QST-189 (shaped), QST-190 (shaped), QST-191 (shaped), QST-192 (shaped), QST-193 (shaped), QST-194 (shaped), QST-195 (shaped), QST-196 (shaped), QST-197 (shaped), QST-198 (shaped), QST-199 (shaped), QST-200 (shaped), QST-201 (shaped), QST-202 (shaped), QST-203 (shaped), QST-204 (shaped), QST-205 (shaped), QST-206 (shaped), QST-207 (shaped), QST-208 (shaped), QST-209 (shaped), QST-210 (shaped), QST-211 (shaped), QST-212 (shaped), QST-213 (shaped), QST-214 (shaped), QST-215 (shaped), QST-216 (shaped), QST-217 (shaped), QST-218 (shaped), QST-219 (shaped), QST-220 (shaped), QST-221 (shaped), QST-222 (shaped), QST-223 (shaped), QST-224 (shaped), QST-225 (shaped), QST-226 (shaped), QST-227 (shaped), QST-228 (shaped), QST-229 (shaped), QST-230 (shaped), QST-231 (shaped), QST-232 (shaped), QST-233 (shaped), QST-234 (shaped), QST-235 (shaped), QST-236 (shaped), QST-237 (shaped), QST-238 (shaped), QST-239 (shaped), QST-240 (shaped), QST-241 (shaped), QST-242 (shaped), QST-243 (shaped), QST-244 (shaped), QST-245 (shaped), QST-246 (shaped), QST-247 (shaped), QST-248 (shaped), QST-249 (shaped), QST-250 (shaped), QST-251 (shaped), QST-252 (shaped), QST-253 (shaped), QST-254 (shaped), QST-255 (shaped), QST-256 (shaped), QST-257 (shaped), QST-258 (shaped), QST-259 (shaped), QST-260 (shaped), QST-261 (shaped), QST-262 (shaped), QST-263 (shaped), QST-264 (shaped), QST-265 (shaped), QST-266 (shaped), QST-267 (shaped), QST-268 (shaped), QST-269 (shaped), QST-270 (shaped), QST-271 (shaped), QST-272 (shaped), QST-273 (shaped), QST-274 (shaped), QST-275 (shaped), QST-276 (shaped), QST-277 (shaped), QST-278 (shaped), QST-279 (shaped), QST-280 (shaped), QST-281 (shaped), QST-282 (shaped), QST-283 (shaped), QST-284 (shaped), QST-285 (shaped), QST-286 (shaped), QST-287 (shaped), QST-288 (shaped), QST-289 (shaped), QST-290 (shaped), QST-291 (shaped), QST-292 (shaped), QST-293 (shaped) |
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
