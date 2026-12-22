/* Shared helpers for the DSEM post. Sections must not edit this file; copy what you need into your own file instead. */
(function () {
  var B = window.B = {};
  var NS = 'http://www.w3.org/2000/svg';

  // ---- Sections register a builder; it runs once the page has loaded. --------------------
  B.sections = {};
  B.register = function (id, build) { B.sections[id] = build; };
  document.addEventListener('DOMContentLoaded', function () {
    Object.keys(B.sections).forEach(function (id) {
      var host = document.getElementById(id);
      if (!host) return;
      try { host.innerHTML = ''; B.sections[id](host, window.DIARY, window.FITS); }
      catch (e) { host.innerHTML = '<p class="loading">This section failed to load: ' + e.message + '</p>'; console.error(id, e); }
    });
    var t = document.getElementById('nerd-toggle');
    if (t) t.addEventListener('change', function () { document.body.classList.toggle('nerd-on', t.checked); });
  });

  // ---- DOM --------------------------------------------------------------------------------
  // B.el('div', {class: 'fig'}, [children or text])
  B.el = function (tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) { if (k === 'html') n.innerHTML = attrs[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else n.setAttribute(k, attrs[k]); }
    [].concat(kids || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  };
  // B.svg(width, height) returns an <svg> with a viewBox (scales to its container).
  B.svg = function (w, h) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('role', 'img'); return s; };
  B.s = function (tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in (attrs || {})) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(n);
    return n;
  };
  // Linear scale: B.scale([d0, d1], [r0, r1])
  B.scale = function (d, r) { var f = function (x) { return r[0] + (x - d[0]) / (d[1] - d[0]) * (r[1] - r[0]); }; f.domain = d; f.range = r; return f; };
  // Path through points, skipping nulls (gaps stay gaps).
  B.line = function (xs, ys, sx, sy) {
    var d = '', pen = false;
    for (var i = 0; i < xs.length; i++) {
      if (ys[i] == null || isNaN(ys[i])) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + sx(xs[i]).toFixed(1) + ' ' + sy(ys[i]).toFixed(1); pen = true;
    }
    return d;
  };
  // Vertical y-axis label, centred on the axis and placed left of the tick labels.
  // Widens the SVG's viewBox to the left if the label would not fit.
  B.yLabel = function (g, sx, sy, text, cls) {
    var svg = g.ownerSVGElement || g; if (!svg) return;
    var fs = 13; try { fs = parseFloat(getComputedStyle(g.querySelector('text') || g).fontSize) || 13; } catch (e) {}
    var minX = sx.range[0];
    [].forEach.call(g.querySelectorAll('text'), function (t) {
      if (t.getAttribute('text-anchor') !== 'end') return;
      var w = 0; try { w = t.getBBox().width; } catch (e) {}
      if (!w) w = String(t.textContent).length * fs * 0.62;
      minX = Math.min(minX, +t.getAttribute('x') - w);
    });
    var x = minX - 7, yc = (sy.range[0] + sy.range[1]) / 2;
    var lab = B.s('text', { x: x, y: yc, 'text-anchor': 'middle', transform: 'rotate(-90 ' + x + ' ' + yc + ')', class: cls || '', text: text }, g);
    var need = x - fs * 0.95, vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
    if (vb.length === 4 && need < vb[0]) {
      var d = vb[0] - need; svg.setAttribute('viewBox', (vb[0] - d) + ' ' + vb[1] + ' ' + (vb[2] + d) + ' ' + vb[3]);
    }
    return lab;
  };
  // Simple axes: B.axes(svg, sx, sy, {x: ticks[], y: ticks[], xlab, ylab})
  B.axes = function (svg, sx, sy, o) {
    var g = B.s('g', { class: 'axis' }, svg);
    (o.y || []).forEach(function (t) {
      B.s('line', { x1: sx.range[0], x2: sx.range[1], y1: sy(t), y2: sy(t), class: 'gridline' }, g);
      B.s('text', { x: sx.range[0] - 6, y: sy(t) + 4, 'text-anchor': 'end', text: t }, g);
    });
    (o.x || []).forEach(function (t) { B.s('text', { x: sx(t), y: sy.range[0] + 16, 'text-anchor': 'middle', text: t }, g); });
    if (o.xlab) B.s('text', { x: (sx.range[0] + sx.range[1]) / 2, y: sy.range[0] + 32, 'text-anchor': 'middle', text: o.xlab }, g);
    if (o.ylab) B.yLabel(g, sx, sy, o.ylab);
    return g;
  };
  // Range slider with a live value: returns {wrap, input, get()}
  B.slider = function (label, min, max, step, value, onInput, fmt) {
    fmt = fmt || function (v) { return v; };
    var val = B.el('span', { class: 'val' }, String(fmt(value)));
    var inp = B.el('input', { type: 'range', min: min, max: max, step: step, value: value, 'aria-label': label });
    inp.addEventListener('input', function () { val.textContent = fmt(+inp.value); onInput(+inp.value); });
    return { wrap: B.el('label', {}, [label, inp, val]), input: inp, get: function () { return +inp.value; } };
  };
  // Segmented toggle: B.seg(['Raw','Centred'], 0, fn(index))
  B.seg = function (labels, on, fn) {
    var w = B.el('div', { class: 'seg', role: 'group' });
    labels.forEach(function (l, i) {
      var b = B.el('button', { type: 'button', class: i === on ? 'on' : '' }, l);
      b.addEventListener('click', function () { [].forEach.call(w.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); fn(i); });
      w.appendChild(b);
    });
    return w;
  };

  // ---- Numbers ----------------------------------------------------------------------------
  // Seeded RNG so every reader sees the same "random" demo.
  B.rng = function (seed) {
    var a = seed >>> 0;
    var u = function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    u.norm = function () { var x = 0, y = 0; while (!x) x = u(); y = u(); return Math.sqrt(-2 * Math.log(x)) * Math.cos(2 * Math.PI * y); };
    return u;
  };
  B.mean = function (a) { var s = 0, n = 0; a.forEach(function (v) { if (v != null && !isNaN(v)) { s += v; n++; } }); return n ? s / n : NaN; };
  B.sd = function (a) { var m = B.mean(a), s = 0, n = 0; a.forEach(function (v) { if (v != null && !isNaN(v)) { s += (v - m) * (v - m); n++; } }); return Math.sqrt(s / (n - 1)); };
  B.cor = function (x, y) {
    var px = [], py = []; for (var i = 0; i < x.length; i++) if (x[i] != null && y[i] != null) { px.push(x[i]); py.push(y[i]); }
    var mx = B.mean(px), my = B.mean(py), sxy = 0, sxx = 0, syy = 0;
    for (i = 0; i < px.length; i++) { sxy += (px[i] - mx) * (py[i] - my); sxx += (px[i] - mx) * (px[i] - mx); syy += (py[i] - my) * (py[i] - my); }
    return sxy / Math.sqrt(sxx * syy);
  };
  // Least-squares slope and intercept of y on x (pairs with nulls dropped).
  B.ols = function (x, y) {
    var px = [], py = []; for (var i = 0; i < x.length; i++) if (x[i] != null && y[i] != null) { px.push(x[i]); py.push(y[i]); }
    var mx = B.mean(px), my = B.mean(py), sxy = 0, sxx = 0;
    for (i = 0; i < px.length; i++) { sxy += (px[i] - mx) * (py[i] - my); sxx += (px[i] - mx) * (px[i] - mx); }
    var b = sxy / sxx; return { b: b, a: my - b * mx };
  };
  // AR(1) series: B.ar1(n, phi, mu, sd, rng, shocks{day: size})
  B.ar1 = function (n, phi, mu, sd, rng, shocks) {
    var y = [], w = 0; for (var i = 0; i < n; i++) { w = phi * w + sd * rng.norm() + ((shocks && shocks[i]) || 0); y.push(mu + w); } return y;
  };
  // Bivariate VAR(1): Phi = [[a, b],[c, d]] (row = outcome today, column = predictor yesterday).
  B.var1 = function (n, Phi, mu, sds, r, rng) {
    var w = [0, 0], out = [[], []];
    for (var i = 0; i < n; i++) {
      var z1 = rng.norm(), z2 = r * z1 + Math.sqrt(1 - r * r) * rng.norm();
      w = [Phi[0][0] * w[0] + Phi[0][1] * w[1] + sds[0] * z1, Phi[1][0] * w[0] + Phi[1][1] * w[1] + sds[1] * z2];
      out[0].push(mu[0] + w[0]); out[1].push(mu[1] + w[1]);
    }
    return out;
  };
  B.fmt = function (v, d) { return (v < 0 ? '\u2212' : '') + Math.abs(v).toFixed(d == null ? 2 : d).replace(/^0\./, '.'); };
})();
