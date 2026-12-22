/* Scrollytelling engine. A chapter has a pinned stage and a column of short steps; when a
   step reaches the middle of the screen the chapter's go(i) is called and the stage changes.
   Chapters: S.chapter('c03', { steps: ['html', ...], init: function (stage, D, F) { return { go: function (i, prev) {} }; } }) */
(function () {
  var S = window.S = {};
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  S.reduce = reduce;
  S.defs = {};
  S.chapter = function (id, def) { S.defs[id] = def; };
  // Conversation asides between the two authors. who: 's' (Sukrit) or 'v' (Vanshika).
  // Lines whose text starts with "[" are placeholders and are drawn with a dashed outline.
  S.PEOPLE = { s: { name: 'Sukrit', initials: 'SB', img: 'assets/people/sukrit.jpg' }, v: { name: 'Vanshika', initials: 'VD', img: 'assets/people/vanshika.jpg' } };
  S.avatar = function (who, cls) {
    var p = S.PEOPLE[who];
    return '<span class="av av-' + who + (cls ? ' ' + cls : '') + '" aria-hidden="true"><i>' + p.initials + '</i><img src="' + p.img + '" alt="" onerror="this.remove()"></span>';
  };
  S.chat = function (lines) {
    return '<div class="chat">' + lines.map(function (l) {
      var ph = l[1].charAt(0) === '[';
      return '<div class="m ' + l[0] + (ph ? ' ph' : '') + '">' + S.avatar(l[0]) + '<div class="bub"><span class="who">' + S.PEOPLE[l[0]].name + (ph ? ' \u00b7 placeholder' : '') + '</span>' + l[1] + '</div></div>';
    }).join('') + '</div>';
  };
  // Add a conversation to the end of a step's card: S.say('c02', 4, [['v', '...'], ['s', '...']]).
  S.say = function (id, i, lines) { var d = S.defs[id]; if (d && d.steps[i] != null) d.steps[i] += S.chat(lines); };

  document.addEventListener('DOMContentLoaded', function () {
    Object.keys(S.defs).forEach(function (id) {
      var sec = document.getElementById(id); if (!sec) return;
      var def = S.defs[id];
      var stage = sec.querySelector('.stage'), stepsBox = sec.querySelector('.steps');
      def.steps.forEach(function (html, i) {
        var st = document.createElement('div'); st.className = 'step'; st.dataset.i = i;
        st.innerHTML = '<div class="card">' + html + '</div>';
        stepsBox.appendChild(st);
      });
      var api;
      try { api = def.init(stage, window.DIARY, window.FITS) || {}; }
      catch (e) { stage.innerHTML = '<p class="err">This chapter failed to load: ' + e.message + '</p>'; console.error(id, e); return; }
      var current = -1;
      var steps = [].slice.call(stepsBox.children);
      var activate = function (i) {
        if (i === current) return;
        var prev = current; current = i;
        steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
        try { api.go && api.go(i, prev); } catch (e) { console.error(id, 'step', i, e); }
      };
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) activate(+en.target.dataset.i); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      steps.forEach(function (s) { io.observe(s); });
      activate(0);
    });
    // Progress bar and chapter dots.
    var bar = document.querySelector('.progress i');
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.width = (100 * scrollY / Math.max(1, h)) + '%';
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  });

  // ---- Small animation kit ------------------------------------------------------------------
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  S.ease = ease;
  // Animate fn(t) from 0 to 1. Calling again with the same key cancels the previous run.
  var runs = {};
  S.anim = function (key, dur, fn, done) {
    if (runs[key]) cancelAnimationFrame(runs[key]);
    if (reduce || dur <= 0) { fn(1); if (done) done(); return; }
    var t0 = performance.now();
    var tick = function (now) {
      var t = Math.min(1, (now - t0) / dur); fn(ease(t));
      if (t < 1) runs[key] = requestAnimationFrame(tick); else { runs[key] = 0; if (done) done(); }
    };
    runs[key] = requestAnimationFrame(tick);
  };
  S.lerp = function (a, b, t) { return a + (b - a) * t; };
  var uid = 0;

  // A set of circles that animate between layouts. set([{x,y,r,o,fill,stroke}], dur)
  S.points = function (parent, n, cls) {
    var g = B.s('g', { class: cls || 'pts' }, parent), key = 'pts' + (uid++);
    var els = [], cur = [];
    for (var i = 0; i < n; i++) { els.push(B.s('circle', { cx: 0, cy: 0, r: 0 }, g)); cur.push({ x: 0, y: 0, r: 0, o: 0 }); }
    var apply = function (i, s) { var e = els[i]; e.setAttribute('cx', s.x); e.setAttribute('cy', s.y); e.setAttribute('r', Math.max(0, s.r)); e.style.opacity = s.o; };
    return {
      g: g, els: els,
      set: function (target, dur) {
        var from = cur.map(function (c) { return { x: c.x, y: c.y, r: c.r, o: c.o }; });
        target.forEach(function (t, i) {
          if (i >= n) return;
          if (t.fill) els[i].style.fill = t.fill;
          if (t.stroke !== undefined) els[i].style.stroke = t.stroke;
          if (from[i].o === 0 && t.o > 0 && from[i].r === 0) { from[i].x = t.x; from[i].y = t.y; }
        });
        S.anim(key, dur == null ? 800 : dur, function (k) {
          target.forEach(function (t, i) {
            if (i >= n) return;
            var f = from[i], s = {
              x: S.lerp(f.x, t.x == null ? f.x : t.x, k), y: S.lerp(f.y, t.y == null ? f.y : t.y, k),
              r: S.lerp(f.r, t.r == null ? f.r : t.r, k), o: S.lerp(f.o, t.o == null ? f.o : t.o, k) };
            cur[i] = s; apply(i, s);
          });
        });
      }
    };
  };

  // A path drawn through points that morphs between point lists of the same length.
  S.morph = function (parent, attrs) {
    var p = B.s('path', attrs || {}, parent), key = 'm' + (uid++), cur = null;
    var draw = function (pts) {
      var d = '', pen = false;
      pts.forEach(function (q) { if (!q) { pen = false; return; } d += (pen ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); pen = true; });
      p.setAttribute('d', d);
    };
    return {
      el: p,
      set: function (pts, dur) {
        if (!cur || cur.length !== pts.length) { cur = pts; draw(pts); return; }
        var from = cur;
        S.anim(key, dur == null ? 800 : dur, function (k) {
          var now = pts.map(function (q, i) { var f = from[i]; if (!q || !f) return q; return [S.lerp(f[0], q[0], k), S.lerp(f[1], q[1], k)]; });
          cur = now; draw(now);
        });
      }
    };
  };

  // Fade an element in or out.
  S.show = function (el, on) { if (!el) return; el.style.opacity = on ? 1 : 0; el.style.pointerEvents = on ? '' : 'none'; };

  // Animated number in an element.
  S.count = function (el, to, dec, key) {
    var from = parseFloat((el.dataset.v || '0')); el.dataset.v = to;
    S.anim(key || ('n' + (uid++)), 600, function (k) { el.textContent = B.fmt(S.lerp(from, to, k), dec); });
  };

  // Standard stage SVG with margins: returns {svg, x, y, w, h, m}
  S.frame = function (stage, w, h, m) {
    m = m || { l: 48, r: 18, t: 22, b: 40 };
    var svg = B.svg(w, h); stage.appendChild(svg);
    return { svg: svg, w: w, h: h, m: m, x0: m.l, x1: w - m.r, y0: h - m.b, y1: m.t };
  };
  // Axis group whose ticks can be rewritten: S.axis(svg).draw(sx, sy, {x:[], y:[], xlab, ylab})
  S.axis = function (svg) {
    var g = B.s('g', { class: 'axis' }, svg);
    return {
      g: g,
      draw: function (sx, sy, o) {
        g.innerHTML = '';
        B.s('line', { x1: sx.range[0], x2: sx.range[1], y1: sy.range[0], y2: sy.range[0], class: 'base' }, g);
        (o.y || []).forEach(function (t) {
          B.s('line', { x1: sx.range[0], x2: sx.range[1], y1: sy(t), y2: sy(t), class: 'gridline' }, g);
          B.s('text', { x: sx.range[0] - 8, y: sy(t) + 4, 'text-anchor': 'end', text: o.yf ? o.yf(t) : t }, g);
        });
        (o.x || []).forEach(function (t) { B.s('text', { x: sx(t), y: sy.range[0] + 18, 'text-anchor': 'middle', text: o.xf ? o.xf(t) : t }, g); });
        if (o.xlab) B.s('text', { x: (sx.range[0] + sx.range[1]) / 2, y: sy.range[0] + 36, 'text-anchor': 'middle', class: 'alab', text: o.xlab }, g);
        if (o.ylab) B.yLabel(g, sx, sy, o.ylab, 'alab');
      }
    };
  };

  // Shared numbers from the diary, computed once.
  S.lagPairs = function (p) {
    var out = []; for (var t = 1; t < p.distress.length; t++) if (p.help[t - 1] != null && p.distress[t] != null) out.push({ t: t, x: p.help[t - 1], y: p.distress[t], yl: p.distress[t - 1] });
    return out;
  };
  // Slope on x holding z fixed (two-predictor least squares).
  S.partial = function (x, z, y) {
    var m = function (a) { return a.reduce(function (s, v) { return s + v; }, 0) / a.length; };
    var mx = m(x), mz = m(z), my = m(y), sxx = 0, szz = 0, sxz = 0, sxy = 0, szy = 0;
    for (var i = 0; i < x.length; i++) { var a = x[i] - mx, b = z[i] - mz, c = y[i] - my; sxx += a * a; szz += b * b; sxz += a * b; sxy += a * c; szy += b * c; }
    var det = sxx * szz - sxz * sxz; return det > 0 ? { bx: (szz * sxy - sxz * szy) / det, bz: (sxx * szy - sxz * sxy) / det } : { bx: NaN, bz: NaN };
  };
  S.param = function (fit, name) { var r = (fit && fit.rows || []).filter(function (q) { return q.param === name; })[0]; return r || null; };
})();
