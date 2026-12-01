// Lab substrate · seeded random numbers (mulberry32). One generator, in one place, for every lab experiment.
// Copied into each experiment folder that uses it, so each experiment stays standalone.
'use strict';

function makeRandom(seed) {
  let state = seed | 0;

  // a number in [0, 1)
  function next() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // a whole number in [0, n)
  function below(n) {
    return Math.floor(next() * n);
  }

  // shuffles the array in place (Fisher–Yates) and returns it
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = below(i + 1);
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // k distinct items from the array, in random order
  function choose(array, k) {
    return shuffle([...array]).slice(0, k);
  }

  return { next, below, shuffle, choose };
}

module.exports = { makeRandom };
