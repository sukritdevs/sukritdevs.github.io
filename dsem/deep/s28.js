/* Section 28: References and how to cite. */
B.register('s28', function (host) {
  host.appendChild(B.el('style', {}, '' +
    '#s28 ol.refs{padding-left:1.2rem}#s28 ol.refs li{margin:.45rem 0;line-height:1.5;overflow-wrap:anywhere}' +
    '#s28 .citebox{border:1px solid #e0e3ea;border-radius:8px;background:#f8f9fb;padding:.7rem .9rem;margin:.6rem 0;overflow-wrap:anywhere}' +
    '#s28 .citebox h3{margin:0 0 .35rem;font-size:1rem}#s28 .citebox p{margin:.25rem 0}' +
    '#s28 .cmsg{font-size:.85rem;color:#556;margin-left:.5rem}'));

  var d = function (doi) { return ' <a href="https://doi.org/' + doi + '">https://doi.org/' + doi + '</a>'; };
  var R = [
    'Asparouhov, T., Hamaker, E. L., &amp; Muthén, B. (2018). Dynamic structural equation models. <i>Structural Equation Modeling, 25</i>(3), 359–388.' + d('10.1080/10705511.2017.1406803'),
    'Asparouhov, T., &amp; Muthén, B. (2020). Comparison of models for the analysis of intensive longitudinal data. <i>Structural Equation Modeling, 27</i>(2), 275–297.' + d('10.1080/10705511.2019.1626733'),
    'Bolger, N., Davis, A., &amp; Rafaeli, E. (2003). Diary methods: Capturing life as it is lived. <i>Annual Review of Psychology, 54</i>, 579–616.' + d('10.1146/annurev.psych.54.101601.145030'),
    'Carpenter, B., Gelman, A., Hoffman, M. D., Lee, D., Goodrich, B., Betancourt, M., Brubaker, M., Guo, J., Li, P., &amp; Riddell, A. (2017). Stan: A probabilistic programming language. <i>Journal of Statistical Software, 76</i>(1).' + d('10.18637/jss.v076.i01'),
    'Curran, P. J., &amp; Bauer, D. J. (2011). The disaggregation of within-person and between-person effects in longitudinal models of change. <i>Annual Review of Psychology, 62</i>, 583–619.' + d('10.1146/annurev.psych.093008.100356'),
    'Efron, B., &amp; Morris, C. (1975). Data analysis using Stein\u2019s estimator and its generalizations. <i>Journal of the American Statistical Association, 70</i>(350), 311–319.' + d('10.1080/01621459.1975.10479864'),
    'Efron, B., &amp; Morris, C. (1977). Stein\u2019s paradox in statistics. <i>Scientific American, 236</i>(5), 119–127.' + d('10.1038/scientificamerican0577-119'),
    'Epskamp, S. (2020). Psychometric network models from time-series and panel data. <i>Psychometrika, 85</i>(1), 206–231.' + d('10.1007/s11336-020-09697-3'),
    'Gelman, A., &amp; Rubin, D. B. (1992). Inference from iterative simulation using multiple sequences. <i>Statistical Science, 7</i>(4), 457–472.' + d('10.1214/ss/1177011136'),
    'Hamaker, E. L. (2012). Why researchers should think \u201cwithin-person\u201d: A paradigmatic rationale. In M. R. Mehl &amp; T. S. Conner (Eds.), <i>Handbook of research methods for studying daily life</i> (pp. 43–61). Guilford Press.',
    'Hamaker, E. L., &amp; Grasman, R. P. P. P. (2015). To center or not to center? Investigating inertia with a multilevel autoregressive model. <i>Frontiers in Psychology, 5</i>, Article 1492.' + d('10.3389/fpsyg.2014.01492'),
    'Hamaker, E. L., Kuiper, R. M., &amp; Grasman, R. P. P. P. (2015). A critique of the cross-lagged panel model. <i>Psychological Methods, 20</i>(1), 102–116.' + d('10.1037/a0038889'),
    'Jongerling, J., Laurenceau, J.-P., &amp; Hamaker, E. L. (2015). A multilevel AR(1) model: Allowing for inter-individual differences in trait-scores, inertia, and innovation variance. <i>Multivariate Behavioral Research, 50</i>(3), 334–349.' + d('10.1080/00273171.2014.1003772'),
    'Koslowski, K., Münch, F., Koch, T., &amp; Holtmann, J. (2024). <i>mlts: Multilevel latent time series models with R and Stan</i> (Version 2.0.1) [R package].' + d('10.32614/CRAN.package.mlts'),
    'Kuppens, P., Allen, N. B., &amp; Sheeber, L. B. (2010). Emotional inertia and psychological maladjustment. <i>Psychological Science, 21</i>(7), 984–991.' + d('10.1177/0956797610372634'),
    'Lucas, R. E. (2023). Why the cross-lagged panel model is almost never the right choice. <i>Advances in Methods and Practices in Psychological Science, 6</i>(1).' + d('10.1177/25152459231158378'),
    'Lüdtke, O., Marsh, H. W., Robitzsch, A., Trautwein, U., Asparouhov, T., &amp; Muthén, B. (2008). The multilevel latent covariate model: A new, more reliable approach to group-level effects in contextual studies. <i>Psychological Methods, 13</i>(3), 203–229.' + d('10.1037/a0012869'),
    'Marriott, F. H. C., &amp; Pope, J. A. (1954). Bias in the estimation of autocorrelations. <i>Biometrika, 41</i>(3/4), 390–402.' + d('10.2307/2332719'),
    'McNeish, D., &amp; Hamaker, E. L. (2020). A primer on two-level dynamic structural equation models for intensive longitudinal data in Mplus. <i>Psychological Methods, 25</i>(5), 610–635.' + d('10.1037/met0000250'),
    'Molenaar, P. C. M. (2004). A manifesto on psychology as idiographic science: Bringing the person back into scientific psychology, this time forever. <i>Measurement, 2</i>(4), 201–218.' + d('10.1207/s15366359mea0204_1'),
    'Mulder, J. D., &amp; Hamaker, E. L. (2021). Three extensions of the random intercept cross-lagged panel model. <i>Structural Equation Modeling, 28</i>(4), 638–648.' + d('10.1080/10705511.2020.1784738'),
    'Myin-Germeys, I., Kasanova, Z., Vaessen, T., Vachon, H., Kirtley, O., Viechtbauer, W., &amp; Reininghaus, U. (2018). Experience sampling methodology in mental health research: New insights and technical developments. <i>World Psychiatry, 17</i>(2), 123–132.' + d('10.1002/wps.20513'),
    'Neal, R. M. (2003). Slice sampling. <i>The Annals of Statistics, 31</i>(3), 705–767.' + d('10.1214/aos/1056562461'),
    'Nickell, S. (1981). Biases in dynamic models with fixed effects. <i>Econometrica, 49</i>(6), 1417–1426.' + d('10.2307/1911408'),
    'Rosseel, Y. (2012). lavaan: An R package for structural equation modeling. <i>Journal of Statistical Software, 48</i>(2).' + d('10.18637/jss.v048.i02'),
    'Schultzberg, M., &amp; Muthén, B. (2018). Number of subjects and time points needed for multilevel time-series analysis: A simulation study of dynamic structural equation modeling. <i>Structural Equation Modeling, 25</i>(4), 495–515.' + d('10.1080/10705511.2017.1392862'),
    'Schuurman, N. K., Ferrer, E., de Boer-Sonnenschein, M., &amp; Hamaker, E. L. (2016). How to compare cross-lagged associations in a multilevel autoregressive model. <i>Psychological Methods, 21</i>(2), 206–221.' + d('10.1037/met0000062'),
    'Trull, T. J., &amp; Ebner-Priemer, U. (2013). Ambulatory assessment. <i>Annual Review of Clinical Psychology, 9</i>, 151–176.' + d('10.1146/annurev-clinpsy-050212-185510'),
    'Vehtari, A., Gelman, A., Simpson, D., Carpenter, B., &amp; Bürkner, P.-C. (2021). Rank-normalization, folding, and localization: An improved R̂ for assessing convergence of MCMC. <i>Bayesian Analysis, 16</i>(2), 667–718.' + d('10.1214/20-BA1221'),
    'Wang, L. P., &amp; Maxwell, S. E. (2015). On disaggregating between-person and within-person effects with longitudinal data using multilevel models. <i>Psychological Methods, 20</i>(1), 63–83.' + d('10.1037/met0000030')
  ];
  var FR = [
    ['Hamaker, E. L., &amp; Wichers, M. (2017). No time like the present: Discovering the hidden dynamics in intensive longitudinal data. <i>Current Directions in Psychological Science, 26</i>(1), 10–15. ' + d('10.1177/0963721416666518'), 'A short, readable overview of what time-series and dynamic multilevel models have added to clinical psychology. A good first read.'],
    ['Hamaker, E. L., Asparouhov, T., Brose, A., Schmiedek, F., &amp; Muthén, B. (2018). At the frontiers of modeling intensive longitudinal data: Dynamic structural equation models for the affective measurements from the COGITO study. <i>Multivariate Behavioral Research, 53</i>(6), 820–841. ' + d('10.1080/00273171.2018.1446819'), 'A full worked DSEM analysis of real diary data (two samples of over 100 people, about 100 days each), including random residual variances and open problems.'],
    ['Kievit, R. A., Frankenhuis, W. E., Waldorp, L. J., &amp; Borsboom, D. (2013). Simpson\u2019s paradox in psychological science: A practical guide. <i>Frontiers in Psychology, 4</i>, Article 513. ' + d('10.3389/fpsyg.2013.00513'), 'More on the paradox in chapter 1: when it happens, how to spot it, and an R toolbox for detecting it.'],
    ['Schuurman, N. K., &amp; Hamaker, E. L. (2019). Measurement error and person-specific reliability in multilevel autoregressive modeling. <i>Psychological Methods, 24</i>(1), 70–91. ' + d('10.1037/met0000188'), 'The measurement-error limitation in depth: what ignoring measurement error does to autoregressive models, and how to model it.'],
    ['Usami, S., Murayama, K., &amp; Hamaker, E. L. (2019). A unified framework of longitudinal models to examine reciprocal relations. <i>Psychological Methods, 24</i>(5), 637–657. ' + d('10.1037/met0000210'), 'How the CLPM, RI-CLPM and other cross-lagged models relate to each other, and what their cross-lagged parameters mean.'],
    ['Driver, C. C., &amp; Voelkle, M. C. (2018). Hierarchical Bayesian continuous time dynamic modeling. <i>Psychological Methods, 23</i>(4), 774–799. ' + d('10.1037/met0000168'), 'The continuous-time alternative for unequally spaced measurements, with every parameter allowed to vary between people (the ctsem package).'],
    ['Trull, T. J., &amp; Ebner-Priemer, U. W. (2020). Ambulatory assessment in psychopathology research: A review of recommended reporting guidelines and current practices. <i>Journal of Abnormal Psychology, 129</i>(1), 56–63. ' + d('10.1037/abn0000473'), 'What diary and experience-sampling studies report, and what they should. A companion to the reporting checklist.']
  ];
  host.appendChild(B.el('h3', {}, 'References'));
  var ol = B.el('ol', { class: 'refs' });
  R.forEach(function (r) { ol.appendChild(B.el('li', { html: r })); });
  host.appendChild(ol);
  host.appendChild(B.el('h3', {}, 'Further reading'));
  var fr = B.el('ul', { class: 'refs' });
  FR.forEach(function (r) { fr.appendChild(B.el('li', { html: r[0] + '<br><span class="cap">' + r[1] + '</span>' })); });
  host.appendChild(fr);

  host.appendChild(B.el('h3', {}, 'Software'));
  host.appendChild(B.el('p', { html: 'The models in this guide were fitted with SEMpathy, which builds the model and calls the <code>mlts</code> R package for multilevel time-series models; <code>mlts</code> in turn samples with Stan. Credit for the estimation goes to the authors of <code>mlts</code> and to the Stan development team; please cite them alongside SEMpathy. The exact versions are recorded in the method log and the replication script that SEMpathy writes.' }));

  var post = 'Bhatnagar, S., & Dhull, V. (2026). Within, between and over time: An interactive tutorial on dynamic structural equation modelling. Part 1: Carry-over, centring and latent means [Interactive tutorial]. https://doi.org/10.5281/zenodo.25534705';
  var sem = 'Bhatnagar, S. (2026). SEMpathy (Version 4.0.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25495148';
  function citeBox(title, text, html) {
    var msg = B.el('span', { class: 'cmsg', 'aria-live': 'polite' });
    var b = B.el('button', { type: 'button', class: 'btn' }, 'Copy');
    b.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { msg.textContent = 'Copied.'; }, function () { msg.textContent = 'Select and copy by hand.'; });
      else msg.textContent = 'Select and copy by hand.';
    });
    return B.el('div', { class: 'citebox' }, [B.el('h3', {}, title), B.el('p', { html: html }), B.el('div', {}, [b, msg])]);
  }
  var cb = document.getElementById('howtocite-body') || host;
  cb.appendChild(citeBox('Part 1', post, 'Bhatnagar, S., &amp; Dhull, V. (2026). <i>Within, between and over time: An interactive tutorial on dynamic structural equation modelling. Part 1: Carry-over, centring and latent means</i> [Interactive tutorial]. <a href="https://doi.org/10.5281/zenodo.25534705">https://doi.org/10.5281/zenodo.25534705</a>'));
  cb.appendChild(B.el('div', { class: 'citebox soon' }, [B.el('h3', {}, ['Part 2 ', B.el('span', { class: 'soonpill' }, 'Coming soon')]), B.el('p', {}, 'The citation for Part 2 will appear here when it is published.')]));
  cb.appendChild(citeBox('SEMpathy', sem, 'Bhatnagar, S. (2026). <i>SEMpathy</i> (Version 4.0.0) [Computer software]. Zenodo. <a href="https://doi.org/10.5281/zenodo.25495148">https://doi.org/10.5281/zenodo.25495148</a>'));
  cb.appendChild(B.el('p', { class: 'cap', html: 'The SEMpathy DOI is the concept DOI, which always points to the latest version; cite the version you used. Source code: <a href="https://github.com/sukritdevs/SEMpathy">github.com/sukritdevs/SEMpathy</a>.' }));

});
