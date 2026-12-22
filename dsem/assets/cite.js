/* Turns every in-text citation into a link to its source, and draws hats/tildes
   over symbols with CSS (combining accents render badly in some fonts).
   Runs on the page as it loads and on every panel that is added later. */
(function () {
  var D = 'https://doi.org/';
  // Key: first author's surname + year. A function value picks between two works with the same key.
  var REF = {
    'Asparouhov 2018': D + '10.1080/10705511.2017.1406803',
    'Asparouhov 2020': D + '10.1080/10705511.2019.1626733',
    'Bolger 2003': D + '10.1146/annurev.psych.54.101601.145030',
    'Carpenter 2017': D + '10.18637/jss.v076.i01',
    'Curran 2011': D + '10.1146/annurev.psych.093008.100356',
    'Driver 2018': D + '10.1037/met0000168',
    'Efron 1975': D + '10.1080/01621459.1975.10479864',
    'Efron 1977': D + '10.1038/scientificamerican0577-119',
    'Epskamp 2020': D + '10.1007/s11336-020-09697-3',
    'Gelman 1992': D + '10.1214/ss/1177011136',
    'Hamaker 2012': 'https://www.guilford.com/books/Handbook-of-Research-Methods-for-Studying-Daily-Life/Mehl-Conner/9781462513055/contents',
    'Hamaker 2015': function (t) { return /Kuiper/.test(t) ? D + '10.1037/a0038889' : D + '10.3389/fpsyg.2014.01492'; },
    'Hamaker 2017': D + '10.1177/0963721416666518',
    'Hamaker 2018': D + '10.1080/00273171.2018.1446819',
    'Jongerling 2015': D + '10.1080/00273171.2014.1003772',
    'Kievit 2013': D + '10.3389/fpsyg.2013.00513',
    'Koslowski 2024': D + '10.32614/CRAN.package.mlts',
    'Kuppens 2010': D + '10.1177/0956797610372634',
    'Lucas 2023': D + '10.1177/25152459231158378',
    'L\u00fcdtke 2008': D + '10.1037/a0012869',
    'Marriott 1954': D + '10.2307/2332719',
    'McNeish 2020': D + '10.1037/met0000250',
    'Molenaar 2004': D + '10.1207/s15366359mea0204_1',
    'Mulder 2021': D + '10.1080/10705511.2020.1784738',
    'Myin-Germeys 2018': D + '10.1002/wps.20513',
    'Neal 2003': D + '10.1214/aos/1056562461',
    'Nickell 1981': D + '10.2307/1911408',
    'Rosseel 2012': D + '10.18637/jss.v048.i02',
    'Schultzberg 2018': D + '10.1080/10705511.2017.1392862',
    'Schuurman 2016': D + '10.1037/met0000062',
    'Schuurman 2019': D + '10.1037/met0000188',
    'Trull 2013': D + '10.1146/annurev-clinpsy-050212-185510',
    'Trull 2020': D + '10.1037/abn0000473',
    'Usami 2019': D + '10.1037/met0000210',
    'Vehtari 2021': D + '10.1214/20-BA1221',
    'Wang 2015': D + '10.1037/met0000030'
  };
  var names = {};
  Object.keys(REF).forEach(function (k) { names[k.split(' ')[0]] = 1; });
  var LEAD = Object.keys(names).sort(function (a, b) { return b.length - a.length; }).join('|');
  var NAME = "(?:de |van |von )?[A-Z][A-Za-z\u00c0-\u017f'\\-]+";
  // Lead author, then any co-authors (", X", " & X", " and X", " et al."), then "(" or ", " and the year.
  var RE = new RegExp('\\b(' + LEAD + ')((?:,? (?:(?:&|and) )?' + NAME + ')*(?: et al\\.| and colleagues)?,? \\(?)((?:19|20)\\d\\d)\\b(\\))?', 'g');

  var SKIP = { A: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, BUTTON: 1, SUMMARY: 1, H1: 1, H2: 1 };
  function skippable(node) {
    for (var n = node.parentNode; n && n !== document.body; n = n.parentNode) {
      if (n.nodeType !== 1) continue;
      if (SKIP[n.tagName] || n.namespaceURI === 'http://www.w3.org/2000/svg') return true;
      if (n.classList && (n.classList.contains('refs') || n.classList.contains('citebox'))) return true;
    }
    return false;
  }

  function linkText(node) {
    var t = node.nodeValue;
    RE.lastIndex = 0;
    if (!RE.test(t)) return;
    RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m, any = false;
    while ((m = RE.exec(t))) {
      var url = REF[m[1] + ' ' + m[3]];
      if (typeof url === 'function') url = url(m[0]);
      if (!url) continue;
      // Leave an opening bracket ("Smith, 2010" inside "(...)") outside the link; keep "(2010)" whole.
      var txt = m[0];
      if (txt.charAt(txt.length - 1) === ')' && txt.indexOf('(') < 0) txt = txt.slice(0, -1);
      frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = url; a.className = 'cite-link'; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = txt;
      frag.appendChild(a);
      last = m.index + txt.length; any = true;
    }
    if (!any) return;
    frag.appendChild(document.createTextNode(t.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }

  var ACC = /([A-Za-z\u03b1-\u03c9\u0391-\u03a9])([\u0302\u0303])/;
  function accentText(node) {
    var t = node.nodeValue;
    if (!ACC.test(t)) return;
    var frag = document.createDocumentFragment(), parts = t.split(/([A-Za-z\u03b1-\u03c9\u0391-\u03a9][\u0302\u0303])/);
    parts.forEach(function (p) {
      var m = p.length === 2 && ACC.exec(p);
      if (m) {
        var s = document.createElement('span');
        s.className = m[2] === '\u0302' ? 'hat' : 'tilde';
        s.textContent = m[1];
        frag.appendChild(s);
      } else if (p) frag.appendChild(document.createTextNode(p));
    });
    node.parentNode.replaceChild(frag, node);
  }


  // Subscript characters (ₜ and friends) are missing from the mono font: draw them as real subscripts.
  var SUBMAP = { '\u209c': 't', '\u1d62': 'i', '\u2c7c': 'j', '\u2080': '0', '\u2081': '1', '\u2082': '2', '\u208a': '+', '\u208b': '\u2212' };
  var SUBRUN = /[\u209c\u1d62\u2c7c\u2080\u2081\u2082\u208a\u208b]+/g;
  function subText(node, svg) {
    var t = node.nodeValue;
    SUBRUN.lastIndex = 0;
    if (!SUBRUN.test(t)) return;
    SUBRUN.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = SUBRUN.exec(t))) {
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      var plain = m[0].split('').map(function (c) { return SUBMAP[c]; }).join('');
      var el;
      if (svg) {
        el = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        el.setAttribute('baseline-shift', 'sub'); el.setAttribute('font-size', '72%');
        el.textContent = plain;
        frag.appendChild(el);
        // Return to the baseline for whatever follows.
        var back = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        back.setAttribute('baseline-shift', 'baseline'); frag.appendChild(back); el = back;
      } else {
        el = document.createElement('sub'); el.className = 'subch'; el.textContent = plain; frag.appendChild(el);
      }
      last = m.index + m[0].length;
    }
    if (last < t.length) {
      var rest = document.createTextNode(t.slice(last));
      if (svg) frag.lastChild.appendChild(rest); else frag.appendChild(rest);
    }
    node.parentNode.replaceChild(frag, node);
  }

  function inSvg(node) {
    for (var n = node.parentNode; n; n = n.parentNode) if (n.namespaceURI === 'http://www.w3.org/2000/svg') return true;
    return false;
  }

  function scan(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 11) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      if (!node.parentNode || inSvg(node)) return;
      if (!skippable(node)) linkText(node);
    });
    // Accents: a second pass, since linking may have split nodes.
    w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null); list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) { if (node.parentNode && !inSvg(node)) accentText(node); });
    w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null); list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      if (!node.parentNode) return;
      var tag = node.parentNode.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TITLE' || tag === 'title') return;
      subText(node, inSvg(node));
    });
  }

  // Only look at what changed, and never at SVG (the charts redraw constantly).
  var queue = [], pending = false;
  function flush() {
    pending = false;
    var q = queue; queue = [];
    obs.disconnect();
    q.forEach(function (n) { if (n.isConnected) scan(n.nodeType === 3 ? n.parentNode : n); });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  var obs = new MutationObserver(function (recs) {
    recs.forEach(function (r) {
      if (r.target.namespaceURI === 'http://www.w3.org/2000/svg') return;
      r.addedNodes.forEach(function (n) {
        if (n.namespaceURI === 'http://www.w3.org/2000/svg') return;
        if (n.nodeType === 1 || n.nodeType === 3) queue.push(n);
      });
    });
    if (queue.length && !pending) { pending = true; requestAnimationFrame(flush); }
  });
  function start() { scan(document.body); obs.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
