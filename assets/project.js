/* Draws one project's case study. The page names its project: <body data-project="sempathy">. Needs content.js, nav.js and clip.js first.
   Every word comes from content.js: the project's own fields, plus an optional `case` object on the project for the longer version. */
(function () {
  'use strict';
  var PF = window.PF, U = window.PFUI, id = document.body.getAttribute('data-project'), base = (U && U.base) || '';
  var root = document.getElementById('cs'); if (!root) return;
  function h(t, a, p) { var e = document.createElement(t); for (var k in a) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } if (p) p.appendChild(e); return e; }
  var isExt = function (u) { return /^https?:/.test(u); };
  var rel = function (u) { return /^(https?:|\/)/.test(u) ? u : base + u; };

  var hit = U.find(id);
  if (!hit) { h('h1', { text: 'That project is not in the model' }, root); h('p', { 'class': 'cs-lead' }, root).appendChild(h('a', { href: base + 'index.html#list', text: 'See every project' })); return; }
  var d = hit.d, f = hit.f, cs = d.case || {}, flat = [], NC = (window.PF_CASES && window.PF_CASES[id]) || null;
  PF.factors.forEach(function (ff) { ff.ind.forEach(function (x) { flat.push({ d: x, f: ff }); }); (ff.more || []).forEach(function (x) { if (x.id) flat.push({ d: x, f: ff }); }); });
  root.style.setProperty('--c', f.col);
  var toys = PF.toys.filter(function (t) { return t.from.indexOf(d.id) >= 0; }).sort(function (a, b) { return (b.from[0] === d.id) - (a.from[0] === d.id); });
  var cross = PF.cross.filter(function (c) { return c[0] === d.id; })[0];
  var otherF = cross && PF.factors.filter(function (x) { return x.key === cross[1]; })[0];

  /* the way back */
  var crumb = h('p', { 'class': 'cs-crumb' }, root);
  h('a', { href: base + 'index.html#list', text: '← All projects' }, crumb);

  /* the head */
  var head = h('header', { 'class': 'cs-head' }, root), chips = h('div', { 'class': 'cs-chips' }, head);
  var cf = h('span', { 'class': 'chip-f' }, chips); h('i', { 'aria-hidden': 'true' }, cf); cf.appendChild(document.createTextNode(f.name));
  h('span', { 'class': 'chip-s', text: d.status }, chips);
  h('h1', { text: d.title }, head);
  h('p', { 'class': 'cs-lead', text: (NC && NC.lede) || cs.lede || d.line || '' }, head);

  var grid = h('div', { 'class': 'cs-grid' }, root), main = h('div', { 'class': 'cs-main' }, grid), side = h('aside', { 'class': 'cs-aside', 'aria-label': 'At a glance' }, grid);

  /* a clip, when there is one */
  var clipCfg = d.clip && PF.clips && PF.clips[d.clip];
  if (clipCfg && PF.clip) {
    var fig = h('figure', { 'class': 'cs-media' }, main), cfg = {};
    for (var k in clipCfg) cfg[k] = (k === 'cap' || k === 'alt') ? clipCfg[k] : rel(clipCfg[k]);
    PF.clip(fig, cfg);
  }
  var sec = function (title, node) { var s = h('section', { 'class': 'cs-sec' }, main); h('h2', { text: title }, s); return s; };
  var list = function (parent, items) { var ul = h('ul', { 'class': 'cs-list' }, parent); items.forEach(function (x) { h('li', { text: x }, ul); }); return ul; };

  if (NC && window.PFCase) {
    root.classList.add('cs2');
    window.PFCase.render(NC, main);
  } else {
  if (d.case) {
    h('p', { text: cs.question || d.plain }, sec('The question'));
    if (cs.did && cs.did.length) list(sec('What I did'), cs.did); else if (d.role) h('p', { text: d.role }, sec('My part'));
    h('p', { text: cs.how || d.nerd }, sec('Under the hood'));
  } else {
    /* a project with no longer write-up yet: one short section, not three thin ones */
    var one = sec('About this project');
    h('p', { text: d.plain }, one);
    if (d.role) h('p', { 'class': 'cs-role', text: d.role }, one);
    if (d.nerd) h('p', { 'class': 'cs-tech', text: d.nerd }, one);
  }
  if (cs.checks && cs.checks.length) list(sec('How I checked it'), cs.checks);
  if (cs.built) h('p', { text: cs.built }, sec('How it was built'));
  if (cs.status) h('p', { text: cs.status }, sec('Where it stands'));
  }

  /* at a glance */
  var cv = h('div', { 'class': 'cs-cover' }, side); h('h2', { text: 'At a glance' }, cv);
  var dl = h('dl', {}, side);
  var row = function (k, v, cls) { h('dt', { text: k }, dl); var dd = h('dd', cls ? { 'class': cls } : {}, dl); if (typeof v === 'string') dd.textContent = v; else dd.appendChild(v); return dd; };
  if (NC && NC.facts) NC.facts.forEach(function (x) { row(x[0], x[1]); });
  /* the chip above already says the factor and the status, so the sheet only adds what the chip cannot */
  if (otherF) row('Also counts toward', otherF.name + ': ' + cross[2]);
  if (d.tag) row(f.key === 'tools' ? 'Built on' : (f.key === 'design' ? 'Kind of work' : (f.key === 'teaching' ? 'Taught with' : 'Method')), d.tag, 'mono');
  var acts = h('div', { 'class': 'cs-acts' }, side), first = true;
  var act = function (el) { if (first) { first = false; } else { el.className = 'cs-link'; } return el; };
  var appUrl = d.app && PF.apps[d.app];
  if (d.app && !appUrl) { h('span', { 'class': 'soon', text: 'Live app coming soon' }, acts); }
  if (appUrl) act(h('a', { 'class': 'btn', href: appUrl, target: '_blank', rel: 'noopener', text: 'Open the app ↗' }, acts));
  if (d.url && !(NC && f.key === 'design')) { var ue = act(h('a', { 'class': 'btn', href: rel(d.url), text: (d.urlLabel || 'Open') + (isExt(d.url) ? ' ↗' : '') }, acts)); if (isExt(d.url)) { ue.setAttribute('target', '_blank'); ue.setAttribute('rel', 'noopener'); } }
  toys.forEach(function (t) { act(h('a', { 'class': 'btn', href: base + t.file, text: 'Play: ' + t.title }, acts)); });
  if (f.ind.indexOf(d) >= 0) h('a', { 'class': 'cs-link', href: base + 'index.html?open=' + d.id, text: 'Where it sits in the model' }, acts);
  /* on a phone the facts sheet comes last, so the one thing to do goes under the lede */
  if (NC) { var first = acts.querySelector('a.btn'), pc = h('div', { 'class': 'cs-primary' }, head); if (first) pc.appendChild(first.cloneNode(true)); else if (NC.ending && NC.ending.link) h('a', { 'class': 'btn', href: base + NC.ending.link[1], text: NC.ending.link[0] }, pc); }

  /* the rest of the factor */
  var sibs = f.ind.concat((f.more || []).filter(function (x) { return x.id; })).filter(function (x) { return x.id !== d.id; });
  if (sibs.length) {
    var rs = h('section', { 'class': 'cs-more', 'aria-labelledby': 'cs-more-h' }, root);
    h('h2', { id: 'cs-more-h', text: 'More from ' + f.name }, rs);
    var g = h('ul', { 'class': 'cs-cards' }, rs);
    sibs.forEach(function (x) { var li = h('li', {}, g), a = h('a', { href: x.id + '.html' }, li); h('b', { text: x.title }, a); h('span', { text: x.status }, a); });
  }

  /* previous and next, in the order of the model */
  var idx = 0; flat.forEach(function (x, i) { if (x.d.id === d.id) idx = i; });
  var nav = h('nav', { 'class': 'cs-next', 'aria-label': 'Other projects' }, root);
  var pv = flat[idx - 1], nx = flat[idx + 1];
  var tint = function (a, x) { a.style.setProperty('--c', x.f.col); return a; };
  if (pv) { var pa = tint(h('a', { href: pv.d.id + '.html' }, nav), pv); h('small', { text: '← Previous project' }, pa); h('b', { text: pv.d.title }, pa); } else h('span', { 'class': 'none' }, nav);
  var all = h('a', { 'class': 'all', href: base + 'index.html#list' }, nav); h('small', { text: 'Back to' }, all); h('b', { text: 'All projects' }, all);
  if (nx) { var na = tint(h('a', { 'class': 'nx', href: nx.d.id + '.html' }, nav), nx); h('small', { text: 'Next project →' }, na); h('b', { text: nx.d.title }, na); } else h('span', { 'class': 'none' }, nav);
})();
