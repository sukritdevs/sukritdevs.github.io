/* Case studies for the project pages. Strict JSON inside the braces: double quotes, no trailing commas, no comments.
   Each study stays at "verified": false until the details have been checked against what actually happened;
   tools/check-ready.py blocks publishing while any is false. The "verify" list is what to check. It is never shown on the site.
   Rules: no results, no sample sizes, no quotes, no advisor mentions. */
window.PF_CASES = {
 "cleome": {
  "verified": false,
  "lede": "A network-analysis app that writes down why every step was taken, so the analysis can be explained, repeated and redrawn.",
  "facts": [
   [
    "Built with",
    "R Shiny and the golem framework"
   ],
   [
    "Versions",
    "Four so far"
   ]
  ],
  "shows": [
   [
    "Method",
    "I choose each step of a network analysis for a reason, and write the reason down."
   ],
   [
    "Tool",
    "An R Shiny app that carries the whole pipeline, from data to figure to methods text."
   ],
   [
    "Role",
    "I built it, and a few undergraduates tested it and told me where they got lost."
   ]
  ],
  "people": {
   "labels": [
    "At the keyboard",
    "Who they answer to"
   ],
   "primary": {
    "role": "A student with one network to estimate and a thesis deadline",
    "needs": "To get from a spreadsheet to a figure they can defend, without guessing at the settings."
   },
   "audience": [
    {
     "role": "Their supervisor",
     "needs": "Wants to know why this estimator and not another."
    },
    {
     "role": "A reviewer",
     "needs": "Will try to redraw the figure from the methods section alone."
    },
    {
     "role": "The student who inherits the project",
     "needs": "Needs to know what was dropped, and why."
    }
   ]
  },
  "problems": [
   {
    "name": "Which estimator, and who says so?",
    "story": "The items are ordinal (rating-scale answers) and the software offers a menu of estimators. Nothing says which suits the data, so the student copies the choice from the last paper they read and hopes it holds.",
    "did": "A guided sidebar organised by what you want to do, a plain note on when each estimator fits, and a citation on every analysis. EBICglasso, unregularised, Ising, mgm and BGGM all live in one place."
   },
   {
    "name": "The same analysis, again and again",
    "story": "A pilot, then a mid-study check, then one item dropped because it behaves badly in Indian samples. Every run changes the network a little. A month later nobody remembers which run was which, or why.",
    "did": "A Decision Log writes down each consequential choice as it is made, with the reason and the reference, and checks it against reporting standards (Burger et al., 2023). A batch mode runs one network per saved variable preset, so a re-run is a saved setting and not a memory."
   },
   {
    "name": "A figure nobody can redraw",
    "story": "Labels spill out of their nodes. The methods section says a regularised network was estimated and leaves out the settings, so a reader cannot rebuild the picture.",
    "did": "Every step writes its own methods paragraph from what was run, plus an R replication script that mirrors the settings on screen. Figure and table numbers match between the downloads and the Word report, and the layouts were rebuilt so labels stay inside their nodes."
   },
   {
    "name": "Centrality read off one sample",
    "story": "The most central node gets a paragraph in the discussion. Nobody checked whether it stays the most central when a few participants are taken out.",
    "did": "Bootstrap checks of how accurate the edges are, and of how well centrality survives dropping cases, sit in the same pipeline as the network, so the check is a step you pass on the way. Centrality shows raw values first, with z-scores as an option."
   }
  ],
  "checks": [
   "A test fails if any control is missing its tooltip, and the test suite includes browser tests.",
   "A few undergraduates tried it and told me where they got lost."
  ],
  "figure": {
   "type": "network",
   "heading": "What the stability check looks like",
   "caption": "Invented data with a known truth (two groups of symptoms, a few real connections). Line width is how strong a connection is estimated to be. Dashed lines are connections that could disappear in a resample, so they should not be interpreted. The ringed node looks the most central in this one sample.",
   "data": {
    "nodes": [
     {
      "x": 0.39,
      "y": 0.74,
      "label": "A1",
      "s": 0.893,
      "g": 0
     },
     {
      "x": 0.15,
      "y": 0.74,
      "label": "A2",
      "s": 0.904,
      "g": 0
     },
     {
      "x": 0.15,
      "y": 0.26,
      "label": "A3",
      "s": 0.898,
      "g": 0
     },
     {
      "x": 0.39,
      "y": 0.26,
      "label": "A4",
      "s": 1.265,
      "g": 0
     },
     {
      "x": 0.85,
      "y": 0.74,
      "label": "B1",
      "s": 1.219,
      "g": 1
     },
     {
      "x": 0.61,
      "y": 0.74,
      "label": "B2",
      "s": 1.399,
      "g": 1
     },
     {
      "x": 0.61,
      "y": 0.26,
      "label": "B3",
      "s": 0.944,
      "g": 1
     },
     {
      "x": 0.85,
      "y": 0.26,
      "label": "B4",
      "s": 0.659,
      "g": 1
     }
    ],
    "edges": [
     {
      "a": 0,
      "b": 1,
      "w": 0.41,
      "stable": true
     },
     {
      "a": 1,
      "b": 2,
      "w": 0.249,
      "stable": true
     },
     {
      "a": 2,
      "b": 3,
      "w": 0.343,
      "stable": true
     },
     {
      "a": 2,
      "b": 6,
      "w": -0.128,
      "stable": false
     },
     {
      "a": 3,
      "b": 4,
      "w": 0.386,
      "stable": true
     },
     {
      "a": 3,
      "b": 5,
      "w": -0.148,
      "stable": false
     },
     {
      "a": 3,
      "b": 6,
      "w": -0.146,
      "stable": false
     },
     {
      "a": 4,
      "b": 5,
      "w": 0.565,
      "stable": true
     },
     {
      "a": 5,
      "b": 6,
      "w": 0.386,
      "stable": true
     },
     {
      "a": 6,
      "b": 7,
      "w": 0.206,
      "stable": false
     }
    ]
   },
   "pain": 4
  },
  "built": "Organised with the golem framework, which gave it its structure. I used AI assistance while building it, and I check what it does with tests and with data where I already know the answer.",
  "status": "Four versions so far. A hosted version is coming, and this page will link to it when it exists.",
  "ending": {
   "text": "This shows I build tools so that someone else can check my reasoning.",
   "link": [
    "Try the edge-stability toy",
    "toys/edge-stability.html"
   ]
  },
  "verify": [
   "The student, supervisor, reviewer and inheriting-student scenes are written to show the pain points. Tell me which, if any, really happened, and I will change the details to match.",
   "Estimator menu (EBICglasso, unregularised, Ising, mgm, BGGM) is from the v4 README. Confirm all five are selectable.",
   "The Burger et al. (2023) reporting check inside the Decision Log is from my notes. Confirm.",
   "'Undergraduates told me where they got lost': confirm, and say what changed because of it.",
   "The figure is generated from simulated data with a known truth (computed for this page, not from the app). Confirm you are happy to show it as 'what the check looks like'."
  ]
 },
 "sempathy": {
  "verified": false,
  "lede": "A point-and-click SEM app that does the right thing by default for 5-point and yes/no data.",
  "facts": [
   [
    "Built with",
    "R Shiny, lavaan, modsem and golem"
   ],
   [
    "Started",
    "June 2026"
   ],
   [
    "Latest",
    "Version 4"
   ]
  ],
  "shows": [
   [
    "Method",
    "Structural equation models for ordinal data, fitted the way ordinal data should be."
   ],
   [
    "Tool",
    "An R Shiny app from questionnaire to CFA, mediation, moderation and invariance, with a Word report."
   ],
   [
    "Role",
    "I built it for teaching; students tested it, and I have used it in real projects."
   ]
  ],
  "people": {
   "labels": [
    "At the keyboard",
    "Who they answer to"
   ],
   "primary": {
    "role": "A student fitting a confirmatory factor model for a thesis",
    "needs": "To get from the questionnaire to a model that fits, and then to the question they actually care about, in one place."
   },
   "audience": [
    {
     "role": "Their examiner",
     "needs": "Will ask which estimator was used, and why."
    },
    {
     "role": "A supervisor",
     "needs": "Wants moderation tested across groups without waiting a long time for every model."
    },
    {
     "role": "A classmate learning from the output",
     "needs": "Needs to see the steps, not only the result."
    }
   ]
  },
  "problems": [
   {
    "name": "A friendly default that is quietly wrong",
    "story": "The popular point-and-click programs fit a 5-point agreement scale as if it were a continuous measurement. The model still runs and the numbers still look fine, so the student learns a method that is slightly off and never finds out.",
    "did": "WLSMV (an estimator made for ordinal answers) is the default, and ordinal columns are declared up front, so the app never has to guess how a column should be treated."
   },
   {
    "name": "Every next question needs another program",
    "story": "Fit the factor model in one place, check reliability in another, run the mediation somewhere else, and copy numbers between them by hand.",
    "did": "One workflow runs from import through scales and reliability, CFA, structural paths and mediation, moderation and invariance. Ctrl or Cmd+K jumps to any step, and projects can be saved and reopened."
   },
   {
    "name": "Latent moderation is too slow to try",
    "story": "Moderated paths across two age groups meant running one heavy model at a time, and some of them failed halfway through. Waiting ends up deciding which questions get asked.",
    "did": "Latent moderation runs through modsem, and a runner fits groups and paths side by side. It came out of the parental knowledge project, where one model at a time was too slow."
   },
   {
    "name": "Retyping the results",
    "story": "The tables and the methods paragraph are typed out again by hand, and the code that produced them is lost by the time a reviewer asks.",
    "did": "An APA-style Word report and an R replication script come with every analysis."
   }
  ],
  "checks": [
   "Automated tests, and simulated data where the true answer is known.",
   "Students tested it in class, and I have used it in real projects."
  ],
  "figure": [
   {
    "type": "gallery",
    "heading": "The app, running (version 4, the latest)",
    "caption": "SEMpathy version 4 running in a browser on a synthetic dataset made for this purpose.",
    "items": [
     {
      "src": "assets/work/sempathy/sempathy-v4-overview.webp",
      "w": 1440,
      "h": 914,
      "alt": "SEMpathy version 4's overview page: a dark left sidebar listing six steps from Data to Reports and export, a search box for finding a step, and a main area with a headline, an analysis progress bar and a card for each step.",
      "caption": "The overview: six steps, a progress bar and a search for any step.",
      "pains": [
       2
      ]
     },
     {
      "src": "assets/work/sempathy/sempathy-v4-cfa.webp",
      "w": 1440,
      "h": 914,
      "alt": "SEMpathy version 4's confirmatory factor analysis screen: estimator options with WLSMV selected first and a plain explanation with citations of each estimator, plus choices for missing data and factor structure.",
      "caption": "Estimator choice: WLSMV, for ordinal answers, comes first and is explained.",
      "pains": [
       1
      ]
     },
     {
      "src": "assets/work/sempathy/sempathy-v4-structural.webp",
      "w": 1440,
      "h": 914,
      "alt": "SEMpathy version 4's structural model screen: a path builder, an editable model syntax box, and areas for model fit, path estimates and a path diagram.",
      "caption": "Structural model: a path builder, the model syntax, fit and estimates.",
      "pains": [
       2
      ]
     },
     {
      "src": "assets/work/sempathy/sempathy-v4-export.webp",
      "w": 1440,
      "h": 914,
      "alt": "SEMpathy version 4's reports and export page: buttons for an APA-style Word report, a complete results bundle, a replication script and a labelled dataset, and options to save a restorable session.",
      "caption": "Reports and export: a Word report, a results bundle and a replication script.",
      "pains": [
       4
      ]
     }
    ]
   },
   {
    "type": "versions",
    "heading": "How it changed",
    "caption": "The same screen, the estimator choice, in the first build and in version 4. Between them the interface barely changed: version 2.0 added the SEMpathy name and branding, descriptive statistics and parallel and serial mediation, and version 3.0 added invariance testing, a model registry with likelihood-ratio tests, and moderation on several paths at once.",
    "items": [
     {
      "label": "Version 1.0 to 3.0",
      "note": "One page of tabs: Data, Scales, CFA, SEM, Moderation, Export. It did the analysis, and everything lived in one long file.",
      "src": "assets/work/sempathy/sempathy-first-build-cfa.webp",
      "w": 1440,
      "h": 622,
      "alt": "The first build of SEMpathy's CFA configuration screen: a dark blue top bar with numbered tabs and the estimator choices in plain Bootstrap styling."
     },
     {
      "label": "Version 4",
      "current": true,
      "note": "A workspace: a left sidebar, an overview with progress, a Ctrl or Cmd+K step finder, named projects with autosave, and one-click launchers. Rebuilt as an R package with the golem framework.",
      "src": "assets/work/sempathy/sempathy-v4-cfa.webp",
      "w": 1440,
      "h": 914,
      "alt": "Version 4 of the same CFA configuration screen: a dark sidebar, serif headings, the estimator choice with explanations and citations."
     }
    ]
   },
   {
    "type": "cfa",
    "heading": "What it fits, and what it does not pretend",
    "caption": "A two-factor model drawn for this page, with invented answer patterns. Each small bar chart is one item's five answer categories: the data are steps, not a smooth line, and the default estimator treats them that way.",
    "data": {
     "factors": [
      {
       "name": "Factor 1"
      },
      {
       "name": "Factor 2"
      }
     ],
     "items": [
      {
       "f": 0,
       "label": "Item 1",
       "hist": [
        2,
        5,
        9,
        8,
        4
       ]
      },
      {
       "f": 0,
       "label": "Item 2",
       "hist": [
        1,
        4,
        8,
        10,
        5
       ]
      },
      {
       "f": 0,
       "label": "Item 3",
       "hist": [
        3,
        7,
        9,
        6,
        3
       ]
      },
      {
       "f": 1,
       "label": "Item 4",
       "hist": [
        8,
        9,
        6,
        3,
        1
       ]
      },
      {
       "f": 1,
       "label": "Item 5",
       "hist": [
        6,
        10,
        7,
        3,
        2
       ]
      },
      {
       "f": 1,
       "label": "Item 6",
       "hist": [
        9,
        8,
        5,
        3,
        1
       ]
      }
     ]
    },
    "pain": 1
   }
  ],
  "built": "Built with R Shiny and the golem framework, which gave it its structure. I used AI assistance while developing it, and I checked what it does with tests and with data where I already know the answer, instead of trusting the code on sight.",
  "status": "The software paper has been accepted by the Journal of Open Source Software. A hosted version is coming, and this page will link to it when it exists.",
  "ending": {
   "text": "This shows I care that a method fits the data it is used on.",
   "link": [
    "Play: treat it as continuous?",
    "toys/ordinal.html"
   ]
  },
  "verify": [
   "The student, examiner, supervisor and classmate are illustrative. Tell me what really happened and I will reshape them.",
   "'Some of them failed halfway through' (latent moderation runs) is from your notes. Confirm the wording.",
   "'Started June 2026' is the date of the first commit in the SEMpathy repository. Confirm you want a start date shown.",
   "JOSS acceptance wording is copied from content.js. Confirm it is still accurate and whether the repository stays public.",
   "The model drawing is made for this page with invented answer patterns; it is not output from the app.",
   "The screens are from version 4 (the latest), run in the browser on a synthetic two-factor dataset I made. In the browser build the path-diagram drawings (the semPlot package) are unavailable, so no diagram is shown. Confirm you are happy with that.",
   "The version story uses only what your files hold: the early single-file app (identical in the alpha and beta folders, and in v3 apart from later fixes) and v4. I could not run separate v2.0 or v3.0 screens, so the changelog carries those steps."
  ]
 },
 "distill": {
  "verified": false,
  "lede": "Shorten a questionnaire while keeping what it could tell you.",
  "facts": [
   [
    "Built with",
    "R Shiny and mirt"
   ],
   [
    "Status",
    "Tested internally only"
   ]
  ],
  "shows": [
   [
    "Method",
    "Item response theory, used to decide which items a short form can lose."
   ],
   [
    "Tool",
    "An R Shiny app that searches for short forms and shows what each one gives up."
   ],
   [
    "Role",
    "I built it from a real short-form problem, and I am still learning IRT as I go."
   ]
  ],
  "people": {
   "labels": [
    "At the keyboard",
    "Who they answer to"
   ],
   "primary": {
    "role": "A lab member who needs a short form for a pilot",
    "needs": "A shorter version that still measures every part of the scale, soon."
   },
   "audience": [
    {
     "role": "The pilot's participants",
     "needs": "Should not have to sit through the whole scale."
    },
    {
     "role": "The rest of the lab",
     "needs": "Has to explain why these items were kept and others were not."
    }
   ]
  },
  "problems": [
   {
    "name": "The first attempt does badly",
    "story": "Combining items within each factor is quick, and it performed very badly, as expected. A shorter scale is not automatically a good one.",
    "did": "Every attempt is scored against the full scale first: how much information it keeps at each trait level, domain by domain, from a multidimensional IRT model in mirt."
   },
   {
    "name": "Rank and cut loses a whole domain",
    "story": "Dropping the weakest items until the length is right can leave one domain with a single item, or keep two items that say the same thing.",
    "did": "Short forms are searched for as a whole, not cut item by item. The searches can lock items in, exclude others, keep at least two per domain and penalise imbalance and locally dependent pairs."
   },
   {
    "name": "Shorter, but shorter of what?",
    "story": "The scale is shorter and the information is lower somewhere, but nobody can say where, so the cost stays invisible.",
    "did": "A Pareto view puts length, information and balance on one picture, so what each item costs can be seen before it is cut."
   },
   {
    "name": "One search, one opinion",
    "story": "A single method returns a single answer and no sense of whether another method would have found something better.",
    "did": "Ant colony, genetic, simulated annealing and greedy searches sit side by side, and split-half validation and bootstrap intervals check the result on data it was not chosen on. A scoring manual can be exported."
   }
  ],
  "figure": {
   "type": "pareto",
   "heading": "What the trade-off view shows",
   "caption": "Invented items in three domains, one of which carries most of the information. Grey dots are random short forms. Cutting by rank keeps the most informative items, but at four of the lengths it leaves a domain with no more than one item (hollow diamonds). A search that keeps two items per domain loses almost nothing for it.",
   "data": {
    "cloud": [
     [
      10,
      0.583
     ],
     [
      12,
      0.652
     ],
     [
      7,
      0.338
     ],
     [
      10,
      0.568
     ],
     [
      12,
      0.682
     ],
     [
      8,
      0.422
     ],
     [
      10,
      0.56
     ],
     [
      13,
      0.682
     ],
     [
      7,
      0.345
     ],
     [
      8,
      0.483
     ],
     [
      12,
      0.73
     ],
     [
      11,
      0.554
     ],
     [
      11,
      0.633
     ],
     [
      11,
      0.565
     ],
     [
      13,
      0.749
     ],
     [
      13,
      0.726
     ],
     [
      6,
      0.307
     ],
     [
      6,
      0.35
     ],
     [
      11,
      0.574
     ],
     [
      14,
      0.76
     ],
     [
      11,
      0.636
     ],
     [
      8,
      0.418
     ],
     [
      8,
      0.443
     ],
     [
      12,
      0.689
     ],
     [
      12,
      0.642
     ],
     [
      8,
      0.429
     ],
     [
      7,
      0.33
     ],
     [
      7,
      0.382
     ],
     [
      14,
      0.756
     ],
     [
      6,
      0.404
     ],
     [
      11,
      0.597
     ],
     [
      9,
      0.439
     ],
     [
      13,
      0.691
     ],
     [
      10,
      0.583
     ],
     [
      13,
      0.768
     ],
     [
      12,
      0.659
     ],
     [
      10,
      0.515
     ],
     [
      12,
      0.691
     ],
     [
      12,
      0.647
     ],
     [
      7,
      0.399
     ],
     [
      14,
      0.802
     ],
     [
      6,
      0.368
     ],
     [
      13,
      0.718
     ],
     [
      7,
      0.382
     ],
     [
      8,
      0.429
     ],
     [
      9,
      0.536
     ],
     [
      6,
      0.31
     ],
     [
      12,
      0.64
     ],
     [
      14,
      0.815
     ],
     [
      11,
      0.589
     ],
     [
      11,
      0.608
     ],
     [
      7,
      0.361
     ],
     [
      6,
      0.361
     ],
     [
      12,
      0.662
     ],
     [
      13,
      0.735
     ],
     [
      8,
      0.471
     ],
     [
      13,
      0.704
     ],
     [
      9,
      0.472
     ],
     [
      9,
      0.522
     ],
     [
      14,
      0.769
     ],
     [
      6,
      0.354
     ],
     [
      14,
      0.728
     ],
     [
      7,
      0.377
     ],
     [
      13,
      0.733
     ],
     [
      13,
      0.718
     ],
     [
      6,
      0.347
     ],
     [
      7,
      0.386
     ],
     [
      8,
      0.431
     ],
     [
      12,
      0.663
     ],
     [
      6,
      0.327
     ],
     [
      11,
      0.585
     ],
     [
      10,
      0.564
     ],
     [
      13,
      0.718
     ],
     [
      10,
      0.557
     ],
     [
      9,
      0.531
     ],
     [
      10,
      0.508
     ],
     [
      7,
      0.436
     ],
     [
      8,
      0.432
     ],
     [
      11,
      0.684
     ],
     [
      8,
      0.412
     ],
     [
      6,
      0.36
     ],
     [
      13,
      0.74
     ],
     [
      12,
      0.649
     ],
     [
      9,
      0.551
     ],
     [
      11,
      0.536
     ],
     [
      10,
      0.544
     ],
     [
      10,
      0.603
     ],
     [
      8,
      0.426
     ],
     [
      7,
      0.396
     ],
     [
      11,
      0.595
     ],
     [
      13,
      0.738
     ],
     [
      13,
      0.752
     ],
     [
      11,
      0.554
     ],
     [
      9,
      0.489
     ],
     [
      13,
      0.713
     ],
     [
      10,
      0.538
     ],
     [
      7,
      0.371
     ],
     [
      9,
      0.525
     ],
     [
      7,
      0.418
     ],
     [
      10,
      0.504
     ],
     [
      10,
      0.509
     ],
     [
      10,
      0.539
     ],
     [
      8,
      0.42
     ],
     [
      14,
      0.749
     ],
     [
      8,
      0.447
     ],
     [
      14,
      0.765
     ],
     [
      10,
      0.598
     ],
     [
      6,
      0.346
     ],
     [
      14,
      0.757
     ],
     [
      11,
      0.575
     ],
     [
      9,
      0.481
     ],
     [
      12,
      0.672
     ],
     [
      11,
      0.584
     ],
     [
      14,
      0.779
     ],
     [
      9,
      0.518
     ],
     [
      14,
      0.776
     ],
     [
      10,
      0.487
     ],
     [
      14,
      0.765
     ],
     [
      8,
      0.52
     ],
     [
      13,
      0.722
     ],
     [
      6,
      0.26
     ],
     [
      6,
      0.33
     ],
     [
      6,
      0.32
     ],
     [
      9,
      0.499
     ],
     [
      9,
      0.531
     ],
     [
      6,
      0.323
     ],
     [
      11,
      0.609
     ],
     [
      14,
      0.805
     ],
     [
      12,
      0.7
     ],
     [
      6,
      0.33
     ],
     [
      7,
      0.33
     ],
     [
      13,
      0.688
     ],
     [
      6,
      0.342
     ],
     [
      6,
      0.314
     ],
     [
      11,
      0.637
     ],
     [
      11,
      0.672
     ],
     [
      14,
      0.728
     ],
     [
      8,
      0.381
     ],
     [
      10,
      0.523
     ],
     [
      10,
      0.528
     ],
     [
      12,
      0.678
     ],
     [
      8,
      0.387
     ],
     [
      10,
      0.541
     ],
     [
      11,
      0.599
     ],
     [
      8,
      0.422
     ],
     [
      12,
      0.662
     ],
     [
      14,
      0.831
     ],
     [
      14,
      0.817
     ],
     [
      14,
      0.737
     ],
     [
      12,
      0.715
     ],
     [
      11,
      0.617
     ],
     [
      10,
      0.539
     ],
     [
      9,
      0.521
     ],
     [
      14,
      0.837
     ],
     [
      7,
      0.373
     ],
     [
      9,
      0.56
     ],
     [
      6,
      0.334
     ],
     [
      12,
      0.674
     ],
     [
      9,
      0.491
     ],
     [
      8,
      0.461
     ],
     [
      7,
      0.425
     ],
     [
      13,
      0.709
     ],
     [
      12,
      0.706
     ],
     [
      12,
      0.684
     ],
     [
      9,
      0.498
     ],
     [
      8,
      0.415
     ],
     [
      10,
      0.609
     ],
     [
      14,
      0.809
     ],
     [
      12,
      0.679
     ],
     [
      12,
      0.641
     ],
     [
      9,
      0.516
     ],
     [
      11,
      0.561
     ],
     [
      7,
      0.351
     ],
     [
      6,
      0.387
     ],
     [
      10,
      0.557
     ],
     [
      12,
      0.652
     ],
     [
      8,
      0.47
     ],
     [
      8,
      0.485
     ],
     [
      6,
      0.374
     ],
     [
      9,
      0.498
     ],
     [
      6,
      0.343
     ],
     [
      8,
      0.408
     ],
     [
      13,
      0.741
     ],
     [
      9,
      0.53
     ],
     [
      9,
      0.522
     ],
     [
      9,
      0.518
     ],
     [
      6,
      0.391
     ],
     [
      8,
      0.468
     ],
     [
      7,
      0.37
     ],
     [
      8,
      0.447
     ],
     [
      12,
      0.656
     ],
     [
      7,
      0.427
     ],
     [
      11,
      0.651
     ],
     [
      7,
      0.413
     ],
     [
      8,
      0.444
     ],
     [
      11,
      0.611
     ],
     [
      7,
      0.435
     ],
     [
      14,
      0.765
     ],
     [
      14,
      0.809
     ],
     [
      9,
      0.567
     ],
     [
      6,
      0.422
     ],
     [
      9,
      0.476
     ],
     [
      12,
      0.694
     ],
     [
      14,
      0.808
     ],
     [
      12,
      0.653
     ],
     [
      9,
      0.52
     ],
     [
      13,
      0.682
     ],
     [
      10,
      0.635
     ],
     [
      7,
      0.364
     ],
     [
      7,
      0.405
     ],
     [
      6,
      0.345
     ],
     [
      14,
      0.772
     ],
     [
      9,
      0.514
     ],
     [
      8,
      0.483
     ],
     [
      6,
      0.393
     ],
     [
      9,
      0.48
     ],
     [
      9,
      0.513
     ],
     [
      6,
      0.376
     ],
     [
      14,
      0.754
     ],
     [
      12,
      0.744
     ],
     [
      14,
      0.796
     ],
     [
      14,
      0.808
     ],
     [
      11,
      0.632
     ],
     [
      6,
      0.38
     ],
     [
      10,
      0.607
     ],
     [
      10,
      0.564
     ],
     [
      6,
      0.294
     ],
     [
      7,
      0.428
     ],
     [
      8,
      0.455
     ],
     [
      7,
      0.365
     ],
     [
      10,
      0.489
     ],
     [
      6,
      0.306
     ],
     [
      12,
      0.619
     ],
     [
      14,
      0.792
     ],
     [
      6,
      0.339
     ],
     [
      12,
      0.665
     ],
     [
      14,
      0.812
     ],
     [
      13,
      0.764
     ],
     [
      12,
      0.679
     ],
     [
      10,
      0.568
     ],
     [
      7,
      0.467
     ],
     [
      7,
      0.394
     ],
     [
      8,
      0.449
     ],
     [
      6,
      0.387
     ],
     [
      13,
      0.705
     ],
     [
      11,
      0.575
     ],
     [
      12,
      0.697
     ],
     [
      10,
      0.574
     ],
     [
      14,
      0.779
     ],
     [
      7,
      0.337
     ],
     [
      12,
      0.656
     ],
     [
      9,
      0.469
     ],
     [
      12,
      0.669
     ],
     [
      10,
      0.52
     ],
     [
      14,
      0.826
     ],
     [
      8,
      0.437
     ],
     [
      13,
      0.737
     ],
     [
      7,
      0.425
     ],
     [
      8,
      0.432
     ],
     [
      8,
      0.471
     ],
     [
      9,
      0.486
     ],
     [
      13,
      0.697
     ],
     [
      11,
      0.624
     ],
     [
      9,
      0.485
     ],
     [
      14,
      0.773
     ],
     [
      9,
      0.507
     ],
     [
      6,
      0.322
     ],
     [
      14,
      0.731
     ],
     [
      13,
      0.775
     ],
     [
      10,
      0.52
     ],
     [
      6,
      0.294
     ],
     [
      6,
      0.335
     ],
     [
      13,
      0.665
     ],
     [
      10,
      0.542
     ],
     [
      6,
      0.335
     ],
     [
      11,
      0.544
     ],
     [
      12,
      0.643
     ],
     [
      9,
      0.483
     ],
     [
      8,
      0.48
     ],
     [
      7,
      0.369
     ],
     [
      12,
      0.678
     ],
     [
      9,
      0.503
     ],
     [
      6,
      0.335
     ],
     [
      7,
      0.417
     ],
     [
      6,
      0.395
     ],
     [
      7,
      0.385
     ],
     [
      14,
      0.816
     ],
     [
      14,
      0.829
     ],
     [
      13,
      0.699
     ],
     [
      7,
      0.388
     ],
     [
      12,
      0.759
     ],
     [
      7,
      0.363
     ],
     [
      13,
      0.74
     ],
     [
      8,
      0.47
     ],
     [
      14,
      0.782
     ],
     [
      10,
      0.528
     ],
     [
      9,
      0.516
     ],
     [
      13,
      0.736
     ],
     [
      6,
      0.304
     ],
     [
      13,
      0.715
     ],
     [
      12,
      0.675
     ],
     [
      8,
      0.427
     ],
     [
      12,
      0.684
     ],
     [
      8,
      0.45
     ],
     [
      14,
      0.808
     ],
     [
      7,
      0.476
     ],
     [
      13,
      0.734
     ],
     [
      9,
      0.409
     ],
     [
      11,
      0.672
     ],
     [
      14,
      0.804
     ],
     [
      9,
      0.465
     ],
     [
      7,
      0.382
     ],
     [
      10,
      0.535
     ],
     [
      14,
      0.776
     ],
     [
      10,
      0.486
     ],
     [
      14,
      0.743
     ],
     [
      8,
      0.37
     ],
     [
      8,
      0.439
     ],
     [
      9,
      0.489
     ],
     [
      11,
      0.695
     ],
     [
      10,
      0.56
     ],
     [
      12,
      0.61
     ],
     [
      12,
      0.674
     ],
     [
      12,
      0.671
     ],
     [
      12,
      0.713
     ],
     [
      13,
      0.762
     ],
     [
      9,
      0.481
     ],
     [
      9,
      0.42
     ],
     [
      7,
      0.39
     ],
     [
      13,
      0.686
     ],
     [
      9,
      0.507
     ],
     [
      14,
      0.777
     ],
     [
      12,
      0.669
     ],
     [
      9,
      0.503
     ],
     [
      9,
      0.467
     ],
     [
      8,
      0.433
     ],
     [
      8,
      0.467
     ],
     [
      12,
      0.686
     ],
     [
      13,
      0.749
     ],
     [
      11,
      0.67
     ],
     [
      10,
      0.534
     ],
     [
      11,
      0.63
     ],
     [
      8,
      0.387
     ],
     [
      6,
      0.348
     ],
     [
      7,
      0.364
     ],
     [
      6,
      0.278
     ],
     [
      7,
      0.353
     ],
     [
      7,
      0.369
     ],
     [
      7,
      0.356
     ],
     [
      6,
      0.378
     ],
     [
      10,
      0.6
     ],
     [
      9,
      0.467
     ],
     [
      11,
      0.538
     ],
     [
      12,
      0.719
     ],
     [
      8,
      0.456
     ],
     [
      11,
      0.577
     ],
     [
      9,
      0.482
     ],
     [
      10,
      0.486
     ],
     [
      11,
      0.677
     ],
     [
      14,
      0.78
     ],
     [
      12,
      0.687
     ],
     [
      14,
      0.795
     ],
     [
      9,
      0.483
     ],
     [
      14,
      0.795
     ],
     [
      13,
      0.716
     ],
     [
      8,
      0.406
     ],
     [
      12,
      0.637
     ],
     [
      12,
      0.689
     ],
     [
      12,
      0.725
     ],
     [
      14,
      0.803
     ],
     [
      14,
      0.786
     ],
     [
      7,
      0.383
     ],
     [
      7,
      0.399
     ],
     [
      7,
      0.388
     ],
     [
      13,
      0.706
     ],
     [
      14,
      0.749
     ],
     [
      12,
      0.666
     ],
     [
      10,
      0.546
     ],
     [
      11,
      0.572
     ],
     [
      9,
      0.469
     ],
     [
      8,
      0.478
     ],
     [
      7,
      0.417
     ],
     [
      8,
      0.466
     ],
     [
      14,
      0.747
     ],
     [
      12,
      0.638
     ],
     [
      7,
      0.389
     ],
     [
      11,
      0.607
     ],
     [
      14,
      0.804
     ],
     [
      10,
      0.551
     ],
     [
      12,
      0.641
     ],
     [
      13,
      0.692
     ],
     [
      7,
      0.395
     ],
     [
      13,
      0.712
     ],
     [
      7,
      0.456
     ],
     [
      13,
      0.716
     ],
     [
      9,
      0.49
     ],
     [
      8,
      0.449
     ],
     [
      10,
      0.486
     ],
     [
      14,
      0.778
     ],
     [
      12,
      0.703
     ],
     [
      8,
      0.476
     ],
     [
      9,
      0.499
     ],
     [
      6,
      0.263
     ],
     [
      14,
      0.793
     ],
     [
      11,
      0.607
     ],
     [
      11,
      0.617
     ],
     [
      9,
      0.464
     ],
     [
      11,
      0.62
     ],
     [
      10,
      0.535
     ],
     [
      12,
      0.71
     ],
     [
      6,
      0.353
     ],
     [
      13,
      0.734
     ],
     [
      8,
      0.433
     ],
     [
      9,
      0.558
     ],
     [
      11,
      0.594
     ],
     [
      7,
      0.414
     ],
     [
      9,
      0.521
     ],
     [
      8,
      0.394
     ],
     [
      6,
      0.331
     ],
     [
      6,
      0.328
     ]
    ],
    "rank": [
     {
      "k": 6,
      "r": 0.447,
      "bad": true
     },
     {
      "k": 7,
      "r": 0.505,
      "bad": true
     },
     {
      "k": 8,
      "r": 0.562,
      "bad": true
     },
     {
      "k": 9,
      "r": 0.62,
      "bad": true
     },
     {
      "k": 10,
      "r": 0.676,
      "bad": false
     },
     {
      "k": 11,
      "r": 0.727,
      "bad": false
     },
     {
      "k": 12,
      "r": 0.775,
      "bad": false
     },
     {
      "k": 13,
      "r": 0.821,
      "bad": false
     },
     {
      "k": 14,
      "r": 0.863,
      "bad": false
     }
    ],
    "floor": [
     {
      "k": 6,
      "r": 0.43
     },
     {
      "k": 7,
      "r": 0.497
     },
     {
      "k": 8,
      "r": 0.561
     },
     {
      "k": 9,
      "r": 0.619
     },
     {
      "k": 10,
      "r": 0.676
     },
     {
      "k": 11,
      "r": 0.727
     },
     {
      "k": 12,
      "r": 0.775
     },
     {
      "k": 13,
      "r": 0.821
     },
     {
      "k": 14,
      "r": 0.863
     }
    ]
   },
   "pain": 2
  },
  "built": "R Shiny on mirt, built with AI assistance. I am still learning IRT, and the several search methods are there because I wanted to see how they differ.",
  "status": "Tested internally only. It grew out of the risk-taking scale work, and this page will change when it has been run more widely.",
  "ending": {
   "text": "This shows I learn a method by building the thing that needs it, and say where I am still learning.",
   "link": [
    "Play: shorten the scale",
    "toys/short-form.html"
   ]
  },
  "verify": [
   "The lab member and the pilot are real in your notes; 'the rest of the lab' is my addition.",
   "'Performed very badly, as expected' is from your confirmed notes. Check the tone you want.",
   "I wrote 'built with AI assistance' because your notes say much of Distill was written without a live R session. Confirm the wording, and do not show this page publicly until the test suite has been run.",
   "The figure is simulated for this page (invented items, one domain carrying most of the information). Confirm that it matches what the app's Pareto view is meant to show."
  ]
 },
 "helloHR": {
  "verified": false,
  "accent": "#1A4F88",
  "lede": "Pitch decks, website pages and an animated intro for a hiring-technology company, built around its story.",
  "facts": [
   [
    "Role",
    "Creative process designer"
   ],
   [
    "When",
    "2022 to 2023"
   ],
   [
    "Where",
    "Noida"
   ],
   [
    "Made",
    "Pitch decks, website pages, an animated intro"
   ]
  ],
  "shows": [
   [
    "Method",
    "I start with the story, then build slides and pages that carry it."
   ],
   [
    "Work",
    "Pitch decks for the agency to win clients, and website pages that say the same thing."
   ],
   [
    "Role",
    "I built the decks and shaped the ideas for winning this client over."
   ]
  ],
  "people": {
   "labels": [
    "The client",
    "The people the client has to reach"
   ],
   "primary": {
    "role": "A recruitment agency that uses technology to make hiring faster and more transparent",
    "needs": "A pitch, and a website, that make a busy buyer see what is different."
   },
   "audience": [
    {
     "role": "A company's hiring lead",
     "needs": "Reads decks between meetings and has seen plenty that promise top talent, fast."
    },
    {
     "role": "A candidate",
     "needs": "The other half of the story: wants to know a person is on the other end."
    }
   ]
  },
  "problems": [
   {
    "name": "Every recruitment pitch opens the same way",
    "story": "Top talent, faster hiring, a better fit. A buyer who has read the same slide ten times stops reading.",
    "did": "I started with the story and built the slides around it. One arc, from the hiring problem to the next step, replaced the usual list of features."
   },
   {
    "name": "Technology can feel cold to the people being hired",
    "story": "The promise is efficiency, but a candidate hears that a system will screen them. The design has to show warmth as well as speed.",
    "did": "A royal blue for the steadiness of a professional service, paired with brown sugar for the warmth of the people in it, on cream, so the dark hero never feels like a machine."
   },
   {
    "name": "Transparency is the product, so the design has to be transparent",
    "story": "A pitch that hides how it works contradicts its own claim. The reader should be able to see the process.",
    "did": "The website says it in its first line (Effective, Efficient and Transparent), puts the mission and vision on the page, and shows the services as plain cards. The decks show the process stage by stage, one idea per slide."
   },
   {
    "name": "A deck gets forwarded without its author",
    "story": "It lands in a colleague's inbox with no presenter to explain it, and has to make its case by itself.",
    "did": "Each slide carries its own headline sentence, so a deck passed on without a presenter can be read as a sequence of statements."
   }
  ],
  "figure": {
   "type": "gallery",
   "heading": "The website pages",
   "caption": "Two of the website pages, shown in a desktop frame. The decks are not shown here.",
   "items": [
    {
     "src": "assets/work/hellohr/hellohr-website-mockup-1-landing.webp",
     "zoom": 1.55,
     "w": 1280,
     "h": 720,
     "alt": "A desktop monitor showing HelloHR's landing page: a dark hero with the headline Transforming Recruitments and a brown button, then a cream section with three service cards.",
     "caption": "Landing page: a clear promise on a dark hero, warmth in the button and the cream below.",
     "pains": [
      2,
      3
     ]
    },
    {
     "src": "assets/work/hellohr/hellohr-website-mockup-2-transparent.webp",
     "zoom": 1.55,
     "w": 1280,
     "h": 720,
     "alt": "A desktop monitor showing a second HelloHR page: a dark hero headed Effective, Efficient and Transparent with mission and vision text, and a section about automation and AI solutions below.",
     "caption": "Second page: the promise of transparency, with the mission and vision in plain sight.",
     "pains": [
      3
     ]
    }
   ]
  },
  "palette": [
   {
    "hex": "#1A4F88",
    "name": "Royal blue",
    "job": "The steadiness of a professional service.",
    "pain": 2
   },
   {
    "hex": "#AB7D57",
    "name": "Brown sugar",
    "job": "The warmth of the people in it. Used on the buttons.",
    "pain": 2
   },
   {
    "hex": "#3C3E40",
    "name": "Charcoal",
    "job": "The hero, so the headline reads first.",
    "pain": 1
   },
   {
    "hex": "#F7F5F3",
    "name": "Cream",
    "job": "Room for the explanation below.",
    "pain": 3
   }
  ],
  "status": "Client work, 2022 to 2023.",
  "ending": {
   "text": "This shows I turn a service into a story a busy reader can follow.",
   "link": [
    "See CampusArmy",
    "projects/campusarmy.html"
   ]
  },
  "verify": [
   "The hiring lead and candidate scenes, and the 'forwarded deck' scene, are illustrative. Tell me what the real situation was.",
   "Decks: you confirmed they exist but cannot be shown, so they are described in words only. Confirm the 'one idea per slide' and 'full-sentence headlines' decisions, which are my inference.",
   "The palette is sampled from the artwork. Your old text called it 'green-blue and brown sugar'; the images read as royal blue and brown. Confirm the names.",
   "The animated intro is not used: it contains the typo 'Transarent'. Send a fixed version and I will add it.",
   "Outcome numbers from your old resume (the $250 million client, a 25% rise in candidate engagement) are NOT on the page. Tell me if you want any shown."
  ]
 },
 "jivisha": {
  "verified": false,
  "accent": "#D3806F",
  "lede": "Campaigns and teaching material for a student mental-health NGO that had to feel safe before anyone read a word.",
  "facts": [
   [
    "Role",
    "Creative design specialist"
   ],
   [
    "When",
    "2022 to 2026"
   ],
   [
    "Where",
    "Remote"
   ],
   [
    "Made",
    "Campaigns, posters, infographics, brochures"
   ]
  ],
  "shows": [
   [
    "Method",
    "I design for how a person feels before they read, then for what they need to know."
   ],
   [
    "Work",
    "Awareness campaigns and teaching material for students, made with mental-health professionals."
   ],
   [
    "Reach",
    "More than 10,000 students through partner schools and colleges."
   ]
  ],
  "people": {
   "labels": [
    "The client",
    "The people the client has to reach"
   ],
   "primary": {
    "role": "A student mental-health NGO working through partner schools and colleges",
    "needs": "Campaigns and teaching material that students will actually open."
   },
   "audience": [
    {
     "role": "A student who is stressed and scrolling",
     "needs": "Decides in a second whether this is for them."
    },
    {
     "role": "Staff at a partner school or college",
     "needs": "Put the material on a wall or in a session, so they have to trust it."
    }
   ]
  },
  "problems": [
   {
    "name": "It has to look safe before it is read",
    "story": "A mental-health organisation asks for trust before it has said anything. If the first impression is clinical or loud, the post is ignored.",
    "did": "Soft peach and cream watercolour grounds, and illustrated characters, so the first impression is calm."
   },
   {
    "name": "Awareness posts compete with a loud feed",
    "story": "A post about depression has to be noticed between everything else a student scrolls past, without shouting at someone who is already low.",
    "did": "Posts that invite a swipe (tips, a 'learn more' carousel, daily affirmations) and use colour to lower the temperature, not to raise it."
   },
   {
    "name": "The topics are heavy",
    "story": "Anxiety, depression and self-care are hard to read about on a bad day.",
    "did": "Short lists, plain words and illustrated people, so a post such as Types of Anxiety reads as a handout and not a diagnosis."
   },
   {
    "name": "Many posts, many hands, one voice",
    "story": "Campaigns, handouts and posts built over years look like they come from different places unless something holds them together.",
    "did": "One identity system, with the same palette, shapes and characters, across campaigns and teaching material, so a poster and a post feel like the same place."
   }
  ],
  "figure": {
   "type": "gallery",
   "heading": "The posts",
   "caption": "Instagram campaign pieces, shown on phones and as a grid.",
   "items": [
    {
     "src": "assets/work/jivisha/jivisha-instagram-three-phones.webp",
     "w": 1280,
     "h": 720,
     "alt": "Three phones showing the Foundation's Instagram feed: a carousel of tips for maintaining good mental health, a post titled Depression Among Us with a swipe prompt, and a daily affirmations post with speech bubbles, on a soft peach and pink background.",
     "caption": "A tips carousel, an awareness post and daily affirmations, in the feed.",
     "pains": [
      1,
      2
     ]
    },
    {
     "src": "assets/work/jivisha/jivisha-post-grid-anxiety-selfcare.webp",
     "w": 1280,
     "h": 720,
     "alt": "A tilted grid of Instagram posts: Anxiety, Types of Anxiety listing several conditions, and a Self-care challenge, with illustrated characters on cream, peach and soft blue.",
     "caption": "Handout-style posts on anxiety and a self-care challenge, in one visual system.",
     "pains": [
      3,
      4
     ]
    }
   ]
  },
  "palette": [
   {
    "hex": "#F1BC9D",
    "name": "Peach",
    "job": "Warmth that is not urgent.",
    "pain": 1
   },
   {
    "hex": "#D3806F",
    "name": "Coral",
    "job": "The one accent that draws the eye.",
    "pain": 2
   },
   {
    "hex": "#ECC98B",
    "name": "Soft gold",
    "job": "Lift, for affirmations.",
    "pain": 3
   },
   {
    "hex": "#F7F4F2",
    "name": "Cream",
    "job": "The shared ground that makes it one place.",
    "pain": 4
   },
   {
    "hex": "#536062",
    "name": "Slate",
    "job": "Text that stays readable and gentle.",
    "pain": 3
   }
  ],
  "checks": [
   "Content was made with mental-health professionals, for workshops and seminars as well as posts."
  ],
  "status": "2022 to 2026. The campaigns and material have reached more than 10,000 students through partner schools and colleges.",
  "ending": {
   "text": "This shows I design for how something feels before it is read.",
   "link": [
    "See LoveBytes",
    "projects/lovebytes.html"
   ]
  },
  "verify": [
   "All four scenes are illustrative. Tell me what the real brief, the real audience and the real constraints were.",
   "'Made with mental-health professionals' is from your old resume. Confirm it is still the right way to say it.",
   "The palette is sampled from the artwork; the names and jobs are mine. Correct the jobs to what you actually intended.",
   "The 2022 to 2026 dates and the 10,000-student reach come from content.js and your resume. Partner wording for Jivisha is still undecided in your notes."
  ]
 },
 "lovebytes": {
  "verified": false,
  "accent": "#C9B3DA",
  "lede": "A video game that tries to prevent dating violence among teenagers, built on published research from India.",
  "facts": [
   [
    "Role",
    "Research and visual content"
   ],
   [
    "Built with",
    "Photoshop, Episode Interactive, Canva, Audacity"
   ],
   [
    "Team",
    "A project team with psychologists and educators"
   ]
  ],
  "shows": [
   [
    "Method",
    "Design that stays tied to the research behind it."
   ],
   [
    "Work",
    "Visual content and interactive elements for a game, aligned with research on adolescent dating violence."
   ],
   [
    "Role",
    "I worked on the supporting research and on building the game."
   ]
  ],
  "people": {
   "labels": [
    "The team",
    "The players"
   ],
   "primary": {
    "role": "A project team building a preventive intervention from research on adolescent dating violence in India",
    "needs": "A game accurate enough for researchers to stand behind and enjoyable enough for teenagers to finish."
   },
   "audience": [
    {
     "role": "A teenager",
     "needs": "Will close anything that lectures them."
    },
    {
     "role": "A teenager who needs help right now",
     "needs": "Has to find support without being asked to say so out loud."
    }
   ]
  },
  "problems": [
   {
    "name": "Preaching loses teenagers",
    "story": "A lecture dressed up as a game is still a lecture. Players leave in the first minute and the message goes with them.",
    "did": "Players explore healthy relationships and make choices inside a story. A dialogue box asks what to say next and lets them find out what happens, instead of telling them what to do."
   },
   {
    "name": "Examples from elsewhere do not fit",
    "story": "Scenarios and measures built for other places miss how relationships work here, and a game that does not recognise its players fails them.",
    "did": "The scenarios, and the way relationship quality and abusive behaviour are measured, draw on peer-reviewed research from India and on culturally valid measures, set in everyday places such as a campus library."
   },
   {
    "name": "Someone playing may need help now",
    "story": "A game cannot treat a real situation as a level. A player who recognises their own life needs a safe next step.",
    "did": "The game doubles as a resource hub. A message inside the story points to support, including the 112 emergency number, whenever a situation may be unsafe."
   },
   {
    "name": "A good idea without a source is an opinion",
    "story": "Every scenario has to have something behind it that a researcher would accept.",
    "did": "I worked with the team's psychologists and educators to align the game's content with the research, and used player feedback to improve the design and its effectiveness."
   }
  ],
  "figure": {
   "type": "gallery",
   "heading": "Inside the game",
   "caption": "Three screens, shown on a phone.",
   "items": [
    {
     "src": "assets/work/lovebytes/lovebytes-game-dialogue-choices.webp",
     "zoom": 1.5,
     "w": 1280,
     "h": 720,
     "alt": "A hand holding a phone. In the game, two characters stand in a conversation and a dialogue box asks What shall I say next? with answer choices.",
     "caption": "A choice, in the player's own words.",
     "pains": [
      1
     ]
    },
    {
     "src": "assets/work/lovebytes/lovebytes-game-library-scene.webp",
     "zoom": 1.5,
     "w": 1280,
     "h": 720,
     "alt": "A hand holding a phone. In the game, a library with shelves of books where one character walks up to two friends and asks if she can join them.",
     "caption": "An everyday campus scene.",
     "pains": [
      2
     ]
    },
    {
     "src": "assets/work/lovebytes/lovebytes-game-helpline-message.webp",
     "zoom": 1.5,
     "w": 1280,
     "h": 720,
     "alt": "A hand holding a phone. In the game, a character with a text box advising the player to reach out at 112 if they are in an unsafe situation.",
     "caption": "Help, inside the story.",
     "pains": [
      3
     ]
    }
   ]
  },
  "palette": [
   {
    "hex": "#E1D3EA",
    "name": "Lilac",
    "job": "A calm ground, so a hard topic does not feel clinical.",
    "pain": 1
   },
   {
    "hex": "#DEA384",
    "name": "Warm skin tones",
    "job": "Characters who look like people, not diagrams.",
    "pain": 2
   }
  ],
  "checks": [
   "Aligned with psychologists and educators on the team.",
   "Player feedback was used to improve the design and its effectiveness."
  ],
  "status": "Team project.",
  "ending": {
   "text": "This shows I keep design tied to evidence, and I put help where a player will find it.",
   "link": [
    "See Jivisha Foundation",
    "projects/jivisha.html"
   ]
  },
  "verify": [
   "The two teenager scenes are illustrative. Tell me what the team actually considered.",
   "Your own notes list 'role on LoveBytes' as undecided. I used your old resume ('visual content and interactive elements', plus research). Confirm exactly what you did.",
   "'Set in everyday places such as a campus library' is my reading of the screen. Confirm.",
   "The 112 emergency number appears in your own screenshot. Confirm you are comfortable naming it, and that it is shown to every player."
  ]
 },
 "campusarmy": {
  "verified": false,
  "accent": "#E95E43",
  "lede": "A visual identity and campaign material for a platform that connects businesses with a taskforce of college students.",
  "facts": [
   [
    "Role",
    "Visual design coordinator"
   ],
   [
    "When",
    "December 2021 to December 2022"
   ],
   [
    "Where",
    "Greater Noida"
   ],
   [
    "Made",
    "Branding guidelines, campaign graphics, animated posts, website pages"
   ]
  ],
  "shows": [
   [
    "Method",
    "One set of brand rules that two different audiences both recognise."
   ],
   [
    "Work",
    "Branding guidelines, social and email graphics, animated posts and a website concept."
   ],
   [
    "Role",
    "I coordinated the visual design and kept the materials consistent."
   ]
  ],
  "people": {
   "labels": [
    "The client",
    "The people the client has to reach"
   ],
   "primary": {
    "role": "A platform that connects businesses with a taskforce of college students",
    "needs": "Material that persuades businesses and recruits students at the same time."
   },
   "audience": [
    {
     "role": "A business owner",
     "needs": "Wants sales and marketing help and needs to trust a student team."
    },
    {
     "role": "A college student",
     "needs": "Will scroll past anything that looks like a corporate ad."
    }
   ]
  },
  "problems": [
   {
    "name": "A new startup has to look established",
    "story": "Businesses hand over real work only to a team that looks reliable from the first slide.",
    "did": "A blue wordmark reveal under the line 'Workforce Reimagined' opens the animated posts, and the website leads with what the team delivers."
   },
   {
    "name": "Students scroll past anything that looks like an ad",
    "story": "A feed rewards friendly, human things, and punishes anything that looks like a notice.",
    "did": "Coral and cream posts with a simple illustration and a direct invitation ('Join us now!!') in place of formal copy."
   },
   {
    "name": "Two audiences, one brand",
    "story": "Employer-facing and student-facing material that look different make the platform look like two companies.",
    "did": "Branding guidelines so that every student-facing and employer-facing piece uses the same blue, coral and charcoal, and the same type."
   },
   {
    "name": "Energy has to read as reliable",
    "story": "A youthful brand can slip into looking unserious, which is the wrong signal for a business buyer.",
    "did": "Orange and coral for energy, used sparingly against a dark, calm website and a blue wordmark for trust."
   }
  ],
  "figure": {
   "type": "gallery",
   "heading": "The website and the animated posts",
   "caption": "A website concept in a laptop frame, and two animated posts. Press play to see them move.",
   "items": [
    {
     "src": "assets/work/campusarmy/campusarmy-laptop-website-mockup.webp",
     "w": 1310,
     "h": 991,
     "alt": "A laptop showing CampusArmy's website: a dark page headed Taskforce of College Students for Your Business in orange type, with portrait photos beside it.",
     "caption": "The website concept: a dark, calm page with orange for energy.",
     "pains": [
      1,
      4
     ]
    },
    {
     "src": "assets/work/campusarmy/campusarmy-animated-wordmark-intro-poster.webp",
     "anim": "assets/work/campusarmy/campusarmy-animated-wordmark-intro.webp",
     "w": 1280,
     "h": 720,
     "alt": "An Instagram post frame in which a blue CampusArmy wordmark, with the line Workforce Reimagined, is revealed.",
     "caption": "The wordmark reveal.",
     "pains": [
      1,
      3
     ]
    },
    {
     "src": "assets/work/campusarmy/campusarmy-animated-post-join-us-poster.webp",
     "anim": "assets/work/campusarmy/campusarmy-animated-post-join-us.webp",
     "w": 1280,
     "h": 720,
     "alt": "An Instagram post with a coral circle holding a laptop and sticky-notes illustration, the address CampusArmy.in and an orange Join us now button on a cream background.",
     "caption": "A recruiting post for students.",
     "pains": [
      2
     ]
    }
   ]
  },
  "palette": [
   {
    "hex": "#5A8DD2",
    "name": "Blue",
    "job": "Trust: the wordmark.",
    "pain": 1
   },
   {
    "hex": "#E95E43",
    "name": "Coral",
    "job": "A friendly invitation for students.",
    "pain": 2
   },
   {
    "hex": "#C67322",
    "name": "Orange",
    "job": "Energy, used sparingly.",
    "pain": 4
   },
   {
    "hex": "#262526",
    "name": "Charcoal",
    "job": "The calm ground for the employer side.",
    "pain": 3
   }
  ],
  "checks": [
   "Branding guidelines kept every student-facing and employer-facing piece consistent."
  ],
  "status": "Client work, 2021 to 2022.",
  "ending": {
   "text": "This shows I can hold one brand steady across audiences who want different things.",
   "link": [
    "See Pankh",
    "projects/pankh.html"
   ]
  },
  "verify": [
   "The business owner and student scenes are illustrative. Tell me what the real brief was.",
   "'Website concept' is my reading of the laptop mockup. Confirm whether it was built or only designed.",
   "Colour names and jobs are mine, with hex values sampled from the artwork (the orange is darker than the brand orange because of shading in the mockup). Send the real values if you have them.",
   "Numbers from your old resume (100,000 students, 100+ colleges, a 20% rise in participation) are NOT on the page. Tell me if you want any shown."
  ]
 },
 "pankh": {
  "verified": false,
  "accent": "#B8009A",
  "lede": "A visual story for a food-delivery startup that employs specially-abled delivery partners.",
  "facts": [
   [
    "Role",
    "Graphic design intern"
   ],
   [
    "When",
    "August to November 2020"
   ],
   [
    "Where",
    "Greater Noida"
   ],
   [
    "Made",
    "Social graphics, flyers, brochures, an animated post"
   ]
  ],
  "shows": [
   [
    "Method",
    "Short, specific posts that answer the question a customer actually has."
   ],
   [
    "Work",
    "Social media graphics, flyers and brochures for a delivery startup, with its delivery partners at the centre."
   ],
   [
    "Role",
    "I worked with the creative team, and with the delivery partners, on the branding materials."
   ]
  ],
  "people": {
   "labels": [
    "The client",
    "The people the client has to reach"
   ],
   "primary": {
    "role": "A food and grocery delivery startup that employs specially-abled people as its delivery partners",
    "needs": "Customers who trust a new service, and a brand that gives its partners dignity."
   },
   "audience": [
    {
     "role": "A household in Delhi NCR during the lockdown",
     "needs": "Needs groceries or medicine for someone they cannot visit."
    },
    {
     "role": "A delivery partner",
     "needs": "Wants to be shown as the person doing the work, not as a cause."
    }
   ]
  },
  "problems": [
   {
    "name": "Lockdown changed what people needed overnight",
    "story": "A family cannot reach a parent, a birthday is cancelled, medicines have to be sent across a city.",
    "did": "A series of posts, each built on one real situation and one line of Hinglish, such as sending medicines to loved ones or what to do after a sudden lockdown."
   },
   {
    "name": "Every delivery ad says fast",
    "story": "A feed full of delivery promises makes the promise meaningless.",
    "did": "A single loud magenta, violet and yellow world with illustrated riders, so a Pankh post is recognisable before its text is read."
   },
   {
    "name": "Will it reach me?",
    "story": "People do not trust a new service until they know it comes to their area.",
    "did": "A 'radius free' post that animates a map of Delhi NCR (Delhi, Ghaziabad, Noida, Gurugram, Faridabad) filling in as the rider crosses it."
   },
   {
    "name": "The partners are the story, not decoration",
    "story": "A brand built on inclusion fails if its partners look like a talking point.",
    "did": "I worked with the delivery partners to create branding materials that highlighted what they contribute."
   }
  ],
  "figure": {
   "type": "gallery",
   "heading": "The campaign",
   "caption": "Two grids of posts, and an animated post. Press play to see it move.",
   "items": [
    {
     "src": "assets/work/pankh/pankh-instagram-grid-1.webp",
     "w": 845,
     "h": 844,
     "alt": "A three by three grid of magenta and purple Instagram posts with illustrated delivery riders and Hinglish headlines about the lockdown, such as Covid Ruined Her Birthday and Send medicines to your loved ones.",
     "caption": "Lockdown situations, one post each.",
     "pains": [
      1,
      2
     ]
    },
    {
     "src": "assets/work/pankh/pankh-instagram-grid-2.webp",
     "w": 845,
     "h": 844,
     "alt": "A second three by three grid of magenta Instagram posts with headlines about groceries, price and fast delivery, in English and Hinglish.",
     "caption": "Prices, speed and a friendly tone.",
     "pains": [
      2
     ]
    },
    {
     "src": "assets/work/pankh/pankh-animated-radius-free-delivery-poster.webp",
     "anim": "assets/work/pankh/pankh-animated-radius-free-delivery.webp",
     "w": 960,
     "h": 540,
     "alt": "An Instagram post for Pankh on an orange and magenta gradient: a scooter rider and a map of Delhi with Ghaziabad, Noida, Gurugram and Faridabad, under the words Radius Free Experiential Delivery.",
     "caption": "Radius free: the map fills in.",
     "pains": [
      3
     ]
    }
   ]
  },
  "palette": [
   {
    "hex": "#B8009A",
    "name": "Magenta",
    "job": "A world nobody else in the feed is in.",
    "pain": 2
   },
   {
    "hex": "#E8C51F",
    "name": "Yellow",
    "job": "Optimism and speed.",
    "pain": 2
   },
   {
    "hex": "#E5904D",
    "name": "Orange",
    "job": "Warmth, and the glow of the gradient.",
    "pain": 1
   },
   {
    "hex": "#DC6069",
    "name": "Coral",
    "job": "Human warmth against the magenta.",
    "pain": 4
   }
  ],
  "checks": [
   "Branding materials were made with the delivery partners, so they could say what they contribute."
  ],
  "status": "Internship, August to November 2020.",
  "ending": {
   "text": "This shows I start from the customer's question and the partner's dignity, and let the design follow.",
   "link": [
    "See HelloHR",
    "projects/helloHR.html"
   ]
  },
  "verify": [
   "The household and delivery-partner scenes are illustrative. Tell me what the real brief and constraints were.",
   "'Lockdown-era campaign' is my reading of the posts (Covid and lockdown headlines) and the August to November 2020 dates on your old resume. Confirm.",
   "'I worked with the delivery partners' is from your old resume. Confirm what that looked like.",
   "Colour names and jobs are mine; hex values are sampled from the artwork."
  ]
 }
};
