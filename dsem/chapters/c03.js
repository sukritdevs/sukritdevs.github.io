/* Chapter 3: inertia. The same daily pushes, different carry-over. */
(function () {
  var N = 60, MU = 4.5, SD = 1, SHOCK_DAY = 20, SHOCK = 4;
  var r = B.rng(808), z = []; for (var i = 0; i < N; i++) z.push(r.norm());
  var sim = function (phi, shock) { var w = 0, out = []; for (var t = 0; t < N; t++) { w = phi * w + SD * z[t] + (shock && t === SHOCK_DAY ? SHOCK : 0); out.push(MU + w); } return out; };
  var half = function (phi) { return phi <= 0 ? 0 : Math.log(.5) / Math.log(phi); };
  var hl = function (phi) { var h = half(phi); return phi <= 0.005 ? 'at once' : h.toFixed(1) + ' days'; };
  var PHI = window.DIARY.truth.phi_dd;

  S.chapter('c03', {
    steps: [
      '<p>That carry-over is often called <b>inertia</b>. The simplest model for it treats today\u2019s distress as partly yesterday\u2019s, carried over, plus something new.</p><div class="eqn">today = usual + \u03c6 \u00d7 (yesterday \u2212 usual) + new</div><ul class="terms"><li><b>today</b> tonight’s distress score for one person (written y<sub>t</sub>, where t counts the evenings).</li><li><b>usual</b> the person’s usual level of distress, written μ (the Greek letter mu): the level they hover around.</li><li><b>yesterday − usual</b> how far above (positive) or below (negative) their usual level they were last night.</li><li><b>φ</b> carry-over (phi): the share of last night’s distance from usual that is still there tonight. φ = .40 means 40% survives.</li><li><b>new</b> tonight’s fresh push up or down, written ζ (zeta) and called the <i>innovation</i>: everything that happened today that yesterday cannot predict.</li></ul>',
      '<p>With <b>\u03c6 = 0</b>, every day is a fresh start. Yesterday leaves no trace, and the line jitters.</p>',
      '<p>With <b>\u03c6 = ' + B.fmt(PHI) + '</b>, the average carry-over I planted in the diary, the line starts to remember. Every day gets exactly the same pushes as before; only \u03c6 changed.</p>',
      '<p>With <b>\u03c6 = .85</b>, the line gets stuck. Highs and lows drag on for days.</p>',
      '<p>Now give someone with \u03c6 = ' + B.fmt(PHI) + ' a <span class="k2">bad day</span> on day 20. The shaded area is the extra distress that bad day causes.</p><span class="big">half gone in ' + hl(PHI) + '</span><p class="sub">The <b>half-life</b>: how long until half of the extra distress has faded.</p>',
      '<p>The same bad day with \u03c6 = .85 lingers for days.</p><span class="big">half gone in ' + hl(.85) + '</span>',
      '<p><b>Your turn.</b> Drag the slider under the chart and add a bad day. Notice that the line also swings more widely as \u03c6 grows: carry-over stacks the pushes up.</p><p class="sub">Total variance = σ² / (1 − φ²). That is why φ must stay below 1: at 1 the line never returns.</p><ul class="terms"><li><b>Total variance</b> how widely the line swings overall, around the usual level.</li><li><b>σ²</b> (sigma squared) the variance of the fresh daily pushes ζ: how big they tend to be.</li><li><b>φ²</b> the carry-over multiplied by itself. At φ = .40 it is .16, so total variance is 1/.84, about 1.2 times the pushes; at φ = .85 it is about 3.6 times.</li><li><b>1 − φ²</b> shrinks towards 0 as φ nears 1, so the swings grow without limit.</li></ul>'
    ],
    init: function (stage) {
      var f = S.frame(stage, 620, 400, { l: 46, r: 18, t: 28, b: 46 });
      var sx = B.scale([1, N], [f.x0, f.x1]), sy = B.scale([-2, 11], [f.y0, f.y1]);
      S.axis(f.svg).draw(sx, sy, { x: [1, 20, 40, 60], y: [0, 5, 10], xlab: 'evening', ylab: 'distress (simulated)' });
      var area = B.s('path', { fill: 'var(--c2)', 'fill-opacity': .18, class: 'fadein', style: 'opacity:0' }, f.svg);
      var base = S.morph(f.svg, { fill: 'none', stroke: '#A5AABA', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', class: 'fadein', style: 'opacity:0' });
      var line = S.morph(f.svg, { fill: 'none', stroke: 'var(--c1)', 'stroke-width': 2.2 });
      var mark = B.s('text', { class: 'tag', x: sx(SHOCK_DAY + 1), y: sy(10.4), fill: 'var(--c2)', class: 'tag fadein', style: 'opacity:0', text: 'bad day' }, f.svg);
      var tag = B.s('text', { class: 'tag', x: f.x1, y: f.y1 - 4, 'text-anchor': 'end', fill: 'var(--ink)' }, f.svg);
      var out = B.el('div', { class: 'readout' }); stage.appendChild(out);
      var state = { phi: 0, shock: false };
      var pts = function (v) { return v.map(function (q, k) { return [sx(k + 1), sy(q)]; }); };
      var draw = function (dur) {
        var a = sim(state.phi, state.shock), b = sim(state.phi, false);
        line.set(pts(a), dur);
        base.set(pts(b), dur); base.el.style.opacity = state.shock ? 1 : 0;
        if (state.shock) {
          var d = 'M' + sx(SHOCK_DAY + 1) + ' ' + sy(b[SHOCK_DAY]);
          for (var t = SHOCK_DAY; t < N; t++) d += 'L' + sx(t + 1) + ' ' + sy(a[t]);
          for (t = N - 1; t >= SHOCK_DAY; t--) d += 'L' + sx(t + 1) + ' ' + sy(b[t]);
          area.setAttribute('d', d + 'Z');
        }
        S.show(area, state.shock); S.show(mark, state.shock);
        tag.textContent = '\u03c6 = ' + B.fmt(state.phi);
        out.innerHTML = '<span>half-life <b>' + hl(state.phi) + '</b></span><span>total variance <b>' + (1 / (1 - state.phi * state.phi)).toFixed(2) + ' \u00d7</b> the daily push</span>';
      };
      var play = B.el('div', { class: 'play' }); stage.appendChild(play);
      var sl = B.slider('\u03c6', 0, .95, .01, PHI, function (v) { state.phi = v; draw(0); }, function (v) { return B.fmt(v); });
      var btn = B.el('button', { class: 'btn', type: 'button' }, 'Add a bad day');
      btn.addEventListener('click', function () { state.shock = !state.shock; btn.textContent = state.shock ? 'Remove the bad day' : 'Add a bad day'; draw(500); });
      play.appendChild(sl.wrap); play.appendChild(btn);
      S.show(play, false);
      draw(0);
      return {
        go: function (i) {
          var set = { 0: [0, false], 1: [0, false], 2: [PHI, false], 3: [.85, false], 4: [PHI, true], 5: [.85, true] }[i];
          if (set) { state.phi = set[0]; state.shock = set[1]; draw(900); }
          if (i === 6) { state.phi = +sl.input.value; state.shock = false; btn.textContent = 'Add a bad day'; draw(600); }
          S.show(play, i === 6);
        }
      };
    }
  });
})();
