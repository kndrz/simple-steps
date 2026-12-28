/**
 * "Try it" and "Check yourself": content/<lang>/lessons/<id>/practice.yaml (docs/LESSONS.md).
 *
 *   try:    a look-alike screen of our own (a browser, a search page, an app store, a phone's home
 *           screen, its settings, a messages app, a ticket site with an AI chat beside it) on one step of the lesson, with a few tasks the learner does on
 *           it: press a part of the screen (tap), type into our own field under it (type), or pick
 *           one of a few answers (choose). Every word on the screen and in the feedback is here,
 *           so a translator translates this file and nothing else.
 *   check:  2 or 3 questions with a picture on a page after the lesson. Answers unfold their
 *           feedback; nothing is counted or stored.
 *   own:    one task to do on your own after the lesson, with another example (the end page).
 *
 * Ids (screens, parts, states, items) are the same in every language; words are translated.
 */
import { z } from 'astro/zod';
import { BROWSER_WAYS, type BrowserWay } from './open-link.ts';
import { platformList } from './schema.ts';

const slug = z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, numbers and "-" only');
const text = z.string().min(1);
const words = z.array(text);
/** A file under public/, as in a lesson (src/lib/schema.ts). */
const publicPath = z.string().regex(/^(?!\/)(?!https?:)[\w./-]+$/, 'a path inside public/, no leading "/" and no web address');

/** Icons a look-alike screen may draw beside an app or a setting (Lucide names; src/components/practice/PracticeIcon.astro). */
export const PRACTICE_ICONS = [
  'a-large-small',
  'battery',
  'bell',
  'bluetooth',
  'book-open',
  'bus',
  'calculator',
  'calendar',
  'camera',
  'clock',
  'cloud-sun',
  'coffee',
  'cooking-pot',
  'database',
  'eye',
  'film',
  'file-text',
  'flower-2',
  'globe',
  'headphones',
  'heart',
  'image',
  'landmark',
  'languages',
  'lock',
  'log-out',
  'mail',
  'map',
  'message-circle',
  'moon',
  'newspaper',
  'palette',
  'paw-print',
  'phone',
  'sailboat',
  'search',
  'settings',
  'shield',
  'shopping-cart',
  'signal',
  'sparkles',
  'store',
  'sun',
  'user',
  'video',
  'volume-2',
  'wifi',
] as const;
const icon = z.enum(PRACTICE_ICONS);

/** The look-alike screens, their parts a task can name and the states a task can show. */
export const SCREENS = ['browser', 'search', 'app-store', 'phone-home', 'settings', 'messages', 'ask-ai', 'tabs'] as const;
export type Screen = (typeof SCREENS)[number];

/**
 * Fixed parts of each screen (a task's `target:`), and the ones that take typing (`do: type`).
 * Items written in `words:` (links, results, apps, settings rows) are parts too, by their ids.
 */
export const SCREEN_PARTS: Record<Screen, { parts: readonly string[]; fields: readonly string[] }> = {
  browser: { parts: ['back', 'address', 'reload', 'menu'], fields: ['address'] },
  search: { parts: ['back', 'address', 'search-box', 'search-button'], fields: ['address', 'search-box'] },
  'app-store': { parts: ['search-box', 'install', 'open'], fields: ['search-box'] },
  'phone-home': { parts: [], fields: [] },
  settings: { parts: ['back'], fields: [] },
  messages: { parts: ['box', 'send', 'copy', 'paste'], fields: ['box'] },
  'ask-ai': { parts: ['shot', 'send', 'site'], fields: [] },
  tabs: { parts: ['tabs', 'menu', 'all-tabs'], fields: [] },
};

/** States with fixed names (the others are page ids written in `words:`). */
export const SCREEN_STATES: Record<Screen, readonly string[]> = {
  browser: [],
  search: ['home', 'results', 'page'],
  'app-store': ['home', 'results', 'details', 'installing', 'installed', 'opened'],
  'phone-home': ['home', 'opened'],
  settings: [],
  // messages: the states its words make possible (screenStates): menu needs `copy:`, paste and
  // pasted need `paste:`.
  messages: ['chat', 'menu', 'paste', 'pasted', 'sent'],
  // ask-ai: each page; one with a question has two more, <id>-ask and <id>-answer (screenStates).
  'ask-ai': [],
  // tabs: each tab's page by its id, then grid (the open tabs side by side) and, in the menu form, menu.
  tabs: ['grid', 'menu'],
};

const page = z.object({ title: text.optional(), lines: words.default([]) });

