'use strict';
const Figures = (() => {
  const ink = '#160c3a',
    ink2 = '#474560',
    steel = '#aaa4c2',
    grid = '#dfe3ee',
    blue = '#00629b',
    purple = '#4a2cc4',
    pink = '#d81b60',
    gold = '#e68a09',
    orange = '#e95c32';
  const rad = Math.PI / 180;
  const lin = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
  const f = (x) => Number(x.toFixed(3));
  const pt = (p) => p.map(f).join(',');
  const path = (p, c, w = 2, attrs = '') =>
    '<path d="' +
    p +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-linejoin="round" ' +
    attrs +
    '/>';
  const trace = (points, c, w, attrs) => path('M' + points.map(pt).join('L'), c, w, attrs);
  const line = (x, y, x1, y1, c = grid, w = 1.1, attrs = '') =>
    trace(
      [
        [x, y],
        [x1, y1],
      ],
      c,
      w,
      attrs,
    );
  const dot = (x, y, r, c, stroke = 'none', w = 1.6) =>
    '<circle cx="' +
    f(x) +
    '" cy="' +
    f(y) +
    '" r="' +
    f(r) +
    '" fill="' +
    c +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    w +
    '"/>';
  const label = (x, y, txt, size = 18, anchor = 'middle', colour = ink, attrs = '') =>
    '<text x="' +
    f(x) +
    '" y="' +
    f(y) +
    '" font-size="' +
    size +
    '" text-anchor="' +
    anchor +
    '" fill="' +
    colour +
    '" ' +
    attrs +
    '>' +
    txt +
    '</text>';
  const italic = (t) => '<tspan font-style="italic">' + t + '</tspan>';
  const sub = (t) => '<tspan baseline-shift="sub" font-size="72%">' + t + '</tspan>';
  const sup = (t) => '<tspan baseline-shift="super" font-size="72%">' + t + '</tspan>';
  const sym = (a, b) => italic(a + sub(b));
  const fill = (pts, colour, opacity = 1) =>
    '<polygon points="' + pts.map(pt).join(' ') + '" fill="' + colour + '" opacity="' + opacity + '"/>';
  const dash = 'stroke-dasharray="5 5"';
  const defs =
    '<defs>' +
    '<radialGradient id="site" cx="32%" cy="22%" r="80%"><stop stop-color="#fff"/><stop offset=".16" stop-color="#8781aa"/><stop offset=".43" stop-color="#403755"/><stop offset=".8" stop-color="#110c2b"/><stop offset="1" stop-color="#393254"/></radialGradient>' +
    '<linearGradient id="shaft"><stop stop-color="#938da7"/><stop offset=".4" stop-color="#d0cce2"/><stop offset="1" stop-color="#837e9c"/></linearGradient>' +
    '<linearGradient id="disc" x2=".3" y2="1"><stop stop-color="#dddbfa" stop-opacity=".88"/><stop offset="1" stop-color="#eae8fa" stop-opacity=".83"/></linearGradient>' +
    '<linearGradient id="surface"><stop stop-color="' +
    purple +
    '"/><stop offset=".4" stop-color="#9a23b0"/><stop offset=".62" stop-color="' +
    pink +
    '"/><stop offset=".83" stop-color="#f0643c"/><stop offset="1" stop-color="#f7a81b"/></linearGradient>' +
    '</defs>';
  const canvas = (title, html, height = 450) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ' +
    height +
    '" role="img" aria-label="' +
    title +
    '" font-family="Roman,Times New Roman,serif"><title>' +
    title +
    '</title>' +
    defs +
    '<rect width="800" height="' +
    height +
    '" fill="white"/>' +
    html +
    '</svg>';
  function ramp(d) {
    const stops = [
        [247, 168, 27],
        [240, 100, 60],
        [216, 27, 96],
        [154, 35, 176],
        [74, 44, 196],
      ],
      v = Math.max(0, Math.min(4, ((d - 1.2) / 3) * 4)),
      i = Math.min(3, Math.floor(v));
    return 'rgb(' + stops[i].map((a, j) => Math.round(a + (stops[i + 1][j] - a) * (v - i))).join(',') + ')';
  }
  function arrow(x, y, a, length, colour = ink, w = 2.5) {
    const dx = Math.cos(a * rad),
      dy = -Math.sin(a * rad),
      tip = [x + length * dx, y + length * dy],
      mid = [tip[0] - 4.7 * w * dx, tip[1] - 4.7 * w * dy];
    return (
      line(x, y, mid[0], mid[1], colour, w) +
      fill(
        [
          tip,
          [mid[0] - 1.48 * w * dy, mid[1] + 1.48 * w * dx],
          [mid[0] + 1.48 * w * dy, mid[1] - 1.48 * w * dx],
        ],
        colour,
      )
    );
  }
  const sphere = (x, y, r = 8.5) => dot(x + 1, y + 2, r * 1.04, '#28204f20') + dot(x, y, r, 'url(#site)');
  const frames = [35, 110, 160, 200, 265, 320];
  function scene(s) {
    const cx = 344,
      R = 172,
      h = 50,
      levels = [360, 233, 106];
    const loc = (a, y) => [cx + R * Math.cos((a + s.angle) * rad), y - h * Math.sin((a + s.angle) * rad)];
    let out = label(62, 27, 'time', 19) + arrow(62, 420, 90, 374, '#696181', 1.65);
    if (s.field)
      out +=
        label(cx, 24, 'external field ' + sym('B', 'n'), 19) +
        '<rect x="340" y="43" width="8" height="382" rx="4" fill="url(#shaft)"/>';
    levels.forEach((y, n) => {
      out += line(56, y, 68, y, ink2, 1.2) + label(46, y + 4, sym('t', ['n−1', 'n', 'n+1'][n]), 19, 'end');
      out += '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + R + '" ry="' + h + '" fill="url(#disc)"/>';
      if (s.field)
        out += '<rect x="340" y="' + (y - 62) + '" width="8" height="123" fill="url(#shaft)" opacity=".52"/>';
      s.D.forEach((D, i) => {
        const l = 10 + 60 * i,
          points = lin(l, l + 60, 36).map((a) => loc(a, y)),
          c = ramp(D),
          w = 3.4 * D + 1.4;
        out +=
          '<g data-edge="' +
          i +
          '"><title>Link ' +
          (i + 1) +
          ', coupling Dₑ = ' +
          D.toFixed(1) +
          '</title>' +
          trace(points, ink, w + 1, 'opacity=".20" transform="translate(0 1)"') +
          trace(points, c, w) +
          trace(points, ink, w * 0.32, 'opacity=".14" transform="translate(0 ' + f(w * 0.3) + ')"') +
          trace(points, '#fff', w * 0.22, 'opacity=".34" transform="translate(0 ' + f(-w * 0.23) + ')"') +
          trace(points, 'transparent', Math.max(w, 23)) +
          '</g>';
      });
      for (let i = 0; i < 6; i++) {
        const a = 10 + 60 * i,
          [x, b] = loc(a, y);
        out += sphere(x, b, 8.2);
        if (s.frames)
          out += arrow(x, b, frames[i] + [0, 70, 155][n] * (1 + 0.35 * Math.cos(3 * a * rad)), 34);
      }
    });
    if (s.field)
      out +=
        '<rect x="340" y="45" width="8" height="56" fill="url(#shaft)"/>' +
        fill(
          [
            [cx, 30],
            [332, 54],
            [356, 54],
          ],
          '#9691ad',
        );
    if (s.probe)
      out +=
        '<rect x="393" y="216" width="27" height="27" fill="#fff" stroke="' +
        ink +
        '" stroke-width="3" rx="1"/>' +
        line(399, 237, 414, 222, ink, 2.8);
    const [x, y] = loc(40 + 60 * s.e, 106),
      right = x > cx;
    const labelY = 178,
      labelX = right ? 607 : 125;
    out +=
      line(x, y + (y > 106 ? 6 : 0), right ? 552 : 161, labelY - 18, ink2, 1.2) +
      dot(x, y, 4, ramp(s.D[s.e]), 'white', 1.5);
    out +=
      label(labelX, labelY - 2, 'link ' + italic('e') + ' = ' + (s.e + 1) + ',', 18) +
      label(labelX, labelY + 20, 'coupling ' + sym('D', 'e'), 18);
    if (s.frames) {
      const a = Array.from({ length: 6 }, (_, i) => loc(10 + 60 * i, 106)).sort((a, b) => b[0] - a[0])[0];
      out +=
        line(a[0] + 8, a[1] - 2, 583, 79, ink2, 1.2) +
        label(592, 79, 'frame ' + sym('p', 'v,n+1'), 19, 'start') +
        label(592, 103, 'at site ' + italic('v'), 19, 'start');
    }
    if (s.probe)
      out +=
        line(422, 228, 582, 213 + 21, ink2, 1.2) +
        label(592, 238, 'probe reading ' + sym('Z', 'j,n'), 19, 'start');
    const b = loc(343 - s.angle, 360);
    out +=
      line(b[0] + 6, b[1], 582, 365, ink2, 1.2) +
      label(592, 370, 'link reading ' + sym('Y', 'e,n−1'), 19, 'start');
    return canvas('Spatial observations on a ring of six links', out, 449);
  }
  function network(type, cx, cy, r) {
    let out = '',
      pts = [],
      ln = [];
    if (type === 0) {
      pts = [
        [-1.1, -0.09],
        [-0.44, -0.04],
        [0.44, 0.04],
        [1.1, 0.09],
      ];
      for (const [a, b] of [
        [0, 1],
        [2, 3],
      ])
        for (const d of [-1, 1]) {
          const x = pts[a][0],
            y = pts[a][1];
          out += path(
            'M' +
              pt([cx + x * r, cy + y * r]) +
              'q' +
              pt([0.33 * r, 0.38 * r * d]) +
              ' ' +
              pt([0.66 * r, 0.05 * r]),
            steel,
            5,
          );
        }
      ln = [[1, 2, pink]];
    } else if (type === 1) {
      pts = lin(198, 498, 6).map((a) => [0.88 * Math.cos(a * rad), -0.42 * Math.sin(a * rad)]);
      ln = pts.map((_, i) => [i, (i + 1) % 6, i === 0 ? purple : steel]);
    } else {
      pts = [
        [0, -0.6],
        [-0.69, 0.19],
        [0.69, 0.19],
        [-0.04, 0.58],
      ];
      ln = [
        [1, 2, steel],
        [0, 1, steel],
        [0, 2, steel],
        [1, 3, steel],
        [2, 3, steel],
        [0, 3, gold],
      ];
    }
    const xy = ([x, y]) => [cx + x * r, cy + y * r];
    for (const [i, j, c] of ln)
      out +=
        trace([xy(pts[i]), xy(pts[j])], c, c === steel ? 5 : 10) +
        trace([xy(pts[i]), xy(pts[j])], '#ffffff55', 2, 'transform="translate(-1 -1)"');
    return out + pts.map((p) => sphere(...xy(p), 7)).join('');
  }
  function axes(x, y, xt, yt, xname, yname) {
    let out = label(82, 29, yname, 19, 'start') + label(427, 438, xname, 19);
    for (const [t, v] of xt) out += line(x(t), 52, x(t), 378) + label(x(t), 405, v, 17, 'middle', ink2);
    for (const [t, v] of yt) out += line(82, y(t), 770, y(t)) + label(69, y(t) + 5, v, 17, 'end', ink2);
    return (
      out +
      trace(
        [
          [82, 52],
          [82, 378],
          [770, 378],
        ],
        ink2,
        1.5,
      )
    );
  }
  const ticks = (a) => a.map((i) => [i, String(i).replace('-', '−')]);
  const logticks = (a) =>
    a.map((i) => [10 ** i, i === 0 ? '1' : i === 1 ? '10' : '10' + sup(String(i).replace('-', '−'))]);
  const legend = (x, y, c, name, dotted = false) =>
    line(x, y, x + 28, y, c, 3, dotted ? dash : '') + label(x + 36, y + 6, name, 17, 'start');
  function orders(s) {
    const ref = Reference.orders,
      x = (r) => 263 + (495 * (Math.log10(r) + 2.5)) / 3,
      y = (w) => 363 - (5 + Math.log10(w)) * 55;
    const colours = [pink, purple, gold],
      names = ['bridge', 'ring', 'tetrahedron'];
    let out = label(
      263,
      29,
      'largest hidden change of ' + sym('D', 'e') + ', in units of ' + italic('M/v') + sub('2'),
      19,
      'start',
    );
    for (const [v, t] of logticks([-2, -1, 0])) out += line(x(v), 50, x(v), 377) + label(x(v), 402, t);
    for (const [v, t] of logticks([-5, -4, -3, -2, -1, 0]))
      out += line(263, y(v), 759, y(v)) + label(250, y(v) + 5, t, 16, 'end');
    out +=
      trace(
        [
          [263, 50],
          [263, 377],
          [759, 377],
        ],
        ink2,
        1.5,
      ) + label(511, 438, 'amplitude of the unmonitored flux, ρ', 19);
    out += line(x(ref[s.index][0]), 48, x(ref[s.index][0]), 377, blue, 1.6, dash);
    for (let j = 0; j < 3; j++) {
      const c = colours[j],
        yc = [66, 200, 339][j];
      out +=
        network(j, 105, yc, 66) +
        label(
          105,
          yc + (j === 2 ? 68 : 57),
          names[j] + ', order ' + ['1', 'ρ', 'ρ' + sup('2')][j],
          17,
          'middle',
          c === gold ? '#8e5100' : c,
        );
      const points = ref.map((a) => [x(a[0]), y(a[j + 1])]);
      out += trace(points, c, 3.2);
      points.forEach(([u, v], i) => {
        const r = i === s.index ? 6.7 : 3.3;
        out +=
          '<g data-action="' +
          i +
          '">' +
          (i === s.index ? dot(u, v, 11, 'white', c, 1.8) : '') +
          (j === 0
            ? '<rect x="' +
              (u - r) +
              '" y="' +
              (v - r) +
              '" width="' +
              2 * r +
              '" height="' +
              2 * r +
              '" fill="' +
              c +
              '"/>'
            : j === 1
              ? dot(u, v, r, c)
              : fill(
                  [
                    [u, v - r - 1],
                    [u + r + 1, v + r],
                    [u - r - 1, v + r],
                  ],
                  c,
                )) +
          dot(u, v, 9, 'transparent') +
          '</g>';
      });
    }
    return canvas('Dependence of the hidden width on the unmonitored flux', out);
  }
  function bridge(s) {
    const [a, b] = Model.bridge(s.a, s.b, s.c),
      x = (t) => 82 + (688 * t) / 3,
      y = (p) => 378 - 326 * p;
    let out = axes(
      x,
      y,
      ticks([0, 0.5, 1, 1.5, 2, 2.5, 3]),
      ticks([0, 0.25, 0.5, 0.75, 1]),
      'separation of the slices, ' + italic('t'),
      'normalised spin-network correlation',
    );
    out += legend(491, 84, purple, italic('j') + ' = 0') + legend(631, 84, pink, italic('j') + ' = 1', true);
    for (const [i, rate] of [a, b].entries())
      out += trace(
        lin(0, 3, 151).map((t) => [x(t), y(Math.exp(-t * rate))]),
        [purple, pink][i],
        3.5,
        i ? dash : '',
      );
    out +=
      network(0, 594, 167, 105) +
      label(505, 222, sym('D', 'a')) +
      label(594, 222, sym('D', 'b')) +
      label(685, 222, sym('D', 'c'));
    return canvas('Decay of the two spin correlations on a dumbbell', out);
  }
  function widths(s) {
    const [a, b] = Model.scales(s.N, s.noise, s.delta, s.tau, s.M),
      width = (r) => Model.ring(s.k, s.j, r, a, b);
    const max = Math.max(...width(2)) * 1.15,
      x = (r) => 82 + 344 * r,
      y = (v) => 378 - (326 * v) / max;
    let out = axes(
      x,
      y,
      ticks([0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]),
      lin(0, max, 6).map((t) => [t, Number(t.toPrecision(3))]),
      'unmonitored flux, ρ',
      'hidden width',
    );
    out +=
      legend(102, 76, purple, 'total coupling') +
      legend(102, 104, pink, 'balanced contrast', true) +
      line(x(s.rho), 52, x(s.rho), 378, blue, 1.4, dash);
    for (const [i, c] of [purple, pink].entries())
      out +=
        trace(
          lin(0, 2, 151).map((r) => [x(r), y(width(r)[i])]),
          c,
          3.7,
          i ? dash : '',
        ) + dot(x(s.rho), y(width(s.rho)[i]), 6.5, c, 'white', 2);
    return canvas('Sharp widths on the ring', out);
  }
  function swap(s) {
    const x = (t) => 426 + 900 * t,
      y = (d) => 215 - 158 * d;
    let out = axes(
      x,
      y,
      ticks([-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3]),
      ticks([-1, -0.5, 0, 0.5, 1]),
      'total ' + sym('d', 1) + ' + ' + sym('d', 2),
      'difference ' + sym('d', 1) + ' − ' + sym('d', 2),
    );
    out += line(426, 52, 426, 378, steel, 1.2) + line(82, 215, 770, 215, steel, 1.2);
    for (const r of [0.6, 0.25, s.rho]) {
      const limit = (2 * r * r) / (2 + r * r),
        c = r === s.rho ? purple : ink2;
      const pts = lin(-limit, limit, 181).map((t) => [
        x(t),
        Math.sqrt(Math.max(0, t * t + 2 * r * r - Math.abs(t) * (2 + r * r))),
      ]);
      const P = pts
        .map(([u, v]) => [u, y(v)])
        .concat(
          pts
            .slice()
            .reverse()
            .map(([u, v]) => [u, y(-v)]),
        );
      out +=
        fill(P, c, r === s.rho ? 0.12 : 0.035) +
        trace([...P, P[0]], c, r === s.rho ? 3 : 1.4, r === s.rho ? '' : dash);
    }
    for (const sign of [-1, 1]) out += dot(x(0), y(sign * Math.SQRT2 * s.rho), 5, ink, '#fff');
    out += dot(x(0), y((2 * s.g) / s.unit), 7.5, pink, 'white', 2);
    out +=
      label(105, 82, 'ρ = ' + s.rho.toFixed(2), 19, 'start', purple) +
      dot(113, 109, 5.5, pink) +
      label(127, 115, 'proposed swap', 16, 'start');
    return canvas('Hidden changes on a two-link ring', out);
  }
  function arcs(s) {
    const x = (t) => 82 + (688 * (Math.log10(t) + 1.7)) / 3.7,
      y = (v) => 378 - 326 * v;
    let out = axes(
      x,
      y,
      logticks([-1, 0, 1, 2]),
      ticks([0, 0.25, 0.5, 0.75, 1]),
      'scaling variable   σ = ρ√(kf(1 − f))',
      'hidden width of an arc, in units of ' + italic('M/v') + sub(2),
    );
    out += trace(
      lin(-1.7, 2, 181).map((t) => [x(10 ** t), y(Model.arcLimit(10 ** t))]),
      'url(#surface)',
      4.5,
    );
    const rows = Reference.arcs.filter(([k, f]) => k === s.k && f === s.f);
    rows.forEach(([, , sig, w], i) => {
      out +=
        '<g data-action="' +
        i +
        '">' +
        dot(x(sig), y(w), 5.2, s.f === 0.5 ? ink : 'white', ink, 1.8) +
        dot(x(sig), y(w), 11, 'transparent') +
        '</g>';
    });
    const [, , sig, w] = rows[s.index];
    out += line(x(sig), y(w) + 9, x(sig), 378, blue, 1.6, dash) + dot(x(sig), y(w), 9.5, 'none', blue, 2.4);
    out +=
      dot(112, 79, 5, s.f === 0.5 ? ink : 'white', ink) +
      label(131, 85, 'k = ' + s.k + ',   f = 1/' + 1 / s.f, 18, 'start') +
      legend(106, 111, pink, 'σ / (1 + σ)');
    return canvas('Hidden width of an arc on a ring', out);
  }

  function region(s, point) {
    const x = (t) => 89 + 56 * t,
      y = (t) => 383 - 42 * t;
    let out =
      label(89, 27, 'spectral masses, in units of μ', 19, 'start') +
      label(316, 436, sym('t', '+') + ' / μ', 19) +
      label(42, 28, sym('t', '−') + ' / μ', 18);
    for (let i = 0; i <= 8; i++)
      out +=
        line(x(i), 47, x(i), 383) +
        line(89, y(i), 537, y(i)) +
        label(x(i), 406, i, 16) +
        label(73, y(i) + 5, i, 16, 'end');
    out += trace(
      [
        [89, 47],
        [89, 383],
        [537, 383],
      ],
      ink2,
      1.5,
    );
    const square = [
        [2, 0],
        [2, 2],
        [0, 2],
      ],
      three = [
        [7, 0],
        [7, 3],
        [6, 6],
        [3, 7],
        [0, 7],
      ];
    const curves = [three, Reference.regions['4'], Reference.regions['6'], Reference.regions.inf, square],
      cols = [purple, '#9029ad', pink, orange, gold];
    const sel = ['3', '4', '6', 'inf', 'known'].indexOf(s.N);
    curves.forEach((pts, i) => {
      const c = cols[i],
        p = pts.map(([a, b]) => [x(a), y(b)]),
        w = sel === i ? 3.5 : 1.75;
      const name = ['N = 3', 'N = 4', 'N = 6', 'N → ∞', 'known noise'][i];
      if (s.fixed && i !== sel) return;
      out +=
        (s.fixed ? '<g>' : '<g data-action="' + i + '">') +
        legend(573, 104 + i * 43, c, name) +
        '<rect x="565" y="' +
        (84 + i * 43) +
        '" width="194" height="39" fill="' +
        (sel === i ? c : 'transparent') +
        '" opacity=".09" rx="5"/></g>';
      if (sel !== i && !s.all) return;
      if (sel === i) out += fill([[x(0), y(0)], ...p], c, 0.09);
      if (i === 0) {
        out +=
          trace(p.slice(0, 2), c, w, dash) + trace(p.slice(1, -1), c, w) + trace(p.slice(-2), c, w, dash);
        for (const [j, a] of [
          [0, 1],
          [1, 0],
          [3, 0],
          [4, 1],
        ])
          out += dot(...p[j], 4.8, a ? c : 'white', c, 2);
      } else out += trace(p, c, w);
      const b = [6, 4, 6 * Math.tan(Math.PI / 6), Math.PI, 2][i];
      out += dot(x(b), y(b), sel === i ? 6.3 : 4.2, c, 'white', 1.5);
    });
    out += line(x(0), y(0), x(7.5), y(7.5), ink2, 1, dash);
    if (point) {
      const [a, b] = point,
        u = x(Math.min(a, 8)),
        v = y(Math.min(b, 8));
      if (a <= 8 && b <= 8)
        out +=
          line(u, v, u, y(0), ink, 1, dash) +
          line(x(0), v, u, v, ink, 1, dash) +
          dot(u, v, 9, 'none', ink, 2.4);
      out += label(573, 347, a <= 8 && b <= 8 ? '(x₊, x₋)' : 'beyond the scale', 17, 'start', ink);
      out += label(573, 374, '(' + f(a) + ', ' + f(b) + ')', 17, 'start', ink);
    }
    return canvas('Spectral masses and the number of slices', out);
  }
  function ratios(s) {
    const ns = Object.keys(Reference.constants),
      x = (i) => 82 + (688 * i) / (ns.length - 1),
      y = (a) => 378 - (326 * (a - 1)) / 2.75;
    const u = Model.interval(1, s.tau).known;
    let out = axes(
      x,
      y,
      ns.map((N, i) => [i, N === 'inf' ? '∞' : N]),
      ticks([1, 1.5, 2, 2.5, 3, 3.5]),
      'number of slices, N',
      'width for unknown noise / width for known noise',
    );
    out += legend(483, 74, purple, 'total coupling') + legend(483, 102, pink, 'balanced contrast', true);
    for (let j = 0; j < 2; j++) {
      const c = [purple, pink][j],
        pts = ns.map((N, i) => [x(i), y(Reference.constants[N][j] / (8 * u))]);
      out +=
        trace(pts.slice(0, -1), c, 2.5, j ? dash : '') +
        line(x(0), pts.at(-1)[1], x(ns.length - 1), pts.at(-1)[1], c, 1, dash);
      pts.forEach(([a, b], i) => {
        out +=
          '<g data-action="' +
          i +
          '">' +
          dot(a, b, s.N === ns[i] ? 8.5 : 5.2, c, 'white', 1.5) +
          dot(a, b, 12, 'transparent') +
          '</g>';
      });
    }
    return canvas('Width ratios for the total coupling and a balanced contrast', out);
  }
  return { scene, frames, ramp, orders, bridge, widths, swap, arcs, region, ratios };
})();
