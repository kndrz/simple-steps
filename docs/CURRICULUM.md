# The curriculum: levels, topics, skills and devices

How the lessons hang together, on one page. Writing a lesson: [LESSONS.md](LESSONS.md). Translating
the words: [TRANSLATING.md](TRANSLATING.md). Why it is built this way: [decision 004](decisions/DECISIONS.md).

Every id below is the same in every language; every word a learner reads lives in a content file
(`content/<lang>/`) or in `locales/<lang>.json`, so a fork changes words, never code.

```mermaid
flowchart TB
  subgraph WH["Where do I start?"]
    direction LR
    Q["5 to 7 yes/no questions<br/>from levels.yaml, one per page"] -->|No, or not sure| BEFORE["the level before"]
    Q -->|Yes to the last| LAST["the last level"]
  end
  subgraph PLACE["Where a lesson sits"]
    direction TB
    subgraph LV["Levels: how far along · levels.yaml · level:"]
      direction LR
      L1["Start<br/>complete beginner"] --> L2["Everyday basics<br/>your phone or computer is familiar"] --> L3["Confident steps<br/>confident online, new to AI"] --> L4["Advanced<br/>AI as an everyday helper"]
    end
    subgraph AI["The AI ladder · ai-stage: · lessons that use AI"]
      direction LR
      A1[Understand] --> A2[Ask] --> A3[Check] --> A4[Create] --> A5["Delegate<br/>agents"]
    end
    subgraph TP["Topics: what about · groups.yaml · group:"]
      direction LR
      T1[The internet] ~~~ T2[Your device] ~~~ T3[Stay in touch] ~~~ T4[Get to know AI]
      T5[Everyday life] ~~~ T6[Use AI for work] ~~~ T7["Services and<br/>paperwork"] ~~~ T8["Stay safe<br/>in every level"]
    end
    LV ~~~ AI ~~~ TP
  end
  WH -->|suggests a level| PLACE
  PLACE --> LESSON["One lesson<br/>one level, one topic<br/>teaches: and uses: skills<br/>platforms: the devices it is for"]
  subgraph SK["Skills map · content/skills.yaml"]
    direction LR
    TEACH["teaches: and uses:"] --> FIRST["Good to know first<br/>the lesson that teaches<br/>a skill this one uses"]
    TEACH --> ORDER["Suggested order<br/>inside a level"] --> WALK["Walking order<br/>home, lists, Next lesson"]
    FIRST ~~~ NOLOCK(["Nothing is ever locked"])
  end
  subgraph DV["Devices · platforms: on the lesson, only: on a step"]
    direction LR
    PICK["Which device do you have?<br/>Android, iPhone, Windows,<br/>Mac, Chromebook"] --> ADDR["/lessons/&lt;id&gt;/iphone/<br/>the device is in the address,<br/>nothing is stored"]
    ANY["No platforms: line<br/>any device, a web page"]
  end
  subgraph FLOW["Inside a lesson"]
    direction LR
    SHORT["Short version<br/>+ Explain it simply"] --> STEPS["Steps, one per screen<br/>the spot marked"] --> PRACTICE["Practice, where a lesson has it<br/>try it, do it for real,<br/>check yourself"] --> END["End, print sheet,<br/>progress card"]
  end
  subgraph PIC["Pictures: real first"]
    direction LR
    P1["Real screenshots<br/>per language, by script"] ~~~ P2["Drawings of a screen<br/>where no script can go"] ~~~ P3["Explain it simply<br/>wordless drawings"] ~~~ P4["Real photos or screenshots<br/>for every step"]
  end
  LESSON --> SK
  SK ~~~ DV
  LESSON --> DV
  DV ~~~ FLOW
  LESSON --> FLOW
  FLOW --> PIC
  classDef planned stroke-dasharray: 6 4
  class P4 planned
```

The dashed box is planned, not built yet: real photos or screenshots for every step. Practice is
built: Check yourself in every lesson, Try it in the lessons that have it (a `practice.yaml` next to
the lesson).