// Items (links, results, apps, rows, answers) are .strict(): in a one-line YAML item a comma ends
// the value, so `{ text: Yes, the card, right: true }` would quietly keep only "Yes". The extra
// key it leaves ("the card") is refused instead.

/** browser: a window with Back, the address bar, Reload and a menu; a page per state. */
const browserWords = z.object({
  pages: z
    .array(
      z.object({
        id: slug,
        /** What the address bar shows on this page ('' = an empty bar, a new tab). */
        address: z.string().default(''),
        title: text.optional(),
        lines: words.default([]),
        /** Links on the page, each a part a task can name. */
        links: z.array(z.object({ id: slug, text }).strict()).default([]),
      }),
    )
    .min(1),
});

/** search: a search page (home), its results (one may be an ad), and the page a result opens. */
const searchWords = z.object({
  /** The made-up address of the search page, e.g. search.example. */
  address: text,
  /** Grey words in the empty search box. */
  placeholder: text,
  /** The key beside the box. */
  button: text,
  results: z
    .array(
      z
        .object({
          id: slug,
          title: text,
          /** The web address shown with a result. Use made-up ones (….example). */
          address: text,
          line: text.optional(),
          /** An ad: the label it carries on the real page, e.g. "Sponsored". */
          ad: text.optional(),
          /** What opens when the result is pressed (state `page`). */
          page: page.optional(),
        })
        .strict(),
    )
    .min(2),
});

/**
 * app-store: a store's search, a list of apps with an install key, the bar while it installs, then
 * Open. With `details: true` the list has no install keys, as in a web store: pressing an app opens
 * its own page (state `details`: its name, maker and line, and the install key, part `install`).
 */
const appStoreWords = z.object({
  /** The apps open their own page when pressed (state `details`) instead of carrying an install key. */
  details: z.literal(true).optional(),
  /** The store's name at the top: a plain word ("App store"), never a company's name or logo. */
  store: text,
  placeholder: text,
  /** The install key ("Install", "Get"). */
  install: text,
  /** The key once it is installed. */
  open: text,
  /** Words beside the bar while it installs. */
  installing: text,
  apps: z
    .array(
      z
        .object({
          id: slug,
          name: text,
          maker: text,
          line: text.optional(),
          icon,
          /** An ad among the results: the label it carries. */
          ad: text.optional(),
        })
        .strict(),
    )
    .min(1),
});

/** phone-home: a phone's home screen with apps; `opened` shows the app pressed last. */
const phoneHomeWords = z.object({
  /** The clock in the top corner, e.g. "9:41". */
  time: z.string().default(''),
  apps: z
    .array(z.object({ id: slug, name: text, icon }).strict())
    .min(2)
    .max(16),
});

/**
 * tabs: a browser with two or three tabs, each a page of its own, and the way between them in one
 * of four forms (`form:`): `strip`, the tabs in a row along the top of a computer's window (a tab
 * is pressed there); `square-top` and `square-bottom`, a phone's square key at the top (Android's
 * Chrome) or in the row of buttons at the bottom (Chrome, Firefox and Edge on an iPhone; the address stays at the top) that shows the open
 * tabs side by side (state `grid`); `menu`, Safari's ⋯ key at the bottom, its menu (state `menu`)
 * with the row `all-tabs` (its words: `allTabs`), then the grid. The first tab is this website: it
 * carries the site's own icon; the others carry a globe. No logos, no real page.
 */
const tabsWords = z
  .object({
    form: z.enum(['strip', 'square-top', 'square-bottom', 'menu']),
    /** The menu's row that shows every tab (form menu only), as the real menu says it. */
    allTabs: text.optional(),
    tabs: z
      .array(
        z
          .object({
            id: slug,
            /** The tab's name, as its page's title. */
            title: text,
            address: z.string().default(''),
            lines: words.default([]),
          })
          .strict(),
      )
      .min(2)
      .max(3),
  })
  .superRefine((w, ctx) => {
    if (w.form === 'menu' && !w.allTabs)
      ctx.addIssue({ code: 'custom', path: ['allTabs'], message: 'form: menu needs allTabs:, the row of its menu' });
    if (w.form !== 'menu' && w.allTabs)
      ctx.addIssue({ code: 'custom', path: ['allTabs'], message: 'allTabs: is the row of form menu only' });
    const ids = w.tabs.map((x) => x.id);
    for (const id of ids)
      if (['grid', 'menu', 'tabs', 'all-tabs'].includes(id))
        ctx.addIssue({ code: 'custom', path: ['tabs'], message: `${id}: a name of the screen itself, pick another id` });
  });

/**
 * settings: lists of rows, a page per state (a row that opens another list shows an arrow; the task
 * after it shows that page). A row may hold a value, a switch or a tick box, or be a key of its own.
 */
