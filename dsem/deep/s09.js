/* s09: A hundred people. Spaghetti plot, then the pooled / between / within figure. */
B.register('s09', function (host, DIARY) {
  var P = DIARY.people, N = P.length;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = B.fmt;

  // ---- scoped CSS ------------------------------------------------------------------------
  if (!document.getElementById('s09-css')) {
    document.head.appendChild(B.el('style', { id: 's09-css' }, [
      '#s09 .axis text{font:12.5px PhiFix,"Red Hat Mono",monospace;fill:var(--muted,#666)}',
      '#s09 .gridline{stroke:var(--line,#e4e4e4);stroke-width:1}',
      '#s09 .sp path{fill:none;stroke:var(--c1);stroke-width:1;stroke-opacity:.13;transition:stroke-opacity .2s,stroke-width .2s}',
      '#s09 .sp path.hl{stroke-opacity:1;stroke-width:2.4}',
      '#s09 .sp.has-hl path:not(.hl){stroke-opacity:.06}',
      '#s09 .dots path{fill:none;stroke-linecap:round;transition:stroke .5s,stroke-width .5s,stroke-opacity .5s}',
      '#s09 .wl line{stroke-linecap:round;stroke-width:2;transition:opacity .5s,stroke-width .2s}',
      '#s09 .wl line.neg{stroke:var(--c2)}#s09 .wl line.pos{stroke:#8a8fa8}',
      '#s09 .wl line.hl{stroke-width:4.5;stroke:var(--fg,#111)}',
      '#s09 .fitline{stroke-width:3;transition:opacity .5s}',
      '#s09 .readout{display:flex;flex-wrap:wrap;gap:8px 22px;margin:10px 0 2px;font-size:15px}',
      '#s09 .readout b{font:600 17px PhiFix,"Red Hat Mono",monospace}',
      '#s09 .hover{min-height:1.4em;font:13.5px PhiFix,"Red Hat Mono",monospace;color:var(--muted,#666);margin-top:4px}',
      '#s09 .legend{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13.5px;color:var(--muted,#666);margin-top:6px}',
      '#s09 .legend i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:6px;border-radius:2px}',
      '#s09 svg{touch-action:pan-y}'
    ].join('\n')));
  }

  // ---- compute everything live -----------------------------------------------------------
  var per = P.map(function (p, i) {
    var xs = [], ys = [];
    for (var t = 1; t < p.distress.length; t++) if (p.help[t - 1] != null && p.distress[t] != null) { xs.push(p.help[t - 1]); ys.push(p.distress[t]); }
    // The person's own slope for reaching out yesterday, holding yesterday's distress fixed
    // (two predictors), so it matches the comparison in the opening section.
    var a1 = [], a2 = [], yy = [];
    for (t = 1; t < p.distress.length; t++) if (p.help[t - 1] != null && p.distress[t - 1] != null && p.distress[t] != null) { a1.push(p.help[t - 1]); a2.push(p.distress[t - 1]); yy.push(p.distress[t]); }
    var b = NaN;
    if (a1.length >= 8) {
      var m1 = B.mean(a1), m2 = B.mean(a2), my0 = B.mean(yy), s11 = 0, s22 = 0, s12 = 0, s1y = 0, s2y = 0;
      for (var k = 0; k < a1.length; k++) { var d1 = a1[k] - m1, d2 = a2[k] - m2, dy = yy[k] - my0; s11 += d1 * d1; s22 += d2 * d2; s12 += d1 * d2; s1y += d1 * dy; s2y += d2 * dy; }
      var det = s11 * s22 - s12 * s12; if (det > 0) b = (s22 * s1y - s12 * s2y) / det;
    }
    return { i: i, id: p.id, xs: xs, ys: ys, n: xs.length, mx: B.mean(xs), my: B.mean(ys), sdx: B.sd(xs), b: b };
  });
  var allX = [], allY = [];
  per.forEach(function (q) { allX = allX.concat(q.xs); allY = allY.concat(q.ys); });
  var pooled = B.ols(allX, allY);
  var MX = per.map(function (q) { return q.mx; }), MY = per.map(function (q) { return q.my; });
  var betw = B.ols(MX, MY), rB = B.cor(MX, MY);
  var valid = per.filter(function (q) { return isFinite(q.b); });
  var avgW = B.mean(valid.map(function (q) { return q.b; }));
  var nNeg = valid.filter(function (q) { return q.b < 0; }).length;
  // Exact decomposition of the pooled slope (n_i-weighted between part + within part).
  var GX = B.mean(allX), GY = B.mean(allY), SxxW = 0, SxyW = 0, SxxB = 0, SxyB = 0;
  per.forEach(function (q) {
    for (var k = 0; k < q.n; k++) { SxxW += (q.xs[k] - q.mx) * (q.xs[k] - q.mx); SxyW += (q.xs[k] - q.mx) * (q.ys[k] - q.my); }
    SxxB += q.n * (q.mx - GX) * (q.mx - GX); SxyB += q.n * (q.mx - GX) * (q.my - GY);
  });
  var bW = SxyW / SxxW, bBw = SxyB / SxxB, wB = SxxB / (SxxB + SxxW), bT = (SxyW + SxyB) / (SxxW + SxxB);
  var truth = DIARY.truth || {};

  // ---- prose -----------------------------------------------------------------------------
  function p(html, cls) { return B.el('p', cls ? { class: cls, html: html } : { html: html }); }
  host.appendChild(p('Here are all ' + N + ' distress diaries at once. It is spaghetti. But it makes one point well: people differ a lot in their <em>usual level</em>, and somewhat in how much they wobble around it. Hover (or tap) to pick out one person.'));

  // ---- spaghetti -------------------------------------------------------------------------
  var T = P[0].distress.length;
  var dAll = []; P.forEach(function (q) { q.distress.forEach(function (v) { if (v != null) dAll.push(v); }); });
  var dLo = Math.floor(Math.min.apply(null, dAll)), dHi = Math.ceil(Math.max.apply(null, dAll));
  var W1 = 560, H1 = 210;
  var sx1 = B.scale([0, T - 1], [44, W1 - 10]), sy1 = B.scale([dLo, dHi], [H1 - 38, 18]);
  var svg1 = B.svg(W1, H1); svg1.setAttribute('aria-label', 'Daily distress for all ' + N + ' people');
  var yt1 = []; for (var v = dLo; v <= dHi; v += Math.max(1, Math.round((dHi - dLo) / 4))) yt1.push(v);
  B.axes(svg1, sx1, sy1, { x: [0, 10, 20, 30, 40, 50].filter(function (d) { return d < T; }).map(function (d) { return d; }), y: yt1, xlab: 'day', ylab: 'distress' });
  var gsp = B.s('g', { class: 'sp' }, svg1);
  var days = []; for (var d = 0; d < T; d++) days.push(d);
  var spPaths = P.map(function (q) { return B.s('path', { d: B.line(days, q.distress, sx1, sy1) }, gsp); });
  var fig1 = B.el('div', { class: 'fig' }, [svg1]);
  var hov1 = B.el('div', { class: 'hover' }, '\u00a0');
  fig1.appendChild(hov1);
  fig1.appendChild(B.el('div', { class: 'cap' }, 'Daily distress for all ' + N + ' simulated people (gaps are missed days). Each thin line is one person.'));
  host.appendChild(fig1);

  host.appendChild(p('This is where the opening question comes back. Put <strong>reaching out yesterday</strong> on the x axis and <strong>distress today</strong> on the y axis, and ask: does reaching out go with more distress or with less? The answer depends entirely on which question you mean. Switch between the three views; the dots are the same dots each time.'));

  // ---- main figure -----------------------------------------------------------------------
  var W = 560, H = 430, L = 44, R = 12, TOP = 16, BOT = 44;
  function niceExt(a, pad) { var lo = Math.min.apply(null, a), hi = Math.max.apply(null, a); return [Math.floor(lo - pad), Math.ceil(hi + pad)]; }
  var xd = niceExt(allX, 0), yd = niceExt(allY, 0);
  var sx = B.scale(xd, [L, W - R]), sy = B.scale(yd, [H - BOT, TOP]);
  var svg = B.svg(W, H); svg.setAttribute('aria-label', 'Reaching out yesterday against distress today');
  function ticks(dm) { var out = [], st = Math.max(1, Math.round((dm[1] - dm[0]) / 6)); for (var t = dm[0]; t <= dm[1]; t += st) out.push(t); return out; }
  B.axes(svg, sx, sy, { x: ticks(xd), y: ticks(yd), xlab: 'reaching out yesterday', ylab: 'distress today' });
  var cid = 's09clip' + Math.floor(Math.random() * 1e6);
  var cp = B.s('clipPath', { id: cid }, B.s('defs', {}, svg));
  B.s('rect', { x: L, y: TOP, width: W - L - R, height: H - TOP - BOT }, cp);
  var plot = B.s('g', { 'clip-path': 'url(#' + cid + ')' }, svg);
  var gdots = B.s('g', { class: 'dots' }, plot);
  var gwl = B.s('g', { class: 'wl' }, plot);
  var gfit = B.s('g', {}, plot);

  var dotPaths = per.map(function () { return B.s('path', {}, gdots); });
  // Current pixel positions per person per pair.
  var cur = per.map(function (q) { return q.xs.map(function (x, k) { return [sx(x), sy(q.ys[k])]; }); });
  function target(view) {
    return per.map(function (q) {
      return q.xs.map(function (x, k) { return view === 1 ? [sx(q.mx), sy(q.my)] : [sx(x), sy(q.ys[k])]; });
    });
  }
  function drawDots(pos) {
    for (var i = 0; i < N; i++) {
      var s = '', a = pos[i];
      for (var k = 0; k < a.length; k++) s += 'M' + a[k][0].toFixed(1) + ' ' + a[k][1].toFixed(1) + 'h0';
      dotPaths[i].setAttribute('d', s);
    }
  }
  drawDots(cur);

  var wLines = per.map(function (q) {
    if (!isFinite(q.b)) return null;
    var h = q.sdx || 0.5;
    return B.s('line', { x1: sx(q.mx - h), y1: sy(q.my - q.b * h), x2: sx(q.mx + h), y2: sy(q.my + q.b * h), class: q.b < 0 ? 'neg' : 'pos' }, gwl);
  });
  function fitLine(o, x0, x1, col) { return B.s('line', { x1: sx(x0), y1: sy(o.a + o.b * x0), x2: sx(x1), y2: sy(o.a + o.b * x1), class: 'fitline', stroke: col }, gfit); }
  var lPooled = fitLine(pooled, xd[0], xd[1], 'var(--fg,#111)');
  var mxLo = Math.min.apply(null, MX), mxHi = Math.max.apply(null, MX);
  var lBetw = fitLine(betw, mxLo - 0.3, mxHi + 0.3, 'var(--c3)');
  var hlRing = B.s('circle', { r: 9, fill: 'none', stroke: 'var(--fg,#111)', 'stroke-width': 2, opacity: 0 }, svg);

  var fig = B.el('div', { class: 'fig' });
  var readout = B.el('div', { class: 'readout' });
  var hov = B.el('div', { class: 'hover' }, '\u00a0');
  var legend = B.el('div', { class: 'legend' });
  var view = 0;
  var seg = B.seg(['Everyone pooled', 'Between people', 'Within each person'], 0, function (i) { setView(i); });
  fig.appendChild(B.el('div', { class: 'controls' }, [seg]));
  fig.appendChild(readout);
  fig.appendChild(svg);
  fig.appendChild(hov);
  fig.appendChild(legend);
  fig.appendChild(B.el('div', { class: 'cap' }, 'Every pair is one person\u2019s reaching out on one day and their distress the next day (' + allX.length.toLocaleString('en-GB') + ' pairs from ' + N + ' people). All numbers are computed in your browser from the simulated diaries.'));
  host.appendChild(fig);

  function setReadout() {
    var h;
    if (view === 0) h = '<span>one slope for everyone: <b>' + fmt(pooled.b) + '</b></span><span>pairs: <b>' + allX.length + '</b></span>';
    else if (view === 1) h = '<span>correlation of person means: <b>r = ' + fmt(rB) + '</b></span><span>slope: <b>' + fmt(betw.b) + '</b></span>';
    else h = '<span>average within-person slope: <b>' + fmt(avgW) + '</b></span><span>negative slopes: <b>' + nNeg + ' of ' + valid.length + '</b> (' + Math.round(100 * nNeg / valid.length) + '%)</span>';
    readout.innerHTML = h;
    legend.innerHTML = view === 0 ? '<span><i style="background:var(--fg,#111)"></i>one OLS line through all pairs</span>'
      : view === 1 ? '<span><i style="background:var(--c3)"></i>line through the ' + N + ' person means</span>'
      : '<span><i style="background:var(--c2)"></i>person\u2019s own slope is negative</span><span><i style="background:#8a8fa8"></i>positive</span><span>each line spans \u00b11 SD of that person\u2019s reaching out, centred on their means</span>';
  }

  function styleView() {
    for (var i = 0; i < N; i++) {
      var st = dotPaths[i].style, on = i === hl;
      st.stroke = on ? 'var(--fg,#111)' : (view === 1 ? 'var(--c3)' : 'var(--c1)');
      st.strokeWidth = view === 1 ? (on ? 11 : 8) : (on ? 5 : 3.2);
      st.strokeOpacity = on ? 1 : (view === 0 ? 0.22 : view === 1 ? 0.8 : 0.06);
      if (wLines[i]) { wLines[i].style.opacity = view === 2 ? (hl < 0 || on ? 0.9 : 0.35) : 0; wLines[i].classList.toggle('hl', on); }
    }
    lPooled.style.opacity = view === 0 ? 1 : 0;
    lBetw.style.opacity = view === 1 ? 1 : 0;
    if (hl >= 0) { gdots.appendChild(dotPaths[hl]); if (wLines[hl]) gwl.appendChild(wLines[hl]); }
  }

  var anim = null;
  function setView(v) {
    view = v; setReadout(); styleView();
    var from = cur.map(function (a) { return a.map(function (p) { return p.slice(); }); }), to = target(v);
    if (anim) cancelAnimationFrame(anim);
    if (reduce) { cur = to; drawDots(cur); return; }
    var t0 = null, dur = 750;
    function step(ts) {
      if (t0 == null) t0 = ts;
      var u = Math.min(1, (ts - t0) / dur), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      for (var i = 0; i < N; i++) for (var k = 0; k < to[i].length; k++) {
        // stagger slightly by person so the cloud breathes rather than jumps
        cur[i][k][0] = from[i][k][0] + (to[i][k][0] - from[i][k][0]) * e;
        cur[i][k][1] = from[i][k][1] + (to[i][k][1] - from[i][k][1]) * e;
      }
      drawDots(cur);
      if (u < 1) anim = requestAnimationFrame(step); else anim = null;
    }
    anim = requestAnimationFrame(step);
  }

  // ---- shared hover ----------------------------------------------------------------------
  var hl = -1;
  function setHl(i) {
    if (i === hl) return;
    hl = i;
    spPaths.forEach(function (pth, j) { pth.classList.toggle('hl', j === i); });
    gsp.classList.toggle('has-hl', i >= 0);
    if (i >= 0) gsp.appendChild(spPaths[i]);
    styleView();
    if (i < 0) { hov.textContent = hov1.textContent = '\u00a0'; hlRing.setAttribute('opacity', 0); return; }
    var q = per[i];
    var txt = q.id + ' \u00b7 mean reaching out ' + q.mx.toFixed(2) + ', mean distress ' + q.my.toFixed(2) + ' \u00b7 own slope ' + (isFinite(q.b) ? fmt(q.b) : 'n/a') + ' (' + q.n + ' pairs)';
    hov.textContent = hov1.textContent = txt;
    hlRing.setAttribute('cx', sx(q.mx)); hlRing.setAttribute('cy', sy(q.my)); hlRing.setAttribute('opacity', view === 0 ? 0 : 1);
  }
  function svgPt(s, ev) { var pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; var m = s.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : null; }
  svg.addEventListener('pointermove', function (ev) {
    var m = svgPt(svg, ev); if (!m) return;
    var best = -1, bd = 26 * 26;
    for (var i = 0; i < N; i++) {
      if (view === 0) { for (var k = 0; k < cur[i].length; k++) { var dx = cur[i][k][0] - m.x, dy = cur[i][k][1] - m.y, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = i; } } }
      else { var ex = sx(per[i].mx) - m.x, ey = sy(per[i].my) - m.y, de = ex * ex + ey * ey; if (de < bd) { bd = de; best = i; } }
    }
    setHl(best);
  });
  svg.addEventListener('pointerleave', function () { setHl(-1); });
  svg1.addEventListener('pointermove', function (ev) {
    var m = svgPt(svg1, ev); if (!m) return;
    var day = Math.round((m.x - sx1.range[0]) / (sx1.range[1] - sx1.range[0]) * (T - 1));
    if (day < 0 || day >= T) return setHl(-1);
    var best = -1, bd = 14;
    P.forEach(function (q, i) { var v = q.distress[day]; if (v == null) return; var dd = Math.abs(sy1(v) - m.y); if (dd < bd) { bd = dd; best = i; } });
    setHl(best);
  });
  svg1.addEventListener('pointerleave', function () { setHl(-1); });

  setReadout(); styleView();

  // ---- interpretation --------------------------------------------------------------------
  host.appendChild(p('<strong>Everyone pooled.</strong> Every pair from everyone goes into one cloud with one regression line, slope <strong>' + fmt(pooled.b) + '</strong>. This is what an ordinary regression gives you if it ignores whose rows are whose. It looks like an answer, but it is a blend of two different questions, and it answers neither of them cleanly.'));
  host.appendChild(p('<strong>Between people.</strong> Collapse each person to a single dot: their average reaching out and their average distress. Now the correlation is <strong>r = ' + fmt(rB) + '</strong>. People who reach out more are, on the whole, more distressed. One plausible reading is <em>need</em>: people who are struggling more may reach out more. It tells us nothing about what reaching out does for them.'));
  host.appendChild(p('<strong>Within each person.</strong> Give every person their own little regression of today\u2019s distress on yesterday\u2019s reaching out, drawn around their own averages. The average of those slopes is <strong>' + fmt(avgW) + '</strong>, and <strong>' + nNeg + ' of ' + valid.length + '</strong> people have a negative slope (each person\u2019s line holds yesterday\u2019s distress fixed, so it is not just carry-over). On the day after someone reaches out more than is usual <em>for them</em>, they tend to feel a little less distressed than is usual for them. That is closer to what tends to follow reaching out.'));
  host.appendChild(p('Same people, same two variables, and two honest answers with opposite signs. Any one person\u2019s line comes from fewer than 60 days, so it is noisy, and some of the grey lines are just that noise; it is the pattern across a hundred people that matters. (These quick person-by-person regressions use each person\u2019s observed averages and nothing else, so their average is close to, but not exactly, the ' + (truth.phi_dh != null ? fmt(truth.phi_dh) : '') + ' I planted when simulating the diaries.)'));

  host.appendChild(B.el('div', { class: 'nerd', html:
    '<p>Every predictor score can be split into a person\u2019s own mean and a deviation from it:</p>' +
    '<div class="eq">x_it = x\u0304_i + (x_it \u2212 x\u0304_i)\n       between     within</div>' +
    '<ul class="terms"><li><b>x_it</b> reaching out for person i on evening t.</li><li><b>x̄_i</b> (x-bar) person i’s average reaching out: the between part.</li><li><b>x_it − x̄_i</b> how much more or less than usual they reached out that evening: the within part.</li></ul>' +
    '<p>The pooled OLS slope is then an exact weighted average of the between slope (person means, weighted by each person\u2019s number of pairs) and the pooled within slope (person-centred scores):</p>' +
    '<div class="eq">b_pooled = w \u00b7 b_between + (1 \u2212 w) \u00b7 b_within\nw = SS_between(x) / SS_total(x)\n\n' +
    fmt(bT, 3) + ' = ' + fmt(wB, 3) + ' \u00d7 ' + fmt(bBw, 3) + ' + ' + fmt(1 - wB, 3) + ' \u00d7 ' + fmt(bW, 3) + '</div>' +
    '<ul class="terms"><li><b>b_pooled</b> the slope from one regression on all pairs pooled together (OLS, ordinary least squares).</li><li><b>b_between</b> the slope across person averages.</li><li><b>b_within</b> the slope after subtracting each person’s averages.</li><li><b>w</b> the weight on the between slope, between 0 and 1.</li><li><b>SS_between(x) / SS_total(x)</b> the share of all the variation (sum of squares, SS) in reaching out that lies between people rather than within them.</li></ul>' +
    '<p>So the pooled slope is not a third finding; it is a mixture whose recipe depends on how much of the variation in reaching out lies between people (here ' + Math.round(100 * wB) + '%) versus within them. Change that share, for instance by studying a more varied sample, and the pooled slope moves even though neither underlying process has changed. When the two components have opposite signs, the aggregate can even point the wrong way for everyone: a form of Simpson\u2019s paradox.</p>' +
    '<p>The argument for separating the two in longitudinal data is set out clearly by Curran &amp; Bauer (2011, <em>Annual Review of Psychology</em>), and Wang &amp; Maxwell (2015, <em>Psychological Methods</em>) compare ways of disaggregating between- and within-person effects in multilevel models. Note that the within slope above uses each person\u2019s <em>observed</em> mean as the centre; with a lagged predictor and short series that choice is not innocent, which is where the next two sections go.</p>'
  }));

  host.appendChild(p('to look within a person, I had to subtract each person\u2019s usual level from every score. That step has a name, centring, and how you do it matters more than it looks.', 'but'));

  console.log('[s09] pooled', pooled.b.toFixed(3), 'between r', rB.toFixed(3), 'avg within', avgW.toFixed(3), 'neg', nNeg + '/' + valid.length, 'wB', wB.toFixed(3), 'bW', bW.toFixed(3), 'bB', bBw.toFixed(3));
});
