'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const icons = {
    book: 'M12 6C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 2v14',
    layers: 'M12 3 2 8l10 5 10-5-10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
    download: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
    down: 'm6 9 6 6 6-6',
    expand: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
    sliders:
      'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    reset: 'M4 10a8 8 0 1 1 2 8M4 4v6h6',
    code: 'm7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18',
    external: 'M6 18 18 6H7m11 0v11',
    close: 'M5 5l14 14M5 19 19 5',
    print: 'M6 9V3h12v6m-12 8H3V9h18v8h-3m-12-3h12v7H6z',
    next: 'M4 12h16m-7-7 7 7-7 7',
    prev: 'M20 12H4m7-7-7 7 7 7',
    drag: 'M2 12h20M7 7l-5 5 5 5m10-10 5 5-5 5',
    image: 'M3 4h18v16H3zM3 17l6-7 4 5 3-3 5 5M16 8h.1',
    point: 'm4 3 16 7-7 3-3 7zM14 14l6 6',
    info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8v.1',
  };
  const icon = (k) =>
    '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>';
  $$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  const sym = (a, b = '') => '<i>' + a + (b !== '' ? '<sub>' + b + '</sub>' : '') + '</i>';
  const D = sym('D', 'e'),
    v2 = sym('v', '2'),
    omega = 'ω<sub>⋆</sub>',
    alpha = 'α<sub>⋆</sub>',
    beta = 'β<sub>⋆</sub>',
    M = '<i>M</i>',
    unit = M + '/' + v2;
  const eq = (t) =>
    '<div class="eq">' + t.replaceAll('&emsp;', '<wbr><span class="space"></span>') + '</div>';
  const num = (x, n = 4) => (Number.isFinite(x) ? x.toFixed(n).replace(/^-/, '−') : '–');
  const sig = (x) =>
    x === 0
      ? '0'
      : Number(x.toPrecision(5))
          .toString()
          .replace('e-', ' × 10<sup>−')
          .replace(/(10<sup>−\d+)$/, '$1</sup>');
  const keys = Object.keys(Reference.constants);
  const displayN = (n) => (n === 'inf' ? '∞' : n === 'known' ? 'Known noise' : n);
  const figureNames = ['Spatial observations', 'Networks', 'The ring', 'Time slices'];
  const plates = [
    {
      files: ['1'],
      title: 'Spatial observations on a ring of six links',
      caption:
        'Each link retains its coupling ' +
        D +
        ', indicated by its thickness and shade, over the three slices. The arrows at the sites indicate the gauge frames. The probe records one component of the external field ' +
        sym('B', 'n') +
        ' on the middle slice.',
    },
    {
      files: ['2a', '2b'],
      title: 'Dependence of the hidden width on the unmonitored flux',
      caption:
        '(a) The highlighted link belongs to a dumbbell, a ring or a tetrahedron. (b) For known noise the width of its coupling, in units of ' +
        unit +
        ', has order 1, ρ and ρ², respectively, as ρ ↓ 0. Each member of the chosen loop basis has an independent flux response of amplitude ρ. Equations (11) and (8) define ' +
        M +
        ' and ' +
        v2 +
        '.',
    },
    {
      files: ['3a', '3b'],
      title: 'Hidden changes on a ring with known noise, in units of ' + unit,
      caption:
        '(a) The total ' +
        sym('d', 1) +
        ' + ' +
        sym('d', 2) +
        ' and the difference ' +
        sym('d', 1) +
        ' − ' +
        sym('d', 2) +
        ' on a two-link ring. The outlines show the sections at ρ = 0.25 and 0.6 and their projections onto the base. The points mark the limiting swaps in (37). (b) The width of an arc occupying a fraction <i>f</i> = 1/2 (filled symbols) or <i>f</i> = 1/8 (open symbols) of a ring of <i>k</i> links. The surface represents the limit in Theorem 5.2(b).',
    },
    {
      files: ['4'],
      title: 'Spectral masses ' + sym('t', '+') + ' and ' + sym('t', '−') + ' in units of μ = ' + M + '/(8Δ)',
      caption:
        'The separate levels show the three-slice region, the closures of the regions for <i>N</i> = 4, 6, their limiting region as <i>N</i> → ∞, and the square for known noise and sharp slices. For <i>N</i> = 3 the dashed segments exclude their interiors and the open points mark excluded endpoints. The filled points on the diagonal give the suprema β<sub>u</sub>/μ.',
    },
  ];
  const views = [
    [
      'spatial-records',
      0,
      'Spatial observations',
      plates[0].title,
      'Drag to rotate the ring or select a link.',
    ],
    [
      'networks',
      1,
      'Hidden width',
      'Dependence of the hidden width on the unmonitored flux',
      'Select a point on any of the three curves.',
    ],
    [
      'closed-loops',
      1,
      'Closed loops',
      'Two loops joined by one bridge',
      'The two exponents differ by twice the bridge coupling.',
    ],
    ['the-ring', 2, 'Sharp widths', 'Sharp widths on the ring', 'The curves give widths in coupling units.'],
    ['swap', 2, 'Swapping two couplings', 'Swapping two couplings', 'Both axes are in units of M/v₂.'],
    [
      'arcs',
      2,
      'Arc width',
      'Hidden width of an arc',
      'Select a point to compare it with the limiting width.',
    ],
    [
      'time-slices',
      3,
      'Spectral masses',
      'Noise covariance and the number of slices',
      'Select a level in the key to inspect its boundary.',
    ],
    [
      'hidden-changes',
      3,
      'Hidden changes',
      'The criterion for a change on six links',
      'The outlined point gives the two spectral masses.',
    ],
    [
      'width-ratios',
      3,
      'Width ratios',
      'Axis and diagonal suprema for unknown noise',
      'The abscissae are the listed record lengths.',
    ],
  ];
  const initial = [
    { D: [1.2, 3, 1.9, 4.2, 1.4, 2.5], e: 3, frames: true, field: true, probe: true, angle: 0 },
    { index: 12 },
    { a: 1, b: 0.4, c: 0.75 },
    { k: 6, j: 1, rho: 0.6, N: '4', noise: 'known', M: 1, delta: 1, tau: 0 },
    { rho: 0.6, b: 0.25, g: 0.1 },
    { index: 6, k: 128, f: 0.5 },
    { N: '3', all: true, x: 6, y: 6 },
    { rho: 0.6, d: [1, -1, 0, 0, 0, 0], unknown: true },
    { N: '4', tau: 0 },
  ];
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const state = clone(initial);
  let mode = 0,
    s = state[0],
    chapter = 0,
    snapshot = {},
    data = [],
    fields = {};
  function read(key) {
    return key === 'D' ? s.D[s.e] : key.startsWith('d_') ? s.d[+key.slice(2)] : s[key];
  }
  const row = (name, value) =>
    '<div class="row"><span>' + name + '</span><strong class="value">' + value + '</strong></div>';
  const hint = (t) => '<p class="hint">' + t + '</p>';
  const badge = (text, warn = false) =>
    '<span class="badge' + (warn ? ' warn' : '') + '">' + text + '</span>';
  const output = (key, text) => '<output for="i-' + key + '" id="o-' + key + '">' + text + '</output>';
  const input = (key, title, min, max, step, format = (v) => String(v), lo = min, hi = max) => {
    fields[key] = format;
    return (
      '<div><div class="row"><label for="i-' +
      key +
      '">' +
      title +
      '</label>' +
      output(key, format(read(key))) +
      '</div>' +
      '<input type="range" id="i-' +
      key +
      '" data-key="' +
      key +
      '" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '" value="' +
      read(key) +
      '">' +
      '<div class="ends"><span>' +
      lo +
      '</span><span>' +
      hi +
      '</span></div></div>'
    );
  };
  function toggle(key, name) {
    return (
      '<label class="switch"><span>' +
      name +
      '</span><input type="checkbox" role="switch" data-key="' +
      key +
      '" id="i-' +
      key +
      '" ' +
      (s[key] ? 'checked' : '') +
      '></label>'
    );
  }
  function select(key, name, arr) {
    return (
      '<div class="row"><label for="i-' +
      key +
      '">' +
      name +
      '</label><select data-key="' +
      key +
      '" id="i-' +
      key +
      '">' +
      arr
        .map((v) => {
          const [n, t] = Array.isArray(v) ? v : [v, displayN(v)];
          return (
            '<option value="' +
            n +
            '" ' +
            (String(s[key]) === String(n) ? 'selected' : '') +
            '>' +
            t +
            '</option>'
          );
        })
        .join('') +
      '</select></div>'
    );
  }
  const actions = (arr) =>
    '<div class="tabs">' +
    arr.map(([key, t]) => '<button data-do="' + key + '">' + t + '</button>').join('') +
    '</div>';
  const flux = () => input('rho', 'Unmonitored flux ρ', 0, 2, 0.01, (v) => num(v, 2));
  const title = (t) => '<div class="result-title">' + t + '</div>';
  function controls() {
    $('export').disabled = false;
    fields = {};
    $('inputs').className = [3, 6, 7].includes(mode) ? 'compact' : '';
    let html = '';
    switch (mode) {
      case 0:
        html =
          '<div><div class="label">Link <i>e</i></div><div class="links">' +
          s.D.map(
            (d, i) =>
              '<button aria-label="Link ' +
              (i + 1) +
              '" data-link="' +
              i +
              '" style="--c:' +
              Figures.ramp(d) +
              '" aria-pressed="' +
              (i === s.e) +
              '">' +
              (i + 1) +
              '</button>',
          ).join('') +
          '</div></div>' +
          input('D', 'Coupling ' + D, 1.2, 4.2, 0.1, (v) => num(v, 1), '1.2', '4.2') +
          input('angle', 'Viewing angle', -180, 180, 1, (v) => v + '°', '−180°', '180°') +
          '<hr><div class="switches">' +
          toggle('frames', 'Gauge frames') +
          toggle('field', 'External field ' + sym('B', 'n')) +
          toggle('probe', 'Probe reading ' + sym('Z', 'j,n')) +
          '</div>';
        break;
      case 1:
        html =
          input(
            'index',
            'Unmonitored flux ρ',
            0,
            24,
            1,
            (i) => sig(Reference.orders[i][0]),
            '0.00316',
            '3.162',
          ) +
          hint('Each member of the chosen loop basis has an independent flux response of amplitude ρ.') +
          actions([
            ['stepDown', 'Smaller ρ'],
            ['stepUp', 'Larger ρ'],
          ]);
        break;
      case 2:
        html =
          ['a', 'b', 'c']
            .map((v, i) =>
              input(v, ['Left loop ', 'Bridge ', 'Right loop '][i] + sym('D', v), 0, 2, 0.05, (n) =>
                num(n, 2),
              ),
            )
            .join('') + actions([['noBridge', 'Set the bridge coupling to zero']]);
        break;
      case 3:
        html =
          input('k', 'Links <i>k</i>', 2, 50, 1) +
          input('j', 'Pairs <i>j</i>', 1, Math.floor(s.k / 2), 1) +
          flux() +
          select('noise', 'Noise covariance', [
            ['known', 'Known'],
            ['unknown', 'Unknown'],
            ['strength', 'One strength'],
          ]) +
          select('N', 'Slices <i>N</i>', keys) +
          input('M', 'Budget ' + M, 0.1, 4, 0.05, (v) => num(v, 2)) +
          input('delta', 'Interval Δ', 0.1, 2, 0.1, (v) => num(v, 1)) +
          input('tau', 'Averaging time τ', 0, s.delta, 0.05, (v) => num(v, 2));
        break;
      case 4:
        html =
          input('rho', 'Unmonitored flux ρ', 0.01, 0.6, 0.01, (v) => num(v, 2), '0.01', '0.60') +
          input('b', 'Lower coupling <i>b</i>', 0, 1, 0.01, (v) => num(v, 2)) +
          input('g', 'Gap <i>g</i>', 0, 0.125, 'any', (v) => num(v, 6)) +
          actions([['limit', 'Set g to the limiting gap']]) +
          hint(
            'Known noise, sharp slices and M = Δ = 1. The reference outlines give the sections at ρ = 0.25 and 0.6.',
          );
        break;
      case 5:
        html =
          select('k', 'Links <i>k</i>', [32, 128, 2048]) +
          select('f', 'Arc fraction <i>f</i>', [
            [0.5, '1/2'],
            [0.125, '1/8'],
          ]) +
          input(
            'index',
            'Scaling variable σ',
            0,
            12,
            1,
            (i) => sig(sigma(i)),
            sig(sigma(0)),
            sig(sigma(12)),
          ) +
          hint(
            'The symbols give the finite-ring widths. The curve gives the limit as k → ∞ and ρ → 0 with ρ√k fixed.',
          );
        break;
      case 6:
        html =
          select('N', 'Region', [
            ['3', 'N = 3'],
            ['4', 'N = 4'],
            ['6', 'N = 6'],
            ['inf', 'N → ∞'],
            ['known', 'Known noise'],
          ]) + toggle('all', 'Show all regions');
        if (['3', 'known'].includes(s.N))
          html +=
            '<hr>' +
            input('x', 'Positive mass ' + sym('x', '+'), 0, 8, 0.05, (v) => num(v, 2)) +
            input('y', 'Negative mass ' + sym('x', '−'), 0, 8, 0.05, (v) => num(v, 2)) +
            actions(
              s.N === '3'
                ? [
                    ['axis', '(7, 0)'],
                    ['edge', '(7, 3)'],
                    ['diagonal', '(6, 6)'],
                  ]
                : [
                    ['corner', '(2, 2)'],
                    ['exterior', '(3, 2)'],
                  ],
            );
        break;
      case 7:
        html =
          flux() +
          toggle('unknown', 'Unknown noise covariance') +
          '<div class="label">Change ' +
          sym('d', 'e') +
          ' in units of μ</div><div class="inputs2">' +
          s.d
            .map(
              (d, i) =>
                '<label>' +
                sym('d', i + 1) +
                '<input type="number" inputmode="decimal" step="any" min="-100" max="100" value="' +
                d +
                '" data-key="d_' +
                i +
                '" aria-label="Change on link ' +
                (i + 1) +
                '"></label>',
            )
            .join('') +
          '</div>' +
          actions([
            ['zero', 'Zero'],
            ['single', 'Single link'],
            ['pair', 'Exchange'],
          ]) +
          hint(
            'Three sharp slices. Each entry lies between −100 and 100. The test concerns the existence of two admissible models.',
          );
        break;
      case 8:
        html =
          select('N', 'Slices <i>N</i>', keys) +
          input('tau', 'Averaging fraction τ/Δ', 0, 1, 0.01, (v) => num(v, 2)) +
          hint(
            'The noise contributes the same covariance to increments of either length, whilst the Brownian contribution increases with the separation of the slices.',
          );
    }
    $('inputs').innerHTML = html;
    refresh();
  }
  function refresh() {
    for (const el of $$('#inputs input[type=range]')) {
      const key = el.dataset.key,
        value = read(key);
      const q = +el.max === +el.min ? 0 : (value - Number(el.min)) / (el.max - el.min);
      el.style.setProperty('--at', q * 100 + '%');
      $('o-' + key).innerHTML = fields[key](value);
      el.setAttribute('aria-valuetext', $('o-' + key).textContent);
    }
    if (mode === 0) {
      $$('.links button').forEach((el, i) => {
        el.style.setProperty('--c', Figures.ramp(s.D[i]));
        el.setAttribute('aria-pressed', String(i === s.e));
      });
      $('i-D').value = s.D[s.e];
    }
    if (mode === 1) {
      document.querySelector('[data-do=stepDown]').disabled = s.index === 0;
      document.querySelector('[data-do=stepUp]').disabled = s.index === 24;
    }
  }
  const sigma = (i) => 10 ** (-1 + i / 4) * Math.sqrt(s.f * (1 - s.f));
  function render() {
    let svg = '',
      result = '',
      note = '',
      section = '';
    snapshot = clone(s);
    const heading = views[mode][3];
    $('heading').innerHTML = '<b>Figure ' + (chapter + 1) + '.</b>' + heading;
    $('chart').toggleAttribute('data-drag', mode === 0);
    let guide = views[mode][4];
    switch (mode) {
      case 0: {
        svg = Figures.scene(s);
        data = [
          ['link', 'coupling', 'slice', 'frame_angle_deg'],
          ...s.D.flatMap((d, i) =>
            [0, 70, 155].map((t, n) => [
              i + 1,
              d,
              n + 1,
              Figures.frames[i] + t * (1 + 0.35 * Math.cos(((10 + 60 * i) * Math.PI) / 60)),
            ]),
          ),
        ];
        const total = s.D.reduce((a, b) => a + b, 0);
        snapshot = { ...s, total, loop_expectation_t1: Math.exp(-total) };
        result = row('Total coupling ∑ ' + D, num(total, 1));
        section = 'Records of link variables';
        note =
          '<p>' +
          plates[0].caption +
          '</p>' +
          eq(
            'Y<sub>e,n</sub> = X<sub>e,n</sub> + u<sub>e,n</sub> + η<sub>e,n</sub>, &emsp; u<sub>e,n</sub> = p<sub>e₊,n</sub> − p<sub>e₋,n</sub> + (w<sub>e</sub>, B<sub>n</sub>)<br>Z<sub>j,n</sub> = (χ<sub>j</sub>, B<sub>n</sub>) + ξ<sub>j,n</sub>',
          ) +
          '<p>The real number ' +
          sym('p', 'v,n') +
          ' specifies the frame at site <i>v</i> on slice <i>n</i>. Its variation between slices constitutes the gauge noise. The switches alter only the drawing.</p><p>On a ring with trivial initial holonomy, the expectation of the Wilson loop in U(1) is exp(−<i>t</i> ∑ ' +
          D +
          '). Two profiles with the same integral give the same expectation, irrespective of the share of the integral carried by each link.</p>';
        break;
      }
      case 1: {
        const [r, b, a, t] = Reference.orders[s.index];
        svg = Figures.orders(s);
        snapshot = { rho: r, bridge: b, ring: a, tetrahedron: t };
        data = [['rho', 'bridge', 'ring', 'tetrahedron'], ...Reference.orders];
        result =
          title('Hidden width in units of ' + unit) +
          row('Bridge', sig(b)) +
          row('Ring', sig(a)) +
          row('Tetrahedron', sig(t)) +
          hint(
            'Each curve joins the 25 widths obtained by semidefinite optimisation. The axes are logarithmic.',
          );
        section = 'Orders of the hidden width';
        note =
          '<p>' +
          plates[1].caption.split(' Equations')[0] +
          '</p><p>For the series sum both arguments of the covariance involve a closed flow. For the exchange within a series only one does. This accounts for the different powers of ρ.</p>';
        break;
      }
      case 2: {
        const [a, b] = Model.bridge(s.a, s.b, s.c);
        svg = Figures.bridge(s);
        snapshot = { ...s, exponent_0: a, exponent_1: b };
        data = [
          ['t', 'j_0', 'j_1'],
          ...Array.from({ length: 151 }, (_, i) => [
            i / 50,
            Math.exp((-a * i) / 50),
            Math.exp((-b * i) / 50),
          ]),
        ];
        result =
          title('Decay exponents for SU(2)') +
          row('Spin 0', num(a)) +
          row('Spin 1', num(b)) +
          row('Difference', num(b - a));
        section = 'Identification from closed loops';
        note =
          '<p>The bridge cancels from every abelian holonomy. For SU(2), the observable tr(U<sub>a</sub>U<sub>b</sub>U<sub>c</sub>U<sub>b</sub><sup>−1</sup>) traverses the bridge in both directions. It is a sum of two spin networks, with spin <i>j</i> = 0 and <i>j</i> = 1 on the bridge.</p>' +
          eq('ℰ<sub>j</sub> = ¾ (D<sub>a</sub> + D<sub>c</sub>) + j(j + 1) D<sub>b</sub>, &emsp; j = 0, 1') +
          '<p>The curves give exp(−<i>t</i>ℰ<sub>j</sub>). Their decay exponents determine the coupling of the bridge.</p>';
        break;
      }
      case 3: {
        svg = Figures.widths(s);
        const [a, b] = Model.scales(s.N, s.noise, s.delta, s.tau, s.M);
        const pair = (r) => Model.ring(s.k, s.j, r, a, b),
          [t, c] = pair(s.rho);
        data = [
          ['rho', 'total_width', 'contrast_width'],
          ...Array.from({ length: 201 }, (_, i) => [i / 100, ...pair(i / 100)]),
        ];
        snapshot = {
          k: s.k,
          j: s.j,
          slices: s.N,
          delta: s.delta,
          tau: s.tau,
          budget: s.M,
          rho: s.rho,
          noise: s.noise,
          total_width: t,
          contrast_width: c,
        };
        result = row('Total', sig(t)) + row('Balanced contrast', sig(c));
        if (s.rho === 0) result += hint('A fully monitored loop fixes every coupling.');
        section = 'Sharp widths on the ring';
        note =
          '<p>A balanced contrast ' +
          sym('c', 'j') +
          ' has <i>j</i> entries equal to 1, <i>j</i> equal to −1 and zeros elsewhere. For ρ &gt; 0 put θ = 1/ρ² − 1/<i>k</i>.</p>' +
          eq(
            omega +
              '(<b>1</b>) = ' +
              alpha +
              ' / (1 + θ), &emsp; ' +
              omega +
              '(c<sub>j</sub>) = 2j ' +
              beta +
              ' / (j − 1 + √(1 + 2jθ))',
          ) +
          '<p>For known noise, ' +
          alpha +
          ' = ' +
          beta +
          ' = ' +
          unit +
          ' and ' +
          v2 +
          ' = 2(2Δ − τ/3). For unknown covariance the axis and diagonal suprema depend on the number of slices. For one unknown strength the link noise has covariance <i>yI</i> and is independent of probe noise of known covariance. The total then has the unknown-noise width, whilst each contrast has the known-noise width.</p>';
        break;
      }
      case 4: {
        const u = Model.interval(1, 0).known,
          { limit, hPlus, hMinus, hidden } = Model.swap(s.b, s.g, s.rho, u);
        svg = Figures.swap({ ...s, unit: u });
        snapshot = { ...s, g_max: limit, hidden, h_plus_at_limit: hPlus, h_minus_at_limit: hMinus };
        data = [
          ['rho', 'b', 'g', 'g_max', 'hidden', 'h_plus_at_limit', 'h_minus_at_limit'],
          [s.rho, s.b, s.g, limit, hidden, hPlus, hMinus],
        ];
        result =
          badge(hidden ? 'Hidden swap' : 'Swap not hidden', !hidden) +
          row('Limiting gap ' + sym('g', 'max'), num(limit, 6)) +
          row('Couplings', num(s.b, 3) + ', ' + num(s.b + s.g, 3)) +
          row(
            'At ' + sym('g', 'max') + ' &nbsp; ' + sym('h', '+') + ', ' + sym('h', '−'),
            num(hPlus, 3) + ', ' + num(hMinus, 3),
          );
        section = 'A common law at the limiting gap';
        note =
          '<p>Consider a ring of two links with couplings <i>D</i> = (<i>b</i>, <i>b</i> + <i>g</i>). Interchanging them gives <i>d</i> = <i>g</i>(1, −1) and ' +
          sym('p', '±') +
          ' = √2 <i>g</i>/ρ. For known noise the swap is hidden if and only if</p>' +
          eq('g ≤ g<sub>max</sub> = ρM / (√2 v<sub>2</sub>).') +
          '<p>At the limiting gap, before noise is added, the common covariance has diagonal blocks ' +
          sym('h', '+') +
          '<i>K</i> and off-diagonal blocks ' +
          sym('h', '−') +
          '<i>K</i>. The covariance is invariant under exchange of the two links.</p>';
        break;
      }
      case 5: {
        const rows = Reference.arcs.filter(([k, f]) => k === s.k && f === s.f);
        const [, , z, w] = rows[s.index],
          rho = z / Math.sqrt(s.k * s.f * (1 - s.f)),
          actual = Model.arc(s.k, s.f, rho),
          lim = Model.arcLimit(z);
        svg = Figures.arcs(s);
        snapshot = { k: s.k, f: s.f, rho, sigma: z, width: actual, reference: w, limit: lim };
        data = [
          ['k', 'f', 'rho', 'sigma', 'finite_ring', 'reference', 'limit'],
          ...Reference.arcs.map(([k, f, z, w]) => {
            const r = z / Math.sqrt(k * f * (1 - f));
            return [k, f, r, z, Model.arc(k, f, r), w, Model.arcLimit(z)];
          }),
        ];
        result =
          title('Width in units of ' + unit) +
          row('Unmonitored flux ρ', sig(rho)) +
          row('Finite ring', num(actual, 6)) +
          row('Limit', num(lim, 6)) +
          row('Absolute difference', sig(Math.abs(actual - lim)));
        section = 'The continuum limit';
        note =
          '<p>At fixed <i>k</i>, the width of the arc tends to zero with ρ. At fixed ρ &gt; 0 and known noise, the limiting width is ' +
          unit +
          ' for every fixed arc of fractional length 0 &lt; <i>f</i> &lt; 1, however short. If ρ√<i>k</i> → <i>s</i> ∈ (0, ∞), the limiting width in units of ' +
          unit +
          ' is</p>' +
          eq('σ / (1 + σ), &emsp; σ = s√(f(1 − f)).');
        break;
      }
      case 6: {
        const known = s.N === 'known',
          exact = s.N === '3' || known;
        const [a, b] = known ? [2, 2] : Reference.constants[s.N];
        svg = Figures.region(s, exact ? [s.x, s.y] : null);
        const z = known ? { inside: Math.max(s.x, s.y) <= 2 } : Model.three(s.x, s.y);
        snapshot = { region: s.N, alpha: a, beta: b, ...(exact ? { x: s.x, y: s.y, inside: z.inside } : {}) };
        data = [
          ['N', 'x_plus', 'x_minus', 'boundary'],
          ...[
            [
              '3',
              [
                [7, 0],
                [7, 3],
                [6, 6],
                [3, 7],
                [0, 7],
              ],
            ],
            ...Object.entries(Reference.regions),
            [
              'known',
              [
                [2, 0],
                [2, 2],
                [0, 2],
              ],
            ],
          ].flatMap(([n, pts]) =>
            pts.map((p) => [
              n,
              ...p,
              n === '3'
                ? Model.three(...p).inside
                  ? 'included'
                  : 'excluded'
                : n === 'known'
                  ? 'included'
                  : 'closure',
            ]),
          ),
        ];
        result = row('Axis supremum / μ', num(a)) + row('Diagonal supremum / μ', num(b));
        if (exact)
          result +=
            badge(
              z.inside ? 'In the region' : z.excluded ? 'Excluded boundary' : 'Outside the region',
              !z.inside,
            ) +
            hint(
              known
                ? 'Sharp slices give the square [0, 2]².'
                : 'A mass equal to 7 requires the other mass to vanish.',
            );
        else {
          guide = 'The plotted boundaries show closures.';
          result += hint(
            'The boundary is drawn through 33 radial samples. These give the closure and do not establish attainment at the boundary.',
          );
        }
        section = 'The three-slice region';
        note =
          '<p>Let <i>N</i> = 3 and put ' +
          sym('t', '±') +
          ' = ' +
          sym('x', '±') +
          'μ with μ = ' +
          M +
          '/(8Δ). For unknown covariance the pair is in the region if and only if both signs satisfy</p>' +
          eq(
            '0 ≤ x<sub>±</sub> ≤ 7, &emsp; 3x<sub>±</sub> + x<sub>∓</sub> ≤ 24, &emsp; x<sub>±</sub> = 7 ⇒ x<sub>∓</sub> = 0.',
          ) +
          '<p>For <i>N</i> = 3 the dashed segments exclude their interiors and the open points mark excluded endpoints. The filled points on the diagonal give the diagonal suprema.</p>';
        break;
      }
      case 7: {
        const v = Model.testChange(s.d, s.rho, s.unknown);
        const point = v.monitored ? null : [v.x, v.y];
        svg = Figures.region({ N: s.unknown ? '3' : 'known', all: false, fixed: true }, point);
        snapshot = { ...s, ...v };
        data = [
          ['rho', 'noise', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'p_plus', 'p_minus', 'verdict'],
          [s.rho, s.unknown ? 'unknown' : 'known', ...s.d, v.x ?? '', v.y ?? '', v.verdict],
        ];
        result = badge(v.verdict, v.verdict !== 'Hidden');
        if (v.monitored) {
          result += hint('Every link is monitored. A hidden change must vanish on every link.');
          guide = 'At zero unmonitored flux the link condition suffices.';
        } else {
          result += row('Positive mass / μ', sig(v.x)) + row('Negative mass / μ', sig(v.y));
          if (Math.abs(v.margin) <= v.tol)
            result += hint('The margin is within 10⁻⁹ of zero. Apply the exact inequalities below.');
        }
        section = 'Identification with drifting frames';
        note =
          '<p>A change <i>d</i> is hidden if and only if it vanishes on each monitored link and the two spectral masses lie in the admissible region. For ρ &gt; 0 the cost matrix on a ring is Λ = <i>I</i> + (1/ρ² − 1/<i>k</i>) <b>11</b>ᵀ.</p>' +
          eq(
            'S(d) = Λ<sup>1/2</sup> diag(d) Λ<sup>1/2</sup>, &emsp; p<sub>±</sub>(d) = tr S(d)<sub>±</sub>.',
          ) +
          '<p>Put <i>x</i><sub>±</sub> = <i>p</i><sub>±</sub>/μ. ' +
          (s.unknown
            ? 'For both signs, x<sub>±</sub> ≤ 7 and 3x<sub>±</sub> + x<sub>∓</sub> ≤ 24. If one mass equals 7, the other must vanish.'
            : 'Known noise and sharp slices require max(x<sub>+</sub>, x<sub>−</sub>) ≤ 2.') +
          '</p>';
        break;
      }
      case 8: {
        const [a, b] = Reference.constants[s.N],
          r = (1 - s.tau / 6) / 2;
        svg = Figures.ratios(s);
        snapshot = {
          slices: s.N,
          averaging_fraction: s.tau,
          alpha_over_mu: a,
          beta_over_mu: b,
          total_ratio: a * r,
          contrast_ratio: b * r,
        };
        data = [
          ['N', 'tau_over_delta', 'alpha_over_mu', 'beta_over_mu', 'total_ratio', 'contrast_ratio'],
          ...keys.map((n) => {
            const [a, b] = Reference.constants[n];
            return [n, s.tau, a, b, a * r, b * r];
          }),
        ];
        result =
          title('Suprema in units of μ') +
          row('Axis', num(a)) +
          row('Diagonal', num(b)) +
          '<hr>' +
          title('Width ratios') +
          row('Total', num(a * r, 3)) +
          row('Balanced contrast', num(b * r, 3));
        section = 'Width ratios on a ring';
        note =
          '<p>For sharp observations the ratio for a balanced contrast falls from 3 at three slices to 2 at four. For even <i>N</i> ≥ 4 it equals (<i>N</i>/2) tan(π/<i>N</i>). As <i>N</i> increases the ratios tend to π/2 for a balanced contrast and approximately 2.217 for the total.</p>' +
          eq(
            'α<sub>u</sub> v<sub>2</sub>/M = (α<sub>u</sub>/2μ)(1 − τ/(6Δ)), &emsp; β<sub>u</sub> v<sub>2</sub>/M = (β<sub>u</sub>/2μ)(1 − τ/(6Δ)).',
          ) +
          '<p>The finite values for the axis at <i>N</i> ≥ 4 and the diagonal at odd <i>N</i> ≥ 5 are numerical. The two horizontal lines give the limiting ratios.</p>';
      }
    }
    $('chart').innerHTML = svg;
    $('result').innerHTML = result;
    $('caption').innerHTML =
      '<span>' +
      icon(mode === 0 ? 'drag' : [1, 5, 6, 8].includes(mode) ? 'point' : 'info') +
      guide +
      '</span><button id="plate">' +
      icon('image') +
      'Original<span class="extra">figure</span></button>';
    $('notes').innerHTML = '<h2>' + section + '</h2>' + note;
  }
  function route() {
    if (location.hash === '#workspace' && chart.childElementCount) return;
    mode = Math.max(
      0,
      views.findIndex((v) => v[0] === location.hash.slice(1)),
    );
    chapter = views[mode][1];
    s = state[mode];
    const current = (ok) => (ok ? ' aria-current="page"' : '');
    $('chapters').innerHTML = figureNames
      .map(
        (t, j) =>
          '<a href="#' +
          views.find((v) => v[1] === j)[0] +
          '"' +
          current(j === chapter) +
          '><small>Fig. ' +
          (j + 1) +
          '</small><span>' +
          (j === 0 ? '<span class="extended">Spatial </span>observations' : t) +
          '</span></a>',
      )
      .join('');
    $('modes').innerHTML =
      chapter === 0
        ? ''
        : views
            .map(([id, c, t], i) =>
              chapter === c ? '<a href="#' + id + '"' + current(i === mode) + '>' + t + '</a>' : '',
            )
            .join('');
    $('pager').innerHTML =
      (mode > 0
        ? '<a href="#' + views[mode - 1][0] + '">' + icon('prev') + views[mode - 1][2] + '</a>'
        : '') +
      (mode < views.length - 1
        ? '<a class="next" href="#' + views[mode + 1][0] + '">' + views[mode + 1][2] + icon('next') + '</a>'
        : '');
    controls();
    render();
  }
  window.addEventListener('hashchange', () => {
    route();
    if (location.hash !== '#workspace' && scrollY > 180) $('chapters').scrollIntoView();
  });
  $('reset').onclick = () => {
    s = state[mode] = clone(initial[mode]);
    controls();
    render();
  };
  $('inputs').addEventListener('input', (e) => {
    const el = e.target,
      key = el.dataset.key;
    if (!key) return;
    if (el.type === 'number' && (!el.checkValidity() || el.value === '')) {
      $('result').innerHTML = hint(
        'Enter a number from −100 to 100. The figure retains the last valid values.',
      );
      $('export').disabled = true;
      return;
    }
    if (key === 'D') s.D[s.e] = +el.value;
    else if (key.startsWith('d_')) s.d[+key.slice(2)] = +el.value;
    else s[key] = el.type === 'checkbox' ? el.checked : typeof s[key] === 'number' ? +el.value : el.value;
    if (mode === 7 && $$('.inputs2 input').some((input) => input.value === '' || !input.checkValidity()))
      return;
    $('export').disabled = false;
    if (mode === 3) {
      s.j = Math.min(s.j, Math.floor(s.k / 2));
      $('i-j').max = Math.floor(s.k / 2);
      $('i-j').value = s.j;
      s.tau = Math.min(s.delta, s.tau);
      $('i-tau').max = s.delta;
      $('i-tau').value = s.tau;
    }
    if (mode === 6 && key === 'N') {
      controls();
      $('i-N').focus({ preventScroll: true });
    } else if (mode === 5 && key === 'f') {
      controls();
      $('i-f').focus({ preventScroll: true });
    } else refresh();
    render();
  });
  function pickLink(i) {
    s.e = i;
    refresh();
    render();
  }
  $('inputs').addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (link) {
      pickLink(+link.dataset.link);
      return;
    }
    const button = e.target.closest('[data-do]');
    if (!button) return;
    switch (button.dataset.do) {
      case 'limit':
        s.g = Model.swap(s.b, 0, s.rho, 0.25).limit;
        break;
      case 'stepDown':
        s.index = Math.max(0, s.index - 1);
        break;
      case 'stepUp':
        s.index = Math.min(24, s.index + 1);
        break;
      case 'noBridge':
        s.b = 0;
        break;
      case 'corner':
        s.x = 2;
        s.y = 2;
        break;
      case 'exterior':
        s.x = 3;
        s.y = 2;
        break;
      case 'axis':
        s.x = 7;
        s.y = 0;
        break;
      case 'edge':
        s.x = 7;
        s.y = 3;
        break;
      case 'diagonal':
        s.x = 6;
        s.y = 6;
        break;
      case 'zero':
        s.d = [0, 0, 0, 0, 0, 0];
        break;
      case 'single':
        s.d = [1, 0, 0, 0, 0, 0];
        break;
      case 'pair':
        s.d = [1, -1, 0, 0, 0, 0];
        break;
    }
    const name = button.dataset.do;
    controls();
    render();
    document.querySelector('[data-do="' + name + '"]')?.focus({ preventScroll: true });
  });
  let drag = null;
  const chart = $('chart');
  chart.addEventListener('pointerdown', (e) => {
    if (mode !== 0 || e.button !== 0) return;
    drag = {
      x: e.clientX,
      a: s.angle,
      edge: e.target.closest('[data-edge]')?.dataset.edge,
      id: e.pointerId,
      moved: false,
    };
    chart.setPointerCapture(e.pointerId);
  });
  chart.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id || mode !== 0) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) < 4 && !drag.moved) return;
    drag.moved = true;
    s.angle = Math.round(((((drag.a + (dx * 360) / chart.clientWidth + 180) % 360) + 360) % 360) - 180);
    $('i-angle').value = s.angle;
    refresh();
    chart.innerHTML = Figures.scene(s);
    snapshot = clone(s);
  });
  chart.addEventListener('pointerup', (e) => {
    if (drag && mode === 0 && e.pointerId === drag.id && !drag.moved && drag.edge !== undefined)
      pickLink(+drag.edge);
    drag = null;
  });
  chart.addEventListener('pointercancel', () => {
    drag = null;
  });
  chart.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const i = +el.dataset.action;
    if (mode === 1 || mode === 5) s.index = i;
    else if (mode === 6) s.N = ['3', '4', '6', 'inf', 'known'][i];
    else if (mode === 8) s.N = keys[i];
    else return;
    controls();
    render();
  });
  const modal = $('dialog');
  function openDialog(t, html, wide = false) {
    $('dialog-title').innerHTML = t;
    $('content').innerHTML = html;
    modal.classList.toggle('wide', wide);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  $('close').onclick = () => modal.close();
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      const r = modal.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close();
    }
  });
  $('expand').onclick = () =>
    openDialog(
      $('heading').innerHTML,
      chart.innerHTML
        .replace('<svg ', '<svg class="full" ')
        .replaceAll('id="', 'id="large-')
        .replaceAll('url(#', 'url(#large-'),
      true,
    );
  function plateURL(key) {
    return window.plateData?.[key] || 'assets/Figure_' + key + '.webp';
  }
  function gallery(n) {
    const p = plates[n];
    const tabs =
      '<div class="gallery-nav">' +
      plates
        .map(
          (v, i) =>
            '<button data-plate="' + i + '" aria-pressed="' + (n === i) + '">Fig. ' + (i + 1) + '</button>',
        )
        .join('') +
      '</div>';
    const imgs = p.files
      .map(
        (key) =>
          '<img alt="Figure ' +
          key +
          '. ' +
          p.title.replace(/<[^>]+>/g, '') +
          '" src="' +
          plateURL(key) +
          '">',
      )
      .join('');
    openDialog(
      'Original figures',
      tabs +
        '<div class="plates ' +
        (p.files.length === 2 ? 'two' : '') +
        '">' +
        imgs +
        '</div><p><b>Figure ' +
        (n + 1) +
        '.</b> ' +
        p.title +
        '. ' +
        p.caption +
        '</p>',
      true,
    );
  }
  $('content').onclick = (e) => {
    const el = e.target.closest('[data-plate]');
    if (el) {
      gallery(+el.dataset.plate);
      document.querySelector('[data-plate="' + el.dataset.plate + '"]').focus({ preventScroll: true });
    }
  };
  $('original').onclick = () => gallery(chapter);
  $('caption').onclick = (e) => {
    if (e.target.closest('#plate')) gallery(chapter);
  };
  $('notation').onclick = () =>
    openDialog(
      'Notation',
      '<dl>' +
        [
          ['k, e, v', 'The number of links, an oriented link and a site.'],
          [
            D,
            'The coupling on link <i>e</i>, equal to half the integral of the squared coupling along the link.',
          ],
          [
            'N, Δ, τ',
            'The number of slices, their separation and the averaging time, with 0 ≤ τ ≤ Δ. Sharp slices have τ = 0.',
          ],
          [
            'X, Y, Z',
            'The unwrapped link variable averaged over a slice, the recorded link variable and the probe reading.',
          ],
          [
            'p, B, u',
            'The site frame, the external field and their combined contribution to the link record.',
          ],
          ['w, χ', 'Link and probe responses to the external field.'],
          ['η, ξ, Σ', 'Link noise, probe noise and the joint noise covariance on a slice.'],
          [
            'K, ' + v2,
            'The temporal covariance per unit coupling and the variance of a two-slice increment, ' +
              v2 +
              ' = 2(2Δ − τ/3).',
          ],
          ['M, μ', 'The budget on increments of the disturbance and the unit μ = M/(8Δ).'],
          [
            'ρ',
            'The norm of the unmonitored response of a closed flow. On a ring the flow traverses each link once.',
          ],
          [
            'd',
            'A change in the couplings. It is hidden if two admissible models with couplings <i>D</i> and <i>D</i> + <i>d</i> give the same joint law of the records.',
          ],
          [
            omega + '(c)',
            'The supremum of |<i>c</i> · <i>d</i>| over hidden changes. A zero width means that every admissible law determines <i>c</i> · <i>D</i>.',
          ],
          ['Λ, S(d)', 'The cost matrix and Λ<sup>1/2</sup> diag(<i>d</i>) Λ<sup>1/2</sup>.'],
          [
            sym('p', '±'),
            'The sums of the positive eigenvalues of <i>S</i>(<i>d</i>) and the absolute values of the negative ones.',
          ],
          [
            alpha + ', ' + beta,
            'The axis and diagonal suprema of the region for the two spectral masses. The subscript k denotes known covariance and u denotes unknown covariance.',
          ],
        ]
          .map(([t, d]) => '<dt>' + t + '</dt><dd>' + d + '</dd>')
          .join('') +
        '</dl>',
    );

  function setOpen(open) {
    $('exports').hidden = !open;
    $('export').setAttribute('aria-expanded', String(open));
  }
  $('export').onclick = () => setOpen($('exports').hidden);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.download')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('exports').hidden) {
      setOpen(false);
      $('export').focus();
    }
  });
  function save(blob, name) {
    const a = document.createElement('a'),
      url = URL.createObjectURL(blob);
    a.download = name;
    a.href = url;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function asSVG() {
    const svg = chart.querySelector('svg').cloneNode(true),
      v = svg.viewBox.baseVal;
    svg.setAttribute('width', v.width);
    svg.setAttribute('height', v.height);
    svg.setAttribute('font-family', 'Times New Roman, Liberation Serif, serif');
    svg.querySelectorAll('[data-edge],[data-action]').forEach((el) => {
      el.removeAttribute('data-edge');
      el.removeAttribute('data-action');
    });
    return new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
  }
  function png() {
    return new Promise((resolve, reject) => {
      const bitmap = new Image(),
        url = URL.createObjectURL(asSVG());
      bitmap.onload = () => {
        const cvs = document.createElement('canvas');
        cvs.width = bitmap.width * 3;
        cvs.height = bitmap.height * 3;
        cvs.getContext('2d').drawImage(bitmap, 0, 0, cvs.width, cvs.height);
        URL.revokeObjectURL(url);
        cvs.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG conversion failed'))), 'image/png');
      };
      bitmap.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('PNG conversion failed'));
      };
      bitmap.src = url;
    });
  }
  $('exports').addEventListener('click', async (e) => {
    const el = e.target.closest('[data-save]');
    if (!el || $('export').disabled) return;
    const ext = el.dataset.save,
      name = 'NPB-' + views[mode][0] + '.' + ext;
    setOpen(false);
    $('export').focus();
    try {
      if (ext === 'svg') save(asSVG(), name);
      if (ext === 'png') save(await png(), name);
      if (ext === 'print') window.print();
      if (ext === 'json')
        save(new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' }), name);
      if (ext === 'csv')
        save(
          new Blob([data.map((r) => r.join(',')).join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' }),
          name,
        );
    } catch (err) {
      $('message').textContent = 'Export failed. Choose the vector figure or print this view.';
      setTimeout(() => ($('message').textContent = ''), 4500);
    }
  });
  if (location.protocol === 'file:') $('source').hidden = true;
  route();
})();
