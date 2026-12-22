/* s07: One person, every evening. The shuffle demo and a small permutation test. */
B.register('s07', function (host, DIARY) {
  var css = '#s07 .s07-read{display:flex;flex-wrap:wrap;gap:6px 18px;font:500 13.5px PhiFix,"Red Hat Mono",monospace;margin:8px 0 2px}' +
    '#s07 .s07-read b{font-weight:700}' +
    '#s07 .s07-read .ac{padding:1px 6px;border-radius:3px;background:var(--wash)}' +
    '#s07 .s07-pick{display:inline-flex;align-items:center;gap:6px}' +
    '#s07 .s07-pick .who{font:500 14px PhiFix,"Red Hat Mono",monospace;min-width:7.5em;text-align:center}' +
    '#s07 button.btn[disabled]{opacity:.45;cursor:default}' +
    '#s07 .s07-pt{fill:var(--c1);stroke:#fff;stroke-width:1.2}' +
    '#s07 .s07-ln{fill:none;stroke:var(--c1);stroke-width:1.6;stroke-linejoin:round;opacity:.55}' +
    '#s07 .s07-mean{stroke:var(--fg);stroke-dasharray:5 4;stroke-width:1.2;opacity:.7}' +
    '#s07 .s07-gap{fill:var(--grid);opacity:.6}' +
    '#s07 .s07-bar{fill:var(--c3);opacity:.75}' +
    '#s07 .s07-obs{stroke:var(--c2);stroke-width:2}' +
    '#s07 .s07-obs-t{font:600 12px PhiFix,"Red Hat Mono",monospace;fill:var(--c2)}';
  host.appendChild(B.el('style', {}, css));

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = 60;

  // ---- Choose people: few missed days, ordered by true carry-over in distress ----------------
  function nMiss(p) { return p.distress.filter(function (v) { return v == null; }).length; }
  var pool = DIARY.people.filter(function (p) { return nMiss(p) <= 4; });
  if (pool.length < 5) pool = DIARY.people.slice();
  pool.sort(function (a, b) { return b.truth.phi_dd - a.truth.phi_dd; });
  var idx = 0;

  // ---- Statistics ---------------------------------------------------------------------------
  // Lag-1 autocorrelation using only pairs of consecutive evenings that were both answered.
  function ac1(y) {
    var m = B.mean(y), num = 0, den = 0;
    for (var t = 0; t < y.length; t++) {
      if (y[t] == null) continue;
      den += (y[t] - m) * (y[t] - m);
      if (t + 1 < y.length && y[t + 1] != null) num += (y[t] - m) * (y[t + 1] - m);
    }
    return num / den;
  }
  // Permute the observed values among the observed evenings; missed evenings stay missed.
  function shuffle(y, rng) {
    var slots = [], vals = [];
    y.forEach(function (v, i) { if (v != null) { slots.push(i); vals.push(v); } });
    for (var i = vals.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = vals[i]; vals[i] = vals[j]; vals[j] = t; }
    var out = y.map(function () { return null; });
    slots.forEach(function (s, k) { out[s] = vals[k]; });
    return out;
  }

  // ---- Text ---------------------------------------------------------------------------------
  host.appendChild(B.el('p', {}, 'Three evenings told me almost nothing. Sixty evenings start to tell a story. Below is one person\u2019s distress rating for every evening of the study, with the evenings they skipped left as gaps rather than filled in. The dashed line is their own average.'));
  host.appendChild(B.el('p', {}, 'Look at the shape, not the level. Distress wobbles around a usual value, but it does not jump about at random: bad evenings tend to arrive in runs, and so do good ones. Now press \u201cShuffle the days\u201d. The same sixty-odd numbers get dealt into a random order. The mean does not move. The spread does not move. Yet the runs vanish, and the series turns into noise.'));

  // ---- Figure -------------------------------------------------------------------------------
  var fig = B.el('div', { class: 'fig' });
  host.appendChild(fig);
  var prevB = B.el('button', { type: 'button', class: 'btn', 'aria-label': 'Previous person' }, '\u2039');
  var nextB = B.el('button', { type: 'button', class: 'btn', 'aria-label': 'Next person' }, '\u203a');
  var who = B.el('span', { class: 'who', 'aria-live': 'polite' });
  var shufB = B.el('button', { type: 'button', class: 'btn' }, 'Shuffle the days');
  var backB = B.el('button', { type: 'button', class: 'btn' }, 'Put them back');
  fig.appendChild(B.el('div', { class: 'controls' }, [
    B.el('span', { class: 's07-pick' }, [prevB, who, nextB]), shufB, backB
  ]));

  var W = 640, H = 270, L = 34, R = 12, T = 18, Bm = 40;
  var svg = B.svg(W, H);
  svg.setAttribute('aria-label', 'Daily distress ratings for one person over 60 evenings');
  fig.appendChild(svg);
  var sx = B.scale([1, N], [L, W - R]), sy = B.scale([0, 10], [H - Bm, T]);
  B.axes(svg, sx, sy, { x: [1, 10, 20, 30, 40, 50, 60], y: [0, 2, 4, 6, 8, 10], xlab: 'evening', ylab: 'distress (0\u201310)' });
  var gGap = B.s('g', {}, svg);
  var meanLn = B.s('line', { class: 's07-mean', x1: L, x2: W - R }, svg);
  var path = B.s('path', { class: 's07-ln' }, svg);
  var gPts = B.s('g', {}, svg);

  var read = B.el('div', { class: 's07-read', 'aria-live': 'polite' });
  fig.appendChild(read);
  fig.appendChild(B.el('p', { class: 'cap' }, 'Grey bands mark missed evenings. Shuffling deals the answered values into a random order across the answered evenings; the gaps stay where they were. Mean and SD are unchanged by construction; only the lag-1 autocorrelation responds.'));

  var orig, cur, circles = [], anim = null, shuffleCount = 0, isShuffled = false;
  var xs = []; for (var i = 1; i <= N; i++) xs.push(i);

  function ys(arr) { return arr; }
  function drawPath(arr) { path.setAttribute('d', B.line(xs, ys(arr), sx, sy)); }
  function readout(arr) {
    var r = ac1(arr);
    read.innerHTML = '';
    read.appendChild(B.el('span', { html: 'mean <b>' + B.mean(arr).toFixed(2) + '</b>' }));
    read.appendChild(B.el('span', { html: 'SD <b>' + B.sd(arr).toFixed(2) + '</b>' }));
    read.appendChild(B.el('span', { class: 'ac', html: 'lag-1 autocorrelation <b>' + B.fmt(r) + '</b>' + (isShuffled ? ' (shuffled)' : ' (real order)') }));
  }
  function place(arr) {
    arr.forEach(function (v, t) {
      var c = circles[t];
      if (v == null) { c.setAttribute('visibility', 'hidden'); return; }
      c.setAttribute('visibility', 'visible');
      c.setAttribute('cy', sy(v).toFixed(1));
    });
    drawPath(arr);
  }
  function animateTo(target) {
    if (anim) cancelAnimationFrame(anim);
    var from = cur.slice();
    readout(target);
    if (reduce) { cur = target; place(cur); return; }
    var t0 = null, dur = 700;
    function step(ts) {
      if (t0 == null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      var mid = from.map(function (v, j) { return v == null ? null : v + (target[j] - v) * e; });
      place(mid);
      if (k < 1) anim = requestAnimationFrame(step); else { anim = null; cur = target; place(cur); }
    }
    anim = requestAnimationFrame(step);
  }

  function load() {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    var p = pool[idx];
    orig = p.distress.slice(); cur = orig.slice(); isShuffled = false; shuffleCount = 0;
    who.textContent = 'Person ' + p.id;
    prevB.disabled = idx === 0; nextB.disabled = idx === pool.length - 1;
    while (gGap.firstChild) gGap.removeChild(gGap.firstChild);
    while (gPts.firstChild) gPts.removeChild(gPts.firstChild);
    var bw = sx(2) - sx(1);
    orig.forEach(function (v, t) { if (v == null) B.s('rect', { class: 's07-gap', x: sx(t + 1) - bw / 2, y: T, width: bw, height: H - Bm - T }, gGap); });
    var m = B.mean(orig);
    meanLn.setAttribute('y1', sy(m)); meanLn.setAttribute('y2', sy(m));
    circles = orig.map(function (v, t) {
      var c = B.s('circle', { class: 's07-pt', cx: sx(t + 1).toFixed(1), cy: v == null ? 0 : sy(v).toFixed(1), r: 3.6 }, gPts);
      B.s('title', { text: 'Evening ' + (t + 1) + ': ' + (v == null ? 'missed' : v.toFixed(1)) }, c);
      return c;
    });
    place(cur); readout(cur);
    backB.disabled = true;
    drawHist();
  }

  shufB.addEventListener('click', function () {
    shuffleCount++; isShuffled = true; backB.disabled = false;
    animateTo(shuffle(orig, B.rng(7000 + idx * 97 + shuffleCount)));
  });
  backB.addEventListener('click', function () { isShuffled = false; backB.disabled = true; animateTo(orig.slice()); });
  prevB.addEventListener('click', function () { if (idx > 0) { idx--; load(); } });
  nextB.addEventListener('click', function () { if (idx < pool.length - 1) { idx++; load(); } });

  host.appendChild(B.el('p', {}, 'That number on the right, the lag-1 autocorrelation, is simply the correlation between each evening and the one before it. In the real order it is clearly positive: knowing yesterday tells me something about today. Shuffled, it collapses towards zero, because any link between neighbouring evenings has been destroyed. Use the arrows to try other people. I have sorted them so the first few have the stickiest moods; further along the list the difference between real and shuffled gets smaller, which is itself worth noticing.'));
  host.appendChild(B.el('div', { class: 'callout' }, 'So the order of the evenings carries information, and an average throws all of it away. Everything from here on is about modelling that order.'));

  // ---- Nerd mode ----------------------------------------------------------------------------
  var nerd = B.el('div', { class: 'nerd' });
  host.appendChild(nerd);
  nerd.appendChild(B.el('p', {}, 'The lag-1 autocorrelation I compute here uses the person\u2019s own mean \u0233 over all answered evenings, and only those pairs of consecutive evenings where both were answered:'));
  nerd.appendChild(B.el('div', { class: 'eq' }, 'r\u2081 = \u03a3\u209c (y\u209c \u2212 \u0233)(y\u209c\u208a\u2081 \u2212 \u0233)  /  \u03a3\u209c (y\u209c \u2212 \u0233)\u00b2'));
  nerd.appendChild(B.el('div', { html: '<ul class="terms"><li><b>r₁</b> the lag-1 autocorrelation: the correlation between each evening and the next (the 1 is the lag, one evening).</li><li><b>yₜ</b> the score on evening t; yₜ₊₁ is the score on the following evening.</li><li><b>ȳ</b> (y-bar) the person’s own mean over their answered evenings.</li><li><b>yₜ − ȳ</b> how far evening t sits above or below the person’s mean.</li><li><b>Σₜ</b> (capital sigma) add up over all evenings t.</li><li><b>top line</b> adds up how far consecutive evenings sit on the same side of the mean: positive when highs follow highs and lows follow lows.</li><li><b>bottom line</b> adds up the squared distances from the mean, so the result is scaled to lie between −1 and 1.</li></ul>' }));
  nerd.appendChild(B.el('p', {}, 'Two caveats. With a skipped evening, the pair either side of the gap is lost rather than bridged, so a missed day quietly shortens the series. And this sample estimate is biased downwards in short series (Marriott and Pope, 1954), which is one reason the models later in this post estimate carry-over with a person-mean that is itself uncertain rather than treating \u0233 as known.'));
  nerd.appendChild(B.el('p', {}, 'Is the real-order value bigger than chance? A permutation test answers that without any distributional assumptions. Under the null hypothesis that order does not matter, every arrangement of the answered values is equally likely, so I shuffle 200 times (seeded, so you see what I see), compute r\u2081 each time, and see where the observed value falls.'));
  var hsvg = B.svg(640, 190);
  hsvg.setAttribute('aria-label', 'Histogram of lag-1 autocorrelations from 200 shuffles, with the observed value marked');
  var hfig = B.el('div', { class: 'fig' }, [hsvg]);
  var hcap = B.el('p', { class: 'cap', 'aria-live': 'polite' });
  hfig.appendChild(hcap);
  nerd.appendChild(hfig);

  function drawHist() {
    while (hsvg.firstChild) hsvg.removeChild(hsvg.firstChild);
    var rng = B.rng(4242 + idx), sims = [];
    for (var k = 0; k < 200; k++) sims.push(ac1(shuffle(orig, rng)));
    var obs = ac1(orig);
    var lo = -0.6, hi = 0.8, nb = 28, bw = (hi - lo) / nb, counts = [];
    for (k = 0; k < nb; k++) counts.push(0);
    sims.forEach(function (s) { var b = Math.floor((s - lo) / bw); counts[Math.max(0, Math.min(nb - 1, b))]++; });
    var cmax = Math.max.apply(null, counts);
    var hx = B.scale([lo, hi], [34, 628]), hy = B.scale([0, cmax], [152, 22]);
    B.axes(hsvg, hx, hy, { x: [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map(function (v) { return +v.toFixed(1); }), y: [0, cmax], xlab: 'lag-1 autocorrelation' });
    counts.forEach(function (c, k) {
      if (!c) return;
      B.s('rect', { class: 's07-bar', x: hx(lo + k * bw) + 0.5, y: hy(c), width: hx(lo + bw) - hx(lo) - 1, height: hy(0) - hy(c) }, hsvg);
    });
    var ox = hx(Math.max(lo, Math.min(hi, obs)));
    B.s('line', { class: 's07-obs', x1: ox, x2: ox, y1: 14, y2: 152 }, hsvg);
    B.s('text', { class: 's07-obs-t', x: ox + (ox > 520 ? -6 : 6), y: 26, 'text-anchor': ox > 520 ? 'end' : 'start', text: 'observed ' + B.fmt(obs) }, hsvg);
    var atLeast = sims.filter(function (s) { return s >= obs; }).length;
    var p = (atLeast + 1) / (200 + 1);
    hcap.textContent = 'Person ' + pool[idx].id + ': ' + atLeast + ' of 200 shuffles gave an autocorrelation at least as large as the real order (' + B.fmt(obs) + '), a one-sided permutation p \u2248 ' + (p < 0.01 ? '< .01' : B.fmt(p, 3)) + '. Shuffled values centre slightly below zero, near \u22121/n, as they should.';
  }

  load();

  host.appendChild(B.el('p', { class: 'but' }, 'one autocorrelation per person is just another summary number, and it mixes up two things I care about: how much distress carries over from one evening to the next, and how much it is pushed around by reaching out, or not, the day before. To separate those I need a model of the order itself.'));
});