const settingsWords = z.object({
  pages: z
    .array(
      z.object({
        id: slug,
        title: text,
        rows: z
          .array(
            z
              .object({
                id: slug,
                name: text,
                icon: icon.optional(),
                /** What the row shows on its right ("Medium", "On"). */
                value: text.optional(),
                /** A switch: on (true) or off (false). Pressing the row as the right answer flips it. */
                switch: z.boolean().optional(),
                /** A tick box instead of a switch: ticked (true) or not. Pressing the row as the right answer ticks or unticks it. */
                tick: z.boolean().optional(),
                /** A key in the list ("Turn off"), drawn as a key: no arrow, nothing on its right. */
                key: z.literal(true).optional(),
              })
              .strict()
              .refine(
                (r) =>
                  (r.switch === undefined || r.tick === undefined) &&
                  !(r.key && (r.value !== undefined || r.switch !== undefined || r.tick !== undefined)),
                { message: 'a row has a switch or a tick box, not both; a key (key: true) holds no value, switch or tick box' },
              ),
          )
          .min(1),
      }),
    )
    .min(1),
});

/**
 * messages: a chat in a messages app, the basics every later lesson needs (docs/CURRICULUM.md):
 * the box at the foot and its send key (type, fix a mistake, send), a message held down and its
 * menu (copy) and the box held down (paste). States: `chat`; `menu` (the message held, its first
 * choice `copy`); `paste` (the bubble over the box) and `pasted` (the copied message in the box);
 * `sent` (what was typed or pasted, sent as the last message).
 */
const messagesWords = z
  .object({
    /** Who the chat is with, at the top: a made-up name. */
    title: text,
    /** Grey words in the empty box ("Message"). */
    placeholder: text,
    /** The messages, oldest first; each is a part a task can name (hold it to copy it). */
    messages: z
      .array(
        z
          .object({
            id: slug,
            text,
            /** Sent by the learner (on the right); left out: by the other person (on the left). */
            mine: z.boolean().optional(),
          })
          .strict(),
      )
      .min(1)
      .max(4),
    /** The first choice of the menu over a message held down ("Copy"): states `menu`. */
    copy: text.optional(),
    /** The bubble over the box held down ("Paste"): states `paste`, `pasted`. */
    paste: text.optional(),
    /**
     * The answer that comes back once the learner sends (state `sent`): an AI chat's reply, written
     * here in advance, as ask-ai's are; the step's text says so (nothing is sent, no AI runs).
     */
    reply: text.optional(),
    /**
     * Words already in the box, ready to send (an AI chat's first question): the learner only
     * presses send, and the sent message is these words.
     */
    draft: text.optional(),
    /** A line under the name, said on the screen: "Only an example. The answer was written in advance." */
    note: text.optional(),
  })
  .strict(); // a word it no longer has (`photo:`, the camera) is an error, not dropped in silence

/**
 * ask-ai: a made-up ticket site on a phone, and an AI chat beside it for the loop "take a
 * screenshot, give it to AI, ask what to press, press it" where a page asks (lesson 26 buys a ticket
 * without it). Each page of the site is a state: cards of films with their times as big keys, the
 * plan of a hall, or lines (an order) with a wide key under them (`button:`, Pay). A page with `ask:` has
 * two more states: `<id>-ask` (the chat, the screenshot and the ready question in its box, the key
 * `send`) and `<id>-answer` (the answer, the key `site` that goes back to the page). The key `shot`
 * under a page takes the screenshot. The answers are written here, in advance, and the chat says so
 * on the screen (`note:`): nothing is sent and no AI runs (docs/decisions/DECISIONS.md, 005).
 */
const askAiPage = z
  .object({
    id: slug,
    title: text,
    lines: words.default([]),
    /** Cards of films (concerts, buses): a drawn poster, a name, a line, and the times to press. */
    films: z
      .array(
        z
          .object({
            title: text,
            line: text.optional(),
            icon,
            times: z
              .array(z.object({ id: slug, text }).strict())
              .min(1)
              .max(3),
          })
          .strict(),
      )
      .max(3)
      .default([]),
    /** The plan of a hall: what stands in front ("Screen"), then the rows; a seat without an id is taken. */
    hall: z
      .object({
        front: text,
        rows: z
          .array(
            z
              .object({
                name: text,
                seats: z
                  .array(z.object({ id: slug.optional(), text }).strict())
                  .min(2)
                  .max(4),
              })
              .strict(),
          )
          .min(2)
          .max(4),
      })
      .strict()
      .optional(),
    /** A wide key under the page, to press: an order's "Pay". */
    button: z.object({ id: slug, text }).strict().optional(),
    /** The learner's question that goes with the screenshot of this page, and the answer to it. */
    ask: text.optional(),
    answer: text.optional(),
  })
  .strict()
  .refine((p) => Boolean(p.ask) === Boolean(p.answer), { message: 'ask: and answer: go together' });

