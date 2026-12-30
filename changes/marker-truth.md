section: Changed

**The amber key tells the truth on a step to do.** On a step with a practice or a box to write in,
**Next** waits as a plain key until the practice is finished or the box pressed, then turns amber (it
still goes on when pressed). Copy, then Open, then Next follow the practice. One function decides
the amber key (`src/lib/marker.ts`).

On a laptop **Back and Next stand in one place** on every kind of step (with a picture, a practice,
no picture, Check yourself), and "Step 3 of 8" always stands under the lesson's name.

One shape for lists of answers: Check yourself's answers are no wider than the reading column, and
the device question stands two by two on a laptop.

"Stuck?" on a Windows, Mac or Chromebook step gives only that computer's screenshot keys, and over
the step's own help it is titled "Stuck?" alone. Forks: new keys `help.shotOn` and `help.addOn` ›
`windows`, `mac`, `chromebook` in `locales/<lang>.json`.
