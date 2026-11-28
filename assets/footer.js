/* The page footer: portrait, a short bio and every link, all copy from content.js. Put <footer class="foot" id="about"></footer> on the page
   and load this script after content.js. data-base="../" on the script tag is for pages in a sub-folder. Adding ?adjust to the address loads the
   framing tuner for the portrait. */
(function () {
  'use strict';
  var PF = window.PF, me = document.currentScript, base = (me && me.getAttribute('data-base')) || '';
  var foot = document.getElementById('about'), A = PF && PF.about;
  if (!foot || !A) return;
  function h(t, a, p) { var e = document.createElement(t); for (var k in a) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } if (p) p.appendChild(e); return e; }
  var rel = function (u) { return /^(https?:|\/)/.test(u) ? u : base + u; };

  if (/[?&]adjust(&|$)/.test(location.search)) { var adj = document.createElement('script'); adj.src = base + 'assets/adjust.js'; document.body.appendChild(adj); }

  var inn = h('div', { 'class': 'foot-in' }, foot);
  var fig = h('figure', {}, inn), pic = h('picture', {}, fig);
  h('source', { type: 'image/webp', srcset: rel(A.photo.webp) }, pic);
  h('img', { src: rel(A.photo.jpg), alt: A.photo.alt, width: '867', height: '1156', loading: 'lazy', decoding: 'async' }, pic);
  var bio = h('div', { 'class': 'foot-bio' }, inn);
  h('h2', { 'class': 'serif', id: 'abouth', text: A.heading }, bio);
  A.paras.forEach(function (x) { h('p', { text: x }, bio); });
  var nav = h('nav', { 'class': 'foot-links', 'aria-label': 'Elsewhere' }, inn);
  A.links.forEach(function (l) { h('a', { 'class': 'btn' + (l[2] ? ' ' + l[2] : ''), href: rel(PF.links[l[1]]), target: '_blank', rel: 'noopener', text: l[0] + ' ↗' }, nav); });
  if (A.note) h('p', { 'class': 'foot-note', text: A.note }, nav);
  var end = h('div', { 'class': 'foot-end' }, foot); h('span', { text: '© 2026 Sukrit Bhatnagar' }, end);
})();