const askAiWords = z
  .object({
    /** The site's name at the top of its pages: a made-up one. */
    site: text,
    /** The made-up address, e.g. cinema.example. */
    address: text,
    /** The key that takes the screenshot, and the one that goes back to the site (needed when a page has `ask:`). */
    shot: text.optional(),
    back: text.optional(),
    /** The chat's name, and the line that says its answers were written in advance (needed when a page has `ask:`). */
    chat: text.optional(),
    note: text.optional(),
    pages: z.array(askAiPage).min(1),
  })
  .refine((w) => !w.pages.some((p) => p.ask) || Boolean(w.shot && w.back && w.chat && w.note), {
    message: 'a page with a question (ask:) needs the chat words shot:, back:, chat: and note:',
  });

const feedback = z.object({
  /** After the right answer: what it did, in one or two sentences. */
  right: text,
  /** After a wrong one: where to look instead. Never "wrong" alone. */
  again: text,
  /** Behind the Hint key: the answer, nearly. The part to press is ringed too. */
  hint: text,
  /** A typed answer a letter or two off (with `typos: false`, or more typos than forgiven). */
  close: text.optional(),
});

const taskBase = {
  /** What to do, in the words of the step text ("Press the search box."). */
  ask: text,
  /** The screen's state while this task is asked (left out: as it was). */
  show: slug.optional(),
  feedback,
};

/** A task to press a part of the screen (`do: tap`), apart from its kind. */
const tapFields = {
  /** The part to press, or a list of parts that are all right. */
  target: z.union([slug, z.array(slug).min(1)]),
  /** Feedback for a wrong part that needs its own words (an ad, a look-alike key): part id → words. */
  wrong: z.record(slug, text).optional(),
  /**
   * Press and hold (a message to copy, the box to paste into): on a touch screen a short tap
   * is not enough, the finger stays on the part until the menu opens (HOLD_MS in
   * src/scripts/try-it.ts). A mouse click or a key counts as it is.
   */
  hold: z.boolean().optional(),
  ...taskBase,
};

/** A task to type into a field (`do: type`), apart from its kind. */
const typeFields = {
  /** The field on the screen that shows what is typed (the address bar, the search box). */
  target: slug,
  /**
   * Answers that count; case, accents, spaces and small typos do not matter (src/lib/practice-match.ts).
   * A web address counts only as the very same site: no accent or typo is forgiven there.
   */
  accept: z.array(text).min(1),
  /** false: no typo is forgiven in words either (a web address never forgives one). */
  typos: z.boolean().default(true),
  /** What the field already holds as the task starts: words with a mistake to delete and type again. */
  start: z.string().optional(),
  ...taskBase,
};

/** A task to pick an answer (`do: choose`), apart from its kind. */
const chooseFields = {
  /** Two to four answers as keys under the screen; at least one right and one not. */
  options: z
    .array(z.object({ text, right: z.boolean().default(false) }).strict())
    .min(2)
    .max(4),
  ...taskBase,
};

/**
 * The screen's words a variant changes (`results:` with the ad in another place): each key given
 * replaces the screen's own while the variant is asked. Checked against the screen's words in
 * tryItSchema, so it is any object here.
 */
const variantWords = z.record(z.string(), z.unknown()).optional();

/**
 * `variant:` (optional, decision 010): a second example of the same skill, asked instead of the
 * task when it comes back after a miss (src/lib/practice-run.ts). The same kind as its task (no
 * `do:`), with its own ask, target or answers, state, wrong parts and feedback, and the words the
 * screen needs for it. Never a variant of its own.
 */
const variantOf = <T extends z.ZodRawShape>(fields: T) =>
  z
    .object({ ...fields, words: variantWords })
    .strict()
    .optional();

export const taskSchema = z.discriminatedUnion('do', [
  z.object({ do: z.literal('tap'), ...tapFields, variant: variantOf(tapFields) }),
  z.object({ do: z.literal('type'), ...typeFields, variant: variantOf(typeFields) }),
  z.object({ do: z.literal('choose'), ...chooseFields, variant: variantOf(chooseFields) }),
]);

