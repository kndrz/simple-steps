section: Fixed

**A fork's gate stays green after a pull from upstream, and from its first push.** The drafts `npm run new-locale` made
went stale whenever upstream changed an English lesson, and `lessons:check` then reported an error on the published
English lesson. A draft's differences are now its own warnings, and `npm run new-locale -- es --update` copies the
lessons and pages that are new upstream and makes every untouched draft again from its source (a lesson someone has
started stays as it is); it lists the keys `locales/es.json` lacks (docs/FORKING.md › Staying up to date). Seven
browser tests held only on this site's own content and failed on a new country site: they now hold on any site, and
the picture test opens the step in every language of the site. That showed a real fault here too: the picture of
English lesson 6 step 2 stood under Back / Next on a phone; its title is one line now ("Show AI your sheet"). The
"not translated yet" note now stands under the way into a lesson, so the key stays on a phone's first screen.
