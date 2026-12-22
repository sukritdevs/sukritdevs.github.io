B.register('s02', function (host, DIARY, FITS) {
  var css = B.el('style', {}, [
    '#s02 .s02-tab{position:relative;margin:6px auto 0;max-width:560px;transition:height .6s ease}',
    '#s02 .s02-c{position:absolute;height:28px;line-height:28px;padding:0 6px;font:13px PhiFix,"Red Hat Mono",monospace;',
    '  border-bottom:1px solid var(--line);background:var(--sheet);white-space:nowrap;overflow:hidden;text-overflow:clip;',
    '  transition:left .6s ease, top .6s ease, width .6s ease, opacity .45s ease}',
    '#s02 .s02-h{font-weight:600;color:var(--muted);border-bottom:2px solid var(--fg)}',
    '#s02 .s02-num{text-align:right}',
    '#s02 .s02-id{color:var(--fg);font-weight:600}',
    '#s02 .s02-day{color:var(--muted);text-align:right}',
    '#s02 .s02-miss{background:repeating-linear-gradient(45deg,#fff,#fff 4px,#F3E3E2 4px,#F3E3E2 8px);color:var(--c2)}',
    '#s02 .s02-p0{box-shadow:inset 3px 0 0 var(--c1)}',
    '#s02 .s02-p1{box-shadow:inset 3px 0 0 var(--c2)}',
    '#s02 .s02-p2{box-shadow:inset 3px 0 0 var(--c4)}',
    '#s02 .s02-hide{opacity:0;pointer-events:none}',
    '#s02 .s02-shape{font:500 13px PhiFix,"Red Hat Mono",monospace;color:var(--muted)}',
    '#s02 code{font:13.5px PhiFix,"Red Hat Mono",monospace;background:#fff;border:1px solid var(--line);border-radius:3px;padding:0 4px}',
    '@media (max-width:480px){#s02 .s02-c{font-size:10px;padding:0 3px}}'
  ].join('\n'));
  host.appendChild(css);

  host.appendChild(B.el('p', { html:
    'There are two ways to store the same repeated measurements, and you will meet both. In <strong>wide</strong> format each person gets one row, and each occasion gets its own column: <code>distress_d1</code>, <code>distress_d2</code>, and so on. In <strong>long</strong> format each person gets one row <em>per occasion</em>, with a column saying who they are and a column saying which day it is.' }));
  host.appendChild(B.el('p', { html:
    'Here are the first four evenings for three people from the simulated help-seeking diary. Flip between the two layouts and watch the numbers move. Nothing is added or lost; only the shape changes.' }));

  // ---- Data: three people from the diary, first four days ------------------------------------
  var all = (DIARY && DIARY.people) || [];
  var pick = [];
  // Prefer people with exactly one missed evening in days 1-4, plus one complete person.
  var oneMiss = all.filter(function (q) { var m = q.distress.slice(0, 4).filter(function (v) { return v == null; }).length; return m === 1; });
  var none = all.filter(function (q) { return q.distress.slice(0, 4).every(function (v) { return v != null; }); });
  pick = oneMiss.slice(0, 2).concat(none.slice(0, 1));
  if (pick.length < 3) pick = all.slice(0, 3);
  pick.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
  var T = 4, P = pick.length, RH = 28;

  // ---- Figure ---------------------------------------------------------------------------------
  var fig = B.el('div', { class: 'fig' });
  host.appendChild(fig);
  var shape = B.el('span', { class: 's02-shape', 'aria-live': 'polite' });
  var mode = 0;
  var ctr = B.el('div', { class: 'controls' }, [B.seg(['Wide', 'Long'], 0, function (i) { mode = i; layout(); }), shape]);
  fig.appendChild(ctr);
  var tab = B.el('div', { class: 's02-tab', role: 'table', 'aria-label': 'Diary data for three people' });
  fig.appendChild(tab);

  function cell(txt, cls) { var c = B.el('div', { class: 's02-c ' + (cls || '') }, txt); tab.appendChild(c); return c; }
  // Column geometry in percent: wide = id + 4 days; long = id, day, distress.
  var WIDE = { l: [0, 16, 37, 58, 79], w: [16, 21, 21, 21, 21] };
  var LONG = { l: [0, 30, 55], w: [30, 25, 45] };

  var hId = cell('id', 's02-h');
  var hDay = cell('day', 's02-h s02-num');
  var hDist = cell('distress', 's02-h s02-num');
  var hWide = [];
  for (var t = 0; t < T; t++) hWide.push(cell('distress_d' + (t + 1), 's02-h s02-num'));

  var ids = [], days = [], vals = [];
  pick.forEach(function (q, p) {
    ids.push([]); days.push([]); vals.push([]);
    for (var t = 0; t < T; t++) {
      var v = q.distress[t];
      ids[p].push(cell(q.id, 's02-id s02-p' + p));
      days[p].push(cell(String(t + 1), 's02-day'));
      var c = cell(v == null ? '' : v.toFixed(1), 's02-num' + (v == null ? ' s02-miss' : ''));
      c.setAttribute('title', v == null ? q.id + ' missed day ' + (t + 1) : q.id + ', day ' + (t + 1) + ': ' + v.toFixed(1));
      vals[p].push(c);
    }
  });

  function put(c, col, row, G, show, delay) {
    c.style.left = G.l[col] + '%';
    c.style.width = G.w[col] + '%';
    c.style.top = (row * RH) + 'px';
    c.style.transitionDelay = (delay || 0) + 'ms';
    c.classList.toggle('s02-hide', !show);
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function layout() {
    var G = mode === 0 ? WIDE : LONG;
    put(hId, 0, 0, G, true);
    put(hDay, 1, 0, LONG, mode === 1);
    put(hDist, 2, 0, LONG, mode === 1);
    hWide.forEach(function (h, t) { put(h, 1 + t, 0, WIDE, mode === 0); });
    for (var p = 0; p < P; p++) for (var t = 0; t < T; t++) {
      var d = reduce ? 0 : (p * T + t) * 35;
      if (mode === 0) {
        put(ids[p][t], 0, 1 + p, WIDE, t === 0, d);
        put(days[p][t], 1 + t, 0, WIDE, false, d);   // day numbers fold into the column names
        put(vals[p][t], 1 + t, 1 + p, WIDE, true, d);
      } else {
        var r = 1 + p * T + t;
        put(ids[p][t], 0, r, LONG, true, d);
        put(days[p][t], 1, r, LONG, true, d);
        put(vals[p][t], 2, r, LONG, true, d);
      }
    }
    tab.style.height = ((mode === 0 ? P + 1 : P * T + 1) * RH + 4) + 'px';
    shape.textContent = mode === 0
      ? P + ' rows \u00d7 ' + (T + 1) + ' columns'
      : (P * T) + ' rows \u00d7 3 columns';
  }
  layout();
  fig.appendChild(B.el('div', { class: 'cap', html:
    'Distress (0\u201310) on the first four evenings for ' + pick.map(function (q) { return q.id; }).join(', ') +
    '. Hatched cells are missed evenings: an empty cell in wide format, and a row with a blank in long format. The row stays.' }));

  // ---- Text -----------------------------------------------------------------------------------
  host.appendChild(B.el('p', { html:
    'Which layout you need depends on the model, not the study. SEM software such as lavaan fits the cross-lagged panel model and the RI-CLPM from <b>wide</b> data, one row per person and one column per wave. SEMpathy\u2019s panel practice dataset, <code>stress_sleep_panel.csv</code>, is stored that way: 450 people, columns <code>stress_t1</code> to <code>stress_t4</code> and <code>sleep_t1</code> to <code>sleep_t4</code>. Multilevel models and DSEM need <b>long</b> data instead, so panel data headed for those models gets reshaped long. Diary data are usually stored long from the start: in wide format, a 60-day diary with two questions would need 120 columns.' }));
  host.appendChild(B.el('p', { html:
    'DSEM software wants long format. When SEMpathy hands the diary to <code>mlts</code>, it passes three kinds of column: a <strong>person id</strong>, a <strong>time index</strong> (the day), and the variables themselves. If your data are wide, reshape first; it is the single most common reason a first model refuses to run.' }));

  host.appendChild(B.el('div', { class: 'nerd', html:
    '<p><strong>Why the missed day must stay as a blank row.</strong> The models later in this post regress today on yesterday, so the software builds a lagged copy of each variable within each person:</p>' +
    '<div class="eq">distress_lag[i, t] = distress[i, t \u2212 1]</div>' +
    '<ul class="terms"><li><b>i</b> which person.</li><li><b>t</b> which evening (1 to 60).</li><li><b>distress[i, t]</b> person i’s distress on evening t.</li><li><b>distress_lag[i, t]</b> a new column holding person i’s distress from the evening before, t − 1, placed on evening t’s row so the two can be compared.</li></ul>' +
    '<p>If you delete the blank row for a missed day 4, the next row is day 5, and a naive lag would pair day 3 with day 5 as if they were consecutive evenings. With a two-day gap the carry-over should be weaker (under a stationary AR(1), roughly \u03c6\u00b2 rather than \u03c6), so silently treating it as one day mixes lags and biases the autoregressive estimate towards zero. Keeping the blank row means day 5 has a missing lag and day 4 has a missing outcome, which is exactly the truth.</p>' +
    '<p>Two safe habits: keep one row per scheduled occasion, with <code>NA</code> where nothing was recorded; and always pass an explicit time variable rather than relying on row order. This matters in practice: <code>mlts</code> sorts each person\u2019s rows by the time variable, but it only fills in skipped occasions if you also give it the interval between them (its <code>tinterval</code> option), which SEMpathy does not yet do. So a deleted row really would make day 3 and day 5 look consecutive. With the blank rows kept, <code>mlts</code> treats each missing value as an unknown and estimates it along with everything else (under a missing-at-random assumption) rather than dropping it.</p>' +
    '<p>Edge case: experience-sampling data with irregular beeps (say, 08:13, 11:47, 16:02) have no natural integer day. There you either bin to a regular grid with blanks or move to continuous-time models; the regular-grid DSEM in this post assumes equally spaced occasions.</p>' }));

  host.appendChild(B.el('p', { class: 'but', html:
    'four waves six months apart and 60 evenings in a row are not just the same data in different shapes. They answer different questions, and that difference is worth spelling out.' }));
});