const tryCommon = {
  /** The step (its number in the lesson) whose page shows the screen. */
  step: z.number().int().min(1),
  /**
   * Only for the learner on this browser (a step with `browsers:`, lesson 0's iPhone step for
   * Chrome, Firefox and Edge): its own Try it, shown like that version of the step's words. Left
   * out on a step that has one: the Try it of the device's usual browser.
   */
  browser: z.enum(Object.keys(BROWSER_WAYS) as [BrowserWay, ...BrowserWay[]]).optional(),
  /** One or two lines above the screen (left out: the site's own line from locales/<lang>.json). */
  intro: text.optional(),
  tasks: z.array(taskSchema).min(1).max(8),
  /** After the last task: one or two sentences, and the state the screen ends in. */
  done: z.object({ text, show: slug.optional() }),
};

const tryItShape = z.discriminatedUnion('screen', [
  z.object({ screen: z.literal('browser'), words: browserWords, ...tryCommon }),
  z.object({ screen: z.literal('search'), words: searchWords, ...tryCommon }),
  z.object({ screen: z.literal('app-store'), words: appStoreWords, ...tryCommon }),
  z.object({ screen: z.literal('phone-home'), words: phoneHomeWords, ...tryCommon }),
  z.object({ screen: z.literal('settings'), words: settingsWords, ...tryCommon }),
  z.object({ screen: z.literal('messages'), words: messagesWords, ...tryCommon }),
  z.object({ screen: z.literal('ask-ai'), words: askAiWords, ...tryCommon }),
  z.object({ screen: z.literal('tabs'), words: tabsWords, ...tryCommon }),
]);
export type TryIt = z.infer<typeof tryItShape>;

/** The words of each screen (a variant's `words:` are checked against these). */
const SCREEN_WORDS = {
  browser: browserWords,
  search: searchWords,
  'app-store': appStoreWords,
  'phone-home': phoneHomeWords,
  settings: settingsWords,
  messages: messagesWords,
  'ask-ai': askAiWords,
  tabs: tabsWords,
} as const satisfies Record<Screen, z.ZodType>;

export const tryItSchema = tryItShape.superRefine((t, ctx) => {
  checkTasks(t, ctx, (i) => ['tasks', i], ['words']);
  state(t, ctx, ['done', 'show'], t.done.show);
  for (const [i, task] of t.tasks.entries()) {
    const v = task.variant;
    if (!v) continue;
    const at = ['tasks', i, 'variant'];
    if (v.words) {
      const known = Object.keys(SCREEN_WORDS[t.screen].shape);
      const odd = Object.keys(v.words).filter((key) => !known.includes(key));
      if (odd.length) {
        ctx.addIssue({
          code: 'custom',
          path: [...at, 'words'],
          message: `${odd.join(', ')}: not words of the ${t.screen} screen (${known.join(', ')})`,
        });
        continue;
      }
      const merged = SCREEN_WORDS[t.screen].safeParse({ ...t.words, ...v.words });
      if (!merged.success) {
        for (const issue of merged.error.issues)
          ctx.addIssue({ code: 'custom', path: [...at, 'words', ...issue.path], message: issue.message });
        continue;
      }
    }
    const other = variantTry(t, i);
    if (other) checkTasks(other, ctx, () => at, v.words ? [...at, 'words'] : undefined);
  }
});

/** A state a task (or the end) shows is one the screen has. */
function state(t: TryIt, ctx: z.RefinementCtx, path: (string | number)[], s: string | undefined) {
  const states = screenStates(t);
  if (s && !states.includes(s)) {
    ctx.addIssue({ code: 'custom', path, message: `"${s}" is not a state of the ${t.screen} screen (${states.join(', ')})` });
  }
}

/**
 * The tasks of a screen: unique ids, parts and states it has, typing into a field, a right and a
 * wrong answer to a choice, and what a task names on view while it is asked. `at(i)`: where task i
 * is in the file (a variant is checked as a screen of its own words with one task); `wordsAt`:
 * where its words are (left out: they were checked already).
 */
