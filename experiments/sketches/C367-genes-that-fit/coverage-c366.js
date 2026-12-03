// C367 · the coverage reading applied to C366's saved states (for comparison). node coverage-c366.js
const fs = require('fs'), wrap = (d) => d - Math.round(d), L1 = JSON.parse(fs.readFileSync('/tmp/c366-pos/level1.json')), K = { core: 1, green: 3, red: 0, cap: 2 };
for (const g of ['body-t4', 'body-t2', 'spots', 'rings']) console.log(g, Object.entries(K).map(([e, k]) => { const P = JSON.parse(fs.readFileSync(`/tmp/c366-pos/${g}-${e}.json`)).p, R = L1.filter((p) => p[2] === k);
  return `${e} ${(R.filter((p) => P.some((q) => Math.hypot(wrap(p[0] - q[0]), wrap(p[1] - q[1])) < 0.02)).length / R.length).toFixed(2)}`; }).join(' · '));
