section: Security

**The checks read links, tags and drawings the way the page and the browser do.** Patterns of our own missed shapes that
still became a link, a tag or a script.
- **Links in lessons and pages** are found with the reader that builds the page (`marked`). An outside link is a whole
  `https:` address, and neither its words nor an "Open …" key's `label:` name another site than it opens. The gate's log lists
  every outside site and the lessons that lead to it, the rare ones first.
- **The built pages**: `check-dist` reads attributes and addresses as a browser does (`&#47;`, `/\host`, `<a/href=…>`).
- **Drawings** (`.svg`) hold shapes, words and colours only. Opened by its own address a drawing is a page without the
  site's Content-Security-Policy. A kind of file the site does not know stops the build's check too.
- A forgotten `test.only` fails the gate instead of skipping every other test.
- `lessons:check` takes half the time (a language's words are read once) and `i18n:status` a quarter (git is not started for
  every lesson).

A fork whose lessons or drawings fail now gets the file and the reason: name the site a link opens, export the drawing as
plain SVG, or add the missing translation of a `warning:` (a step's warning that one language has and the other has not is
an error now).