function checkTasks(t: TryIt, ctx: z.RefinementCtx, at: (i: number) => (string | number)[], wordsAt?: (string | number)[]) {
  const items = screenItems(t);
  const parts = new Set([...SCREEN_PARTS[t.screen].parts, ...items]);
  const states = new Set(screenStates(t));
  const twice = items.filter((id, i) => items.indexOf(id) !== i || SCREEN_PARTS[t.screen].parts.includes(id));
  if (wordsAt && twice.length) {
    ctx.addIssue({
      code: 'custom',
      path: wordsAt,
      message: `an id is used twice or is the name of a part of the screen: ${twice.join(', ')}`,
    });
  }
  for (const [i, task] of t.tasks.entries()) {
    state(t, ctx, [...at(i), 'show'], task.show);
    if (task.do === 'tap') {
      const targets = typeof task.target === 'string' ? [task.target] : task.target;
      for (const target of targets) {
        if (!parts.has(target)) {
          ctx.addIssue({
            code: 'custom',
            path: [...at(i), 'target'],
            message: `"${target}" is not a part of the ${t.screen} screen (${[...parts].join(', ')})`,
          });
        }
      }
      for (const id of Object.keys(task.wrong ?? {})) {
        if (!parts.has(id) || targets.includes(id)) {
          ctx.addIssue({
            code: 'custom',
            path: [...at(i), 'wrong', id],
            message: `"${id}" is not a wrong part of the ${t.screen} screen`,
          });
        }
      }
    }
    if (task.do === 'type' && !SCREEN_PARTS[t.screen].fields.includes(task.target)) {
      ctx.addIssue({
        code: 'custom',
        path: [...at(i), 'target'],
        message: `"${task.target}" takes no typing; on the ${t.screen} screen: ${SCREEN_PARTS[t.screen].fields.join(', ') || 'none'}`,
      });
    }
    if (task.do === 'choose') {
      const right = task.options.filter((o) => o.right).length;
      if (right === 0 || right === task.options.length) {
        ctx.addIssue({
          code: 'custom',
          path: [...at(i), 'options'],
          message: 'at least one answer has right: true, and at least one does not',
        });
      }
    }
  }
  // What a task asks for is on view while it is asked (in the state it shows, or the one before):
  // a target or a wrong part that a state hides cannot be pressed.
  const asked = taskStates(t);
  for (const [i, task] of t.tasks.entries()) {
    const now = asked[i] ?? '';
    if (task.do === 'choose' || !states.has(now)) continue;
    const seen = partsInState(t, now);
    const named = task.do === 'tap' ? [...[task.target].flat(), ...Object.keys(task.wrong ?? {})] : [task.target];
    for (const id of named.filter((id) => parts.has(id) && !seen.includes(id))) {
      const there = [...states].find((s) => partsInState(t, s).includes(id));
      ctx.addIssue({
        code: 'custom',
        path: [...at(i), 'show'],
        message: `"${id}" is not on view while this task is asked: the ${t.screen} screen shows "${now}" (${seen.join(', ') || 'nothing to press'})${there ? `; add show: ${there}` : ''}`,
      });
    }
  }
}

/**
 * Task i's `variant:` as a screen of its own: the screen's words with the ones the variant changes,
 * and one task, the variant, asked in its own state or in the one task i was asked in (taskStates).
 * Undefined when task i has no variant. The page draws this screen apart when the variant changes
 * words (TryIt.astro); lessons:check and the schema check it like any screen.
 */
export function variantTry(t: TryIt, i: number): TryIt | undefined {
  const task = t.tasks[i];
  if (!task?.variant) return undefined;
  const { words, ...fields } = task.variant;
  const own = words ? SCREEN_WORDS[t.screen].safeParse({ ...t.words, ...words }) : undefined;
  if (own && !own.success) return undefined;
  const asked = { do: task.do, ...fields, show: fields.show ?? taskStates(t)[i] } as Task;
  return { ...t, words: own ? own.data : t.words, tasks: [asked] } as TryIt;
}

/** The parts of a page of the ask-ai screen: the times of its films, the free seats of its hall, its key. */
const askAiItems = (p: z.infer<typeof askAiPage>): string[] => [
  ...p.films.flatMap((f) => f.times.map((x) => x.id)),
  ...(p.hall?.rows.flatMap((row) => row.seats.flatMap((s) => (s.id ? [s.id] : []))) ?? []),
  ...(p.button ? [p.button.id] : []),
];

/** Ids written in `words:` that are parts a task can name: links, results, apps, settings rows. */
export function screenItems(t: TryIt): string[] {
  switch (t.screen) {
    case 'browser':
      return t.words.pages.flatMap((p) => p.links.map((l) => l.id));
    case 'search':
      return t.words.results.map((r) => r.id);
    case 'app-store':
    case 'phone-home':
      return t.words.apps.map((a) => a.id);
    case 'settings':
      return t.words.pages.flatMap((p) => p.rows.map((r) => r.id));
    case 'messages':
      return t.words.messages.map((m) => m.id);
    case 'ask-ai':
      return t.words.pages.flatMap(askAiItems);
    case 'tabs':
      return t.words.tabs.map((x) => x.id);
  }
}

