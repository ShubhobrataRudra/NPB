'use strict';
const assert = require('node:assert/strict');
const M = require('../model.js'),
  R = require('../reference.js');
let tests = 0;
function near(a, b, tol = 2e-12) {
  tests++;
  assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), a + ' differs from ' + b);
}
for (const [delta, tau] of [
  [1, 0],
  [0.5, 0.5],
  [0.7, 0.2],
  [2, 1.45],
]) {
  const { v1, v2 } = M.interval(delta, tau);
  for (const m of [1, 2]) {
    const k = (a, b) => M.kernel(a, b, delta, tau);
    near(k(3, 3) + k(3 + m, 3 + m) - 2 * k(3, 3 + m), m === 1 ? v1 : v2);
  }
}
assert.throws(() => M.interval(1, 1.1), RangeError);
assert.deepEqual(M.bridge(1, 0.4, 0.75), [1.3125, 2.1125]);
assert.deepEqual(M.ring(6, 1, 0, 1, 1), [0, 0]);
assert.throws(() => M.ring(5, 3, 0.5, 1, 1), RangeError);
assert.equal(M.testChange([0, 0], 0, true).verdict, 'Hidden');
assert.equal(M.testChange([1, -1], 0, true).verdict, 'Not hidden');
assert.equal(M.testChange([1, 0], Math.sqrt(2 / 3), false).verdict, 'Boundary check');
for (const [x, y, ok] of [
  [6, 6, true],
  [7, 0, true],
  [7, 3, false],
  [7, 0.0001, false],
  [7.01, 0, false],
  [6.9, 3.3, true],
  [6.9, 3.31, false],
  [0, 0, true],
  [-1, 0, false],
]) {
  assert.equal(M.three(x, y).inside, ok);
  assert.equal(M.three(y, x).inside, ok);
}
const limit = M.swap(0.25, 0, 0.6, 0.25);
near(limit.limit, 0.6 / (4 * Math.SQRT2));
near(limit.hPlus, 0.3767830085889911);
near(limit.hMinus, -0.05125);
assert.equal(M.swap(0.25, limit.limit, 0.6, 0.25).hidden, true);
assert.equal(M.swap(0.25, limit.limit + 1e-10, 0.6, 0.25).hidden, false);
for (const k of [2, 3, 6, 9, 12])
  for (const rho of [0.015, 0.2, 0.6, 1.5, 3.5]) {
    const d = Array.from({ length: k }, (_, i) => Math.sin(i + 1));
    const [x, y] = M.masses(d, rho);
    near(x - y, (1 + 1 / rho ** 2 - 1 / k) * d.reduce((a, b) => a + b, 0), 2e-11);
    const [a, b] = M.masses(
      [...d].reverse().map((q) => -q),
      rho,
    );
    near(a, y, 2e-11);
    near(b, x, 2e-11);
    for (let j = 1; 2 * j <= k; j++) {
      const c = d.map((_, i) => (i < j ? 1 : i < 2 * j ? -1 : 0));
      const [p, n] = M.masses(c, rho);
      const [total, contrast] = M.ring(k, j, rho, 1, 1);
      near(p, n);
      near(p * contrast, 2 * j);
      near(total, 1 / (1 + rho ** -2 - 1 / k));
    }
  }
for (const n of Object.keys(R.constants)) {
  const [a, b] = M.scales(n, 'unknown', 1, 0, 8);
  if (n === 'inf') near(b, Math.PI);
  else if (+n % 2 === 0) near(b, n * Math.tan(Math.PI / n));
  near(M.scales(n, 'strength', 1, 0, 8)[0], a);
  near(M.scales(n, 'strength', 1, 0, 8)[1], 2);
  near(M.scales(n, 'unknown', 1, 0.8, 8)[1], b);
  if (R.regions[n]) {
    const p = R.regions[n];
    assert.equal(p.length, 35);
    near(p[0][0], a, 2e-5);
    near(p[17][0], b, 2e-5);
  }
}
assert.equal(R.orders.length, 25);
for (const [, bridge, ring, tetrahedron] of R.orders) {
  near(bridge, 1, 1e-6);
  assert.ok(ring > 0 && tetrahedron > 0);
}
assert.equal(R.arcs.length, 78);
let worst = 0;
for (const [k, f, z, w] of R.arcs) {
  const estimate = M.arc(k, f, z / Math.sqrt(k * f * (1 - f)));
  const relative = Math.abs(estimate / w - 1);
  worst = Math.max(worst, relative);
  assert.ok(relative < 1e-6);
}
console.log(
  tests +
    ' numerical comparisons passed. All 78 arc widths agree within a relative error of ' +
    worst.toExponential(4) +
    '.',
);
