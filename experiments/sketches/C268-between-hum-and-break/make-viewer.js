// C268 · builds viewer.html (self-contained) from viewer-data.json written by run.js
// node make-viewer.js
'use strict';
const fs = require('fs'), path = require('path');
const data = fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>C268 · Between hum and break</title>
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
  .legend { margin-top:14px; font-size:13px; color:var(--dim); } .legend div { display:flex; gap:8px; align-items:center; margin:3px 0; }
  .sw { width:12px; height:12px; border-radius:2px; flex:none; }
</style></head><body><main>
<h1>Between hum and break</h1>
<p class="sub">Forty memories cued at once on a 64 × 64 sheet, each tiring and blinking. Rivalry between neighbours that don't belong together is turned up from none to full. Each colour is a region: memories that blink in step with each other.</p>
<div class="wrap">
  <div>
    <div class="tabs" id="tabs"></div>
    <canvas id="c" width="512" height="512"></canvas>
    <div class="controls">
      <button id="play">Pause</button><button id="stepb">Step</button>
      <span>speed</span><input id="speed" type="range" min="1" max="30" value="10">
      <span id="frame"></span>
    </div>
    <div class="controls"><input id="scrub" type="range" min="0" max="299" value="0"></div>
  </div>
  <div class="panel">
    <h2>Walkthrough</h2>
    <div class="step on"><p><b>1 · What you're looking at.</b> Every bright dot is a cell that's on. Cells are coloured by the region their memory ended up in: memories in the same colour blink in step. Light grey memories joined no region. Very dark grey dots are held cue cells, always on (dimmed so they don't drown the rest). Dull brown dots are cells of memories nobody cued, lit for a moment. Off cells of active memories show as a faint version of their colour, so you can see where each region lives.</p></div>
    <div class="step"><p><b>2 · No rivalry.</b> Press <b>no rivalry</b> at the top. Watch a colour: whole patches flash on and off together. Memories that share cells pull each other into step, and the pull runs along chains of overlap, so a region can stretch a long way. The sheet is on most of the time and blinks quickly.</p></div>
    <div class="step"><p><b>3 · Different regions, different beats.</b> Still with no rivalry, compare the two biggest colours. They don't flash together. On this sheet they happen to share a pace (both about every 40 sweeps, see the list under the walkthrough) but at different moments, and smaller regions keep slower beats of their own. So even with no rivalry this is a patchwork of regions, not one hum over everything.</p></div>
    <div class="step"><p><b>4 · Light rivalry.</b> Press <b>rivalry 0.35</b>. The colours are mostly gone: regions have shrunk to two or three memories, and most memories are grey, blinking on their own. Press <b>Pause</b> and <b>Step</b> through a few sweeps: neighbouring memories no longer light together, but they don't neatly take turns either.</p></div>
    <div class="step"><p><b>5 · Full rivalry.</b> Press <b>rivalry 1</b>. Less is on at any moment, and memories flicker on and off at irregular times, each interrupted by different rivals around it. Compare with no rivalry: the sheet has gone from patches that pulse together to scattered, independent flickering.</p></div>
    <div class="step"><p><b>6 · The takeaway.</b> Sharing cells pulls memories into step; rivalry pushes them apart. Even a little rivalry breaks up regions quickly, and there's no sudden jump: it falls apart gradually. The scrub bar lets you go back to any moment of the 300 sweeps recorded.</p></div>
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
const names = { 0: 'no rivalry', 0.35: 'rivalry 0.35', 1: 'rivalry 1' };
let run = 0, frame = 0, playing = true, acc = 0;
const decoded = DATA.runs.map((r) => r.frames.map((b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }));
const img = ctx.createImageData(S, S), off = document.createElement('canvas'); off.width = off.height = S; const octx = off.getContext('2d');
function colourOf(r, c) { const k = r.colour[c]; if (r.held[c]) return [40,40,50]; if (k >= 0) return hex(palette[k % palette.length]); if (k === -1) return [215,215,215]; return [110,80,60]; }
function draw() {
  const r = DATA.runs[run], bits = decoded[run][frame];
  for (let c = 0; c < N; c++) {
    const on = (bits[c >> 3] >> (c & 7)) & 1, col = colourOf(r, c), k = r.colour[c];
    let px = [0,0,0];
    if (on) px = col; else if (k >= -1) px = col.map((v) => Math.round(v * 0.13));
    img.data.set([px[0], px[1], px[2], 255], c * 4);
  }
  octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, 512, 512);
  document.getElementById('frame').textContent = 'sweep ' + (201 + frame);
  document.getElementById('scrub').value = frame;
}
function legend() {
  const r = DATA.runs[run];
  document.getElementById('legend').innerHTML = '<div style="color:var(--ink)">' + names[r.beta] + ': regions (memories · period)</div>' +
    r.regions.map((g, i) => '<div><span class="sw" style="background:' + palette[i % palette.length] + '"></span>' + g.size + ' memories · ' + g.rhythm + ' sweeps</div>').join('') +
    '<div><span class="sw" style="background:#d7d7d7"></span>' + r.alone + (r.alone === 1 ? ' memory' : ' memories') + ' alone</div>';
}
const tabs = document.getElementById('tabs');
DATA.runs.forEach((r, i) => { const b = document.createElement('button'); b.textContent = names[r.beta]; b.onclick = () => { run = i; [...tabs.children].forEach((x, j) => x.classList.toggle('on', j === i)); legend(); draw(); }; tabs.appendChild(b); });
tabs.children[0].classList.add('on');
document.getElementById('play').onclick = (e) => { playing = !playing; e.target.textContent = playing ? 'Pause' : 'Play'; };
document.getElementById('stepb').onclick = () => { playing = false; document.getElementById('play').textContent = 'Play'; frame = (frame + 1) % DATA.frames; draw(); };
document.getElementById('scrub').oninput = (e) => { frame = +e.target.value; draw(); };
let last = 0; function tick(t) { const fps = +document.getElementById('speed').value; if (playing && t - last > 1000 / fps) { last = t; frame = (frame + 1) % DATA.frames; draw(); } requestAnimationFrame(tick); }
const steps = [...document.querySelectorAll('.step')]; let si = 0;
function showStep() { steps.forEach((s, i) => s.classList.toggle('on', i === si)); document.getElementById('stepn').textContent = (si + 1) + ' of ' + steps.length; }
document.getElementById('prev').onclick = () => { si = Math.max(0, si - 1); showStep(); };
document.getElementById('next').onclick = () => { si = Math.min(steps.length - 1, si + 1); showStep(); };
showStep(); legend(); draw(); requestAnimationFrame(tick);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'viewer.html'), html);
console.log('viewer.html', Math.round(html.length / 1024), 'KB');
