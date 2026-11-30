// Builds viewer.html from trace.json (written by run.js): one traced run per case at β = 2.
'use strict';
const fs = require('fs'), path = require('path');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'trace.json'), 'utf8'));
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C216 · completion, competition and heat</title>
<style>
:root { --ink:#1d1d1f; --muted:#6b6b70; --line:#d9d9de; --on:#2f6fdb; --held:#1d1d1f; --strain:#e8731a; --bg:#fbfbfc; }
@media (prefers-color-scheme: dark) { :root { --ink:#ececef; --muted:#9a9aa2; --line:#3a3a40; --on:#5b93f0; --held:#ececef; --bg:#17171a; } }
body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.5 system-ui, -apple-system, sans-serif; }
main { max-width:720px; margin:0 auto; padding:18px 16px 40px; }
h1 { font-size:20px; margin:0 0 4px; } .sub { color:var(--muted); margin:0 0 16px; }
.tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
.tabs button, .ctl button { border:1px solid var(--line); background:transparent; color:var(--ink); border-radius:8px; padding:7px 11px; font:inherit; cursor:pointer; }
.tabs button.sel { background:var(--ink); color:var(--bg); border-color:var(--ink); }
.page { font-size:14px; color:var(--muted); margin-bottom:8px; }
.grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin:6px 0 10px; }
.col h3 { margin:0 0 6px; font-size:12px; font-weight:600; color:var(--muted); text-transform:uppercase; letter-spacing:.04em; text-align:center; }
.cell { position:relative; height:30px; margin:4px 0; border-radius:7px; border:1px solid var(--line); display:flex; align-items:center; justify-content:center; font-weight:600; color:var(--muted); }
.cell.on { background:var(--on); border-color:var(--on); color:#fff; }
.cell.held { background:var(--held); border-color:var(--held); color:var(--bg); }
.cell .ring { position:absolute; inset:-4px; border-radius:10px; border:0 solid var(--strain); pointer-events:none; }
.ctl { display:flex; align-items:center; gap:10px; margin:8px 0 4px; } .ctl input { flex:1; }
.read { display:flex; flex-wrap:wrap; gap:14px; font-size:14px; margin:6px 0 14px; } .read b { font-variant-numeric:tabular-nums; }
.key { display:flex; flex-wrap:wrap; gap:14px; font-size:13px; color:var(--muted); margin-bottom:14px; }
.sw { display:inline-block; width:12px; height:12px; border-radius:3px; vertical-align:-2px; margin-right:5px; }
.walk { border-left:3px solid var(--line); padding:2px 0 2px 12px; }
.walk p { margin:0 0 8px; }
.note { color:var(--muted); font-size:13px; margin-top:22px; }
</style></head><body><main>
<h1>Completion, competition and heat</h1>
<p class="sub">Three places on a ledger. Each place has one cell per letter. Three assemblies, placed by hand: "cat", "cot" and "dog". Pick a case, then press play, or drag the slider through the sweeps.</p>
<div class="tabs" id="tabs"></div>
<div class="page" id="page"></div>
<div class="key"><span><span class="sw" style="background:var(--held)"></span>written on the page (held)</span><span><span class="sw" style="background:var(--on)"></span>on</span><span><span class="sw" style="border:2px solid var(--strain)"></span>pulled both ways (thicker = more)</span></div>
<div class="grid" id="grid"></div>
<div class="ctl"><button id="play">Play</button><input type="range" id="t" min="0" max="${data.traces['1 completion'].frames.length - 1}" value="0"><span id="tl"></span></div>
<div class="read" id="read"></div>
<div class="walk" id="walk"></div>
<p class="note">One run per case, exclusion strength β = 2, temperature 0.1. The averages over 200 runs, and every strength of β, are in findings.md.</p>
</main><script>
const D = ${JSON.stringify(data)};
const LET = ['c','a','t','o','d','g','x','y','z'], ASM = ['cat','cot','dog'], BETA = 2, TH = 0.5, NP = 3, N = 27;
const id = (p, ch) => p * LET.length + LET.indexOf(ch);
const W = Array.from({ length: N }, () => new Float64Array(N));
for (const a of ASM) { const m = [...a].map((ch, p) => id(p, ch)); for (const i of m) for (const j of m) if (i !== j) W[i][j] = 1; }
for (let p = 0; p < NP; p++) for (const x of LET) for (const y of LET) if (x !== y) W[id(p, x)][id(p, y)] = -BETA;
const WALK = {
  '1 completion': ['<b>Completion.</b> "c" and "a" are written on the page. Press play and watch the third place: "t" comes on in the first sweep, because "c" and "a" both belong to "cat" and call for it.', 'Then look at "o" in the middle column. It has a thin orange ring: "c" and "t" also belong to "cot", so they push "o" on, but the written "a" pushes it off. A rival that was reached but lost leaves a little strain behind. Energy settles at its lowest, −1.5.'],
  '2 competition': ['<b>Competition.</b> "c" and "t" are written, and the middle is empty. Both "cat" and "cot" fit, so "a" and "o" are both called for.', 'They push each other off, because a place holds one letter, and one wins: here it is decided within the first sweep. Which one is chance: across 200 runs it is about half and half. The loser keeps a ring, still called for by its assembly. Energy ends as low as completion.'],
  '3 misfit, held': ['<b>A held misfit.</b> "c", "o" and "g" are written, and no assembly fits all three. Press play: almost nothing moves. It does not flicker; it freezes.', 'Look at the rings. "d" at the first place is pushed on by "o" and "g" ("dog" wants it) and pushed off by the written "c". "t" at the third place is wanted by "cot" and blocked by the written "g". "a" is wanted by "cat" and blocked by "o".', 'That is the heat: completions the assemblies are calling for and the page refuses. It sits exactly where the clash is. Energy stays high (−0.5), and no whole assembly comes on.'],
  '4 misfit, let go': ['<b>The same misfit, let go.</b> "c o g" is on for the first sweep only, then every cell is free. Press play.', 'The network drops whatever doesn\\'t fit and settles into a whole assembly. In this run it is the one shown; across 200 runs it is "dog" about half the time, otherwise "cot" or "cat". Energy falls to about completion\\'s level. When the evidence is not held, the heat goes.'],
  '5 gap': ['<b>A gap.</b> "x", "y" and "z" are written: letters no assembly has. Press play: nothing happens, and there are no rings.', 'Nothing is calling for anything; things are just missing. The energy is the highest of all (+1.5), because every written letter pays its cost with nothing to support it. A different kind of heat from a misfit: cost with no strain.'],
};
let cur = '1 completion', t = 0, timer = null;
const tabs = document.getElementById('tabs');
for (const k of Object.keys(D.traces)) { const b = document.createElement('button'); b.textContent = k.replace(/^\\d /, ''); b.onclick = () => { cur = k; t = 0; stop(); draw(); }; b.dataset.k = k; tabs.appendChild(b); }
function stats(s, held) {
  let e = 0, strain = 0; const ring = new Float64Array(N);
  for (let i = 0; i < N; i++) { if (s[i]) { e += TH; for (let j = i + 1; j < N; j++) if (s[j]) e -= W[i][j]; } if (held.has(i)) continue; let on = 0, off = 0; for (let j = 0; j < N; j++) if (s[j]) { if (W[i][j] > 0) on += W[i][j]; else off -= W[i][j]; } ring[i] = Math.min(on, off); strain += ring[i]; }
  const whole = ASM.filter((a) => [...a].every((ch, p) => s[id(p, ch)]));
  return { e, strain, ring, whole };
}
function draw() {
  for (const b of tabs.children) b.classList.toggle('sel', b.dataset.k === cur);
  const tr = D.traces[cur], s = tr.frames[t], held = new Set();
  [...tr.page].forEach((ch, p) => { if (ch !== '.' && tr.hold) held.add(id(p, ch)); });
  document.getElementById('page').textContent = 'Page: "' + tr.page.split('').join(' ') + '"' + (tr.hold ? ', held throughout' : ', a brief cue, then let go');
  const st = stats(s, held), g = document.getElementById('grid'); g.innerHTML = '';
  for (let p = 0; p < NP; p++) { const c = document.createElement('div'); c.className = 'col'; c.innerHTML = '<h3>place ' + (p + 1) + '</h3>';
    for (const ch of LET) { const i = id(p, ch), d = document.createElement('div'); d.className = 'cell' + (held.has(i) ? ' held' : s[i] ? ' on' : ''); d.textContent = ch; const r = document.createElement('div'); r.className = 'ring'; r.style.borderWidth = (st.ring[i] ? 1.5 + 1.5 * st.ring[i] : 0) + 'px'; d.appendChild(r); c.appendChild(d); }
    g.appendChild(c); }
  document.getElementById('t').value = t; document.getElementById('tl').textContent = 'sweep ' + (t + 1);
  document.getElementById('read').innerHTML = 'Energy <b>' + st.e.toFixed(1) + '</b> · Pulled both ways <b>' + st.strain.toFixed(1) + '</b> · Whole assembly on: <b>' + (st.whole.length ? st.whole.map((a) => '"' + a + '"').join(', ') : 'none') + '</b>';
  document.getElementById('walk').innerHTML = WALK[cur].map((x) => '<p>' + x + '</p>').join('');
}
function stop() { clearInterval(timer); timer = null; document.getElementById('play').textContent = 'Play'; }
document.getElementById('play').onclick = () => { if (timer) return stop(); if (t >= 39) t = 0; document.getElementById('play').textContent = 'Pause'; timer = setInterval(() => { t++; if (t >= 40) { stop(); t = 39; } draw(); }, 350); };
document.getElementById('t').oninput = (e) => { t = +e.target.value; stop(); draw(); };
draw();
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html written');
