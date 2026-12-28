'use strict';
const Model = (() => {
  const ref = typeof module !== 'undefined' ? require('./reference.js') : Reference;
  function interval(delta, tau, M = 1) {
    if (!(delta > 0 && M > 0 && tau >= 0 && tau <= delta)) throw new RangeError('Observation interval');
    const v1 = 2 * (delta - tau / 3),
      v2 = 2 * (2 * delta - tau / 3);
    return { v1, v2, mu: M / (8 * delta), known: M / v2 };
  }
  function kernel(n, m, delta, tau) {
    return 2 * delta * Math.min(n, m) + (n === m ? (2 * tau) / 3 : tau);
  }
  function scales(N, noise, delta = 1, tau = 0, M = 1) {
    const { mu, known } = interval(delta, tau, M);
    const [a, b] = ref.constants[N];
    return [noise === 'known' ? known : a * mu, noise === 'unknown' ? b * mu : known];
  }
  function ring(k, j, rho, alpha, beta) {
    if (!(Number.isInteger(k) && Number.isInteger(j) && k >= 2 && j > 0 && 2 * j <= k && rho >= 0))
      throw new RangeError('Ring');
    if (!rho) return [0, 0];
    // Multiplication by rho avoids cancellation when k = 2j.
    return [
      (alpha * rho * rho) / (1 + (1 - 1 / k) * rho * rho),
      (2 * j * beta * rho) / ((j - 1) * rho + Math.sqrt((1 - (2 * j) / k) * rho * rho + 2 * j)),
    ];
  }
  function swap(b, g, rho, unit) {
    const limit = (rho * unit) / Math.SQRT2;
    const hPlus = b + limit / 2 + (unit * ((rho * rho) / 4 + 0.5)) / 2,
      hMinus = (unit * ((rho * rho) / 4 - 0.5)) / 2;
    return { limit, hPlus, hMinus, hidden: g <= limit };
  }
  function bridge(a, b, c) {
    const base = 0.75 * (a + c);
    return [base, base + 2 * b];
  }
  function arc(k, f, rho) {
    const m = Math.round(k * f),
      n = k - m;
    if (!(m > 0 && n > 0 && Number.isInteger(k) && Math.abs(m - k * f) < 1e-8 && rho >= 0))
      throw new RangeError('Arc');
    if (rho === 0) return 0;
    // Set the change on the arc to 1/m and the change off it to -q/n.
    // Opposite signs help. Beyond q=1 the negative mass dominates and
    // increases, so that minimising the larger mass only needs [0,1].
    const theta = 1 / (rho * rho) - 1 / k;
    function cost(q) {
      const tr = 1 / m - q / n + theta * (1 - q);
      const disc = Math.hypot(tr, (2 * Math.sqrt((q * k) / (m * n))) / rho);
      return Math.max(1 - 1 / m + (disc + tr) / 2, q * (1 - 1 / n) + (disc - tr) / 2);
    }
    let lo = 0,
      hi = 1;
    for (let i = 0; i < 86; i++) {
      const a = (2 * lo + hi) / 3,
        b = (lo + 2 * hi) / 3;
      if (cost(a) > cost(b)) lo = a;
      else hi = b;
    }
    return 1 / Math.min(cost(0), cost(1), cost((lo + hi) / 2));
  }
  function arcLimit(sigma) {
    return sigma / (1 + sigma);
  }
  function eigen(matrix) {
    // Cyclic Jacobi rotations for real symmetric matrices.
    const A = matrix.map((row) => row.slice()),
      k = A.length;
    const scale = Math.max(...A.flat().map(Math.abs));
    const tol = scale * Number.EPSILON;
    for (let sweep = 0; sweep < 64; sweep++) {
      let done = true;
      for (let p = 0; p < k; p++)
        for (let q = p + 1; q < k; q++) {
          const a = A[p][q];
          if (Math.abs(a) <= tol) continue;
          done = false;
          const z = (A[q][q] - A[p][p]) / (2 * a);
          const t = (z < 0 ? -1 : 1) / (Math.abs(z) + Math.hypot(1, z));
          const c = 1 / Math.hypot(1, t),
            s = t * c;
          A[p][p] -= t * a;
          A[q][q] += t * a;
          A[p][q] = A[q][p] = 0;
          for (let l = 0; l < k; l++)
            if (l !== p && l !== q) {
              const x = A[l][p],
                y = A[l][q];
              A[p][l] = A[l][p] = c * x - s * y;
              A[q][l] = A[l][q] = s * x + c * y;
            }
        }
      if (done) return A.map((r, i) => r[i]).sort((a, b) => a - b);
    }
    throw new Error('Jacobi rotations did not converge.');
  }
  function masses(d, rho) {
    if (!(rho > 0)) throw new RangeError('Apply the monitored-link condition first.');
    const k = d.length,
      u = (Math.sqrt(k) / rho - 1) / k,
      sum = d.reduce((a, b) => a + b, 0);
    const S = d.map((x, i) => d.map((y, j) => (i === j ? x : 0) + u * (x + y) + u * u * sum));
    const ev = eigen(S);
    return [ev.reduce((a, x) => a + Math.max(0, x), 0), ev.reduce((a, x) => a + Math.max(0, -x), 0)];
  }
  function three(x, y) {
    // Decimal input can lie exactly on 3x+y=24 even when the binary
    // evaluation rounds upwards. Compare the displayed decimals as integers.
    if (!(x >= 0 && y >= 0 && x <= 7 && y <= 7)) return { inside: false, excluded: false };
    const decimal = (v) => {
      const [base, p = '0'] = String(v).split('e');
      const [head, tail = ''] = base.split('.');
      return [BigInt(head + tail), tail.length - Number(p)];
    };
    const [a, m] = decimal(x),
      [b, n] = decimal(y),
      k = Math.max(m, n, 0);
    const u = a * 10n ** BigInt(k - m),
      v = b * 10n ** BigInt(k - n),
      r = 24n * 10n ** BigInt(k);
    const closed = 3n * u + v <= r && u + 3n * v <= r;
    const excluded = closed && ((x === 7 && y > 0) || (y === 7 && x > 0));
    return { inside: closed && !excluded, excluded };
  }
  function testChange(d, rho, unknown) {
    // Three sharp slices; d and both masses are expressed in units of mu.
    if (rho === 0) return { verdict: d.every((x) => x === 0) ? 'Hidden' : 'Not hidden', monitored: true };
    const [x, y] = masses(d, rho);
    const margin = unknown
      ? Math.min(7 - x, 7 - y, (24 - 3 * x - y) / 4, (24 - x - 3 * y) / 4)
      : 2 - Math.max(x, y);
    const tol = 1e-9;
    const ok = unknown ? three(x, y).inside : margin >= 0;
    const verdict = Math.abs(margin) <= tol ? 'Boundary check' : ok ? 'Hidden' : 'Not hidden';
    return { x, y, tol, margin, verdict, monitored: false };
  }
  return { interval, kernel, scales, ring, swap, bridge, arc, arcLimit, eigen, masses, three, testChange };
})();
if (typeof module !== 'undefined') module.exports = Model;
