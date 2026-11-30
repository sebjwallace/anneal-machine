# C193 · Level one on the books: hypothesis

Written before the full runs were read. Date: 2026-11-29.

## The question (the owner's)

Has the new way of learning reached the same quality at the first level as checkpoint 13's? Checkpoint 13 found words
in real books with no spaces, from an empty memory, by holding a whole sentence and differentiating it against what was
already held. It needed the text cut into sentences first (the encoder's buffers). The new way (C188 to C192) needs no
cuts at all: the whole of experience is one continuous ledger, a cue picks out every place a piece occurs, the fields
around those places are compared, and energy decides what is kept. If its first level is as good, the real challenge is
going up levels. If it is worse, the comparing isn't right yet and should be fixed before trying the recursion.

C191's level one was measured on its toy world with checkpoint 13's yardsticks: cleaner edges (72% of pieces with both
edges at word gaps, against 30 to 34%; 75% of cuts at a word gap, against about 55%) but only 7% of words read whole
(against 43 to 51%), because it held runs of two or three words. That was not a fair comparison: the toy is tiny and
regular, and it was measured on the text it learnt from.

## What is run

C191's level procedure, unchanged in what it does, on the two books checkpoint 13 used, *Alice* (Carroll) and *Buster
Brown* (Burgess), from NLTK's Gutenberg corpus.

- **The text** as C135's encoder gives it: lowercase letters a to z, everything else dropped, no spaces. The words are
  kept only for measuring.
- **Learning** on the first nine tenths of the book (by words), as **one continuous ledger**: no sentences, no
  paragraphs, no buffers of any kind. This is the difference from checkpoint 13 that matters.
- **Reading** the last tenth with nothing learnt: the same cheapest reading (dynamic programming, cost as surprise),
  with the pieces that pay at the end of learning, priced by how often the learnt reading used them.
- **Measuring** with C136's yardsticks, the same definitions as `fits.js`: strict clean pieces, coverage, words read
  whole, cuts at a word boundary against chance, letters loose, "the" read inside one piece.
- **Settings** are C191's level-one settings: fields of 8 letters each side, runs of at least 2, fills of up to 8
  letters, 40 cues.
- **The first cue.** C191 was given "fish" by hand. Here it is the most frequent pair of letters in the ledger, found by
  counting. That is declared, not hidden: it is a way to start, and it hands over no word.

The procedure was made faster for a book, without changing what it does: `check.js` runs C191's toy world through
C191's code and this code, and everything they hold (every piece, its origin and order, every category, what pays, the
reading, the heat curve) is identical.

## What I expect

1. **Edges stay better than checkpoint 13's**, but by less than on the toy: perhaps half or more of pieces clean, and
   cuts at a word gap well above chance (perhaps 50 to 65%, against 24 to 25%).
2. **Words read whole stay below checkpoint 13's 43 to 51%**, because energy favours runs that recur together and real
   text has many ("ofthe", "saidthe", "saidalice"). I'd guess 20 to 35%.
3. **Coverage of unseen text is lower than checkpoint 13's 93%**, because only 40 cues have been taken, where
   checkpoint 13 worked on every sentence of the book. Perhaps 60 to 80%.
4. **It is slower.** Each cue compares every place a piece occurs with every other, so the first cues on a common pair
   cost a lot.

If expectations 1 and 2 hold, the honest reading is the same as on the toy: the edges are right, the size is different.
If cuts at a word gap fall to near checkpoint 13's or below, the comparing is not yet as good and C191's toy result was
the toy's regularity, not the method.

## What would be real

Whether a boundary-free ledger, compared around cues, finds words in a real book as well as sentence buffers did. That
is a claim about the method on real text, which no experiment since C188 has tested.

## Crutches and limits, declared

- The first cue is chosen by counting letter pairs, outside the procedure.
- Reading the unseen tenth uses the learnt prices directly; checkpoint 13's reading had its own way of reading (bonds and
  carried support), so the readers are not the same, only the yardsticks are.
- Cue-and-field is a sketch in plain JavaScript; nothing here is in the engine.
