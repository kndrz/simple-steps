section: Fixed

**Check yourself says "Right." once.** The page already shows "Right." or "Not this one." in front of each answer's why; 1,796 whys started with the verdict again („Teisingai. Teisingai.“). They now start with the reason, and `lessons:check` stops a why that repeats the verdict. Its words come from `meta.rightWords` and `meta.wrongWords` in `locales/<lang>.json`: a fork's language lists its own words (left empty, the rule stays silent).
