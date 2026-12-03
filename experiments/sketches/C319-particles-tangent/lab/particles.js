// Particle substrate (C319): particles in a wrapped unit square, the "particle life" force, friction, no noise.
// a(i, j) is how strongly i is drawn to j (negative: pushed away). One function used by run.js; the live page carries a copy of step().
'use strict';

const RMAX = 0.1, BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10;

// force profile at distance r / RMAX = d, pull strength a
function profile(d, a) {
  if (d < BETA) return d / BETA - 1; // universal push apart
  if (d < 1) return a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA));
  return 0;
}

// world: { n, x, y, vx, vy, pull(i, j) }. One step, with a grid of cells RMAX wide (wrapped).
function step(w) {
  const { n, x, y, vx, vy } = w, G = Math.floor(1 / RMAX), head = new Int32Array(G * G).fill(-1), next = new Int32Array(n);
  for (let i = 0; i < n; i++) { const c = Math.floor(y[i] * G) % G * G + Math.floor(x[i] * G) % G; next[i] = head[c]; head[c] = i; }
  const fx = new Float64Array(n), fy = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const cx = Math.floor(x[i] * G) % G, cy = Math.floor(y[i] * G) % G;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j === i) continue;
        let dx = x[j] - x[i], dy = y[j] - y[i];
        dx -= Math.round(dx); dy -= Math.round(dy); // wrapped
        const r = Math.hypot(dx, dy);
        if (r > 0 && r < RMAX) { const f = profile(r / RMAX, w.pull(i, j)); fx[i] += dx / r * f; fy[i] += dy / r * f; }
      }
    }
  }
  for (let i = 0; i < n; i++) {
    vx[i] = vx[i] * FRICTION + fx[i] * RMAX * FORCE * DT;
    vy[i] = vy[i] * FRICTION + fy[i] * RMAX * FORCE * DT;
    x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1;
    y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1;
  }
}

module.exports = { step, profile, RMAX, BETA, DT, FRICTION, FORCE };