## Levels and topics: two separate fields

Every lesson has one **level** (how far along a learner is) and one **topic** (what it is about).
They are two fields, not one long ladder: a lesson about email can be for a first-timer or for
someone who already writes to clients.

| Level (`level:`) | The everyday word for it | DigComp 3.0 |
|---|---|---|
| `start` | complete beginner | Basic |
| `everyday` | your phone or computer is familiar | Intermediate |
| `confident` | confident online, new to AI | Advanced |
| `advanced` | AI as an everyday helper | Highly advanced |

The four levels follow the four proficiency levels of the EU's digital competence framework,
DigComp 3.0. That is an orientation for readers and forks, not a certificate: the site does not
test or grade anyone.

Each level in `content/<lang>/levels.yaml` has a title, a one-line summary, a "you can already …"
line, its everyday word and the questions of "Where do I start?". The **topics** are the tracks in
`content/<lang>/groups.yaml` (the field keeps its old name, `group:`): The internet, Your device,
Stay in touch, Get to know AI, Everyday life, Use AI for work, Services and paperwork, Stay safe. A
topic with no lessons is not shown. Safety is not a last chapter: every level has its own lesson in
Stay safe, and `lessons:check` gives a hint when one is missing.

**Your device** and **Stay in touch** go on at the level Everyday with two things people ask for by
name: an app from the phone's own store (lesson 34, skill `install-app`) and a video call in the
messaging app the learner already has (lesson 35, skill `video-call`). Each lesson
first shows what the learner will see (three lines of a search, the four signs of a call), then they
do it on their own phone. Apps name their keys differently, so lesson 35
teaches the sign, not the word.

