// Builds viewer.html from trace.json: for each situation, one traced run per tiring rate, as a timeline.
'use strict';
const fs = require('fs'), path = require('path');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'trace.json'), 'utf8'));
// compress each trace to spans of the same whole state, plus tiredness sampled every 4 sweeps
const data = {};
for (const s of d.situations) { data[s.name] = {}; for (const r of d.rates) { const tr = d.traces[s.name][r], spans = []; let cur = null, start = 0; tr.forEach((f, i) => { if (f.whole !== cur) { if (cur !== null) spans.push([cur, start, i]); cur = f.whole; start = i; } }); spans.push([cur, start, tr.length]); data[s.name][r] = { spans, tired: tr.filter((_, i) => i % 4 === 0).map((f) => f.tired) }; } }
const WALK = {
  '1 completion, held': '"c" and "a" are held. Top strip, no tiring: "cat" is on the whole time. Look down the strips: as tiring gets faster, "cat" <b>blinks</b>, on until tired, a gap while it rests, then back. The lines under each strip are each assembly\'s tiredness: the "cat" line climbs while it is on and sags in each gap.',
  '2 a tie, held': '"c" and "t" are held, so "cat" and "cot" fit equally. Top strip, no tiring: one wins for a long stretch, and noise flips it now and then. Look at the tiring strips: the colours <b>take turns</b>, "cat", "cot", "cat". In the tiredness lines, the winner\'s line climbs while the loser\'s falls: the loser, only just held up by two letters, switches off and rests, then takes over when the winner tires.',
  '3 a misfit, held': '"c", "o" and "g" are held, and nothing fits. Every strip is empty: no whole assembly at any tiring rate.',
  '4 a cue, then let go': '"c" and "a" are shown for the first sweep only, then nothing is held. Top strip, no tiring: the memory <b>holds for ever</b>, but watch the colour: it <b>drifts</b> from "cat" to "cot" and back, because they share "c" and "t". With tiring, it <b>fades</b>: the strip goes empty early, sooner as tiring gets faster. Often there is a "cot" spell just before the end: "cat" tired and <b>handed over</b> to its neighbour.',
  '5 a shared letter alone': 'Only "o" is held, which both "cot" and "dog" contain. Nothing happens until noise briefly lights one more letter. Top strip, no tiring: whichever ignites first stays. With tiring, the substrate <b>wanders</b>: a spell, a quiet gap, another spell, sometimes "cot", sometimes "dog".',
};
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C218 · assemblies that tire</title>
<style>
:root { --ink:#1d1d1f; --muted:#6b6b70; --line:#d9d9de; --bg:#fbfbfc; --cat:#2f6fdb; --cot:#e8731a; --dog:#2a9d6f; }
@media (prefers-color-scheme: dark) { :root { --ink:#ececef; --muted:#9a9aa2; --line:#3a3a40; --bg:#17171a; --cat:#5b93f0; --cot:#f08a3c; --dog:#3cc08a; } }
body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.5 system-ui, -apple-system, sans-serif; }
main { max-width:760px; margin:0 auto; padding:18px 16px 40px; } h1 { font-size:20px; margin:0 0 4px; } .sub { color:var(--muted); margin:0 0 14px; }
.tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; }
.tabs button { border:1px solid var(--line); background:transparent; color:var(--ink); border-radius:8px; padding:7px 11px; font:inherit; cursor:pointer; }
.tabs button.sel { background:var(--ink); color:var(--bg); border-color:var(--ink); }
.key { display:flex; gap:16px; font-size:13px; color:var(--muted); margin:4px 0 12px; } .sw { display:inline-block; width:12px; height:12px; border-radius:3px; vertical-align:-2px; margin-right:5px; }
.walk { border-left:3px solid var(--line); padding:2px 0 2px 12px; margin:6px 0 16px; }
.row { margin-bottom:14px; } .row .lab { font-size:13px; color:var(--muted); margin-bottom:3px; }
svg { display:block; width:100%; height:auto; }
.note { color:var(--muted); font-size:13px; margin-top:18px; }
</style></head><body><main>
<h1>Assemblies that tire</h1>
<p class="sub">"cat", "cot" and "dog", where each assembly tires while it is on and recovers while it is off. Pick a situation. Each strip is one run of 600 sweeps, left to right, coloured by which whole assembly is on (blank = none). The thin lines under each strip are the three assemblies' tiredness.</p>
<div class="tabs" id="tabs"></div>
<div class="key"><span><span class="sw" style="background:var(--cat)"></span>"cat"</span><span><span class="sw" style="background:var(--cot)"></span>"cot"</span><span><span class="sw" style="background:var(--dog)"></span>"dog"</span></div>
<div class="walk" id="walk"></div>
<div id="rows"></div>
<p class="note">One run per strip. The averages over 100 runs are in findings.md.</p>
</main><script>
const D = ${JSON.stringify(data)}, RATES = ${JSON.stringify(d.rates)}, WALK = ${JSON.stringify(WALK)};
const COL = { cat: 'var(--cat)', cot: 'var(--cot)', dog: 'var(--dog)' }, NAMES = ['cat', 'cot', 'dog'];
const RATE_LABEL = { 0: 'no tiring', 0.01: 'slow tiring (0.01 a sweep)', 0.03: 'medium tiring (0.03)', 0.1: 'fast tiring (0.1)' };
let cur = Object.keys(D)[0];
const tabs = document.getElementById('tabs');
for (const k of Object.keys(D)) { const b = document.createElement('button'); b.textContent = k.replace(/^\\d /, ''); b.dataset.k = k; b.onclick = () => { cur = k; draw(); }; tabs.appendChild(b); }
function draw() {
  for (const b of tabs.children) b.classList.toggle('sel', b.dataset.k === cur);
  document.getElementById('walk').innerHTML = WALK[cur];
  const W = 600, H = 22, TH = 36; let out = '';
  for (const r of RATES) { const { spans, tired } = D[cur][r];
    let svg = '<svg viewBox="0 0 ' + W + ' ' + (H + TH + 4) + '" preserveAspectRatio="none"><rect x="0" y="0" width="' + W + '" height="' + H + '" fill="none" stroke="var(--line)"/>';
    for (const [w, a, b] of spans) if (w !== '–') { const parts = w.split('+'); parts.forEach((p, k) => { svg += '<rect x="' + a + '" y="' + (k * H / parts.length) + '" width="' + (b - a) + '" height="' + (H / parts.length) + '" fill="' + COL[p] + '"/>'; }); }
    NAMES.forEach((n, id) => { const pts = tired.map((t, i) => (i * 4) + ',' + (H + 4 + TH - Math.min(t, 2) / 2 * TH).toFixed(1)).join(' '); svg += '<polyline points="' + pts + '" fill="none" stroke="' + COL[n] + '" stroke-width="1.2" vector-effect="non-scaling-stroke"/>'; });
    svg += '</svg>'; out += '<div class="row"><div class="lab">' + RATE_LABEL[r] + '</div>' + svg + '</div>'; }
  document.getElementById('rows').innerHTML = out;
}
draw();
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html); console.log('viewer.html written');
