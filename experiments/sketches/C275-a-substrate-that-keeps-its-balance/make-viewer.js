// C275 · builds viewer.html (self-contained) from viewer-data-off.json and viewer-data-0.1.json. node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const off = JSON.parse(fs.readFileSync(path.join(__dirname, 'viewer-data-off.json'), 'utf8'));
const on = JSON.parse(fs.readFileSync(path.join(__dirname, 'viewer-data-0.1.json'), 'utf8'));
const data = JSON.stringify({ side: off.side, every: off.every, runs: [...off.runs, ...on.runs] });
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C275 · A substrate that keeps its balance</title>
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
  .stage { font-weight:600; color:var(--accent); }
  .panel { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:14px; }
  .panel h2 { font-size:14px; margin:0 0 8px; color:var(--accent); font-weight:600; }
  .step { display:none; } .step.on { display:block; } .step p { margin:0 0 8px; }
  .nav { display:flex; justify-content:space-between; margin-top:10px; }
  #trace { width:100%; height:70px; margin-top:10px; background:#0b0d11; border-radius:6px; }
</style></head><body><main>
<h1>A substrate that keeps its balance</h1>
<p class="sub">A blank sheet where each cell encourages its near neighbours and rivals farther ones. With self-balancing on, each cell slowly makes itself harder to light when it has been busy and easier when it has been quiet; nothing sees the whole sheet. At sweep 1,500 everything is switched off (a wipe); at 2,000 everything is switched on (a flood).</p>
<div class="wrap">
  <div>
    <div class="tabs" id="tabs"></div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="controls"><button id="play">Pause</button><button id="mode">Show each cell's sensitivity</button><span>speed</span><input id="speed" type="range" min="1" max="40" value="15"><span id="frame"></span></div>
    <div class="controls"><input id="scrub" type="range" min="0" max="1" value="0"></div>
    <div class="controls">stage: <span class="stage" id="stage"></span></div>
    <canvas id="trace" width="600" height="70"></canvas>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> White cells are on. The strip under the sheet traces how many cells are on through the whole run; the marker shows where you are. Under the sheet, <b>stage</b> tells you when the wipe and the flood happen.</p></div>
    <div class="step"><p><b>2 · Strong rivalry, no balancing.</b> Press <b>rivalry 0.35 · balancing off</b>. A few scraps survive the start, then it goes dark for good. The wipe and the flood change nothing: dark stays dark. This is the dead state on the strong side.</p></div>
    <div class="step"><p><b>3 · Strong rivalry, balancing on.</b> Press <b>rivalry 0.35 · balancing on</b>. It starts the same, nearly dark. Then watch the trace climb: quiet cells make themselves easier to light, and spots appear and fill in over about a thousand sweeps. At the wipe it goes black, then comes back within a couple of hundred sweeps; at the flood it goes white, then settles back to spots. It keeps finding the same balance.</p></div>
    <div class="step"><p><b>4 · Weak rivalry, no balancing.</b> Press <b>rivalry 0.1 · balancing off</b>. The sheet floods and stays flooded; the wipe darkens it until the flood lights it again. The dead state on the weak side.</p></div>
    <div class="step"><p><b>5 · Weak rivalry, balancing on: where it fails.</b> Press <b>rivalry 0.1 · balancing on</b> and watch the trace. It floods, and because every cell is equally busy, they all make themselves harder to light in step, until around sweep 400 the whole sheet drops dark at once and stays dark. With too little rivalry to make cells differ, they regulate in unison and overshoot together.</p></div>
    <div class="step"><p><b>6 · Each cell's sensitivity.</b> On <b>rivalry 0.35 · balancing on</b>, press <b>Show each cell's sensitivity</b>. Bright cells have made themselves easier to light, dark ones harder, by the end of sweep 1,500. Differences are modest; whether they line up with the spots is something to look at, not something the numbers measured.</p></div>
    <div class="nav"><button id="prev">Back</button><span id="stepn" style="color:var(--dim);font-size:13px;align-self:center"></span><button id="next">Next</button></div>
  </div>