**Services and paperwork** starts with what stands before every bank and public service: logging in
and confirming with an app on the phone (lesson 29, skill `confirm-on-phone`). Which app that is, and
what its codes are called, is a fact of one country: the lesson keeps it in its `country:` places and
the English template says it in general words ([LESSONS.md](LESSONS.md#country-facts)).

Booking a doctor's visit (lesson 32, skill `book-doctor`) is the first task that needs that login.
Searching for a free time is open to everyone, so the learner does it for real; booking asks to sign
in, and the lesson names the login lesson in words. The website that books visits, the sign-in
and the word for a referral are facts of one country: the English template opens a search engine
and speaks of "your clinic's page for booking a visit".

<img src="screenshots/levels-phone-light.png" alt="The page Lessons by level on a phone: one sentence that nothing is locked, a link Where do I start?, then a card per level with its name, its everyday word, who it is for and the number of lessons." width="260">

## First steps on the device

Every later lesson assumes a few things the hands already know: type into a box, take a photo,
copy a text and paste it somewhere else. The AI lessons need all three (a question typed, a photo
of a letter, an answer copied out). So the **Start** level teaches them in the topic **Your
device**, before any lesson uses them, each with a practice screen first (decision 008,
`practiceFirst`): try within ten seconds on a copy of a messages app, then do it for real.

| Lesson | Teaches | Its practice (`screen: messages`) | Then for real |
|---|---|---|---|
| 23 Type and fix a message | `type-text` | press the box, type, fix a swapped letter, send | real boxes on the page (`field:`): fix one word in a pasted sentence, then write a reply |
| 24 Take a photo of a sheet and send it | `take-photo` | the camera key, the round button, keep it, send | the camera app, zoom in with two fingers, send from a chat |
| 25 Copy and paste | `copy-paste` | hold a message, Copy, hold the box, Paste | a message into a note, then only a part of it |
| 31 Take a screenshot | `screenshot` | no practice screen: the page itself is the screen to copy | the learner's own phone or computer, then the copy shown on the page (`proof: true`) |
| 27 Make the words on your phone bigger | `text-size` | on `screen: settings`: the line about the screen, the text size, which way the slider goes | Settings on the learner's own phone: search (Android) or two lines (iPhone), then the slider |

- **Where "Start here" begins.** The start flow asks three questions and suggests three lessons
  ([decision 014](decisions/DECISIONS.md#014-a-start-flow-three-questions-then-three-lessons)): on the
  first two levels "How this website works" first, then the lesson of the chosen task and its group.
- **The order:** typing first, everything else needs it; the photo next, it needs only a press;
  copy and paste last, it needs a press and hold and a drag, the gestures beginners find hardest.
  An eye-tracking study saw people unable to tell a short press from a long one
  ([arXiv 2101.00792](https://arxiv.org/pdf/2101.00792)); 100 people aged 61 to 92 differed most on
  long press and drag ([Springer](https://link.springer.com/chapter/10.1007/978-3-319-48746-5_43)).
  So the practice answers a short tap on a part to hold with "keep your finger on it a little
  longer" (`hold: true`).
- **No lesson of its own for scrolling and zooming.** Courses teach the gestures together and while
  doing something else (Good Things Foundation, [Using a touchscreen](https://goodthingsfoundation.org/dam/jcr:bb774270-9b6d-47e6-9a20-b4d728fd3f97/Learning%20guide%20Using%20a%20touchscreen.pdf);
  GCFGlobal, [Using iOS](https://edu.gcfglobal.org/en/iphonebasics/using-ios/1)). Zooming comes
  in the photo lesson, where it has a reason: is the photo sharp?
- **Choosing a photo** is one step of lesson 24 (the photo sign by the box opens the newest photos
  first, as Android's [photo picker](https://developer.android.com/training/data-storage/shared/photo-picker)
  does). The words on the buttons are read from the systems' own translations (iOS 26 through
  applelocalization.com, Android's `frameworks/base` strings), not from help pages.
- **A quick win of its own.** Lesson 27 (bigger words on the phone) is no step towards another
  lesson: it is there because small letters stop people before anything else does, and three minutes
  fix it. Phone makers name Android's menus differently, so its Android step teaches the search in
  Settings; the iPhone step names the two lines.
- **Room on the phone.** Lesson 33 (skill `free-space`, level Everyday) is a quick win as well: a
  full phone takes no new photo, update or app. It shows what takes the space, then removes the big
  things, long videos first and unused apps second. Deleted videos stay in the trash for 30 days
  and still take space there, so emptying the trash is a step of its own, for those who need the
  room now. It sends nobody to paid cloud storage or to "cleaner" apps.
- **Linked from the AI lessons:** lessons 5, 7, 9, 10 and 12 use `type-text` or `copy-paste`,
  lessons 6 and 8 `take-photo`; their first page says "Good to know first" with a link to the basic
  ([the skills map](#the-skills-map)). Nothing is locked.

## The AI ladder

Skills with AI grow in the same order whatever the lesson is about: **understand** what it is and
where it goes wrong, **ask**, **check** an answer, **create** something with it, **delegate** a task
and keep the last word. A lesson that uses AI says its stage (`ai-stage:`); the levels page shows
the ladder with its lessons.

## The skills map

A lesson lists the skills it **teaches** (`teaches:`, what a learner can do afterwards) and the ones
it **uses** (`uses:`, what it builds on). Skill ids are in `content/skills.yaml`, their names per
language in `content/<lang>/skills.yaml`. A new lesson brings its new skill itself, with the name in
its own front matter (`skills: {set-alarm: Set an alarm on the phone}`), so it edits no shared
file. From these lists the site works out, at build time:

- **Who teaches a skill:** the lesson that teaches it first, on the lowest level, then by `order`.
- **Good to know first:** on a lesson's first page, a plain link to the lesson that teaches each
  skill it uses, with the skill as the reason. A suggestion, never a lock.
- **Suggested order:** inside a level, a lesson comes after the lessons of the same level that teach
  what it uses; otherwise `order` decides.
- **Walking order:** the levels from first to last, each in its suggested order. Home, the lessons
  list, a level's page, "Next lesson" and "next for you" all follow it, so the site never points two
  ways at once.

The build and `lessons:check` refuse skills that wait for each other in a circle, and give a hint for
a skill nobody teaches or one first taught on a higher level than the lesson that uses it.

## Devices

A lesson works on any device unless it says otherwise. `platforms: [windows, mac, chromebook]`
names the devices it is for ("For: Windows, Mac, or Chromebook" on its first page). When a step
differs by device, it is written once per device, each a step of its own with its own picture and
`only: [iphone]`. Such a lesson asks "Which device do you have?" once and then shows only that
device's steps, counted from 1.

The device is part of the address (`/lessons/<id>/iphone/4/`) and is never stored: progress keeps
the step numbers as before, so nothing new is saved on the device or on a server. A lesson for one
device only is still possible, and a lesson with `platforms:` but no `only:` keeps one list of steps
for everyone. Details: [One lesson, several devices](LESSONS.md#one-lesson-several-devices).

<img src="screenshots/device-picker-phone-light.png" alt="A test lesson's first page on a phone: its topic and level, then the question Which device do you have? with one big link per device, the minutes and steps, the line For: Android or iPhone, then the short version." width="260">

## "Where do I start?"

`/where/` asks the questions of `levels.yaml`, level by level, one yes/no question per page (5 to 7
in all). "No, or not sure" leads to the level before the question's level; "Yes" leads to the next
question, and after the last one to the last level. Only levels with lessons take part: the
questions of a level without lessons decide for the next level that has some, and a site with
lessons on fewer than two levels has no "Where do I start?" (no pages, no links). Each answer says
where it leads. The pages are plain links: nothing is typed, saved or sent, and anyone can skip
straight to the levels.

<img src="screenshots/where-phone-light.png" alt="Where do I start? on a phone: Question 1 of 6, a yes/no question about opening a website, and two equal answers, each saying where it leads, then a link to skip the questions." width="260">

## Inside a lesson

1. **Short version** (3 to 5 lines) and **Explain it simply** (one everyday comparison with a
   wordless drawing).
2. **Steps**, one per screen, each picture showing the real address and the spot to press.
3. **Practice** (a `practice.yaml`, [LESSONS.md](LESSONS.md#try-it-and-check-yourself)): in the
   lessons that have it, **Try it** on a look-alike screen inside a `do` step, then do it for real
   on your own phone or computer; in every lesson, **Check yourself**, two or three questions on
   what it taught, a reason on every answer. No account, no score kept.
4. **The end**, with the next lesson, a print sheet of the steps and the progress card.

Pictures come real first: screenshots made by script in each language where a visitor needs no
account, drawings of an app's screen where no script can go (a login, a code sent to a phone), and
wordless drawings for "Explain it simply" ([CAPTURE.md](CAPTURE.md)). **Planned:** a real photo or
screenshot for every step (a power button, hands on a phone).

## Files a fork translates

| File | What it holds | Translate |
|---|---|---|
| `content/<lang>/levels.yaml` | the levels, the AI ladder, the questions of "Where do I start?" | the words; keep every id |
| `content/<lang>/groups.yaml` | the topics | `title`, `summary`; keep `id`, `icon` |
| `content/skills.yaml` | the skill ids every language shares | nothing |
| `content/<lang>/skills.yaml` | the name of each skill | the names |
| `content/<lang>/lessons/<id>/index.md` | one lesson | its text; keep `level`, `ai-stage`, `group`, `teaches`, `uses`, `platforms`, `only` |
| `locales/<lang>.json` | the words on keys and menus, device names (`platforms.*`) | the values |

The checks then run on every build: the schema, the curriculum rules (`lessons:check`), and
`reviewed:` dates for facts that go stale. Out come the level pages, the device pages and "Where do
I start?" for every language.

## Rules every part keeps

No tracking, no cookies, no new stored data. No requests to other servers. Works without
JavaScript. WCAG 2.2 AA. Code under MIT, lessons under CC BY 4.0. A fork in a new language in
minutes. Capture scripts never sign up or log in on another company's site, and stop at a check
for robots. Details: [PRINCIPLES.md](PRINCIPLES.md), [CAPTURE.md](CAPTURE.md).
