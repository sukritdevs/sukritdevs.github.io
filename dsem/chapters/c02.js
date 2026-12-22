/* Chapter 2: one person. A dot, three dots, the real series, shuffling, and the lag plot. */
(function () {
  var D = window.DIARY;
  var who = D.people.filter(function (p) { return p.code === 'H081'; })[0] || D.people[0];
  var y = who.distress, n = y.length, mu = B.mean(y);
  var days = y.map(function (_, i) { return i + 1; });
  var ac1 = function (v) { var m = B.mean(v), num = 0, den = 0; for (var i = 0; i < v.length; i++) { if (v[i] == null) continue; den += (v[i] - m) * (v[i] - m); if (i > 0 && v[i - 1] != null) num += (v[i] - m) * (v[i - 1] - m); } return num / den; };
  var rng = B.rng(81);
  var idx = [], vals = []; y.forEach(function (v, i) { if (v != null) { idx.push(i); vals.push(v); } });
  for (var i = vals.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = vals[i]; vals[i] = vals[j]; vals[j] = t; }
  var shuffled = y.slice(); idx.forEach(function (k, m) { shuffled[k] = vals[m]; });
  var acReal = ac1(y), acShuf = ac1(shuffled);
  // Lag pairs and the person's own carry-over (centred on their mean).
  var lagX = [], lagY = []; for (var t2 = 1; t2 < n; t2++) if (y[t2] != null && y[t2 - 1] != null) { lagX.push(y[t2 - 1] - mu); lagY.push(y[t2] - mu); }
  var fit = B.ols(lagX, lagY);
  var three = [15, 30, 45].map(function (d) { var k = d - 1; while (y[k] == null) k++; return k; });
  // Made-up stories that pass through the same three evenings.
  var stories = [[.0, 1.1], [.3, .6], [.9, .5], [.6, 1.6], [.2, 2.2]].map(function (pr, s) {
    var r = B.rng(500 + s), base = B.ar1(n, pr[0], mu, pr[1], r);
    var d = three.map(function (k) { return y[k] - base[k]; });
    return base.map(function (v, k) {
      var c; if (k <= three[0]) c = d[0]; else if (k >= three[2]) c = d[2];
      else if (k <= three[1]) c = d[0] + (d[1] - d[0]) * (k - three[0]) / (three[1] - three[0]);
      else c = d[1] + (d[2] - d[1]) * (k - three[1]) / (three[2] - three[1]);
      return Math.max(0, Math.min(10, v + c));
    });
  });

  S.chapter('c02', {
    steps: [
      '<p>Meet <b>' + who.id + '</b>. Here is one evening of theirs: distress ' + y[0] + ' out of 10.</p><p>On its own, that says how they felt that evening. It cannot say whether that is high <i>for them</i>, or whether it lasts into the next day.</p>',
      '<p>Now three evenings: days 15, 30 and 45. With so few points, this is roughly what one person looks like in a three-wave panel study.</p>',
      '<p>Three dots cannot tell a trend from noise from a bad week. All of these made-up stories pass through exactly the same three points.</p>',
      '<p>Here is what actually happened, every evening for 60 days. Gaps are evenings they missed.</p>',
      '<p>Distress wobbles around a <b>usual level</b>, here ' + mu.toFixed(1) + '. And it does not look like random noise: bad evenings come in runs.</p><p class="sub"><b>Noise</b> means ups and downs with no pattern, like rolling a die each evening: one evening tells you nothing about the next. A <b>run</b> here is a streak: several similar evenings in a row, such as three bad evenings back to back.</p>',
      '<p>Shuffle the evenings into a random order. The mean and the spread are identical. But the runs (streaks) are gone.</p><span class="big">' + B.fmt(acReal) + ' \u2192 ' + B.fmt(acShuf) + '</span><p class="sub">How much each evening resembles the one before (the lag-1 autocorrelation), real order versus shuffled.</p>',
      '<p>Put them back. The <b>order</b> carries information that an average throws away. Much of what follows is about modelling that order.</p>',
      '<p>Here is the simplest way to look at order. Plot each evening\u2019s <b>distress</b> against their distress the evening <b>before</b>.</p><p class="sub">Each dot is a pair of consecutive evenings for ' + who.id + ': yesterday\u2019s distress on the horizontal axis, today\u2019s on the vertical. Both are measured as distance from their usual level of ' + mu.toFixed(1) + ', so 0 means a usual evening.</p>',
      '<p>The cloud tilts. A bad yesterday predicts a bad today. The slope of this cloud is the <b>carry-over</b>, written φ (phi).</p><span class="big">\u03c6 \u2248 ' + B.fmt(fit.b) + '</span><p class="sub">Estimated from ' + who.id + '\u2019s ' + lagX.length + ' pairs. The value I planted for them: ' + B.fmt(who.truth.phi_dd) + '. One person\u2019s 60 evenings give a noisy estimate, and, as chapter 5 shows, one that leans too low.</p>'
    ],
    init: function (stage) {
      var f = S.frame(stage, 620, 440, { l: 46, r: 18, t: 28, b: 50 });
      var ax = S.axis(f.svg);
      var tx = B.scale([1, 60], [f.x0, f.x1]), ty = B.scale([0, 10], [f.y0, f.y1]);
      var lx = B.scale([-5, 5], [f.x0 + 60, f.x1 - 60]), ly = B.scale([-5, 5], [f.y0, f.y1]);
      var timeAxis = function () { ax.draw(tx, ty, { x: [1, 15, 30, 45, 60], y: [0, 5, 10], xlab: 'evening', ylab: 'distress' }); };
      var lagAxis = function () { ax.draw(lx, ly, { x: [-4, -2, 0, 2, 4], y: [-4, -2, 0, 2, 4], xlab: 'yesterday (distance from their usual level)', ylab: 'today' }); };
      timeAxis();
      var storyG = B.s('g', { class: 'fadein', style: 'opacity:0' }, f.svg);
      stories.forEach(function (s, k) { B.s('path', { d: B.line(days, s, tx, ty), fill: 'none', stroke: ['#9AA2BC', '#B4A7D6', '#8FB7C9', '#C9A79A', '#A9B98F'][k], 'stroke-width': 1.6 }, storyG); });
      var meanLine = B.s('line', { x1: tx(1), x2: tx(60), y1: ty(mu), y2: ty(mu), stroke: 'var(--ink)', 'stroke-dasharray': '6 5', class: 'fadein', style: 'opacity:0' }, f.svg);
      var path = S.morph(f.svg, { fill: 'none', stroke: 'var(--c1)', 'stroke-width': 1.6, class: 'fadein', style: 'opacity:0' });
      var slope = B.s('line', { stroke: 'var(--c1)', 'stroke-width': 3, class: 'fadein', style: 'opacity:0' }, f.svg);
      var pts = S.points(f.svg, n);
      var note = B.s('text', { class: 'tag', x: f.x1, y: f.y1 - 4, 'text-anchor': 'end', fill: 'var(--ink)' }, f.svg);
      var series = function (v) { return v.map(function (q, k) { return q == null ? null : [tx(k + 1), ty(q)]; }); };
      var dots = function (v, which, r) {
        return v.map(function (q, k) {
          var on = q != null && (which === 'all' || which.indexOf(k) >= 0);
          return { x: tx(k + 1), y: ty(q == null ? mu : q), r: on ? (r || 4) : 0, o: on ? 1 : 0, fill: 'var(--c1)' };
        });
      };
      return {
        go: function (i) {
          S.show(storyG, i === 2); S.show(meanLine, i >= 4 && i <= 6); S.show(slope, i === 8);
          path.el.style.opacity = (i >= 3 && i <= 6) ? 1 : 0;
          note.textContent = '';
          if (i <= 6) timeAxis();
          if (i === 0) pts.set(dots(y, [0], 7));
          if (i === 1 || i === 2) pts.set(dots(y, three, 7));
          if (i === 3 || i === 4 || i === 6) { pts.set(dots(y, 'all')); path.set(series(y)); }
          if (i === 5) { pts.set(dots(shuffled, 'all')); path.set(series(shuffled)); note.textContent = 'shuffled'; }
          if (i >= 7) {
            lagAxis();
            pts.set(y.map(function (q, k) {
              var ok = k > 0 && q != null && y[k - 1] != null;
              return { x: lx(ok ? y[k - 1] - mu : 0), y: ly(ok ? q - mu : 0), r: ok ? 4.5 : 0, o: ok ? .8 : 0, fill: 'var(--c1)' };
            }));
          }
          if (i === 8) { slope.setAttribute('x1', lx(-4.5)); slope.setAttribute('y1', ly(fit.a + fit.b * -4.5)); slope.setAttribute('x2', lx(4.5)); slope.setAttribute('y2', ly(fit.a + fit.b * 4.5)); note.textContent = '\u03c6 \u2248 ' + B.fmt(fit.b); }
        }
      };
    }
  });
})();
