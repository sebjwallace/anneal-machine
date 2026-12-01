// C274 · builds viewer.html (self-contained) from viewer-data.json. node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const data = fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C274 · Connections that grow</title>
<style>
  :root { --bg:#0f1115; --panel:#181b22; --ink:#e8e6e1; --dim:#9a9890; --line:#2a2e38; --accent:#f2b84b; }
  * { box-sizing:border-box; } body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif; }
  main { max-width:980px; margin:0 auto; padding:20px 16px 40px; }
  h1 { font-size:20px; margin:0 0 4px; } .sub { color:var(--dim); margin:0 0 16px; font-size:14px; }
  .wrap { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:18px; align-items:start; }
  @media (max-width:760px) { .wrap { grid-template-columns:1fr; } }
  canvas { width:100%; aspect-ratio:1; image-rendering:pixelated; background:#000; border-radius:8px; display:block; }
  .tabs { display:flex; gap:6px; margin:0 0 10px; flex-wrap:wrap; }
  button { background:var(--panel); color:var(--ink); border:1px solid var(--line); border-radius:6px; padding:7px 12px; font:inherit; font-size:14px; cursor:pointer; }
  button.on { border-color:var(--accent); color:var(--accent); }
  .panel { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:14px; }
  .panel h2 { font-size:14px; margin:0 0 8px; color:var(--accent); font-weight:600; }
  .step { display:none; } .step.on { display:block; } .step p { margin:0 0 8px; }
  .nav { display:flex; justify-content:space-between; margin-top:10px; }
  .scale { margin-top:10px; font-size:13px; color:var(--dim); } .bar { height:10px; border-radius:3px; background:linear-gradient(90deg,#000,#3b1f5c,#a23a5f,#f08a4b,#f9e27a); margin:4px 0; }
  .hist { margin-top:12px; font-size:13px; color:var(--dim); } .row { display:flex; align-items:center; gap:6px; margin:2px 0; } .row b { width:64px; font-weight:400; text-align:right; } .row i { display:block; height:9px; background:var(--accent); border-radius:2px; }
</style></head><body><main>
<h1>Connections that grow</h1>
<p class="sub">No activity. Starting from no connections, a random cell repeatedly picks a partner nearby and connects to it. With rich get richer, cells that already receive many connections are more likely to be picked. Each square is a cell; brightness is how many connections it receives.</p>
<div class="wrap">
  <div>
    <div class="tabs" id="tabs"></div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="scale">receives none <span style="float:right">receives the most (on this map)</span><div class="bar"></div></div>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> Each square is one cell. Black receives no connections; the brighter, the more it receives (scaled to the brightest cell on each map). Under the walkthrough, the bars show how many cells receive how many.</p></div>
    <div class="step"><p><b>2 · Plain random.</b> Press <b>random · reach 4</b>. Every cell receives about the same: an even grey texture, and the bars form one hump around 8. No kinds.</p></div>
    <div class="step"><p><b>3 · Some pull.</b> Press <b>rich-get-richer 1 · reach 4</b>. More contrast: some cells brighter, some dark, but the bars are still one broad hump. A smoother spread, not two kinds.</p></div>
    <div class="step"><p><b>4 · Strong pull, short reach.</b> Press <b>rich-get-richer 2 · reach 4</b>. Now the sheet is a speckle of bright cells in a mostly black field. Look at the bars: a big group receiving nothing, a group receiving the most anything can at this reach, and fewer in between. Two kinds of cell, made by wiring alone: receivers and pure senders.</p></div>
    <div class="step"><p><b>5 · With a cap.</b> Press <b>rich-get-richer 2 · reach 4 · cap 32</b>. Nearly the same picture, with even more cells filled to the cap: limited supply spreads the receiving among more cells but keeps the split.</p></div>
    <div class="step"><p><b>6 · Strong pull, wide reach.</b> Press <b>rich-get-richer 2 · reach 16</b>. Different again: a few blazing giants receive hundreds each, and almost everything else is black. The bars show a long tail rather than two groups. Reach decides whether you get two kinds or a few giants.</p></div>
    <div class="step"><p><b>7 · What didn't happen.</b> The bright cells aren't laid out at regular spacing, the way the spots were in the earlier experiment: they're scattered. The architecture here is in kinds of cell, not in a pattern across the sheet.</p></div>
    <div class="nav"><button id="prev">Back</button><span id="stepn" style="color:var(--dim);font-size:13px;align-self:center"></span><button id="next">Next</button></div>
    <div class="hist" id="hist"></div>
  </div>
</div>
</main>
<script>
const DATA = ${data};
const S = DATA.side, N = S * S, ctx = document.getElementById('c').getContext('2d');
const stops = [[0,0,0],[59,31,92],[162,58,95],[240,138,75],[249,226,122]];
const colour = (t) => { const x = Math.max(0, Math.min(1, t)) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), f = x - i; return stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f)); };
const label = (m) => (m.alpha === 0 ? 'random' : 'rich-get-richer ' + m.alpha) + ' · reach ' + m.reach + (m.cap ? ' · cap ' + m.cap : '');
const bins = [[0,0,'0'],[1,1,'1'],[2,3,'2–3'],[4,7,'4–7'],[8,15,'8–15'],[16,31,'16–31'],[32,63,'32–63'],[64,255,'64–255'],[256,1e9,'256+']];
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
function show(i) {
  const m = DATA.maps[i], max = Math.max(...m.indeg), lmax = Math.log(1 + max);
  for (let c = 0; c < N; c++) { const px = colour(Math.log(1 + m.indeg[c]) / lmax); img.data.set([px[0], px[1], px[2], 255], c * 4); }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  const counts = bins.map(([lo, hi]) => m.indeg.filter((d) => d >= lo && d <= hi).length), top = Math.max(...counts);
  document.getElementById('hist').innerHTML = '<div style="color:var(--ink)">cells receiving (connections)</div>' + bins.map(([, , name], k) => '<div class="row"><b>' + name + '</b><i style="width:' + Math.max(1, Math.round(150 * counts[k] / top)) + 'px"></i><span>' + counts[k] + '</span></div>').join('') + '<div>most received: ' + max + '</div>';
  [...tabs.children].forEach((x, j) => x.classList.toggle('on', j === i));
}
const tabs = document.getElementById('tabs');
DATA.maps.forEach((m, i) => { const b = document.createElement('button'); b.textContent = label(m); b.onclick = () => show(i); tabs.appendChild(b); });
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); show(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
