# C194 · Weaving: hypothesis

Written before the run. Date: 2026-11-29.

## The owner's idea

Start bottom up again, but without cutting. Take one cell, say "t". Retrieve every place it occurs in the ledger and
look at what sits next to it, left and right. Tally each neighbour with its position relative to "t" ("h" one to the
right). Then take the compound "t" + "h" as the cue and do the same: what sits next to the pair, wherever the pair
occurs? "e" will recur strongly to the right, so "the" binds, with "t" at offset 0, "h" at +1, "e" at +2. Keep going
while what comes next stays consistent; where it stops being consistent (after "the", almost anything can follow), the
binding stops. What is left is a strong core with a blurry fringe: the core is where the letters reinforce each other,
the fringe is what lets it connect to many other things. "he" has its own core inside "the"; "there" is "the" woven with
"re". "of" and "the" each have their own cores, reinforced separately because each occurs without the other, and they
compose when they occur together. Clustering with no centres: the clusters are the connections. He called it weaving,
knitting or threading.

## What is run

- **The ledger**: continuous lowercase letters, no spaces, no sentences, no buffers. Spaces are a crutch in the data
  (agreed with the owner): they sit at every word edge and nowhere else, so they would hand over the words. A second
  arm keeps them, as `_`, only to show how much they would have done.
- **Weaving**: from every single letter as a cue, its neighbours left and right are tallied from every occurrence; each
  neighbour that recurs at least twice (the owner's recurrence limit) forms a compound with it, which becomes a cue in
  turn. The tally is kept as strength: a declared shorthand, as the owner said. Growing stops at 14 letters (an
  iteration limit, a safeguard; I will report whether anything reaches it).
- **Where the binding stops**: by how varied the neighbours are, not by a fixed count. For each compound, the spread of
  what follows it (and what precedes it) is measured as entropy, from the tallies. A compound **closes on the right**
  where what follows it becomes more varied than what followed it one letter shorter ("the": after "th" mostly "e";
  after "the" anything). Likewise on the left. A **core** is a compound that recurs at least twice and is closed on
  both sides. This is Zellig Harris's idea (1955: word edges are where the variety of what comes next jumps), in the
  owner's terms.
- **The fringe**: for a core, its neighbours with their tallies are reported, to see the blur.
- **Reading and measuring**: as C193, so the numbers compare: the cheapest description of the unseen last tenth using
  the cores, each priced by its tally (cost as surprise), measured with C136's yardsticks. The reading is not the
  owner's idea, only the yardstick's way of reading; how assemblies would compete when reading is left open.
- **Worlds**: C191's toy world (scored by its grammar), then *Buster Brown* and *Alice*, learnt on the first nine
  tenths, read on the last tenth.

## What I expect

1. On the toy, the cores are mostly whole words, since the toy's words are followed by few kinds of word.
2. On the books, the cores include most common words ("the", "and", "said", "she"), common endings ("ing", "ed"), and
   some fused runs where what follows is consistent across a word gap ("ofthe", "saidthe"). The owner expects "of" and
   "the" to be cores of their own as well as composing; I expect both "of" and "the" to be cores and "ofthe" to be one
   too.
3. On the yardsticks, cuts at a word gap above C193's best (51%), perhaps 55 to 70%, since edges by variety are what
   Harris's method is known for. Words read whole near checkpoint 13's 43 to 47%, perhaps 35 to 50%.
4. It is fast: counting, not comparing every occurrence with every other.

If cores are mostly fragments, or cuts at a word gap fall below C193's, the variety at a core's edges is not enough on
its own.
