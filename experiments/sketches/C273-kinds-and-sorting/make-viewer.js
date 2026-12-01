// C273 · builds viewer.html (self-contained) from viewer-data.json. node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const data = fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C273 · Kinds and sorting</title>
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
  .controls { display:flex; gap:6px; align-items:center; margin-top:10px; flex-wrap:wrap; font-size:14px; color:var(--dim); }
  input[type=range] { flex:1; min-width:120px; accent-color:var(--accent); }
  .panel { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:14px; }
  .panel h2 { font-size:14px; margin:0 0 8px; color:var(--accent); font-weight:600; }
  .step { display:none; } .step.on { display:block; } .step p { margin:0 0 8px; }
  .nav { display:flex; justify-content:space-between; margin-top:10px; }
  .key { display:flex; gap:14px; margin-top:12px; font-size:13px; color:var(--dim); } .sw { display:inline-block; width:12px; height:12px; border-radius:2px; vertical-align:-1px; margin-right:5px; }
</style></head><body><main>
<h1>Kinds and sorting</h1>
<p class="sub">No activity, no memories. Identical cells signal to their neighbours, and each becomes one of two kinds (orange A or blue B). Then cells that stick to their own kind more than to the other are allowed to swap places.</p>
<div class="wrap">
  <div>
    <div class="tabs" id="tabs"></div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="controls" id="playrow"><button id="play">Pause</button><span>speed</span><input id="speed" type="range" min="1" max="30" value="10"><span id="frame"></span></div>
    <div class="controls" id="scrubrow"><input id="scrub" type="range" min="0" max="1" value="0"></div>
    <div class="key"><span><span class="sw" style="background:#f2a03c"></span>kind A</span><span><span class="sw" style="background:#2f4c7a"></span>kind B</span></div>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> Each square is a cell, coloured by its kind. All cells start the same. Each one turns its own signal down when its neighbours' signal is high, so a cell that edges ahead pushes its neighbours the other way. The top row of buttons shows where that ends up; the bottom row shows cells then sorting by stickiness.</p></div>
    <div class="step"><p><b>2 · Short reach.</b> Press <b>kinds · reach 1</b>. Cells listen only to their immediate neighbours, and the sheet splits into a fine salt-and-pepper mix, A and B alternating almost cell by cell. Different kinds from identical starts.</p></div>
    <div class="step"><p><b>3 · A bit farther.</b> Press <b>kinds · reach 2</b>. Now the kinds form a fine, very regular maze of stripes. The same rule, listening a little farther, gives a different texture.</p></div>
    <div class="step"><p><b>4 · Too far.</b> Press <b>kinds · reach 3</b>. Blank: every cell settled at the same in-between level, so nothing became anything. Listening too widely averages the differences away. The kinds only appear in a balance.</p></div>
    <div class="step"><p><b>5 · Sorting.</b> Press <b>sorting · medium</b> and watch from the start (drag the bottom slider to the left). The maze from step 3 breaks up as cells swap places, and orange gathers into blobs with borders: regions of one kind. The numbers showed that a lighter stickiness sorted even further, and a very strong one froze cells in place.</p></div>
    <div class="step"><p><b>6 · Unequal stickiness.</b> Press <b>sorting · A stickier</b>, then <b>sorting · B stickier</b>. Compare the shapes the orange regions take when orange is the stickier kind and when blue is. In biology, the less sticky kind tends to end up on the outside.</p></div>
    <div class="step"><p><b>7 · Not shown here.</b> In the other version, cells never moved; only their connections were allowed to sort. The connections sorted strongly by kind (up to 95% joined like to like) while the cells stayed scattered, and each kind stayed one network spanning the whole sheet: two networks threaded through the same space.</p></div>
    <div class="nav"><button id="prev">Back</button><span id="stepn" style="color:var(--dim);font-size:13px;align-self:center"></span><button id="next">Next</button></div>
  </div>
</div>
</main>
<script>
const DATA = ${data};
const S = DATA.side, N = S * S, ctx = document.getElementById('c').getContext('2d');
const A = [242,160,60], B = [47,76,122];
const dec = (b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
const views = [...DATA.stage1.map((r) => ({ label: 'kinds · reach ' + r.reach, frames: [dec(r.map)] })), ...DATA.moving.map((r) => ({ label: 'sorting · ' + r.arm, frames: r.frames.map(dec) }))];
let view = 0, frame = 0, playing = true;
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
const scrub = document.getElementById('scrub');
function draw() {
  const bits = views[view].frames[frame];
  for (let c = 0; c < N; c++) { const px = (bits[c >> 3] >> (c & 7)) & 1 ? A : B; img.data.set([px[0], px[1], px[2], 255], c * 4); }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  const moving = views[view].frames.length > 1;
  document.getElementById('frame').textContent = moving ? 'sweep ' + frame * DATA.every : '';
  document.getElementById('playrow').style.visibility = document.getElementById('scrubrow').style.visibility = moving ? 'visible' : 'hidden';
  scrub.value = frame;
}
const tabs = document.getElementById('tabs');
function select(i) { view = i; frame = 0; scrub.max = views[i].frames.length - 1; [...tabs.children].forEach((x, j) => x.classList.toggle('on', j === i)); draw(); }
views.forEach((v, i) => { const b = document.createElement('button'); b.textContent = v.label; b.onclick = () => select(i); tabs.appendChild(b); });
document.getElementById('play').onclick = (e) => { playing = !playing; e.target.textContent = playing ? 'Pause' : 'Play'; };
scrub.oninput = (e) => { frame = +e.target.value; draw(); };
let last = 0; function tick(t) { const fps = +document.getElementById('speed').value; const n = views[view].frames.length; if (playing && n > 1 && t - last > 1000 / fps) { last = t; frame = (frame + 1) % n; draw(); } requestAnimationFrame(tick); }
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); select(0); requestAnimationFrame(tick);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
