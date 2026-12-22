/* Chapter 1: paradox? Person averages (between) vs evening pairs (pooled) vs each person's own lagged slope (within). */
(function () {
  var D = window.DIARY, P = D.people, rng = B.rng(11);
  var per = P.map(function (p) {
    var pairs = S.lagPairs(p).filter(function (q) { return q.yl != null; });
    var b = S.partial(pairs.map(function (q) { return q.x; }), pairs.map(function (q) { return q.yl; }), pairs.map(function (q) { return q.y; })).bx;
    return { id: p.id, mh: B.mean(p.help), md: B.mean(p.distress), px: B.mean(pairs.map(function (q) { return q.x; })), py: B.mean(pairs.map(function (q) { return q.y; })), b: b, pairs: pairs };
  });
  var rB = B.cor(per.map(function (q) { return q.mh; }), per.map(function (q) { return q.md; }));
  var allX = [], allY = [];
  P.forEach(function (p) { S.lagPairs(p).forEach(function (q) { allX.push(q.x); allY.push(q.y); }); });
  var pooled = B.ols(allX, allY), betw = B.ols(per.map(function (q) { return q.mh; }), per.map(function (q) { return q.md; }));
  var avgW = B.mean(per.map(function (q) { return q.b; })), nNeg = per.filter(function (q) { return q.b < 0; }).length;
  var one = per[9];
  // A light sample of evening pairs (8 per person) for the pooled view.
  var sample = [];
  per.forEach(function (q, pi) {
    var idx = q.pairs.map(function (_, k) { return k; });
    for (var k = idx.length - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)), t = idx[k]; idx[k] = idx[j]; idx[j] = t; }
    idx.slice(0, 8).forEach(function (k) { sample.push({ p: pi, x: q.pairs[k].x, y: q.pairs[k].y }); });
  });
  var plus = function (v) { return (v >= 0 ? '+' : '') + B.fmt(v); };

  S.chapter('c01', {
    steps: [
      '<p>For 60 evenings, 100 simulated people answered two questions on a slider from 0 to 10.</p><p><span class="k1">How distressed did you feel today?</span><br><span class="k2">How much did you reach out to someone for support today?</span></p>',
      '<p>Take one person and average their 60 evenings. That gives one dot: their average reaching out and their average distress.</p>',
      '<p>Do the same for everyone: a hundred dots, one per person.</p>',
      '<p>The cloud tilts upwards. People who reach out more, on average, are also more distressed, on average.</p><span class="big">r = ' + B.fmt(rB) + '</span><p class="sub">A comparison <i>between</i> people. <b>r</b> is the correlation: it runs from −1 (perfectly opposite) through 0 (no link) to +1 (perfectly in step).</p>',
      '<p>A different question: does reaching out on one evening go with more distress the <b>next</b> evening?</p><p>Here every dot is now a pair of consecutive evenings for one person: reaching out on one evening, distress on the next. Pool all the pairs and fit one regression line:</p><span class="big">b = ' + plus(pooled.b) + '</span><p class="sub">Next-evening distress regressed on reaching out, all ' + allX.length + ' pairs pooled (a sample is shown). <b>b</b> is the slope of the line: how many points higher next-evening distress is, on average, for each extra point of reaching out. Taken at face value, reaching out looks harmful.</p>',
      '<p>Now fit that regression separately for each person, around their own averages. On evenings when someone reached out more than they usually do, was the next evening more or less distressed than usual for them?</p>',
      '<p>Most of the lines point <span class="k2">down</span>. Within a person, reaching out tends to be followed by <b>lower</b> distress the next evening.</p><span class="big">' + nNeg + ' of 100</span><p class="sub">Average slope ' + B.fmt(avgW) + ', holding the person\u2019s distress on the first evening fixed. The value I built into the simulation was \u2212.25.</p>',
      '<p>So the two analyses point in opposite directions, and both are correct for the question they answer.</p><p>One plausible reading: <b>between</b> people, reaching out may track how much someone is struggling; <b>within</b> a person, it is followed by some relief. Neither number shows cause on its own.</p><p>The rest of this page works through how to separate the two, step by step, ending with dynamic structural equation modelling (DSEM).</p>'
    ],
    init: function (stage) {
      var f = S.frame(stage, 620, 470, { l: 48, r: 20, t: 30, b: 50 });
      var sx = B.scale([0, 9], [f.x0, f.x1]), sy = B.scale([0, 10], [f.y0, f.y1]);
      var ax = S.axis(f.svg);
      var means = function () { ax.draw(sx, sy, { x: [0, 3, 6, 9], y: [0, 5, 10], xlab: 'average reaching out (60 evenings)', ylab: 'average distress' }); };
      var pairsAx = function () { ax.draw(sx, sy, { x: [0, 3, 6, 9], y: [0, 5, 10], xlab: 'reaching out on one evening', ylab: 'distress the next evening' }); };
      means();
      var cloud = S.points(f.svg, sample.length, 'pts cloud');
      var line = B.s('line', { class: 'fadein', stroke: 'var(--c3)', 'stroke-width': 3, style: 'opacity:0' }, f.svg);
      var segs = B.s('g', { class: 'fadein', style: 'opacity:0' }, f.svg);
      per.forEach(function (q) {
        var half = 1, x0 = q.px - half, x1 = q.px + half;
        B.s('line', { x1: sx(x0), y1: sy(q.py + q.b * (x0 - q.px)), x2: sx(x1), y2: sy(q.py + q.b * (x1 - q.px)), stroke: q.b < 0 ? 'var(--c2)' : '#9AA0B2', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, segs);
      });
      var pts = S.points(f.svg, per.length);
      var label = B.s('text', { class: 'tag', x: f.x1, y: f.y1 + 4, 'text-anchor': 'end', fill: 'var(--ink)' }, f.svg);
      var setLine = function (a, b, col, dash) { line.setAttribute('x1', sx(0)); line.setAttribute('y1', sy(a)); line.setAttribute('x2', sx(9)); line.setAttribute('y2', sy(a + b * 9)); line.setAttribute('stroke', col); if (dash) line.setAttribute('stroke-dasharray', dash); else line.removeAttribute('stroke-dasharray'); };
      var meanDots = function (mode) {
        return per.map(function (q, i) {
          var show = mode === 'all' || (mode === 'one' && i === 9);
          return { x: sx(q.mh), y: sy(q.md), r: show ? (mode === 'one' ? 9 : 5.5) : 0, o: show ? .85 : 0, fill: mode === 'one' ? 'var(--c1)' : 'var(--c3)' };
        });
      };
      var cloudDots = function (on, o) { return sample.map(function (d) { return { x: sx(d.x), y: sy(d.y), r: on ? 2.6 : 0, o: on ? (o || .35) : 0, fill: '#6E7690' }; }); };
      return {
        go: function (i) {
          label.textContent = ''; S.show(line, false); S.show(segs, false); line.style.opacity = '';
          if (i <= 3) { means(); cloud.set(cloudDots(false), 400); }
          if (i === 0) pts.set(meanDots('none'));
          if (i === 1) { pts.set(meanDots('one')); label.textContent = one.id + ': ' + one.mh.toFixed(1) + ' and ' + one.md.toFixed(1); }
          if (i === 2 || i === 3) pts.set(meanDots('all'));
          if (i === 3) { setLine(betw.a, betw.b, 'var(--c3)'); S.show(line, true); label.textContent = 'person averages: r = ' + B.fmt(rB); }
          if (i >= 4) { pairsAx(); pts.set(meanDots('none'), 500); }
          if (i === 4) { cloud.set(cloudDots(true, .45)); setLine(pooled.a, pooled.b, 'var(--ink)', '8 6'); S.show(line, true); label.textContent = 'evening pairs, pooled: b = ' + plus(pooled.b); }
          if (i === 5) { cloud.set(cloudDots(true, .2)); S.show(segs, true); segs.style.opacity = .4; }
          if (i >= 6) { cloud.set(cloudDots(true, .12)); S.show(segs, true); label.textContent = 'each person\u2019s own line: ' + nNeg + ' of 100 point down'; }
          if (i === 7) { setLine(pooled.a, pooled.b, 'var(--ink)', '8 6'); S.show(line, true); line.style.opacity = .5; }
        }
      };
    }
  });
})();
