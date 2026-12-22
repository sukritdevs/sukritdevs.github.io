/* Part 1 conversations between Sukrit (s) and Vanshika (v).
   Lines without brackets are drafts written from the authors' notes; reword freely.
   A line whose text starts with [ is drawn as a dashed placeholder.
   Format: S.say(chapter, step number counted from 0, [[who, text], [who, text], ...]); */

// Chapter 1: Paradox?
S.say('c01', 4, [
  ['v', 'Wait. A minute ago the number was <b>r</b>. Why is it <b>b</b> now? And why does one axis go 0, 5, 10 and the other 0, 3, 6, 9?'],
  ['s', '<b>r</b> is a correlation: a pure number from \u22121 to +1 for how closely two things move together, and it comes out the same whichever one you put first. <b>b</b> is a regression slope, in the units of the scale: how many points of next-evening distress go with one extra point of reaching out. This question has a direction (one evening, then the next), so the slope fits it better.'],
  ['s', 'The ticks: both questions use the same 0 to 10 slider. No one\u2019s reaching out went above about 8, so I cut that axis at 9 and put a tick every 3. Distress uses the full 0 to 10, with a tick every 5.']
]);

// Chapter 2: One person, sixty evenings
S.say('c02', 1, [
  ['v', 'A <b>panel study</b> measures the same people at a few fixed points, called <i>waves</i>, often months or years apart: a survey every six months, say. Many people, but only a handful of snapshots of each.']
]);
S.say('c02', 2, [
  ['v', 'Each of these stories is a possible <b>trajectory</b>: one way the evenings could have unfolded (statisticians also call it a <i>realisation</i> of a process). Three observations are consistent with all of them, so the data cannot tell them apart.']
]);
S.say('c02', 5, [
  ['v', 'Checking the words: the <b>mean</b> is the average of all the evenings. The <b>spread</b> is how far evenings tend to sit from that average, usually measured as the <b>standard deviation</b> (square it and you get the variance). Shuffling changes only the order, not the values, so neither moves.'],
  ['v', 'And \u201clag-1 autocorrelation\u201d came out of nowhere for me, so, broken down: <i>auto</i> means self, so it is the series correlated with itself. <i>Lag-1</i> means shifted by one evening: each evening paired with the one before. High means similar evenings follow each other; near 0 means the order tells you nothing.']
]);
S.say('c02', 7, [
  ['v', 'Hang on. The slider only went from 0 to 10. Where did the negative numbers come from?'],
  ['s', 'These are not the raw scores. I subtracted the person\u2019s usual level (their average) from every evening. So 0 is a usual evening for them, +2 is two points more distressed than usual, and \u22122 is two points less. The scale is the same; only where zero sits has moved.']
]);
S.say('c02', 8, [
  ['v', 'Small <b>\u03c6</b> (phi) is one number: how much of a feeling carries over to the next evening. Capital <b>\u03a6</b> (Phi), which comes up in Part 2, is a table of those numbers when there are several variables: every carry-over and every effect of one variable on the next evening\u2019s other variable. Small \u03c6, one number; capital \u03a6, the whole table.']
]);

// Chapter 3: How long distress lingers
S.say('c03', 1, [
  ['v', 'Reminder to myself: <b>\u03c6</b> is the carry-over, the share of yesterday\u2019s distance from usual that is still there today. At \u03c6 = 0, none of it survives.']
]);
S.say('c03', 2, [
  ['v', 'Oh, you can see it: the same pushes, but the line is smoother now. Good and bad evenings run into each other instead of jumping around.']
]);
S.say('c03', 5, [
  ['v', 'This ties to something I had read. Kuppens, Allen and Sheeber (2010) found that students whose feelings carried over more from moment to moment tended to have lower self-esteem, and that adolescents diagnosed with depression showed more of this inertia than those without. So how long a feeling lingers may matter too, alongside how strong it is.']
]);

// Chapter 4: Two questions in one dataset
S.say('c04', 4, [
  ['v', '\u201cHolding yesterday\u2019s distress fixed\u201d means comparing evenings that started from the same distress, so the only thing that differs is how much someone reached out. Without it, the slope is closer to zero. People tend to reach out more on evenings when they are already more distressed, and that distress partly carries over into the next day, which hides some of the dip.']
]);
S.say('c04', 5, [
  ['v', 'So, to remind myself: <b>between</b> compares different people\u2019s usual levels; <b>within</b> compares one person with themselves on different days. The pooled line mixes the two, so it lands somewhere in between them, and here the steep between part pulls it above zero.']
]);

// Chapter 5: When the average misleads
S.say('c05', 1, [
  ['v', 'Is this bootstrapping?'],
  ['s', 'Close, but no. Bootstrapping reuses the one dataset you have: it resamples it, with replacement, to see how much an estimate would wobble. Here the computer invents brand-new datasets from a model where I set the true carry-over to .40 (a Monte Carlo simulation), so we can check whether the method lands on the truth.']
]);
S.say('c05', 4, [
  ['v', 'So this is where DSEM comes in. Centring on a noisy observed average is what causes Nickell\u2019s bias, and DSEM skips that step by estimating each person\u2019s usual level along with everything else.']
]);
