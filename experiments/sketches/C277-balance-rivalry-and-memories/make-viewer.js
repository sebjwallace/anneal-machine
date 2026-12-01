// C277 · builds viewer.html (self-contained) from viewer-data.json (rivalry 0.5, tiring 0.02, self-balancing target 0.2
// speed 0.05, sheet 0, last 1,500 sweeps; recorded after the runs, disclosed). node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const data = fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C277 · Memories that keep going</title>
<style>
  :root { --bg:#0f1115; --panel:#181b22; --ink:#e8e6e1; --dim:#9a9890; --line:#2a2e38; --accent:#f2b84b; }
  * { box-sizing:border-box; } body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif; }
  main { max-width:980px; margin:0 auto; padding:20px 16px 40px; }
  h1 { font-size:20px; margin:0 0 4px; } .sub { color:var(--dim); margin:0 0 16px; font-size:14px; }
  .wrap { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:18px; align-items:start; }
  @media (max-width:760px) { .wrap { grid-template-columns:1fr; } }
  canvas { width:100%; aspect-ratio:1; image-rendering:pixelated; background:#000; border-radius:8px; display:block; }
  button { background:var(--panel); color:var(--ink); border:1px solid var(--line); border-radius:6px; padding:7px 12px; font:inherit; font-size:14px; cursor:pointer; }
  .controls { display:flex; gap:6px; align-items:center; margin-top:10px; flex-wrap:wrap; font-size:14px; color:var(--dim); }
  input[type=range] { flex:1; min-width:120px; accent-color:var(--accent); }
  .panel { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:14px; }
  .panel h2 { font-size:14px; margin:0 0 8px; color:var(--accent); font-weight:600; }
  .step { display:none; } .step.on { display:block; } .step p { margin:0 0 8px; }
  .nav { display:flex; justify-content:space-between; margin-top:10px; }
  #trace { width:100%; height:70px; margin-top:10px; background:#0b0d11; border-radius:6px; }
  .stat { margin-top:10px; font-size:13px; color:var(--dim); }
</style></head><body><main>
<h1>Memories that keep going</h1>
<p class="sub">A sheet of 100 overlapping memories. Forty were flashed briefly long before this recording starts; nothing has been held since. Memories that don't belong together rival each other, and each cell slowly makes itself harder to light when it's been busy and easier when it's been quiet. This is 1,500 sweeps of what the sheet does by itself.</p>
<div class="wrap">
  <div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="controls"><button id="play">Pause</button><span>speed</span><input id="speed" type="range" min="1" max="40" value="12"><span id="frame"></span></div>
    <div class="controls"><input id="scrub" type="range" min="0" max="1" value="0"></div>
    <canvas id="trace" width="600" height="70"></canvas>
    <div class="stat" id="stat"></div>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> Each colour is one memory that is at least a quarter lit; its cells that are on show in its colour. Grey dots are cells on that don't make up a lit memory. The strip under the sheet traces how many memories are lit over the 1,500 sweeps, and the line under that says how many different memories have been lit so far.</p></div>
    <div class="step"><p><b>2 · Just watch.</b> Press nothing; let it play. Colours appear, hold for a while, fade, and others appear somewhere else. No cue is held: this is the sheet's own activity.</p></div>
    <div class="step"><p><b>3 · Not a swing.</b> Watch the strip under the sheet. The number lit wanders between a handful and a few dozen; it never jumps to everything or drops to nothing. Without rivalry, the same sheet swung between all and none as one.</p></div>
    <div class="step"><p><b>4 · Visiting the repertoire.</b> Watch the count of different memories climb as it plays: over this stretch the sheet visits most of its 100 memories, a few at a time.</p></div>
    <div class="step"><p><b>5 · Scrub.</b> Drag the bottom slider to jump around, or press <b>Pause</b> and step with the slider, to see one memory hand over to its neighbours.</p></div>
    <div class="nav"><button id="prev">Back</button><span id="stepn" style="color:var(--dim);font-size:13px;align-self:center"></span><button id="next">Next</button></div>
  </div>
</div>
</main>
<script>
const DATA = ${data};
const S = DATA.side, N = S * S, ctx = document.getElementById('c').getContext('2d'), tctx = document.getElementById('trace').getContext('2d');
const frames = DATA.frames.map((b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; });
const on = (f, c) => (f[c >> 3] >> (c & 7)) & 1;
const hue = (i) => { const h = (i * 137.508) % 360, s = 0.7, l = 0.58, k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return [f(0), f(8), f(4)].map((v) => Math.round(v * 255)); };
const lit = frames.map((f) => DATA.memories.map((m) => m.filter((c) => on(f, c)).length / m.length >= 0.25));
const counts = lit.map((l) => l.filter(Boolean).length);
const everBy = []; { const seen = new Set(); lit.forEach((l) => { l.forEach((v, i) => { if (v) seen.add(i); }); everBy.push(seen.size); }); }
let frame = 0, playing = true;
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
const scrub = document.getElementById('scrub'); scrub.max = frames.length - 1;
function draw() {
  const f = frames[frame], owner = new Int16Array(N).fill(-1);
  lit[frame].forEach((v, i) => { if (v) for (const c of DATA.memories[i]) if (on(f, c) && owner[c] < 0) owner[c] = i; });
  for (let c = 0; c < N; c++) { const px = owner[c] >= 0 ? hue(owner[c]) : on(f, c) ? [110, 110, 110] : [10, 11, 14]; img.data.set([px[0], px[1], px[2], 255], c * 4); }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  document.getElementById('frame').textContent = 'sweep ' + (1500 + (frame + 1) * DATA.every) + ' after the last flash';
  document.getElementById('stat').textContent = counts[frame] + ' memories lit now · ' + everBy[frame] + ' different memories lit so far in this recording';
  scrub.value = frame;
  const W = 600, H = 70, top = 100; tctx.clearRect(0, 0, W, H); tctx.strokeStyle = '#f2b84b'; tctx.beginPath();
  counts.forEach((n, i) => { const x = i / (counts.length - 1) * W, y = H - 4 - (n / top) * (H - 8); i ? tctx.lineTo(x, y) : tctx.moveTo(x, y); }); tctx.stroke();
  tctx.fillStyle = '#fff'; tctx.fillRect(frame / (counts.length - 1) * W - 1, 0, 2, H);
}
document.getElementById('play').onclick = (e) => { playing = !playing; e.target.textContent = playing ? 'Pause' : 'Play'; };
scrub.oninput = (e) => { frame = +e.target.value; draw(); };
let last = 0; function tick(t) { const fps = +document.getElementById('speed').value; if (playing && t - last > 1000 / fps) { last = t; frame = (frame + 1) % frames.length; draw(); } requestAnimationFrame(tick); }
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); draw(); requestAnimationFrame(tick);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