</div>
</main>
<script>
const DATA = ${data};
const S = DATA.side, N = S * S, ctx = document.getElementById('c').getContext('2d'), tctx = document.getElementById('trace').getContext('2d');
const dec = (b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
const runs = DATA.runs.map((r) => { const frames = r.frames.map(dec); return { ...r, frames, counts: frames.map((f) => { let n = 0; for (const x of f) for (let k = 0; k < 8; k++) n += (x >> k) & 1; return n; }) }; });
let run = 0, frame = 0, playing = true, showOffsets = false;
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
const scrub = document.getElementById('scrub');
function draw() {
  const r = runs[run];
  if (showOffsets && r.balancing) {
    const o = r.offsets, lo = Math.min(...o), hi = Math.max(...o);
    for (let c = 0; c < N; c++) { const t = hi > lo ? (hi - o[c]) / (hi - lo) : 0.5, v = Math.round(255 * t); img.data.set([v, Math.round(v * 0.85), Math.round(v * 0.5), 255], c * 4); }
  } else {
    const bits = r.frames[frame];
    for (let c = 0; c < N; c++) { const v = (bits[c >> 3] >> (c & 7)) & 1 ? 240 : 14; img.data.set([v, v, v, 255], c * 4); }
  }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  const sweep = (frame + 1) * DATA.every;
  document.getElementById('frame').textContent = showOffsets && r.balancing ? 'sensitivity at sweep 1,500' : 'sweep ' + sweep;
  document.getElementById('stage').textContent = sweep <= 1500 ? 'settling' : sweep <= 2000 ? 'after the wipe' : 'after the flood';
  scrub.value = frame;
  const W = 600, H = 70; tctx.clearRect(0, 0, W, H); tctx.strokeStyle = '#f2b84b'; tctx.beginPath();
  r.counts.forEach((n, i) => { const x = i / (r.counts.length - 1) * W, y = H - 4 - (n / N) * (H - 8); i ? tctx.lineTo(x, y) : tctx.moveTo(x, y); }); tctx.stroke();
  tctx.fillStyle = '#555'; [1500, 2000].forEach((s) => tctx.fillRect(s / 2500 * W, 0, 1, H));
  tctx.fillStyle = '#fff'; tctx.fillRect(frame / (r.counts.length - 1) * W - 1, 0, 2, H);
  document.getElementById('mode').style.visibility = r.balancing ? 'visible' : 'hidden';
}
const tabs = document.getElementById('tabs');
const order = [1, 3, 0, 2].filter((i) => i < runs.length);
function select(i) { run = i; showOffsets = false; document.getElementById('mode').textContent = "Show each cell's sensitivity"; scrub.max = runs[i].frames.length - 1; [...tabs.children].forEach((x) => x.classList.toggle('on', +x.dataset.i === i)); draw(); }
order.forEach((i) => { const r = runs[i], b = document.createElement('button'); b.dataset.i = i; b.textContent = 'rivalry ' + r.beta + ' · balancing ' + (r.balancing ? 'on' : 'off'); b.onclick = () => select(i); tabs.appendChild(b); });
document.getElementById('play').onclick = (e) => { playing = !playing; e.target.textContent = playing ? 'Pause' : 'Play'; };
document.getElementById('mode').onclick = (e) => { showOffsets = !showOffsets; e.target.textContent = showOffsets ? 'Show activity' : "Show each cell's sensitivity"; draw(); };
scrub.oninput = (e) => { frame = +e.target.value; draw(); };
let last = 0; function tick(t) { const fps = +document.getElementById('speed').value; if (playing && !showOffsets && t - last > 1000 / fps) { last = t; frame = (frame + 1) % runs[run].frames.length; draw(); } requestAnimationFrame(tick); }
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); select(order[0]); requestAnimationFrame(tick);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
