section: Changed

**The lesson check finds more steps whose screen may hold a secret.** `meta.secretWords` in `locales/lt.json` and
`locales/en.json` now also names a bank card and its details, a code from the bank or an email, a PIN, a bank's app
and remote-access apps (AnyDesk, TeamViewer), so a step that names one says `sensitive: true` or `false` (it named
only a card's number before, so a scam lesson's "card" slipped through). In any word list a stem may stand inside a
phrase (`kod* iš banko`), and in `secretWords` an entry in capitals counts only in capitals (`PIN*`, not "pinch").
Lessons 4 and 44 say `sensitive: false` on the steps it now finds: their screens show the bank's phone number and a
QR code's link, no secret.