/**
 * The parts a learner sees, and can press, while the screen is in `state`: what the components in
 * src/components/practice/ draw there (the bar of a browser in every state). A task's target and
 * its `wrong:` parts must be among them (lessons:check; tests/e2e/practice.spec.ts checks the
 * real screens).
 */
export function partsInState(t: TryIt, state: string): string[] {
  switch (t.screen) {
    case 'browser':
      return ['back', 'address', 'reload', 'menu', ...(t.words.pages.find((p) => p.id === state)?.links.map((l) => l.id) ?? [])];
    case 'search': {
      const box = ['search-box', 'search-button'];
      if (state === 'home') return ['back', 'address', ...box];
      if (state === 'results') return ['back', 'address', ...box, ...t.words.results.map((r) => r.id)];
      return ['back', 'address'];
    }
    case 'app-store':
      if (state === 'home') return ['search-box'];
      if (state === 'results') return ['search-box', ...t.words.apps.map((a) => a.id)];
      if (state === 'details') return ['install'];
      return state === 'installed' ? ['open'] : [];
    case 'phone-home':
      return state === 'home' ? t.words.apps.map((a) => a.id) : [];
    case 'settings':
      return ['back', ...(t.words.pages.find((p) => p.id === state)?.rows.map((r) => r.id) ?? [])];
    case 'messages': {
      const chat = [...t.words.messages.map((m) => m.id), 'box', 'send'];
      const shown: Record<string, string[]> = {
        chat,
        menu: ['copy'],
        paste: ['paste'],
        pasted: ['box', 'send'],
      };
      return shown[state] ?? [];
    }
    case 'ask-ai': {
      if (t.words.pages.some((p) => `${p.id}-ask` === state)) return ['send'];
      if (t.words.pages.some((p) => `${p.id}-answer` === state)) return ['site'];
      const now = t.words.pages.find((p) => p.id === state);
      return now ? [...askAiItems(now), ...(now.ask ? ['shot'] : [])] : [];
    }
    case 'tabs': {
      const ids = t.words.tabs.map((x) => x.id);
      // A computer's tabs are always on view; a phone shows them only side by side, after its key.
      if (t.words.form === 'strip') return ids.includes(state) ? ids : [];
      if (state === 'grid') return ids;
      if (state === 'menu') return ['all-tabs'];
      return ids.includes(state) ? [t.words.form === 'menu' ? 'menu' : 'tabs'] : [];
    }
  }
}

/** The state each task is asked in: its `show:`, else the one before it (the first state at the start). */
export function taskStates(t: TryIt): string[] {
  let state = screenStates(t)[0] ?? '';
  return t.tasks.map((task) => (state = task.show ?? state));
}

/**
 * Items on view while a `tap` task is asked that a beginner presses by mistake, found by the
 * screen's structure alone (never by a list of words): one marked as an ad (`ad:`), and one that
 * looks like the target (the same icon). Not the targets themselves. Each needs `wrong:` words of
 * its own (lessons:check, rule practice): "Not there. Try again." alone does not say what gave it away.
 */
export function traps(t: TryIt, task: number): { id: string; why: 'ad' | 'look-alike' }[] {
  const asked = t.tasks[task];
  if (asked?.do !== 'tap') return [];
  const targets = [asked.target].flat();
  const seen = new Set(partsInState(t, taskStates(t)[task] ?? ''));
  const items: { id: string; ad?: string; icon?: string }[] =
    t.screen === 'search'
      ? t.words.results
      : t.screen === 'app-store' || t.screen === 'phone-home'
        ? t.words.apps
        : t.screen === 'settings'
          ? t.words.pages.flatMap((p) => p.rows)
          : [];
  const icons = new Set(items.filter((it) => targets.includes(it.id) && it.icon).map((it) => it.icon));
  const out: { id: string; why: 'ad' | 'look-alike' }[] = [];
  for (const it of items) {
    if (targets.includes(it.id) || !seen.has(it.id) || out.some((o) => o.id === it.id)) continue;
    if (it.ad) out.push({ id: it.id, why: 'ad' });
    else if (it.icon && icons.has(it.icon)) out.push({ id: it.id, why: 'look-alike' });
  }
  return out;
}

