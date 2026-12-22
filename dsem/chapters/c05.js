/* Chapter 5: latent means. Observed-mean centring biases carry-over down in short series. */
(function () {
  var PHI = .40, PEOPLE = 100, REPS = 40, TS = [5, 7, 10, 15, 20, 30, 45, 60, 80, 100];
  // Observed-mean (within) estimator of a common AR(1) coefficient, simulated.
  var est = function (T, seed) {
    var r = B.rng(seed), out = [];
    for (var rep = 0; rep < REPS; rep++) {
      var sxy = 0, sxx = 0;
      for (var p = 0; p < PEOPLE; p++) {
        var w = r.norm() / Math.sqrt(1 - PHI * PHI), y = [];
        for (var t = 0; t < T; t++) { y.push(w); w = PHI * w + r.norm(); }
        var a = y.slice(0, -1), b = y.slice(1), ma = B.mean(a), mb = B.mean(b);
        for (var k = 0; k < a.length; k++) { sxy += (a[k] - ma) * (b[k] - mb); sxx += (a[k] - ma) * (a[k] - ma); }
      }
      out.push(sxy / sxx);
    }
    return { m: B.mean(out), sd: B.sd(out) };
  };
  var curve = TS.map(function (T, k) { var e = est(T, 1000 + k); return { T: T, m: e.m, sd: e.sd }; });
  var at = function (T) { return curve.filter(function (c) { return c.T === T; })[0]; };
  var F = window.FITS, dsem = S.param(F.inertia_only, 'phi(1)_11');
  var realised = B.mean(window.DIARY.people.map(function (p) { return p.truth.phi_dd; }));

  S.chapter('c05', {
    steps: [
      '<p>Centring leaned on each person\u2019s <b>observed</b> average. But an average of about 54 noisy evenings is itself a noisy estimate of their true usual level.</p><p class="sub">Noisy, because each evening is pushed up or down by things unrelated to the person’s usual level, so an average of a limited number of evenings misses the true level by a little.</p><p>Does that matter? Let\u2019s simulate. The green line is the true carry-over: <b>.40</b>.</p>',
      '<p>Give 100 simulated people <b>10 evenings</b> each, centre on their observed averages, and estimate the carry-over. Repeat ' + REPS + ' times.</p><span class="big">.40 \u2192 ' + B.fmt(at(10).m) + '</span><p class="sub">Too low, and consistently so: all ' + REPS + ' repetitions come out below .40.</p><p class="sub">One <b>repetition</b> (or simulation run): the computer invents a fresh group of 100 people whose true carry-over is exactly .40, analyses them, and records the estimate. Repeating it many times shows what the method gives in general, not once by luck.</p>',
      '<p>Do it again for series of every length. The shorter the series, the further the estimate falls.</p><p>This is <b>Nickell\u2019s bias</b> (Nickell, 1981). Subtracting an average that already contains today\u2019s score drags the carry-over down. The dashed line is the textbook approximation, −(1 + φ) / (T − 1).</p><ul class="terms"><li><b>φ</b> the true carry-over (.40 here).</li><li><b>T</b> the number of evenings per person.</li><li><b>− sign</b> the estimate comes out too <i>low</i>.</li><li><b>(1 + φ) / (T − 1)</b> the size of the shortfall: bigger when carry-over is bigger, smaller with more evenings. At T = 10: 1.4 / 9 ≈ .16.</li></ul>',
      '<p>At <b>60 evenings</b>, the length of our diary, the bias is small, but it is still there.</p><span class="big">' + B.fmt(at(60).m) + '</span><p class="sub">With 20 or 30 measurements per person, the bias is noticeably larger.</p>',
      '<p>DSEM does something different. It treats each person\u2019s usual level as <b>unknown</b>, a <i>latent</i> mean, and estimates it together with everything else, instead of plugging in the observed average first.</p><p>Here is the DSEM fit to our diary, from SEMpathy:</p><span class="big">' + B.fmt(dsem.mean) + ' [' + B.fmt(dsem.lo) + ', ' + B.fmt(dsem.hi) + ']</span><p class="sub">The average carry-over across our 100 simulated people is ' + B.fmt(realised) + '. The interval covers it.</p><p class="sub">This is a single <b>model run</b>: one analysis of the one diary dataset, not a simulation. The numbers in brackets are a 95% credible interval, the range of values the model finds plausible.</p>',
      '<p>The idea comes from the latent covariate approach of L\u00fcdtke and colleagues (2008), built into DSEM by Asparouhov, Hamaker and Muth\u00e9n (2018).</p><p>Estimating a latent mean for every person at once is hard, though. It is why DSEM is estimated with Bayesian methods, which Part 2 (coming soon) opens up.</p>'
    ],
    init: function (stage) {
      var f = S.frame(stage, 620, 420, { l: 52, r: 24, t: 30, b: 50 });
      var sx = B.scale([0, 104], [f.x0, f.x1]), sy = B.scale([-.05, .5], [f.y0, f.y1]);
      S.axis(f.svg).draw(sx, sy, { x: [5, 10, 20, 30, 45, 60, 80, 100], y: [0, .1, .2, .3, .4, .5], yf: function (v) { return B.fmt(v, 1); }, xlab: 'evenings per person', ylab: 'estimated carry-over' });
      B.s('line', { x1: sx(0), x2: sx(104), y1: sy(PHI), y2: sy(PHI), stroke: 'var(--c4)', 'stroke-width': 2.5 }, f.svg);
      B.s('text', { x: sx(2), y: sy(PHI) - 8, class: 'lbl', fill: 'var(--c4)', text: 'truth .40' }, f.svg);
      var formula = B.s('path', { fill: 'none', stroke: '#8A90A3', 'stroke-dasharray': '6 5', 'stroke-width': 1.8, class: 'fadein', style: 'opacity:0' }, f.svg);
      var fd = ''; for (var T = 5; T <= 100; T++) fd += (T === 5 ? 'M' : 'L') + sx(T).toFixed(1) + ' ' + sy(PHI - (1 + PHI) / (T - 1)).toFixed(1);
      formula.setAttribute('d', fd);
      var band = B.s('path', { fill: 'var(--c1)', 'fill-opacity': .12, class: 'fadein', style: 'opacity:0' }, f.svg);
      var bd = 'M' + curve.map(function (c) { return sx(c.T) + ' ' + sy(c.m + c.sd); }).join('L') + 'L' + curve.slice().reverse().map(function (c) { return sx(c.T) + ' ' + sy(c.m - c.sd); }).join('L') + 'Z';
      band.setAttribute('d', bd);
      var line = B.s('path', { fill: 'none', stroke: 'var(--c1)', 'stroke-width': 2.5, class: 'fadein', style: 'opacity:0', d: 'M' + curve.map(function (c) { return sx(c.T) + ' ' + sy(c.m); }).join('L') }, f.svg);
      var pts = S.points(f.svg, curve.length);
      var mark60 = B.s('line', { x1: sx(60), x2: sx(60), y1: f.y0, y2: f.y1, stroke: 'var(--ink)', 'stroke-dasharray': '3 4', class: 'fadein', style: 'opacity:0' }, f.svg);
      var lab60 = B.s('text', { x: sx(60) + 6, y: f.y1 + 14, class: 'lbl', text: 'our diary', style: 'opacity:0', class: 'lbl fadein' }, f.svg);
      var dg = B.s('g', { class: 'fadein', style: 'opacity:0' }, f.svg);
      B.s('line', { x1: sx(60), x2: sx(60), y1: sy(dsem.lo), y2: sy(dsem.hi), stroke: 'var(--c2)', 'stroke-width': 3 }, dg);
      B.s('path', { d: 'M' + sx(60) + ' ' + (sy(dsem.mean) - 8) + 'l8 8l-8 8l-8 -8z', fill: 'var(--c2)' }, dg);
      B.s('text', { x: sx(60) + 12, y: sy(dsem.mean) - 10, class: 'tag', fill: 'var(--c2)', text: 'DSEM, latent means' }, dg);
      var tag = B.s('text', { class: 'tag', x: f.x1, y: f.y1 - 6, 'text-anchor': 'end', fill: 'var(--ink)' }, f.svg);
      return {
        go: function (i) {
          pts.set(curve.map(function (c) { var on = (i === 1 && c.T === 10) || (i >= 2); return { x: sx(c.T), y: sy(c.m), r: on ? (c.T === 10 && i === 1 ? 8 : 5) : 0, o: on ? 1 : 0, fill: 'var(--c1)' }; }), 700);
          S.show(line, i >= 2); S.show(band, i >= 2); S.show(formula, i === 2 || i === 3);
          S.show(mark60, i >= 3); S.show(lab60, i >= 3); S.show(dg, i >= 4);
          tag.textContent = ['', '10 evenings: ' + B.fmt(at(10).m), 'observed-mean centring', '60 evenings: ' + B.fmt(at(60).m), 'DSEM: ' + B.fmt(dsem.mean), ''][i];
        }
      };
    }
  });
})();
