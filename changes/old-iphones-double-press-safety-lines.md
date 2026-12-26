section: Fixed

**Old iPhones get their scripts back, a double press on Continue skips no step, and six lessons name a risk they left out.**
- **iPhones and iPads before iOS 16.4**: a lookbehind in one regular expression made Safari drop the whole script of
  every step (no practice, no saved ticks, no "Stuck?" sheet). The expression is written without it, and `check-dist`
  now fails on a lookbehind in any script the browser gets.
- **A second quick press on Continue** landed on the next step's keys, which stand in the same place: that step was
  skipped unread and ticked as done. A step that has just opened now takes no press on Back / Continue for half a
  second (`nav-arm` in `player.css`; the keyboard and screen readers are not held). Forks get it with the styles.
- **Lessons**: the bank login (29) says to open the bank yourself, never through a link or an ad, because a fake page
  shows the same control code; scams (4) and fake ads (30) say to end the call when the caller asks you to install an app;
  two-step sign-in (80) has the backup codes in the step itself; free space (33) says to keep the bank's app and the
  app you confirm sign-ins with; photo backup (36) says what a full account and someone else's account do, and to
  write the account's address and password down.
