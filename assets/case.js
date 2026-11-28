/* Draws the body of a case study from assets/cases.js (window.PF_CASES). Called by assets/project.js.
   Order: what this shows, who it is for, what goes wrong and what was done (one card each), how it was checked,
   a figure (a computed picture, or the real work), colours, how it was built, where it stands, and a closing line.
   The numbers 1 to 4 tie a problem to the figure, the palette and the gallery. Each number has its own shape, so colour is never the only signal.
   Every word comes from the data; nothing here is content. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function h(tag, attrs, parent) {
    var e = document.createElement(tag);
    for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function sr(text, parent) { return h('span', { 'class': 'sr-only', text: text }, parent); }
  function badge(n, parent) { return h('span', { 'class': 'pb s' + (((n - 1) % 4) + 1), 'aria-hidden': 'true', text: String(n) }, parent); }
  function onColour(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return '#12141C';
    var v = parseInt(m[1], 16), r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#12141C' : '#FFFFFF';
  }
  function section(main, title, cls) {
    var sec = h('section', { 'class': 'cs-sec' + (cls ? ' ' + cls : '') }, main);
    h('h2', { text: title }, sec);
    return sec;
  }
  function base() { return (window.PFUI && window.PFUI.base) || ''; }

  /* ---------- what this shows ---------- */
  function shows(c, main) {
    if (!c.shows) return;
    var box = h('section', { 'class': 'shows', 'aria-labelledby': 'shows-h' }, main);
    h('h2', { id: 'shows-h', text: 'What this shows' }, box);
    var dl = h('dl', {}, box);
    c.shows.forEach(function (r) { h('dt', { text: r[0] }, dl); h('dd', { text: r[1] }, dl); });
  }

  /* ---------- who it is for ---------- */
  function people(c, main) {
    var p = c.people; if (!p) return;
    var labels = p.labels || ['At the keyboard', 'Who they answer to'];
    var sec = section(main, 'Who it is for');
    var wrap = h('div', { 'class': 'people' }, sec);
    var u = h('div', { 'class': 'who' }, wrap);
    h('small', { text: labels[0] }, u); h('b', { text: p.primary.role }, u); h('p', { text: p.primary.needs }, u);
    var link = h('div', { 'class': 'plink2', 'aria-hidden': 'true' }, wrap); h('span', { text: 'answers to' }, link); h('i', { text: '→' }, link);
    var aud = h('div', { 'class': 'audwrap' }, wrap);
    h('small', { 'class': 'audl', text: labels[1] }, aud);
    var ul = h('ul', { 'class': 'aud' }, aud);
    p.audience.forEach(function (a) { var li = h('li', { 'class': 'who' }, ul); h('b', { text: a.role }, li); h('p', { text: a.needs }, li); });
  }

  /* ---------- what goes wrong, and what I did ---------- */
  function problems(c, main) {
    var sec = section(main, 'What goes wrong, and what I did about it');
    h('p', { 'class': 'cs-intro', text: 'Four problems. The number and shape of each one reappear below, so you can see which part of the work answers which problem.' }, sec);
    var ol = h('ol', { 'class': 'probs' }, sec);
    c.problems.forEach(function (x, i) {
      var li = h('li', { 'class': 'prob' }, ol);
      var top = h('div', { 'class': 'ptop' }, li); badge(i + 1, top); sr('Problem ' + (i + 1) + ': ', top); h('h3', { text: x.name }, top);
      h('p', { 'class': 'story', text: x.story }, li);
      var did = h('div', { 'class': 'did' }, li); h('small', { text: 'What I did' }, did); h('p', { text: x.did }, did);
    });
  }

  /* ---------- the figures: computed from invented data with a known truth ---------- */
  function netFigure(d, fig, pain) {
    var W = 720, H = 330, svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'class': 'figsvg', focusable: 'false', 'aria-labelledby': 'fig-t fig-d' }, fig);
    s('title', { id: 'fig-t', text: 'A network of eight invented symptoms in two groups' }, svg);
    s('desc', { id: 'fig-d', text: 'Edges are drawn by estimated strength. Four edges are dashed because they could disappear in a resample. One node is ringed as the most central in this sample.' }, svg);
    var N = d.nodes, smax = Math.max.apply(null, N.map(function (n) { return n.s; })), smin = Math.min.apply(null, N.map(function (n) { return n.s; }));
    var X = function (n) { return 40 + n.x * (W - 80); }, Y = function (n) { return 28 + n.y * (H - 100); };
    [0, 1].forEach(function (g) { var xs = N.filter(function (n) { return n.g === g; }).map(X); var x0 = Math.min.apply(null, xs) - 50, x1 = Math.max.apply(null, xs) + 50; s('rect', { x: x0, y: 8, width: x1 - x0, height: H - 78, rx: 6, 'class': 'grp' }, svg); });
    d.edges.forEach(function (e) {
      var a = N[e.a], b = N[e.b];
      s('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), 'stroke-width': (2 + Math.abs(e.w) * 18).toFixed(1), 'class': e.stable ? 'edge' : 'edge weak', 'stroke-dasharray': e.stable ? '' : '7 6' }, svg);
    });
    var top = N.indexOf(N.filter(function (n) { return n.s === smax; })[0]);
    N.forEach(function (n, i) {
      var r = 14 + (n.s - smin) / (smax - smin || 1) * 12;
      if (i === top) s('circle', { cx: X(n), cy: Y(n), r: r + 8, 'class': 'ring' }, svg);
      s('circle', { cx: X(n), cy: Y(n), r: r, 'class': n.g === 0 ? 'nodeA' : 'nodeB' }, svg);
      s('text', { x: X(n), y: Y(n) + 4.5, 'text-anchor': 'middle', 'class': 'nl', text: n.label }, svg);
    });
    var t = N[top]; s('text', { x: X(t) + 40, y: Y(t) + 46, 'text-anchor': 'start', 'class': 'note', text: 'looks most central' }, svg);
    s('line', { x1: 250, y1: H - 36, x2: 300, y2: H - 36, 'stroke-width': 5, 'class': 'edge' }, svg); s('text', { x: 308, y: H - 31, 'class': 'lg', text: 'estimated connection' }, svg);
    s('line', { x1: 470, y1: H - 36, x2: 520, y2: H - 36, 'stroke-width': 5, 'class': 'edge weak', 'stroke-dasharray': '7 6' }, svg); s('text', { x: 528, y: H - 31, 'class': 'lg', text: 'could vanish in a resample' }, svg);
  }

  function cfaFigure(d, fig) {
    var W = 720, H = 320, svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'class': 'figsvg', focusable: 'false', 'aria-labelledby': 'fig-t fig-d' }, fig);
    s('title', { id: 'fig-t', text: 'A two-factor model with six ordinal items' }, svg);
    s('desc', { id: 'fig-d', text: 'Two factors, each pointing to three items. Under each item is a small bar chart of its five answer categories.' }, svg);
    var defs = s('defs', {}, svg), mk = s('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs); s('path', { d: 'M0 0L10 5L0 10z', 'class': 'arrowfill' }, mk);
    var fx = [190, 530];
    d.factors.forEach(function (f, i) { s('ellipse', { cx: fx[i], cy: 52, rx: 74, ry: 28, 'class': 'nodeA' }, svg); s('text', { x: fx[i], y: 57, 'text-anchor': 'middle', 'class': 'nl', text: f.name }, svg); });
    s('path', { d: 'M266 46 C340 4 380 4 454 46', 'class': 'edge', fill: 'none', 'stroke-width': 3, 'marker-start': 'url(#ah)', 'marker-end': 'url(#ah)' }, svg);
    var xs = [[80, 190, 300], [420, 530, 640]];
    d.items.forEach(function (it, i) {
      var f = it.f, k = i % 3, x = xs[f][k];
      s('line', { x1: fx[f], y1: 80, x2: x, y2: 138, 'class': 'edge', 'stroke-width': 3, 'marker-end': 'url(#ah)' }, svg);
      s('rect', { x: x - 38, y: 140, width: 76, height: 34, 'class': 'box' }, svg); s('text', { x: x, y: 162, 'text-anchor': 'middle', 'class': 'nl', text: it.label }, svg);
      var mx = Math.max.apply(null, it.hist);
      it.hist.forEach(function (v, j) { var bh = 6 + v / mx * 56; s('rect', { x: x - 34 + j * 14, y: 262 - bh, width: 11, height: bh, 'class': 'bar' }, svg); });
      s('line', { x1: x - 36, y1: 263, x2: x + 36, y2: 263, 'class': 'axis' }, svg);
    });
    s('text', { x: 80, y: 290, 'class': 'lg', text: 'answer categories 1 to 5, one bar each' }, svg);
    s('rect', { x: 390, y: 272, width: 310, height: 30, rx: 15, 'class': 'pill' }, svg); s('text', { x: 545, y: 292, 'text-anchor': 'middle', 'class': 'lg strong', text: 'estimator: WLSMV (for ordinal answers)' }, svg);
  }

  function paretoFigure(d, fig) {
    var W = 720, H = 360, L = 78, R = 700, T = 24, B = 300, svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'class': 'figsvg', focusable: 'false', 'aria-labelledby': 'fig-t fig-d' }, fig);
    s('title', { id: 'fig-t', text: 'Information kept against length for invented short forms' }, svg);
    s('desc', { id: 'fig-d', text: 'Grey dots are random short forms. A line shows forms searched with at least two items per domain. Diamonds show forms cut by rank; hollow ones leave a domain with one item or none.' }, svg);
    var all = d.cloud.map(function (p) { return p[1]; }).concat(d.rank.map(function (p) { return p.r; }), d.floor.map(function (p) { return p.r; }));
    var y0 = Math.min.apply(null, all) - 0.03, y1 = Math.max.apply(null, all) + 0.03;
    var X = function (k) { return L + (k - 5.5) / 9 * (R - L); }, Y = function (r) { return B - (r - y0) / (y1 - y0) * (B - T); };
    s('line', { x1: L, y1: B, x2: R, y2: B, 'class': 'axis' }, svg); s('line', { x1: L, y1: T, x2: L, y2: B, 'class': 'axis' }, svg);
    s('text', { x: (L + R) / 2, y: B + 34, 'text-anchor': 'middle', 'class': 'lg strong', text: 'shorter form  ←    →  longer form' }, svg);
    s('text', { x: 22, y: (T + B) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 22 ' + (T + B) / 2 + ')', 'class': 'lg strong', text: 'more information kept' }, svg);
    d.cloud.forEach(function (p) { s('circle', { cx: X(p[0]) + (Math.sin(p[1] * 997) * 5), cy: Y(p[1]), r: 3, 'class': 'dot' }, svg); });
    var line = d.floor.map(function (p, i) { return (i ? 'L' : 'M') + (X(p.k) - 7).toFixed(1) + ' ' + Y(p.r).toFixed(1); }).join(' ');
    s('path', { d: line, 'class': 'floorline', fill: 'none' }, svg);
    d.floor.forEach(function (p) { s('circle', { cx: X(p.k) - 7, cy: Y(p.r), r: 5.5, 'class': 'floordot' }, svg); });
    d.rank.forEach(function (p) {
      var x = X(p.k) + 7, y = Y(p.r), r = 8; s('path', { d: 'M' + x + ' ' + (y - r) + ' L' + (x + r) + ' ' + y + ' L' + x + ' ' + (y + r) + ' L' + (x - r) + ' ' + y + 'Z', 'class': p.bad ? 'rankbad' : 'rankok' }, svg);
    });
    var firstBad = d.rank.filter(function (p) { return p.bad; })[0];
    if (firstBad) { s('text', { x: X(firstBad.k) + 20, y: Y(firstBad.r) + 36, 'class': 'note', text: 'hollow: a domain left with one item or none' }, svg); }
    var lx = L + 26, ly = T + 6;
    s('circle', { cx: lx, cy: ly + 6, r: 3, 'class': 'dot' }, svg); s('text', { x: lx + 12, y: ly + 10, 'class': 'lg', text: 'random short form' }, svg);
    s('circle', { cx: lx, cy: ly + 28, r: 5.5, 'class': 'floordot' }, svg); s('text', { x: lx + 12, y: ly + 32, 'class': 'lg', text: 'search, two items per domain kept' }, svg);
    s('path', { d: 'M' + lx + ' ' + (ly + 42) + ' l7 7 l-7 7 l-7 -7z', 'class': 'rankok' }, svg); s('text', { x: lx + 12, y: ly + 54, 'class': 'lg', text: 'cut by rank' }, svg);
  }

  /* ---------- the real work: images, some of which play on request ---------- */
  function gallery(f, fig) {
    var g = h('div', { 'class': 'gal n' + f.items.length }, fig);
    f.items.forEach(function (it) {
      var cell = h('figure', { 'class': 'galitem' }, g);
      var frame = h('div', { 'class': 'frame' }, cell);
      var link = h('a', { 'class': 'full', href: base() + it.src, target: '_blank', rel: 'noopener', 'aria-label': 'Open the image full size (new tab)' }, frame);
      var img = h('img', { src: base() + it.src, width: String(it.w), height: String(it.h), alt: it.alt, loading: 'lazy', decoding: 'async' }, link);
      if (it.zoom) { img.style.transform = 'scale(' + it.zoom + ')'; img.style.transformOrigin = '50% 42%'; }   /* the mockups float in empty margin: zoom in on the screen */
      if (it.anim) {
        var btn = h('button', { type: 'button', 'class': 'play', 'aria-pressed': 'false' }, frame); btn.textContent = 'Play animation';
        btn.addEventListener('click', function () {
          var on = btn.getAttribute('aria-pressed') === 'true';
          img.src = base() + (on ? it.src : it.anim); btn.setAttribute('aria-pressed', on ? 'false' : 'true'); btn.textContent = on ? 'Play animation' : 'Stop animation';
        });
      }
      var cap = h('figcaption', {}, cell);
      (it.pains || []).forEach(function (n) { badge(n, cap); sr('Problem ' + n + '. ', cap); });
      h('span', { text: it.caption }, cap);
    });
  }

  /* the same screen at each version, oldest first, with what changed. Each image opens full size. */
  function versions(f, fig) {
    var ol = h('ol', { 'class': 'vers v' + f.items.length }, fig);
    f.items.forEach(function (it, i) {
      var li = h('li', { 'class': it.current ? 'cur' : '' }, ol);
      var top = h('div', { 'class': 'vtop' }, li); h('b', { text: it.label }, top);
      if (it.when) h('span', { 'class': 'vwhen', text: it.when }, top);
      if (it.current) h('em', { text: 'current' }, top);
      var frame = h('div', { 'class': 'vframe' }, li);
      var link = h('a', { 'class': 'full', href: base() + it.src, target: '_blank', rel: 'noopener', 'aria-label': 'Open the ' + it.label + ' screen full size (new tab)' }, frame);
      h('img', { src: base() + it.src, width: String(it.w), height: String(it.h), alt: it.alt, loading: 'lazy', decoding: 'async' }, link);
      h('p', { 'class': 'vnote', text: it.note }, li);
    });
  }

  function figure(c, main) {
    var list = Array.isArray(c.figure) ? c.figure : (c.figure ? [c.figure] : []);
    list.forEach(function (f) { oneFigure(f, main); });
  }
  function oneFigure(f, main) {
    var sec = section(main, f.heading || 'The work');
    var fig = h('figure', { 'class': 'fig fig-' + f.type }, sec);
    if (f.type === 'gallery') { gallery(f, fig); h('figcaption', { 'class': 'figcap', text: f.caption }, fig); return; }
    if (f.type === 'versions') { versions(f, fig); h('figcaption', { 'class': 'figcap', text: f.caption }, fig); return; }
    if (f.type === 'network') netFigure(f.data, fig, f.pain);
    else if (f.type === 'cfa') cfaFigure(f.data, fig);
    else if (f.type === 'pareto') paretoFigure(f.data, fig);
    var cap = h('figcaption', { 'class': 'figcap' }, fig);
    if (f.pain) { badge(f.pain, cap); sr('Problem ' + f.pain + '. ', cap); }
    h('span', { text: f.caption }, cap);
  }

  /* ---------- colours, sampled from the artwork ---------- */
  function palette(c, main) {
    if (!c.palette) return;
    var sec = section(main, 'Colours, and what each one is for');
    h('p', { 'class': 'cs-intro', text: 'Sampled from the artwork above. The number and shape on the right is the problem each colour answers.' }, sec);
    var ul = h('ul', { 'class': 'pal' }, sec);
    c.palette.forEach(function (sw) {
      var li = h('li', {}, ul);
      var chip = h('span', { 'class': 'chip2', 'aria-hidden': 'true' }, li); chip.style.background = sw.hex; chip.style.color = onColour(sw.hex);
      var t = h('div', {}, li);
      var b = h('b', { text: sw.name + ' ' }, t); h('code', { text: sw.hex }, b);
      h('span', { text: sw.job }, t);
      var by = h('em', {}, li); badge(sw.pain, by); sr('Problem ' + sw.pain, by);
    });
  }

  /* ---------- the end ---------- */
  function ending(c, main) {
    var e = c.ending; if (!e) return;
    var box = h('div', { 'class': 'end' }, main);
    h('p', { text: e.text }, box);
    if (e.link) h('a', { 'class': 'btn', href: base() + e.link[1], text: e.link[0] }, box);
  }

  function render(c, main) {
    var root = main.closest ? main.closest('.cs') : null;
    if (root) root.style.setProperty('--ac', c.accent || getComputedStyle(root).getPropertyValue('--c') || '#FFE14A');
    shows(c, main); people(c, main); problems(c, main);
    if (c.checks && c.checks.length) { var sec = section(main, 'How I checked it'); var ul = h('ul', { 'class': 'cs-list' }, sec); c.checks.forEach(function (x) { h('li', { text: x }, ul); }); }
    figure(c, main); palette(c, main);
    if (c.built) h('p', { text: c.built }, section(main, 'How it was built'));
    if (c.status) h('p', { text: c.status }, section(main, 'Where it stands'));
    ending(c, main);
  }

  window.PFCase = { render: render };
})();
