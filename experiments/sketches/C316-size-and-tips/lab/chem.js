// C306 · Lab chemistry on the sheet: fields of concentration on a W × H grid of cells, with diffusion (the discrete
// Laplacian, zero flux at the edges: nothing leaks off the sheet) and per-cell reactions, stepped with explicit Euler.
// No gates, no wiring: a new, separate lab substrate.
'use strict';

function makeSheet(W, H) {
  const N = W * H;
  const at = (x, y) => y * W + x;
  // neighbours for the Laplacian, clamped at the edges (zero flux)
  const nb = new Int32Array(N * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y);
    nb[c * 4] = at(Math.max(0, x - 1), y); nb[c * 4 + 1] = at(Math.min(W - 1, x + 1), y);
    nb[c * 4 + 2] = at(x, Math.max(0, y - 1)); nb[c * 4 + 3] = at(x, Math.min(H - 1, y + 1));
  }
  function laplacian(f, out) {
    for (let c = 0; c < N; c++) out[c] = f[nb[c * 4]] + f[nb[c * 4 + 1]] + f[nb[c * 4 + 2]] + f[nb[c * 4 + 3]] - 4 * f[c];
    return out;
  }
  return { W, H, N, at, laplacian, xy: (c) => [c % W, Math.floor(c / W)] };
}

// a standard normal draw from a uniform stream
function normal(random) { return Math.sqrt(-2 * Math.log(1 - random.next())) * Math.cos(2 * Math.PI * random.next()); }

module.exports = { makeSheet, normal };
