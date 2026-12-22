/* s11: Latent means: why the observed mean is a trap (Nickell's bias, simulated live). */
B.register('s11', function (host, DIARY, FITS) {
  var PHI = (DIARY && DIARY.truth && DIARY.truth.phi_dd) || 0.40;
  var N = 100, R = 50, TS = [5, 10, 15, 20, 30, 45, 60, 80, 100];

  var css = B.el('style', {}, [
    '#s11 .s11-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;color:var(--muted);margin-top:6px}',
    '#s11 .s11-legend span{display:inline-flex;align-items:center;gap:6px}',
    '#s11 .s11-sw{display:inline-block;width:18px;height:0;border-top:3px solid}',
    '#s11 svg text{font:12px PhiFix,"Red Hat Mono",monospace;fill:#444}',
    '#s11 svg .axis text{font-size:12px}',
    '#s11 svg .gridline{stroke:#e6e6e6}',
    '#s11 .s11-read{font:500 14px PhiFix,"Red Hat Mono",monospace;margin:6px 0 0}',
    '#s11 .s11-status{font-size:13px;color:var(--muted)}'
  ].join('\n'));
  host.appendChild(css);

  var P = function (html, cls) { var p = B.el('p', { html: html }); if (cls) p.className = cls; host.appendChild(p); return p; };

  P('Back in the centring section I subtracted each person\u2019s own mean before looking at carry-over. That is the right idea, but there is a catch I glossed over: I used each person\u2019s <em>observed</em> mean, the average of the days I happened to record. With only a handful of days, that average is noisy, and subtracting a noisy mean does not just add noise to the carry-over estimate. It pushes it <strong>down</strong>, systematically. This is known as Nickell\u2019s bias.');
  P('Why down? The observed mean is computed from the very same days I am using to predict today from yesterday. If someone happens to have a run of bad days, those days drag their mean up, so each bad day looks less unusual than it really was, and yesterday seems to predict today less well than it actually does. The fewer days per person, the bigger the share of the mean each day contributes, and the stronger the pull towards zero.');

  // ---------- Figure ----------
  var fig = B.el('div', { class: 'fig' });
  host.appendChild(fig);
  var status = B.el('div', { class: 's11-status' }, 'Simulating\u2026 0 of ' + TS.length + ' settings done.');
  var read = B.el('p', { class: 's11-read' }, '');
  var W = 640, H = 340, m = { l: 48, r: 16, t: 26, b: 42 };
  var svg = B.svg(W, H);
  svg.setAttribute('aria-label', 'Estimated carry-over against days per person, observed-mean centring versus truth and a real DSEM fit');
  var sx = B.scale([0, 105], [m.l, W - m.r]);
  var sy = B.scale([-0.15, 0.55], [H - m.b, m.t]);
  B.axes(svg, sx, sy, { x: [5, 20, 40, 60, 80, 100], y: [-0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5], xlab: 'days per person (T)', ylab: 'estimated carry-over (\u03c6)' });

  // truth
  B.s('line', { x1: sx(0), x2: sx(105), y1: sy(PHI), y2: sy(PHI), stroke: 'var(--c4)', 'stroke-width': 2 }, svg);
  B.s('text', { x: sx(104), y: sy(PHI) - 6, 'text-anchor': 'end', text: 'truth ' + B.fmt(PHI), style: 'fill:var(--c4)' }, svg);
  // analytic approximation
  var ax = [], ay = [];
  for (var t = 4; t <= 105; t += 1) { ax.push(t); ay.push(PHI - (1 + PHI) / (t - 1)); }
  B.s('path', { d: B.line(ax, ay, sx, function (v) { return sy(Math.max(v, -0.15)); }), fill: 'none', stroke: 'var(--c1)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.7 }, svg);
  // our diary marker
  B.s('line', { x1: sx(60), x2: sx(60), y1: sy(-0.15), y2: sy(0.55), stroke: '#999', 'stroke-dasharray': '2 3' }, svg);
  B.s('text', { x: sx(60) - 4, y: sy(-0.11), 'text-anchor': 'end', text: 'our diary: 60 days' }, svg);

  var band = B.s('path', { fill: 'var(--c1)', opacity: 0.15 }, svg);
  var curve = B.s('path', { fill: 'none', stroke: 'var(--c1)', 'stroke-width': 2.5 }, svg);
  var dots = B.s('g', {}, svg);
  var cur = B.s('g', {}, svg);

  // real DSEM fit marker
  var row = null;
  if (FITS && FITS.inertia_only) FITS.inertia_only.rows.forEach(function (r) { if (r.param === 'phi(1)_11') row = r; });
  if (row) {
    var g = B.s('g', {}, svg), xd = sx(64);
    B.s('line', { x1: xd, x2: xd, y1: sy(row.lo), y2: sy(row.hi), stroke: 'var(--c2)', 'stroke-width': 2.5 }, g);
    B.s('line', { x1: xd - 5, x2: xd + 5, y1: sy(row.lo), y2: sy(row.lo), stroke: 'var(--c2)', 'stroke-width': 2 }, g);
    B.s('line', { x1: xd - 5, x2: xd + 5, y1: sy(row.hi), y2: sy(row.hi), stroke: 'var(--c2)', 'stroke-width': 2 }, g);
    B.s('rect', { x: xd - 5, y: sy(row.mean) - 5, width: 10, height: 10, fill: 'var(--c2)', transform: 'rotate(45 ' + xd + ' ' + sy(row.mean) + ')' }, g);
    B.s('text', { x: xd + 8, y: sy(row.hi) - 8, text: 'DSEM, latent means', style: 'fill:var(--c2)' }, g);
    B.s('text', { x: xd + 8, y: sy(row.hi) + 6, text: '(real fit, T = 60)', style: 'fill:var(--c2)' }, g);
  }
  fig.appendChild(svg);

  var legend = B.el('div', { class: 's11-legend', html:
    '<span><i class="s11-sw" style="border-color:var(--c1)"></i>observed-mean centring: average of 50 simulated studies (band = \u00b11 SD)</span>' +
    '<span><i class="s11-sw" style="border-color:var(--c1);border-top-style:dashed"></i>approximation \u03c6 \u2212 (1+\u03c6)/(T\u22121)</span>' +
    '<span><i class="s11-sw" style="border-color:var(--c4)"></i>true \u03c6 = ' + B.fmt(PHI) + '</span>' +
    (row ? '<span><i class="s11-sw" style="border-color:var(--c2)"></i>real DSEM fit to the diary (95% interval)</span>' : '') });
  fig.appendChild(legend);

  var ctr = B.el('div', { class: 'controls' });
  var sl = B.slider('Days per person', 5, 100, 1, 10, function (v) { schedule(v); }, function (v) { return v; });
  ctr.appendChild(sl.wrap);
  fig.appendChild(ctr);
  fig.appendChild(read);
  fig.appendChild(status);
  fig.appendChild(B.el('div', { class: 'cap', html:
    'Everything in blue is simulated live in your browser: ' + N + ' people, true \u03c6 = ' + B.fmt(PHI) + ', ' + R +
    ' datasets per setting (seeded, so everyone sees the same numbers). Each dataset is analysed the quick way: subtract each person\u2019s observed mean, then pool all the yesterday\u2013today pairs into one regression. ' +
    (row ? 'The red diamond is different: it is the real DSEM fit to our 60-day diary data (posterior mean ' + B.fmt(row.mean) + ', 95% interval ' + B.fmt(row.lo) + ' to ' + B.fmt(row.hi) + '). It is one fit to one dataset, not a simulation.' : '') }));

  // ---------- Simulation ----------
  // One dataset: N people x T days of AR(1) (started from the stationary distribution),
  // person-mean-centred pooled OLS slope (no intercept needed after centring).
  function estimate(T, rng) {
    var sxy = 0, sxx = 0, y = new Float64Array(T), sdStat = 1 / Math.sqrt(1 - PHI * PHI);
    for (var i = 0; i < N; i++) {
      var w = sdStat * rng.norm(), mu = rng.norm(), s = 0;
      for (var d = 0; d < T; d++) { if (d) w = PHI * w + rng.norm(); y[d] = mu + w; s += y[d]; }
      var mbar = s / T;
      for (d = 1; d < T; d++) { var x = y[d - 1] - mbar, z = y[d] - mbar; sxy += x * z; sxx += x * x; }
    }
    return sxy / sxx;
  }
  function runT(T) {
    var rng = B.rng(1100 + T), est = [];
    for (var r = 0; r < R; r++) est.push(estimate(T, rng));
    return { T: T, m: B.mean(est), sd: B.sd(est) };
  }

  var res = [];
  function drawCurve() {
    var xs = res.map(function (r) { return r.T; });
    curve.setAttribute('d', B.line(xs, res.map(function (r) { return r.m; }), sx, sy));
    var up = res.map(function (r) { return sx(r.T).toFixed(1) + ' ' + sy(r.m + r.sd).toFixed(1); });
    var dn = res.slice().reverse().map(function (r) { return sx(r.T).toFixed(1) + ' ' + sy(r.m - r.sd).toFixed(1); });
    band.setAttribute('d', res.length > 1 ? 'M' + up.join('L') + 'L' + dn.join('L') + 'Z' : '');
    dots.innerHTML = '';
    res.forEach(function (r) { B.s('circle', { cx: sx(r.T), cy: sy(r.m), r: 3, fill: 'var(--c1)' }, dots); });
  }
  var k = 0;
  (function step() {
    if (k >= TS.length) { status.textContent = 'Simulation finished: ' + (TS.length * R) + ' datasets, ' + N + ' people each.'; return; }
    res.push(runT(TS[k])); k++;
    drawCurve();
    status.textContent = 'Simulating\u2026 ' + k + ' of ' + TS.length + ' settings done.';
    setTimeout(step, 0);
  })();

  var timer = null;
  function schedule(T) { clearTimeout(timer); timer = setTimeout(function () { showT(T); }, 60); }
  function showT(T) {
    var r = runT(T);
    cur.innerHTML = '';
    var yc = Math.max(-0.15, r.m);
    B.s('line', { x1: sx(T), x2: sx(T), y1: sy(Math.max(-0.15, r.m - r.sd)), y2: sy(Math.min(0.55, r.m + r.sd)), stroke: 'var(--fg)', 'stroke-width': 2 }, cur);
    B.s('circle', { cx: sx(T), cy: sy(yc), r: 5.5, fill: '#fff', stroke: 'var(--fg)', 'stroke-width': 2 }, cur);
    var bias = r.m - PHI, approx = -(1 + PHI) / (T - 1);
    read.textContent = 'T = ' + T + ': average estimate ' + B.fmt(r.m) + ' (SD ' + B.fmt(r.sd) + ' across ' + R + ' datasets). Bias ' + B.fmt(bias) + '; the formula predicts ' + B.fmt(approx) + '.';
  }
  setTimeout(function () { showT(sl.get()); }, 0);

  // ---------- Text after the figure ----------
  P('Drag the slider down to five days and the quick method roughly wipes out the carry-over altogether. Even at our 60 days it still sits a little under the truth: the formula says by about ' + B.fmt((1 + PHI) / 59) + ', and the simulation agrees. Collecting more days helps, but slowly, because the bias shrinks only in proportion to 1/T.');
  P('The fix is not to compute each person\u2019s mean first and then plug it in. Instead, DSEM treats each person\u2019s usual level as an unknown quantity, a <em>latent mean</em>, estimated at the same time as the carry-over. Its uncertainty is then carried through the model rather than ignored. Doing that for every person at once is hard, and it is the main reason DSEM uses Bayesian estimation; Part 2 (coming soon) explains how that works. For now, look at the red diamond: fitted with latent means to the 60-day diary data (an actual DSEM run in SEMpathy, not a live simulation), the carry-over lands at ' + (row ? B.fmt(row.mean) + ' [' + B.fmt(row.lo) + ', ' + B.fmt(row.hi) + ']' : 'the truth') + ', and the realised average carry-over in the simulated diary population was about .42, so the interval sits on the truth.');
  host.appendChild(B.el('div', { class: 'callout', html: '<strong>Note.</strong> I have only one latent-mean fit here, at 60 days. I did not refit DSEM at every value of T, so the figure does not show a latent-mean curve; it shows the observed-mean curve, simulated live, and one real latent-mean point.' }));

  var nerd = B.el('div', { class: 'nerd', html:
    '<p>Nickell (1981) worked out how far off the quick method is. The quick method here is: subtract each person\u2019s own observed mean, pool every person\u2019s pairs of consecutive evenings, and fit one regression of tonight on last night. (Econometricians call this the <i>within</i> or fixed-effects estimator.) His approximate answer is:</p>' +
    '<div class="eq">plim(<span class="hat">\u03c6</span>) \u2212 \u03c6 \u2248 \u2212(1 + \u03c6) / (T \u2212 1)</div>' +
    '<p>Term by term:</p><ul class="terms">' +
    '<li><b>\u03c6</b> (phi) is the true carry-over: how much of last night\u2019s distress, above or below the person\u2019s usual level, is still there tonight.</li>' +
    '<li><b><span class="hat">\u03c6</span></b> (phi-hat) is the estimate of \u03c6 that the quick method gives. The hat marks an estimate.</li>' +
    '<li><b>plim</b> is short for <i>probability limit</i>: the value the estimate settles on as the number of people N grows without end, with the number of evenings per person held fixed. You can read plim(<span class="hat">\u03c6</span>) as \u201cwhat the quick method gives you with an unlimited number of people\u201d.</li>' +
    '<li><b>plim(<span class="hat">\u03c6</span>) \u2212 \u03c6</b> is therefore the <i>bias</i>: how far that settled value sits from the truth. More people do not remove it.</li>' +
    '<li><b>T</b> is the number of evenings (measurement occasions) per person.</li>' +
    '<li><b>\u2248</b> means approximately. Nickell\u2019s exact expression is longer; this short form works well once T is moderately large and is rough when T is very small, which is the gap you can see between the dashed and solid curves at the left of the figure.</li>' +
    '<li><b>\u2212(1 + \u03c6) / (T \u2212 1)</b> is the size of the bias. The minus sign means the estimate comes out too low. The bias is larger when the true carry-over is larger (1 + \u03c6 grows), and smaller when there are more evenings (T \u2212 1 grows).</li></ul>' +
    '<p>Worked example for this diary: \u03c6 = .40 and T = 60, so the bias is about \u2212(1.40) / 59 = \u2212.024. With T = 10 the approximation gives about \u2212.16, which would cut a carry-over of .40 by more than a third.</p>' +
    '<p>Why does this happen? Each person\u2019s observed mean is computed from the same evenings that go into the regression, so subtracting it removes a little of every evening\u2019s own value, and that pulls the estimated carry-over down. The fewer evenings, the more each one moves the mean.</p>' +
    '<p>The remedy has the same logic as the multilevel latent covariate model of L\u00fcdtke et al. (2008): an observed cluster mean is an error-prone measure of the true cluster mean, so treat the true mean as latent. Asparouhov, Hamaker &amp; Muth\u00e9n (2018) built this into DSEM, where each person\u2019s mean is a random effect and the lagged predictor is centred on that latent mean inside an MCMC sampler.</p>' +
    '<p style="font-size:14px">Nickell, S. (1981). Biases in dynamic models with fixed effects. <em>Econometrica, 49</em>(6), 1417\u20131426. L\u00fcdtke, O., Marsh, H. W., Robitzsch, A., Trautwein, U., Asparouhov, T., &amp; Muth\u00e9n, B. (2008). The multilevel latent covariate model. <em>Psychological Methods, 13</em>(3), 203\u2013229. doi:10.1037/a0012869. Asparouhov, T., Hamaker, E. L., &amp; Muth\u00e9n, B. (2018). Dynamic structural equation models. <em>Structural Equation Modeling, 25</em>(3), 359\u2013388. doi:10.1080/10705511.2017.1406803.</p>' });
  host.appendChild(nerd);

  P('So far everyone in the model has their own usual level, but they all share the same carry-over. That is a strong assumption: some people shake off a bad day by the next morning, and others stay stuck in it for days.', 'but');
});
