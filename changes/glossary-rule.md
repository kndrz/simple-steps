section: Added

- **Rule `glossary` in `lessons:check`**: a word the language's style guide replaced fails the lesson and
  names the word to write instead (`meta.avoidWords`: „atverk*“ → „atidarykite“, „bakstel*“ →
  „paspauskite“, „ženkliuk*“; "tap" → "press", "toggle" → "switch"). Words in bold labels are left alone.
  The Lithuanian and English lessons now pass it (lessons 03, 05, 22, 35, 40, 52, 53, 56, 57, 58).
  Forks: `locales/en.json` carries English's list; put your own language's replaced words in
  `meta.avoidWords`, or leave it empty.
