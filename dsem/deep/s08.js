/* s08 Inertia: distress lingers (the AR(1) model) */
B.register('s08', function (host, DIARY, FITS) {
  var css = B.el('style', {}, [
    '#s08 .s08-read{display:flex;flex-wrap:wrap;gap:6px 22px;font:500 14px PhiFix,"Red Hat Mono",monospace;margin:6px 0 2px}',
    '#s08 .s08-read b{color:var(--c2)}',
    '#s08 .s08-grid{display:grid;grid-template-columns:2fr 1fr;gap:14px;align-items:start}',
    '@media (max-width:700px){#s08 .s08-grid{grid-template-columns:1fr}}',
    '#s08 .s08-sub{font:500 13px PhiFix,"Red Hat Mono",monospace;color:var(--muted);margin:0 0 4px}',
    '#s08 svg text{font-size:12px;fill:#555}',
    '#s08 .axis text{font-size:11px}',
    '#s08 .gridline{stroke:#e6e6e6}',
    '#s08 button.btn[aria-pressed=true]{background:var(--c2);color:#fff;border-color:var(--c2)}',
    '#s08 .s08-path{transition:d .25s ease}',
    '@media (prefers-reduced-motion:reduce){#s08 .s08-path{transition:none}}'
  ].join('\n'));
  host.appendChild(css);

  var P = function (html) { return B.el('p', { html: html }); };
  var truePhi = (DIARY && DIARY.truth && DIARY.truth.phi_dd != null) ? DIARY.truth.phi_dd : 0.40;

  host.appendChild(P('Here is the simplest dynamic idea in the whole post. Tonight\u2019s distress is partly last night\u2019s distress carried over, plus something new that happened today. That\u2019s it. The model that says exactly this is called an <em>autoregressive model of order one</em>, or AR(1): the variable is regressed on its own previous value.'));
  host.appendChild(P('The share that carries over is called <strong>phi</strong> (\u03c6), the <em>carry-over</em> or <em>inertia</em>. With \u03c6 = 0 every evening is a fresh start: whatever happened yesterday is gone by tonight. With \u03c6 close to 1 you get stuck: one bad evening bleeds into the next, and the next. In our running example (100 people, 60 evenings each) the average carry-over for distress is ' + B.fmt(truePhi) + '. Distress lingers a bit, then fades within a day or two.'));
  host.appendChild(P('Drag the slider below. The \u201csomething new\u201d each evening is held fixed, so the only thing that changes is how much of yesterday is carried into today. Then press <em>Bad day</em> to add one nasty shock on day 20 and watch how long it takes to wash out.'));

  // ---- state ----------------------------------------------------------------------------
  var N = 60, MU = 5, SIG = 1, SHOCK_DAY = 19, SHOCK = 4;
  var r = B.rng(808), innov = [];
  for (var i = 0; i < N; i++) innov.push(SIG * r.norm());
  var phi = truePhi, bad = false;

  function series(ph, withShock) {
    var y = [], w = 0;
    for (var t = 0; t < N; t++) { w = ph * w + innov[t] + (withShock && t === SHOCK_DAY ? SHOCK : 0); y.push(MU + w); }
    return y;
  }
  function halfLife(ph) { return ph <= 0 ? 0 : Math.log(0.5) / Math.log(ph); }

  // ---- figure ---------------------------------------------------------------------------
  var fig = B.el('div', { class: 'fig' });
  host.appendChild(fig);
  var ctr = B.el('div', { class: 'controls' });
  var sl = B.slider('Carry-over \u03c6', 0, 0.95, 0.01, phi, function (v) { phi = v; draw(); }, function (v) { return B.fmt(v); });
  var badBtn = B.el('button', { type: 'button', class: 'btn', 'aria-pressed': 'false' }, 'Bad day');
  badBtn.addEventListener('click', function () { bad = !bad; badBtn.setAttribute('aria-pressed', String(bad)); badBtn.textContent = bad ? 'Remove bad day' : 'Bad day'; draw(); });
  var resetBtn = B.el('button', { type: 'button', class: 'btn' }, 'Back to our diary (' + B.fmt(truePhi) + ')');
  resetBtn.addEventListener('click', function () { sl.input.value = truePhi; sl.input.dispatchEvent(new Event('input')); });
  ctr.appendChild(sl.wrap); ctr.appendChild(badBtn); ctr.appendChild(resetBtn);
  fig.appendChild(ctr);

  var read = B.el('div', { class: 's08-read', 'aria-live': 'polite' });
  fig.appendChild(read);

  var grid = B.el('div', { class: 's08-grid' });
  fig.appendChild(grid);
  var left = B.el('div'), right = B.el('div');
  grid.appendChild(left); grid.appendChild(right);
  left.appendChild(B.el('p', { class: 's08-sub' }, 'One simulated person, 60 evenings'));
  right.appendChild(B.el('p', { class: 's08-sub' }, 'What is left of a shock after k days: \u03c6\u1d4f'));

  // main series panel
  var W = 520, H = 260, m = { l: 34, r: 10, t: 16, b: 38 };
  var svg = B.svg(W, H); left.appendChild(svg);
  svg.setAttribute('aria-label', 'Simulated 60-day distress series for the chosen carry-over');
  var sx = B.scale([1, N], [m.l, W - m.r]), sy = B.scale([0, 12], [H - m.b, m.t]);
  B.axes(svg, sx, sy, { x: [1, 10, 20, 30, 40, 50, 60], y: [0, 2, 4, 6, 8, 10, 12], xlab: 'evening', ylab: 'distress' });
  var clipId = 's08clip';
  var defs = B.s('defs', {}, svg), cp = B.s('clipPath', { id: clipId }, defs);
  B.s('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, cp);
  var gPlot = B.s('g', { 'clip-path': 'url(#' + clipId + ')' }, svg);
  B.s('line', { x1: sx(1), x2: sx(N), y1: sy(MU), y2: sy(MU), stroke: '#999', 'stroke-dasharray': '4 4' }, gPlot);
  var area = B.s('path', { fill: 'var(--c2)', 'fill-opacity': 0.22, stroke: 'none' }, gPlot);
  var ghost = B.s('path', { class: 's08-path', fill: 'none', stroke: 'var(--c1)', 'stroke-opacity': 0.35, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, gPlot);
  var main = B.s('path', { class: 's08-path', fill: 'none', stroke: 'var(--c1)', 'stroke-width': 2 }, gPlot);
  var shockMark = B.s('g', {}, svg);
  var xs = []; for (i = 0; i < N; i++) xs.push(i + 1);
  B.s('text', { x: W - m.r, y: sy(MU) - 5, 'text-anchor': 'end', text: 'usual level \u03bc' }, svg);

  // impulse-response bars
  var W2 = 260, H2 = 260, m2 = { l: 34, r: 8, t: 16, b: 38 }, K = 10;
  var svg2 = B.svg(W2, H2); right.appendChild(svg2);
  svg2.setAttribute('aria-label', 'Impulse response bars: share of a shock left after k days');
  var bx = B.scale([-0.5, K + 0.5], [m2.l, W2 - m2.r]), by = B.scale([0, 1], [H2 - m2.b, m2.t]);
  B.axes(svg2, bx, by, { x: [0, 2, 4, 6, 8, 10], y: [0, 0.5, 1], xlab: 'days after the shock (k)' });
  var halfLine = B.s('line', { x1: bx.range[0], x2: bx.range[1], y1: by(0.5), y2: by(0.5), stroke: 'var(--c2)', 'stroke-dasharray': '4 3' }, svg2);
  B.s('text', { x: bx.range[1], y: by(0.5) - 4, 'text-anchor': 'end', text: 'half gone', fill: 'var(--c2)' }, svg2);
  var bars = [], bw = (bx(1) - bx(0)) * 0.7;
  for (var k = 0; k <= K; k++) bars.push(B.s('rect', { x: bx(k) - bw / 2, width: bw, fill: 'var(--c1)' }, svg2));
  void halfLine;

  fig.appendChild(B.el('p', { class: 'cap', html: 'Solid line: a simulated person with carry-over \u03c6, the same random \u201cnew stuff\u201d every evening whatever \u03c6 is. With <em>Bad day</em> on, a shock of +' + SHOCK + ' lands on evening 20; the faint dashed line is the same person without it, and the shaded gap between them is the shock dying away. Right: the share of any shock still around after k days, which is just \u03c6 multiplied by itself k times. Simulated data (seeded); the dashed grey line is the person\u2019s usual level.' }));

  var nerdVar = B.el('span');

  function draw() {
    var base = series(phi, false), y = bad ? series(phi, true) : base;
    main.setAttribute('d', B.line(xs, y, sx, sy));
    ghost.setAttribute('d', bad ? B.line(xs, base, sx, sy) : '');
    ghost.style.display = bad ? '' : 'none';
    // shaded impulse response between baseline and shocked series
    shockMark.innerHTML = '';
    if (bad) {
      var d = '', t;
      for (t = SHOCK_DAY; t < N; t++) d += (t === SHOCK_DAY ? 'M' : 'L') + sx(t + 1).toFixed(1) + ' ' + sy(y[t]).toFixed(1);
      for (t = N - 1; t >= SHOCK_DAY; t--) d += 'L' + sx(t + 1).toFixed(1) + ' ' + sy(base[t]).toFixed(1);
      area.setAttribute('d', d + 'Z');
      B.s('line', { x1: sx(SHOCK_DAY + 1), x2: sx(SHOCK_DAY + 1), y1: sy(12), y2: sy(0), stroke: 'var(--c2)', 'stroke-width': 1 }, shockMark);
      B.s('text', { x: sx(SHOCK_DAY + 1) + 4, y: m.t + 10, text: 'bad day', fill: 'var(--c2)' }, shockMark);
    } else area.setAttribute('d', '');
    // bars
    for (var j = 0; j <= K; j++) { var v = Math.pow(phi, j); bars[j].setAttribute('y', by(v)); bars[j].setAttribute('height', Math.max(0, by(0) - by(v))); bars[j].setAttribute('fill', j === 0 ? 'var(--c2)' : 'var(--c1)'); }
    var hl = halfLife(phi), vr = SIG * SIG / (1 - phi * phi);
    read.innerHTML = '';
    read.appendChild(B.el('span', { html: '\u03c6 = <b>' + B.fmt(phi) + '</b>' + (Math.abs(phi - truePhi) < 0.005 ? ' (our diary)' : '') }));
    read.appendChild(B.el('span', { html: 'half-life \u2248 <b>' + (phi <= 0 ? '0' : hl < 10 ? hl.toFixed(2) : hl.toFixed(1)) + '</b> days' }));
    nerdVar.innerHTML = 'Var(y) = \u03c3\u00b2 / (1 \u2212 \u03c6\u00b2) = ' + B.fmt(SIG * SIG, 2) + ' / ' + B.fmt(1 - phi * phi, 3) + ' = <b>' + vr.toFixed(2) + '</b> (that is ' + (vr / (SIG * SIG)).toFixed(2) + '\u00d7 the daily new stuff)';
  }

  // tick showing "our diary" on the slider
  var tickNote = B.el('span', { style: 'font-size:13px;color:var(--muted)' }, '(our diary: ' + B.fmt(truePhi) + ')');
  sl.wrap.appendChild(tickNote);

  draw();

  // ---- after the figure -----------------------------------------------------------------
  host.appendChild(P('Two things jump out when I play with this. First, at our diary value the bad day is mostly gone by the next evening or the one after: the half-life is under a day. Push \u03c6 towards .9 and the same shock hangs around for a week. Second, the whole line gets wilder as \u03c6 rises, even though the daily \u201cnew stuff\u201d never changed. Carry-over doesn\u2019t just slow recovery; it piles yesterday\u2019s noise on top of today\u2019s.'));

  var nerd = B.el('div', { class: 'nerd' });
  nerd.appendChild(P('The AR(1) model for one person, written around their usual level \u03bc:'));
  nerd.appendChild(B.el('div', { class: 'eq' }, 'y_t = \u03bc + \u03c6 (y_{t\u22121} \u2212 \u03bc) + \u03b6_t,     \u03b6_t ~ N(0, \u03c3\u00b2)'));
  nerd.appendChild(B.el('div', { html: '<ul class="terms"><li><b>y_t</b> distress on evening t; y_{t−1} is the evening before.</li><li><b>μ</b> (mu) the person’s usual level.</li><li><b>φ</b> (lower-case phi) the carry-over.</li><li><b>ζ_t</b> (zeta) the fresh push on evening t, the innovation.</li><li><b>~ N(0, σ²)</b> reads “is drawn from a normal distribution with mean 0 and variance σ²”: pushes are centred on zero, and σ² (sigma squared) says how big they tend to be.</li></ul>' }));
  nerd.appendChild(P('\u03b6_t is the innovation (the \u201csomething new\u201d). The process is stationary, meaning its mean and variance do not drift over time, only when |\u03c6| &lt; 1. At \u03c6 = 1 it becomes a random walk and never returns to \u03bc. A stationary AR(1) has mean \u03bc and total variance'));
  nerd.appendChild(B.el('div', { class: 'eq' }, 'Var(y_t) = \u03c3\u00b2 / (1 \u2212 \u03c6\u00b2)'));
  nerd.appendChild(B.el('div', { html: '<ul class="terms"><li><b>Var(y_t)</b> the total variance: how widely distress swings overall around μ.</li><li><b>σ²</b> the variance of the daily pushes.</li><li><b>1 − φ²</b> one minus the carry-over squared; the closer φ is to 1, the smaller this gets and the larger the total swings.</li></ul>' }));
  var live = B.el('p', {}, ['Live, for the slider above (\u03c3\u00b2 = 1): ', nerdVar]);
  nerd.appendChild(live);
  nerd.appendChild(P('A shock of size s at time t leaves s\u00b7\u03c6\u1d4f after k steps (the impulse response, the bars above). Setting \u03c6\u1d4f = \u00bd gives the half-life:'));
  nerd.appendChild(B.el('div', { class: 'eq' }, 'k\u00bd = ln(0.5) / ln(\u03c6)        e.g. \u03c6 = .40  \u2192  k\u00bd \u2248 0.76 days'));
  nerd.appendChild(B.el('div', { html: '<ul class="terms"><li><b>s</b> the size of the extra push (the bad day).</li><li><b>k</b> the number of evenings since the bad day.</li><li><b>φᵏ</b> φ multiplied by itself k times: the share of the push left after k evenings.</li><li><b>k½</b> the half-life: the k at which half the push is left.</li><li><b>ln</b> the natural logarithm, which turns “how many times do I multiply by φ to reach one half” into a division.</li></ul>' }));
  nerd.appendChild(P('Note the half-life is in units of the measurement interval: here, evenings. The same person measured hourly would show a different \u03c6, so carry-over values are only comparable across studies with the same spacing.'));
  nerd.appendChild(P('Kuppens, Allen and Sheeber (2010, <em>Psychological Science</em>, \u201cEmotional inertia and psychological maladjustment\u201d) report two studies. In experience-sampling data from university students, lower self-esteem went with more emotional inertia (higher autocorrelation in emotions). In a second study, adolescents diagnosed with major depression showed more inertia in their emotional behaviour during family interactions than non-depressed adolescents. That is one reason people want a carry-over for each person rather than just one for the group.'));
  host.appendChild(nerd);

  host.appendChild(B.el('p', { class: 'but' }, 'that is one simulated person with one \u03c6. Is .40 everyone\u2019s carry-over, or just the average of people who bounce back fast and people who get stuck?'));
});
