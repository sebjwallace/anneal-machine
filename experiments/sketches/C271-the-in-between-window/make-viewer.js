// C271 · builds viewer.html (self-contained) from viewer-data.json (R 4: β 0.15, 0.25, 0.35, chosen before running)
// and viewer-data-extra.json (R 8: β 0.15, added after the runs, disclosed). node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8'));
const b = JSON.parse(fs.readFileSync(path.join(__dirname, 'viewer-data-extra.json'), 'utf8'));
const data = JSON.stringify({ side: a.side, every: a.every, runs: [...a.runs, ...b.runs] });
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C271 · The in-between window</title>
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
  .legend { margin-top:14px; font-size:13px; color:var(--dim); }
</style></head><body><main>
<h1>The in-between window</h1>
<p class="sub">A blank sheet with no memories: every cell encourages its close neighbours and holds down others farther away (rivalry). Rivalry grows from nothing, is held steady, and then cells that are on together bond. Each colour is one assembly that grew; nobody placed any of them.</p>
<div class="wrap">
  <div>
    <div class="tabs" id="tabs"></div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="controls"><button id="play">Pause</button><button id="stepb">Step</button><span>speed</span><input id="speed" type="range" min="1" max="40" value="15"><span id="frame"></span></div>
    <div class="controls"><input id="scrub" type="range" min="0" max="1" value="0"></div>
    <div class="controls">stage: <span class="stage" id="stage"></span></div>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> Bright dots are cells that are on. Each is coloured by the assembly it ended up in after bonding; white dots joined none. Off cells that belong to an assembly show as a faint version of its colour. Under the sheet, <b>stage</b> tells you where the run is: rivalry growing, rivalry held steady, or bonding.</p></div>
    <div class="step"><p><b>2 · Too little rivalry.</b> Press <b>reach 4 · rivalry 0.15</b>. The sheet floods within a few sweeps and stays fully lit. Encouragement wins everywhere, and with everything on there's nothing to choose between, so nothing bonds.</p></div>
    <div class="step"><p><b>3 · Too much.</b> Press <b>reach 4 · rivalry 0.35</b>. Watch the start: it floods, then as rivalry grows the whole sheet collapses and goes dark, and never relights. The other dead end.</p></div>
    <div class="step"><p><b>4 · The window, short reach.</b> Press <b>reach 4 · rivalry 0.25</b>. Now the flood breaks up into scattered blobs that survive. Watch the stage switch to bonding: the blobs swell and some join up, so assemblies come out uneven, a few large and many small. When tested, these competed: cue two neighbours together and usually only one completed.</p></div>
    <div class="step"><p><b>5 · The window, long reach.</b> Press <b>reach 8 · rivalry 0.15</b>. Drag the bottom slider to the start and play. The flood breaks into spots, and they settle into an even spacing, roughly the same distance apart everywhere, with no one deciding where. Then bonding turns each spot into its own assembly, one colour per spot. Tested, a third of one brought back all of it, with almost nothing spilling over, and neighbours completed side by side.</p></div>
    <div class="step"><p><b>6 · The takeaway.</b> Out of balance there's a flood or darkness. In between, the substrate lays out its own evenly spaced assemblies, and they behave like memories. With rivalry reaching farther, that window was wide (most strengths tried); with short reach it was a narrow sliver.</p></div>
    <div class="nav"><button id="prev">Back</button><span id="stepn" style="color:var(--dim);font-size:13px;align-self:center"></span><button id="next">Next</button></div>
    <div class="legend" id="legend"></div>
  </div>
</div>
</main>
<script>
const DATA = ${data};
const S = DATA.side, N = S * S, ctx = document.getElementById('c').getContext('2d');
const palette = ['#f2b84b','#5ec8e0','#e06a8c','#8bd26a','#b48ef0','#f08a4b','#4be0b0','#e0d24b','#6a8cf0','#f04b6a','#c0e05e','#e08bd2','#4bb0f0','#d2a06a','#7af0e0','#f0c0a0'];
const hex = (h) => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
let run = 0, frame = 0, playing = true;
const decoded = DATA.runs.map((r) => r.frames.map((b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }));
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
const scrub = document.getElementById('scrub');
function draw() {
  const r = DATA.runs[run], bits = decoded[run][frame];
  for (let c = 0; c < N; c++) {
    const on = (bits[c >> 3] >> (c & 7)) & 1, k = r.colour[c], col = k >= 0 ? hex(palette[k % palette.length]) : [235,235,235];
    const px = on ? col : (k >= 0 ? col.map((v) => Math.round(v * 0.14)) : [0,0,0]);
    img.data.set([px[0], px[1], px[2], 255], c * 4);
  }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  const sweep = (frame + 1) * DATA.every;
  document.getElementById('frame').textContent = 'sweep ' + sweep;
  document.getElementById('stage').textContent = frame < r.stages.approach ? 'rivalry growing' : frame < r.stages.hold ? 'rivalry held steady' : 'bonding';
  scrub.value = frame;
}
function legend() { const r = DATA.runs[run]; document.getElementById('legend').textContent = 'reach ' + r.reach + ', rivalry ' + r.beta + ': ' + (r.assemblies.length ? r.assemblies.length + ' assemblies grew (sizes ' + r.assemblies.slice(0, 8).join(', ') + (r.assemblies.length > 8 ? ', …' : '') + ')' : 'no assemblies grew'); }
const tabs = document.getElementById('tabs');
function select(i) { run = i; frame = Math.min(frame, DATA.runs[i].frames.length - 1); scrub.max = DATA.runs[i].frames.length - 1; [...tabs.children].forEach((x, j) => x.classList.toggle('on', j === i)); legend(); draw(); }
DATA.runs.forEach((r, i) => { const b = document.createElement('button'); b.textContent = 'reach ' + r.reach + ' · rivalry ' + r.beta; b.onclick = () => select(i); tabs.appendChild(b); });
document.getElementById('play').onclick = (e) => { playing = !playing; e.target.textContent = playing ? 'Pause' : 'Play'; };
document.getElementById('stepb').onclick = () => { playing = false; document.getElementById('play').textContent = 'Play'; frame = (frame + 1) % DATA.runs[run].frames.length; draw(); };
scrub.oninput = (e) => { frame = +e.target.value; draw(); };
let last = 0; function tick(t) { const fps = +document.getElementById('speed').value; if (playing && t - last > 1000 / fps) { last = t; frame = (frame + 1) % DATA.runs[run].frames.length; draw(); } requestAnimationFrame(tick); }
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); select(0); requestAnimationFrame(tick);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
