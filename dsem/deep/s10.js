/* Section 10: Centring, a usual level plus a deviation. */
B.register('s10', function (host, DIARY) {
  var people = (DIARY && DIARY.people) ? DIARY.people : (DIARY || []);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DOI = '10.3389/fpsyg.2014.01492';

  host.appendChild(B.el('style', {}, [
    '#s10 .s10-ser{fill:none;stroke-width:1.6;stroke-linejoin:round;opacity:.85}',
    '#s10 .s10-mean{stroke-width:1;stroke-dasharray:4 3;opacity:.7}',
    '#s10 .s10-zero{stroke:var(--fg);stroke-width:1.2}',
    '#s10 .s10-key{display:flex;flex-wrap:wrap;gap:4px 12px;font:12px PhiFix,"Red Hat Mono",monospace;color:var(--muted);margin-top:6px}',
    '#s10 .s10-key i{display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:4px}',
    '#s10 .s10-bar{transition:x .45s ease,width .45s ease}',
    '#s10 .s10-tick{transition:x1 .45s ease,x2 .45s ease}',
    '#s10 .s10-sum{font:500 14px PhiFix,"Red Hat Mono",monospace;margin:8px 0 0;line-height:1.6}',
    '#s10 select{font:500 14px PhiFix,"Red Hat Mono",monospace;padding:3px 6px}',
    '@media (prefers-reduced-motion: reduce){#s10 .s10-bar,#s10 .s10-tick{transition:none}}'
  ].join('\n')));

  // ---- Prep: observed person means and the grand mean ---------------------------------
  people.forEach(function (p) {
    p._m = B.mean(p.distress);
    p._n = p.distress.filter(function (v) { return v != null && !isNaN(v); }).length;
  });
  var all = []; people.forEach(function (p) { p.distress.forEach(function (v) { if (v != null) all.push(v); }); });
  var grand = B.mean(all);
  var avgN = B.mean(people.map(function (p) { return p._n; }));
  var minN = Math.min.apply(null, people.map(function (p) { return p._n; }));
  var maxN = Math.max.apply(null, people.map(function (p) { return p._n; }));

  // Eight people spread from lowest to highest usual distress.
  var sorted = people.slice().sort(function (a, b) { return a._m - b._m; });
  var pick = [];
  for (var k = 0; k < 8; k++) pick.push(sorted[Math.round(k * (sorted.length - 1) / 7)]);
  var hue = function (i) { return 'hsl(' + (232 - i * 24) + ',' + (62 + (i % 2) * 8) + '%,' + (32 + i * 5) + '%)'; };

  var P = function (html) { return B.el('p', { html: html }); };

  host.appendChild(P('Every score in the diary is doing two jobs at once. It tells me something about who the person is (some people simply run hotter than others) and something about today (was this a worse evening than usual for them?). Centring pulls those two apart. I split each score into the person\u2019s <b>usual level</b>, their own mean across the evenings they filled in, and <b>today\u2019s deviation</b> from that mean.'));
  host.appendChild(P('Questions about people (\u201cdo more distressed people reach out more?\u201d) use the usual levels. Questions about evenings (\u201cwhen someone is more distressed than usual, do they reach out more the next day?\u201d) use the deviations. Mixing the two is how a between-person pattern gets mistaken for a within-person process.'));

  // ---- Interactive 1: raw vs centred ---------------------------------------------------
  var W = 640, H = 300, L = 40, R = 14, T = 22, Bm = 40;
  var fig1 = B.el('div', { class: 'fig' });
  var mode = 0, t = 0, anim = null;
  var controls = B.el('div', { class: 'controls' }, [B.seg(['Raw', 'Person-mean centred'], 0, function (i) { mode = i; go(); })]);
  fig1.appendChild(controls);
  var svg = B.svg(W, H); svg.setAttribute('aria-label', 'Evening distress for eight people, raw or centred on each person\u2019s own mean');
  fig1.appendChild(svg);
  var sx = B.scale([1, 60], [L, W - R]);
  var gAxes = B.s('g', {}, svg);
  var zero = B.s('line', { class: 's10-zero', x1: L, x2: W - R, opacity: 0 }, svg);
  var paths = pick.map(function (p, i) {
    var col = hue(i);
    return {
      p: p,
      mean: B.s('line', { class: 's10-mean', x1: L, x2: W - R, stroke: col }, svg),
      line: B.s('path', { class: 's10-ser', stroke: col }, svg)
    };
  });
  var key = B.el('div', { class: 's10-key' });
  pick.forEach(function (p, i) { key.appendChild(B.el('span', { html: '<i style="background:' + hue(i) + '"></i>' + p.id + ' (mean ' + B.fmt(p._m, 1) + ')' })); });
  fig1.appendChild(key);
  var cap1 = B.el('p', { class: 'cap' });
  fig1.appendChild(cap1);
  host.appendChild(fig1);

  var days = []; for (var d = 1; d <= 60; d++) days.push(d);
  function draw(tt) {
    var lo = 0 + (-5 - 0) * tt, hi = 10 + (5 - 10) * tt;
    var sy = B.scale([lo, hi], [H - Bm, T]);
    gAxes.innerHTML = '';
    var ticks = tt < 0.5 ? [0, 2, 4, 6, 8, 10] : [-4, -2, 0, 2, 4];
    B.axes(gAxes, sx, sy, { x: [1, 15, 30, 45, 60], y: ticks, xlab: 'evening', ylab: tt < 0.5 ? 'distress (0\u201310)' : 'distress minus own mean' });
    zero.setAttribute('y1', sy(0)); zero.setAttribute('y2', sy(0)); zero.setAttribute('opacity', tt);
    paths.forEach(function (o) {
      var m = o.p._m;
      var ys = o.p.distress.map(function (v) { return v == null ? null : v - tt * m; });
      o.line.setAttribute('d', B.line(days, ys, sx, sy));
      var my = sy(m - tt * m);
      o.mean.setAttribute('y1', my); o.mean.setAttribute('y2', my); o.mean.setAttribute('opacity', 0.7 * (1 - tt));
    });
    cap1.textContent = tt < 0.5
      ? 'Raw scores. The eight people (chosen to span the lowest to the highest usual distress among the ' + people.length + ') sit at different heights; dashed lines are their own means. Most of the vertical spread here is about who someone is, not what kind of evening it was.'
      : 'Centred on each person\u2019s own mean. The level differences are gone and everyone wobbles around zero, so the evening-to-evening structure (runs of bad nights, spikes, slow recoveries) is what you see.';
  }
  function go() {
    var target = mode, from = t;
    if (anim) cancelAnimationFrame(anim);
    if (reduce) { t = target; draw(t); return; }
    var start = null, dur = 700;
    function step(ts) {
      if (start == null) start = ts;
      var u = Math.min(1, (ts - start) / dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      t = from + (target - from) * e; draw(t);
      if (u < 1) anim = requestAnimationFrame(step);
    }
    anim = requestAnimationFrame(step);
  }
  draw(0);

  host.appendChild(P('Nothing about the data changed between those two views. I only subtracted one number per person. But the second picture is the one a within-person question is really about.'));

  // ---- Interactive 2: decompose one score ---------------------------------------------
  host.appendChild(P('Here is the same split for a single score. Pick a person and an evening, and the observed distress breaks into three pieces that add back up exactly: the grand mean across everyone, how far this person\u2019s usual level sits from that grand mean (the <b>between</b> part), and how far tonight sits from their own usual level (the <b>within</b> part).'));
  var fig2 = B.el('div', { class: 'fig' });
  var sel = B.el('select', { 'aria-label': 'Person' });
  sorted.forEach(function (p) { sel.appendChild(B.el('option', { value: p.id }, p.id + ' (mean ' + B.fmt(p._m, 1) + ')')); });
  sel.value = pick[6].id;
  var day = 1;
  var sl = B.slider('2. Pick an evening (1\u201360) ', 1, 60, 1, 1, function (v) { day = v; upd(); });
  sel.addEventListener('change', upd);
  fig2.appendChild(B.el('div', { class: 'controls' }, [B.el('label', {}, ['1. Pick a person ', sel]), sl.wrap]));
  var picked = B.el('p', { class: 's10-picked', style: 'margin:.3rem 0 .2rem;font:600 14px PhiFix,Red Hat Mono,monospace' });
  fig2.appendChild(picked);
  var W2 = 640, H2 = 170, L2 = 16, R2 = 16;
  var svg2 = B.svg(W2, H2); svg2.setAttribute('aria-label', 'Observed score split into grand mean, between part and within part');
  fig2.appendChild(svg2);
  var bx = B.scale([0, 10], [L2, W2 - R2]);
  var ax2 = B.s('g', { class: 'axis' }, svg2);
  [0, 2, 4, 6, 8, 10].forEach(function (v) {
    B.s('line', { class: 'gridline', x1: bx(v), x2: bx(v), y1: 18, y2: 132 }, ax2);
    B.s('text', { x: bx(v), y: 150, 'text-anchor': 'middle', text: v }, ax2);
  });
  B.s('text', { x: bx(5), y: 166, 'text-anchor': 'middle', text: 'distress (0\u201310)' }, ax2);
  var rows = [
    { lab: 'grand mean \u03bc', y: 22, fill: '#9AA0AE' },
    { lab: 'between: \u03bc\u1d62 \u2212 \u03bc', y: 52, fill: 'var(--c3)' },
    { lab: 'within: y\u1d62\u209c \u2212 \u03bc\u1d62', y: 82, fill: 'var(--c1)' },
    { lab: 'observed y\u1d62\u209c', y: 112, fill: 'var(--fg)' }
  ];
  rows.forEach(function (r) {
    r.bar = B.s('rect', { class: 's10-bar', y: r.y, height: 16, x: bx(0), width: 0, fill: r.fill, rx: 2 }, svg2);
    r.txt = B.s('text', { class: 'lbl', y: r.y + 12, x: bx(0) + 4 }, svg2);
  });
  var guide1 = B.s('line', { class: 's10-tick', y1: 18, y2: 132, stroke: 'var(--c3)', 'stroke-dasharray': '3 3' }, svg2);
  var guide2 = B.s('line', { class: 's10-tick', y1: 48, y2: 132, stroke: 'var(--c1)', 'stroke-dasharray': '3 3' }, svg2);
  var sum = B.el('p', { class: 's10-sum' });
  fig2.appendChild(sum);
  fig2.appendChild(B.el('p', { class: 'cap', html: 'Each bar starts where the previous one ended. Grey runs from 0 to the grand mean; lilac moves from the grand mean to this person\u2019s usual level; blue moves from their usual level to the evening you picked. A bar pointing left is a negative piece.' }));
  host.appendChild(fig2);

  function seg(r, a, b, label) {
    var x0 = bx(Math.min(a, b)), x1 = bx(Math.max(a, b));
    r.bar.setAttribute('x', x0); r.bar.setAttribute('width', Math.max(1, x1 - x0));
    var right = Math.max(a, b);
    var tx = right > 7.2 ? bx(Math.min(a, b)) - 4 : bx(right) + 6;
    r.txt.setAttribute('x', tx); r.txt.setAttribute('text-anchor', right > 7.2 ? 'end' : 'start');
    r.txt.textContent = r.lab + ' = ' + label;
  }
  function upd() {
    var p = people.filter(function (q) { return q.id === sel.value; })[0];
    var y = p.distress[day - 1], mi = p._m;
    picked.textContent = 'You picked: ' + p.id + ', evening ' + day + ' \u2192 distress ' + (y == null || isNaN(y) ? 'missing' : B.fmt(y, 1));
    seg(rows[0], 0, grand, B.fmt(grand, 2));
    seg(rows[1], grand, mi, (mi - grand >= 0 ? '+' : '') + B.fmt(mi - grand, 2));
    guide1.setAttribute('x1', bx(grand)); guide1.setAttribute('x2', bx(grand));
    guide2.setAttribute('x1', bx(mi)); guide2.setAttribute('x2', bx(mi));
    if (y == null || isNaN(y)) {
      seg(rows[2], mi, mi, 'missing'); seg(rows[3], 0, 0, 'missing');
      rows[2].bar.setAttribute('width', 0); rows[3].bar.setAttribute('width', 0);
      sum.innerHTML = p.id + ' skipped evening ' + day + '. There is no score to split, but their usual level (' + B.fmt(mi, 2) + ') is still estimated from the ' + p._n + ' evenings they did fill in.';
      return;
    }
    seg(rows[2], mi, y, (y - mi >= 0 ? '+' : '') + B.fmt(y - mi, 2));
    seg(rows[3], 0, y, B.fmt(y, 1));
    sum.innerHTML = B.fmt(grand, 2) + ' <span style="color:var(--c3)">' + (mi - grand >= 0 ? '+ ' : '\u2212 ') + B.fmt(Math.abs(mi - grand), 2) + '</span> <span style="color:var(--c1)">' + (y - mi >= 0 ? '+ ' : '\u2212 ') + B.fmt(Math.abs(y - mi), 2) + '</span> = <b>' + B.fmt(y, 1) + '</b>';
  }
  upd();

  host.appendChild(P('The between part is the same on every evening for a given person; only the within part moves as you drag the slider. That is the whole idea: one number per person for \u201cwho they are\u201d, and a fresh number every evening for \u201chow tonight compares\u201d.'));

  // ---- Nerd mode -----------------------------------------------------------------------
  host.appendChild(B.el('div', { class: 'nerd', html:
    '<p>This three-way split is plain arithmetic, not a statistical model. It assumes nothing about the data: add the three parts back together and you get the original score exactly, for every person on every evening. Modelling only starts when we ask how these parts relate to other variables.</p>' +
    '<div class="eq">y\u1d62\u209c = \u03bc + (\u03bc\u1d62 \u2212 \u03bc) + (y\u1d62\u209c \u2212 \u03bc\u1d62)\n      grand   between      within</div>' +
    '<ul class="terms"><li><b>yᵢₜ</b> person i’s score on evening t.</li><li><b>μ</b> (mu) the grand mean: the average over everyone and every evening.</li><li><b>μᵢ</b> person i’s own usual level.</li><li><b>μᵢ − μ</b> the between part: how far this person’s usual level sits from everyone’s.</li><li><b>yᵢₜ − μᵢ</b> the within part: how far tonight sits from this person’s usual.</li></ul>' +
    '<p>Within-person questions use the last term; between-person questions use \u03bc\u1d62. Because the within part averages to zero for every person, it is uncorrelated with anything that only varies between people, so the two kinds of effect cannot leak into each other.</p>' +
    '<p><b>Grand-mean vs person-mean centring.</b> Grand-mean centring subtracts the same \u03bc from everyone. It moves the zero point (handy for interpreting intercepts) but leaves each person\u2019s level difference inside the predictor, so a slope on a grand-mean-centred predictor is a blend of within- and between-person association. Person-mean (cluster-mean) centring subtracts \u03bc\u1d62, giving a purely within-person predictor; the level differences then go back into the model separately as \u03bc\u1d62 if I want a between-person effect.</p>' +
    '<p><b>Why it matters most when the predictor is lagged.</b> In an autoregressive model the predictor is yesterday\u2019s score of the same variable, and here the usual multilevel advice to centre per person runs into trouble. <span class="cite">Hamaker &amp; Grasman (2015), <i>To center or not to center? Investigating inertia with a multilevel autoregressive model</i>, doi:<a href="https://doi.org/' + DOI + '">' + DOI + '</a></span>, show in simulations that person-mean centring the lagged outcome biases the average autoregressive effect downwards, most strongly when there are few occasions per person, and that this happened even when they centred on people\u2019s true means. Leaving the lagged predictor uncentred, in a model with a random intercept for each person, gave an unbiased average. Person-mean centring was still the better choice when the question is whether a person-level variable predicts the autoregressive effect. DSEM avoids having to choose by centring on latent means inside the model.</p>'
  }));

  host.appendChild(B.el('p', { class: 'but', html:
    'every centred score above subtracts each person\u2019s <i>observed</i> mean, worked out from the evenings they actually filled in (' + B.fmt(avgN, 0) + ' on average here, between ' + minN + ' and ' + maxN + '). That mean is itself an estimate, and a noisy one. Treating it as the person\u2019s true usual level passes that noise straight into every deviation, and the next section is about what to do instead.'
  }));
});
