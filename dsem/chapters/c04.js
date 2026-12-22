/* Chapter 4: between and within. The same evenings, pooled, by person, then centred. */
(function () {
  var D = window.DIARY, P = D.people;
  var rng = B.rng(404), people = [];
  var X = [], Y = [], Xc = [], Yc = [], Zc = [];
  P.forEach(function (p, pi) {
    var pr = [];
    for (var t = 1; t < p.distress.length; t++) if (p.help[t - 1] != null && p.distress[t] != null && p.distress[t - 1] != null) pr.push([p.help[t - 1], p.distress[t], p.distress[t - 1]]);
    var mx = B.mean(pr.map(function (q) { return q[0]; })), my = B.mean(pr.map(function (q) { return q[1]; })), mz = B.mean(pr.map(function (q) { return q[2]; }));
    pr.forEach(function (q) { X.push(q[0]); Y.push(q[1]); Xc.push(q[0] - mx); Yc.push(q[1] - my); Zc.push(q[2] - mz); });
    people.push({ i: pi, id: p.id, mx: mx, my: my, pairs: pr });
  });
  var pooled = B.ols(X, Y), within = B.ols(Xc, Yc), withinP = S.partial(Xc, Zc, Yc).bx;
  var betw = B.ols(people.map(function (q) { return q.mx; }), people.map(function (q) { return q.my; }));
  var vb = Math.pow(B.sd(people.map(function (q) { return q.mx; })), 2), vw = Math.pow(B.sd(Xc), 2), share = vb / (vb + vw);
  // A seeded sample of up to 14 evenings per person keeps the animation light.
  var dots = [];
  people.forEach(function (q) {
    var idx = q.pairs.map(function (_, k) { return k; });
    for (var k = idx.length - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)), t = idx[k]; idx[k] = idx[j]; idx[j] = t; }
    idx.slice(0, 14).forEach(function (k) { dots.push({ p: q.i, x: q.pairs[k][0], y: q.pairs[k][1], cx: q.pairs[k][0] - q.mx, cy: q.pairs[k][1] - q.my }); });
  });
  var sorted = people.slice().sort(function (a, b) { return a.my - b.my; });
  var focus = [sorted[8].i, sorted[38].i, sorted[66].i, sorted[94].i];
  var fcol = ['#2338C7', '#1F9E6A', '#C07A1F', '#B03C8C'];
  var colOf = function (pi) { var k = focus.indexOf(pi); return k < 0 ? null : fcol[k]; };

  S.chapter('c04', {
    steps: [
      '<p>Back to the whole diary. Each dot is one evening for one person: how much they reached out <b>yesterday</b>, and how distressed they felt <b>today</b>.</p><p>Pool everything and fit one line, and reaching out looks harmful.</p><span class="big">b = +' + B.fmt(pooled.b).replace('\u2212', '') + '</span>',
      '<p>But these dots are not independent. Each person contributes about ' + Math.round(X.length / people.length) + ' of them. Here are four people, each in their own colour.</p><p>Each person forms their own small cloud, and the clouds sit at different heights.</p>',
      '<p>The centre of each cloud is that person\u2019s <b>usual level</b>. Line up the centres and you get the between-person answer: a steep, positive slope.</p><span class="big">between: +' + B.fmt(betw.b).replace('\u2212', '') + '</span><p class="sub">People who usually reach out more are usually more distressed.</p>',
      '<p>Now subtract each person\u2019s usual levels from their own evenings. This is called <b>centring</b>. Every cloud slides to zero.</p><div class="eqn">score = usual level + deviation</div><ul class="terms"><li><b>score</b> what the person reported on one evening.</li><li><b>usual level</b> that person’s average over all their evenings: who they are (between people).</li><li><b>deviation</b> score minus usual level: how tonight compares with their own usual (within a person).</li></ul><p class="sub">What is left is purely <i>within</i>-person: was this evening higher or lower than usual, for this person?</p>',
      '<p>Inside the centred cloud, the slope turns <span class="k2">negative</span>. On the day after someone reaches out more than they usually do, they tend to be less distressed than usual.</p><span class="big">within: ' + B.fmt(withinP) + '</span><p class="sub">Holding yesterday\u2019s distress fixed too. Without that, ' + B.fmt(within.b) + '.</p>',
      '<p>So the pooled slope mixes two different things. It is a <b>blend</b> of the other two:</p><ul class="terms"><li><b>pooled: +' + B.fmt(pooled.b).replace('\u2212', '') + '</b> the <b>dashed black</b> line, everything thrown together.</li><li><b style="color:var(--c3)">between: +' + B.fmt(betw.b).replace('\u2212', '') + '</b> the <b style="color:var(--c3)">lilac</b> line through the big dots (people\u2019s usual levels).</li><li><b class="k2">within: ' + B.fmt(withinP) + '</b> the <b class="k2">red</b> line: each person compared with themselves.</li></ul><p>Change the mix of people in your sample and the pooled slope moves, even though nothing about any one person has changed.</p>'
    ],
    init: function (stage) {
      var f = S.frame(stage, 620, 460, { l: 46, r: 18, t: 30, b: 50 });
      var ax = S.axis(f.svg);
      var rx = B.scale([0, 9], [f.x0, f.x1]), ry = B.scale([0, 10], [f.y0, f.y1]);
      var cx = B.scale([-5, 5], [f.x0, f.x1]), cy = B.scale([-5, 5], [f.y0, f.y1]);
      var raw = function () { ax.draw(rx, ry, { x: [0, 3, 6, 9], y: [0, 5, 10], xlab: 'reaching out yesterday', ylab: 'distress today' }); };
      var cen = function () { ax.draw(cx, cy, { x: [-4, -2, 0, 2, 4], y: [-4, -2, 0, 2, 4], xlab: 'reaching out yesterday, minus their usual', ylab: 'distress today, minus their usual' }); };
      raw();
      var pts = S.points(f.svg, dots.length);
      var means = S.points(f.svg, people.length);
      var lineP = B.s('line', { stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-dasharray': '8 6', class: 'fadein', style: 'opacity:0' }, f.svg);
      var lineB = B.s('line', { stroke: 'var(--c3)', 'stroke-width': 3.5, class: 'fadein', style: 'opacity:0' }, f.svg);
      var lineW = B.s('line', { stroke: 'var(--c2)', 'stroke-width': 3.5, class: 'fadein', style: 'opacity:0' }, f.svg);
      var tag = B.s('text', { class: 'tag', x: f.x1, y: f.y1 - 6, 'text-anchor': 'end', fill: 'var(--ink)' }, f.svg);
      var seg = function (el, sx, sy, a, b, x0, x1) { el.setAttribute('x1', sx(x0)); el.setAttribute('y1', sy(a + b * x0)); el.setAttribute('x2', sx(x1)); el.setAttribute('y2', sy(a + b * x1)); };
      seg(lineP, rx, ry, pooled.a, pooled.b, 0, 9); seg(lineB, rx, ry, betw.a, betw.b, 0.6, 6.5);
      var layout = function (mode) {
        return dots.map(function (d) {
          var c = colOf(d.p), centred = mode >= 3;
          var o = mode === 0 ? .32 : (c ? .9 : (mode === 2 ? .06 : .1));
          return { x: centred ? cx(d.cx) : rx(d.x), y: centred ? cy(d.cy) : ry(d.y), r: c && mode >= 1 ? 4.2 : 2.6, o: mode >= 3 ? (c ? .9 : .28) : o, fill: mode >= 1 && c ? c : '#7C84A0' };
        });
      };
      var meanLayout = function (on) {
        return people.map(function (q) { var c = colOf(q.i); return { x: rx(q.mx), y: ry(q.my), r: on ? (c ? 9 : 5) : 0, o: on ? (c ? 1 : .75) : 0, fill: c || 'var(--c3)' }; });
      };
      return {
        go: function (i) {
          if (i >= 3 && i <= 4) cen(); else raw();
          pts.set(layout(i === 5 ? 1 : i), 1000);
          means.set(meanLayout(i === 2 || i === 5), 700);
          S.show(lineP, i === 0 || i === 5); S.show(lineB, i === 2 || i === 5);
          S.show(lineW, i === 4 || i === 5);
          if (i === 4) seg(lineW, cx, cy, 0, withinP, -4.5, 4.5);
          if (i === 5) {
            // In the raw view, draw the within slope through the grand centre for comparison.
            var gx = B.mean(X), gy = B.mean(Y);
            seg(lineW, rx, ry, gy - withinP * gx, withinP, 0.5, 6.5);
          }
          tag.textContent = ['pooled: +' + B.fmt(pooled.b).replace('\u2212', ''), 'four people', 'between people: +' + B.fmt(betw.b).replace('\u2212', ''), 'centred', 'within: ' + B.fmt(withinP), 'pooled = a blend of the two'][i];
        }
      };
    }
  });
})();