/** The states a task can show: the fixed ones, or the pages written in `words:`. The first is where the screen starts. */
export function screenStates(t: TryIt): string[] {
  if (t.screen === 'browser' || t.screen === 'settings') return t.words.pages.map((p) => p.id);
  if (t.screen === 'ask-ai') return t.words.pages.flatMap((p) => (p.ask ? [p.id, `${p.id}-ask`, `${p.id}-answer`] : [p.id]));
  if (t.screen === 'messages') {
    const w = t.words;
    const off = new Set([...(w.copy ? [] : ['menu']), ...(w.paste ? [] : ['paste', 'pasted'])]);
    return SCREEN_STATES.messages.filter((s) => !off.has(s));
  }
  if (t.screen === 'tabs') {
    const ids = t.words.tabs.map((x) => x.id);
    if (t.words.form === 'strip') return ids;
    return [...ids, 'grid', ...(t.words.form === 'menu' ? ['menu'] : [])];
  }
  if (t.screen === 'app-store' && !t.words.details) return SCREEN_STATES[t.screen].filter((s) => s !== 'details');
  return [...SCREEN_STATES[t.screen]];
}

/**
 * An answer of a "Check yourself" question; `why` unfolds under it when pressed. Every answer needs
 * one, the right ones too (lessons:check, rule practice); the schema lets a draft build without.
 */
const answer = z.object({ text, right: z.boolean().default(false), why: text.optional() }).strict();

/** FNV-1a: a string to a 32-bit number, the same on every machine. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (const ch of s) h = Math.imul(h ^ (ch.codePointAt(0) ?? 0), 0x01000193) >>> 0;
  return h;
}

/** mulberry32: numbers in [0, 1) that follow from the seed alone. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The order a "Check yourself" question shows its answers in: indexes into `answers` as written,
 * mixed by the lesson's id and the question's number (1, 2, …). Authors may write the right answer
 * first; the learner cannot pass by always pressing the same key. Worked out at build time, so it
 * is the same in every language (they share ids and answers, rule structure), on every build and
 * without JavaScript.
 */
export function answerOrder(lessonId: string, question: number, count: number): number[] {
  const next = seeded(hash(`${lessonId}#${question}`));
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j] as number, order[i] as number];
  }
  return order;
}

/** A question's answers in the order the page shows them (answerOrder). */
export function mixedAnswers<A>(lessonId: string, question: number, answers: readonly A[]): A[] {
  return answerOrder(lessonId, question, answers.length).map((i) => answers[i] as A);
}

export const questionSchema = z
  .object({
    question: text,
    /** The picture the question is about: a step picture or a drawing, as in a lesson. */
    image: z.object({ src: publicPath, alt: text, credit: text.optional() }).optional(),
    answers: z.array(answer).min(2).max(4),
    /**
     * Asked only of a learner on these devices (`#device=` from the lesson's last step): a phone's
     * learner gets no question about Ctrl+V (live review 2026-12-28, finding 19). Without a device
     * known, every question is asked.
     */
    only: platformList.optional(),
  })
  .refine((q) => q.answers.some((a) => a.right) && q.answers.some((a) => !a.right), {
    message: 'at least one answer has right: true, and at least one does not',
    path: ['answers'],
  });

export const practiceSchema = z
  .object({
    /**
     * One Try it, or a list of them on different steps: a lesson with steps per device may give
     * each device's own step its own screen (lesson 0: the tabs of a computer, of Android, of an
     * iPhone). `try` is then the first; `tries` holds them all (one or more) in every case.
     */
    try: z.union([tryItSchema, z.array(tryItSchema).min(2).max(4)]).optional(),
    check: z.array(questionSchema).min(1).max(5).optional(),
    /**
     * "Try it on your own" (decision 010): one task of the same kind with another example, done
     * without the steps ("Find the opening hours of a shop near you."). One or two short sentences,
     * no links; the end page and the printed lesson show it. No tick, nothing stored.
     */
    own: text.optional(),
  })
  .strict()
  .refine((p) => p.try || p.check || p.own, 'practice.yaml has none of try:, check: or own:')
  .superRefine((p, ctx) => {
    const steps = [p.try ?? []].flat().map((t) => `${t.step} ${t.browser ?? ''}`);
    if (new Set(steps).size < steps.length)
      ctx.addIssue({ code: 'custom', path: ['try'], message: 'two Try its on one step: one screen per step (and browser)' });
  })
  .transform(({ try: tries, ...rest }) => {
    const all = [tries ?? []].flat();
    return { ...rest, ...(all[0] ? { try: all[0] } : {}), tries: all };
  });

export type Practice = z.infer<typeof practiceSchema>;

/**
 * Every Try it of a practice, in order: `tries` as the schema makes it, or `try` when the data came
 * another way (one block, or the list as written).
 */
export const triesOf = (p: (Partial<Pick<Practice, 'tries'>> & { try?: TryIt | TryIt[] }) | undefined): TryIt[] =>
  p?.tries ?? [p?.try ?? []].flat();
export type Task = z.infer<typeof taskSchema>;
export type Question = z.infer<typeof questionSchema>;
