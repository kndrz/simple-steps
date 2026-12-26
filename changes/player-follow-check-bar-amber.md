section: Fixed

**The test's keys bar runs across the questions on a laptop; the amber key never shows as a strip** (PR 292 follow-up): at 1366 × 768 Back / Finish kept the reading width, so a question beside its picture ran on beside the bar with its first words cut by the bar's end; the bar now spans the page (the keys keep their width) and a cut question waits whole under it. On a phone, an amber key that would show less than 48px over "More below" gets the step's head and words closer, or waits wholly under the line (lesson 26 step 3 at 320 × 568 showed a 30px strip of it) (`src/styles/practice.css`, `src/scripts/fit.ts`).

**"Do this on your phone" on a phone's quick-settings step** (lessons 47, 50 and 93): a phone-only step to do that leaves no app (`away: none`) said nothing about the phone when read on a computer; it now opens with the line, as any step done on a phone (`src/components/Player.astro`).

**"More below" for a phone's answer cards and a tight come-back card**: a read step's compare cards waiting under Back / Next now turn the phone's "More below" on (lesson 1 step 2 at 360 × 740), with the same first-line guard; where the come-back card would leave a step's first line under the keys, the card first goes tight as on a 320px phone, then "More below" says the step goes on (`src/scripts/more-below.ts`, `src/scripts/fit.ts`).

**Nothing goes to the clipboard on a step whose screen holds something private** (`sensitive:`): the footer's email Copy key stays hidden and "Send this step" offers no copy-the-link fallback, as filling the clipboard is how a fake check robs people. The "Stuck?" safety note no longer names passwords and codes only: it speaks of anything private (lt and en) (`src/scripts/help.ts`, `src/scripts/email-copy.ts`).
