/* Recap: the ideas of the guide on cards, with the formulas and what their symbols mean. */
(function () {
  var cards = [
    ['Between is not within', 'pooled = a blend of between and within', 'People who reach out more are more distressed on average. Within a person, an evening of reaching out is followed by a little less distress the next evening. Pooling everything mixes the two.', [['between', 'differences between people\u2019s usual levels'], ['within', 'a person\u2019s deviations from their own usual level']]],
    ['Carry-over', 'y<sub>t</sub> = \u03bc + \u03c6 (y<sub>t\u22121</sub> \u2212 \u03bc) + \u03b6<sub>t</sub>', 'How much of yesterday survives into today. Half-life = ln(.5) / ln(\u03c6).', [['\u03bc', 'usual level'], ['\u03c6', 'carry-over, between \u22121 and 1'], ['\u03b6<sub>t</sub>', 'today\u2019s fresh push']]],
    ['Centre on latent means', 'bias \u2248 \u2212(1 + \u03c6) / (T \u2212 1)', 'Observed averages drag carry-over down in short series. DSEM estimates each usual level instead.', [['T', 'measurements per person'], ['latent', 'estimated, not plugged in']]],
    ['People differ', '\u03c6<sub>i</sub> = \u03b3 + u<sub>i</sub>,   u<sub>i</sub> ~ N(0, \u03c4\u00b2)', 'A random effect: an average carry-over and a spread around it. Person-level traits can predict it.', [['\u03b3', 'average carry-over'], ['\u03c4', 'how much people differ']]],
    ['Multilevel VAR(1)', 'y<sub>t</sub> = \u03bc<sub>i</sub> + \u03a6<sub>i</sub> (y<sub>t\u22121</sub> \u2212 \u03bc<sub>i</sub>) + \u03b6<sub>t</sub>', 'Several variables at once: carry-over on the diagonal of \u03a6, cross-lagged effects off it, same-moment links in the correlation of \u03b6.', [['\u03a6<sub>i</sub>', 'person i\u2019s matrix of lagged effects'], ['\u03b6<sub>t</sub>', 'fresh pushes, possibly correlated']]],
    ['Check before you trust', 'R-hat < 1.01, no divergences', 'Bayesian estimation by MCMC. Start with random intercepts; add random effects one at a time; check convergence every time.', [['R-hat', 'agreement between chains'], ['divergence', 'a place the sampler lost its footing']]],
    ['Few waves? RI-CLPM', 'score = stable level + deviation', 'The same between/within split for panel data with a handful of waves and many people. The classic CLPM can show effects that are not there.', [['RI', 'random intercept: each person\u2019s stable level']]]
  ];
  document.addEventListener('DOMContentLoaded', function () {
    var host = document.getElementById('recap-body'); if (!host) return;
    var part = document.body.getAttribute('data-part');
    host.appendChild(B.el('div', { class: 'num', style: 'font:500 13px PhiFix,Red Hat Mono,monospace;color:var(--c1);letter-spacing:.14em;text-transform:uppercase' }, 'Recap'));
    host.appendChild(B.el('h2', {}, part === '1' ? 'What Part 1 covered' : 'What Part 2 covered'));
    var grid = B.el('div', { class: 'cards' });
    (part === '1' ? cards.slice(0, 3) : cards.slice(3)).forEach(function (c) {
      var d = B.el('div', { class: 'c' });
      d.innerHTML = '<h3>' + c[0] + '</h3><div class="eqn">' + c[1] + '</div><p>' + c[2] + '</p><details class="sym"><summary>What do these symbols mean?</summary><dl>' + c[3].map(function (s) { return '<dt>' + s[0] + '</dt><dd>' + s[1] + '</dd>'; }).join('') + '</dl></details>';
      grid.appendChild(d);
    });
    host.appendChild(grid);
    if (part === '1') host.appendChild(B.el('p', { class: 'next-part', html: '<span class="soon"><span>Part 2 \u00b7 coming soon</span><b>People differ, two variables, estimation, and the full worked example in SEMpathy</b></span>' }));
    else host.appendChild(B.el('p', { style: 'margin-top:26px;font-size:19px', html: 'Try it on your own diary data in <a href="https://github.com/sukritdevs/SEMpathy">SEMpathy</a>. The practice dataset from this guide is built in.' }));
  });
})();
