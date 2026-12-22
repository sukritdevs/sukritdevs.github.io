/* Step navigation: buttons at the bottom of the screen, and the arrow keys
   (Down/Right = next, Up/Left = previous). Stops: the title, each chapter heading,
   each scroll step, each "In more detail" block (paging through open panels), and the recap. */
(function () {
  var HEAD = 70; // room for the fixed header
  function stops() {
    var out = [], sy = scrollY, vh = innerHeight;
    var add = function (el, y, label) { out.push({ y: Math.max(0, Math.round(y)), el: el, label: label }); };
    var top = function (el) { return el.getBoundingClientRect().top + sy; };
    add(document.body, 0, 'Title');
    document.querySelectorAll('section.ch').forEach(function (sec) {
      var num = sec.querySelector('.ch-head .num'), chap = num ? num.textContent.split('\u00b7')[0].trim() : '';
      add(sec, top(sec.querySelector('.ch-head')) - HEAD, chap);
      var steps = sec.querySelectorAll('.step');
      steps.forEach(function (st, k) {
        var r = st.getBoundingClientRect(), card = st.querySelector('.card').getBoundingClientRect();
        // Put the card's middle in the middle of the screen (where steps switch on).
        add(st, card.top + sy + card.height / 2 - vh / 2, chap + ' \u00b7 step ' + (k + 1) + ' of ' + steps.length);
      });
      var deep = sec.querySelector('.deep');
      if (deep) {
        add(deep, top(deep) - HEAD, chap + ' \u00b7 in more detail');
        deep.querySelectorAll('details[open]').forEach(function (d) {
          var t = top(d), h = d.getBoundingClientRect().height;
          for (var y = t + vh * .8; y < t + h - vh * .3; y += vh * .8) add(d, y - HEAD, chap + ' \u00b7 in more detail');
        });
      }
    });
    var rc = document.getElementById('recap');
    if (rc) {
      add(rc, top(rc) - HEAD, 'Recap');
      rc.querySelectorAll('details[open]').forEach(function (d) {
        var t = top(d), h = d.getBoundingClientRect().height;
        for (var y = t + vh * .8; y < t + h - vh * .3; y += vh * .8) add(d, y - HEAD, 'Sources');
      });
    }
    var max = document.documentElement.scrollHeight - vh;
    out.forEach(function (s) { s.y = Math.min(s.y, max); });
    out.sort(function (a, b) { return a.y - b.y; });
    return out;
  }

  var target = null, targetAt = 0;
  function base() { return (target !== null && Date.now() - targetAt < 900) ? target : scrollY; }
  function go(dir) {
    var s = stops(), b = base(), pick = null;
    if (dir > 0) { for (var i = 0; i < s.length; i++) if (s[i].y > b + 4) { pick = s[i]; break; } }
    else { for (var j = s.length - 1; j >= 0; j--) if (s[j].y < b - 4) { pick = s[j]; break; } }
    if (!pick) return;
    target = pick.y; targetAt = Date.now();
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: pick.y, behavior: reduce ? 'auto' : 'smooth' });
  }

  function typing(el) {
    if (!el) return false;
    var t = el.tagName;
    return t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA' || el.isContentEditable;
  }
  addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || typing(document.activeElement)) return;
    var k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });

  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('nav');
    bar.className = 'stepnav'; bar.setAttribute('aria-label', 'Step through the guide');
    bar.innerHTML = '<button type="button" class="prev" aria-label="Previous step">\u2191</button>' +
      '<span class="where" aria-live="polite"></span>' +
      '<button type="button" class="next" aria-label="Next step">\u2193</button>';
    document.body.appendChild(bar);
    bar.querySelector('.prev').addEventListener('click', function () { go(-1); });
    bar.querySelector('.next').addEventListener('click', function () { go(1); });
    var where = bar.querySelector('.where'), raf = 0;
    var update = function () {
      raf = 0;
      var s = stops(), cur = s[0];
      s.forEach(function (x) { if (x.y <= scrollY + 6) cur = x; });
      where.textContent = cur ? cur.label : '';
    };
    addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    setTimeout(update, 300);
  });
})();
