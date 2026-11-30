# C196 · tag.py: SCORING ONLY. Tags every word of a book with a coarse part of speech (NLTK's averaged perceptron
# tagger), aligned word for word with the letters the learner sees. The learner never sees these tags.
# python3 tag.py <gutenberg folder> <book> > tags-<book>.json   (NLTK_DATA must hold averaged_perceptron_tagger_eng)
import sys, re, json, nltk
d, book = sys.argv[1], sys.argv[2]
raw = open(f'{d}/{book}', encoding='latin1').read()
coarse = lambda t: 'DET' if t in ('DT', 'PDT', 'WDT') else 'NOUN' if t.startswith('NN') else 'VERB' if t.startswith('VB') or t == 'MD' else 'ADJ' if t.startswith('JJ') else 'ADV' if t.startswith('RB') or t == 'WRB' else 'PREP' if t in ('IN', 'TO', 'RP') else 'PRON' if t.startswith('PRP') or t.startswith('WP') else 'CONJ' if t == 'CC' else 'NUM' if t == 'CD' else 'OTHER'
tags = []
for sent in re.split(r'[.!?]+', raw):
    toks = re.findall(r'[A-Za-z]+', sent)
    if toks: tags += [coarse(t) for _, t in nltk.pos_tag(toks)]
# punctuation between words (for the clause proxy): True if any of , ; : . ! ? " ( ) or -- lies between word k and k+1
gaps = []
parts = re.split(r'[A-Za-z]+', raw)[1:-1]
gaps = [bool(re.search(r'[,;:.!?"()]|--', p)) for p in parts]
print(json.dumps({'tags': tags, 'punct': gaps}))
