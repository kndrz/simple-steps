import { z } from 'astro/zod';
import { isLocaleCode, LOCALE_EXAMPLES } from './locale-code.ts';
import { COUNTRY_SITES } from './config.ts';
import { BROWSER_WAYS, type OpenField, openLink, openProblems } from './open-link.ts';

/** A file under public/, written without a leading slash, e.g. "media/lt/01-email/step-1.webp". */
const publicPath = z.string().regex(/^(?!\/)(?!https?:)[\w./-]+$/, 'a path inside public/, no leading "/" and no web address');

/** Why a control the text names is not marked in the step's picture (image › unmarked, rule mark-on). */
export const UNMARKED_WHY = ['earlier', 'later', 'device', 'shown'] as const;

const image = z.object({
  src: publicPath,
  /** Describe what the picture shows, in the lesson's language. */
  alt: z.string().min(1),
  /**
   * One line shown under the picture. Required for other companies' screenshots
   * (public/third-party/): the trademark line, e.g. "Gmail is a trademark of Google LLC."
   */
  credit: z.string().min(1).optional(),
  /**
   * What the picture's marks are on, in the words the step's text gives in bold ("Create account"):
   * rule `mark-on` of lessons:check compares them (docs/LESSONS.md#write).
   */
  marked: z.array(z.string().min(1)).min(1).optional(),
  /**
   * Controls the step's text names in bold that the picture does not mark, each with why (rule
   * `mark-on`): `earlier`, pressed before the screen the picture shows (the text names it before
   * every marked control); `later`, on a screen after it (named after every marked control);
   * `device`, the route of another device, whose paragraph says which ("On a computer: **Add
   * photos**"); `shown`, on a screenshot without a ring (a field filled in as the text says, a
   * choice already made), never on a drawing, which has no words. Every other control the text
   * names is marked.
   */
  unmarked: z.record(z.string().min(1), z.enum(UNMARKED_WHY)).optional(),
});

/** A step's own words for one browser (`browsers:` of a step). */
const browserVersion = z
  .object({
    text: z.string().min(1),
    image: image.optional(),
    tip: z.string().optional(),
  })
  .strict();

const video = z
  .object({
    mp4: publicPath.optional(),
    webm: publicPath.optional(),
    /** WebVTT captions in the lesson's language. Captions are on by default. */
    captions: publicPath.regex(/\.vtt$/, 'captions must be a .vtt file'),
    poster: publicPath.optional(),
    /** What the marks of the clip's poster are on, in the words the step's text gives in bold (as image › marked). */
    marked: z.array(z.string().min(1)).min(1).optional(),
    /** Controls the text names that the poster does not mark, with why (as image › unmarked). */
    unmarked: z.record(z.string().min(1), z.enum(UNMARKED_WHY)).optional(),
  })
  .refine((v) => v.mp4 || v.webm, 'a video needs an mp4 or a webm file');

/**
 * The diagram kit of "Explain it simply" (docs/DESIGN.md, "Diagram kit"): six layouts drawn from a few
 * plain parts, so nobody has to draw by hand. src/lib/diagram.ts draws them.
 */
export const DIAGRAM_KINDS = ['flow', 'compare', 'before-after', 'what-goes-where', 'layers', 'cycle'] as const;
export type DiagramKind = (typeof DIAGRAM_KINDS)[number];

/** The game-piece people of the drawings: you (blue), a helper or a program (amber), someone else, a stranger in a cap. */
export const DIAGRAM_PEOPLE = ['you', 'helper', 'someone', 'stranger'] as const;

/**
 * The things a diagram may show: Lucide icons (design library IC-01), by their Lucide name. A short
 * list on purpose, so the same thing is always drawn the same way. Add one here when a lesson needs
 * it (a plain object, never a logo, a flag, money or a hand gesture: docs/DESIGN.md).
 */
export const DIAGRAM_ICONS = [
  'archive',
  'book-open',
  'bookmark',
  'building',
  'calendar',
  'camera',
  'clock',
  'credit-card',
  'door-closed',
  'door-open',
  'eye',
  'eye-off',
  'file-text',
  'file-pen-line',
  'files',
  'folder',
  'folder-lock',
  'globe',
  'hammer',
  'hourglass',
  'house',
  'inbox',
  'key',
  'key-round',
  'laptop',
  'list-checks',
  'lock',
  'lock-open',
  'mail',
  'mail-open',
  'message-circle',
  'message-square',
  'newspaper',
  'notebook-pen',
  'package',
  'pen-line',
  'phone',
  'printer',
  'puzzle',
  'receipt',
  'scroll-text',
  'search',
  'send',
  'shield-check',
  'shopping-basket',
  'smartphone',
  'sticky-note',
  'store',
  'ticket',
  'toolbox',
  'trash',
  'wallet',
  'wrench',
] as const;
export type DiagramIcon = (typeof DIAGRAM_ICONS)[number];

/** How a part looks: `amber` is what the explanation is about, `blue` is yours, `dashed` is not there (not kept, not sent). */
export const DIAGRAM_LOOKS = ['plain', 'amber', 'blue', 'dashed'] as const;
/** A round badge on a part or a side: a green tick (right, safe) or a red cross (wrong, lost). */
export const DIAGRAM_MARKS = ['tick', 'cross'] as const;

const partName = z.enum([...DIAGRAM_PEOPLE, ...DIAGRAM_ICONS], {
  error: `a person (${DIAGRAM_PEOPLE.join(', ')}) or an icon of the kit (src/lib/schema.ts › DIAGRAM_ICONS)`,
});
/** One thing in a diagram: a name alone (`key`, `you`), or the name with a look, a mark, or several of it. */
const diagramPart = z.union([
  partName,
  z.strictObject({
    show: partName,
    look: z.enum(DIAGRAM_LOOKS).optional(),
    mark: z.enum(DIAGRAM_MARKS).optional(),
    /** Several of it: a small stack (every key of the house, a pile of letters). */
    many: z.boolean().optional(),
  }),
]);
export type DiagramPart = z.infer<typeof diagramPart>;
const parts = (min: number, max: number) => z.array(diagramPart).min(min).max(max);
/** One side of `compare` or `before-after`: one to three parts, and a badge for the whole side. */
const diagramSide = z.union([parts(1, 3), z.strictObject({ parts: parts(1, 3), mark: z.enum(DIAGRAM_MARKS).optional() })]);
export type DiagramSide = z.infer<typeof diagramSide>;

/** Which fields each layout reads (the rest must be left out). */
export const DIAGRAM_FIELDS: Record<DiagramKind, readonly string[]> = {
  flow: ['parts'],
  cycle: ['parts'],
  compare: ['left', 'right'],
  'before-after': ['before', 'after'],
  'what-goes-where': ['rows'],
  layers: ['layers'],
};

/**
 * "Explain it simply": the same idea as an everyday comparison, opened on request (docs/DESIGN.md,
 * "Explain-simply illustrations"). Optional on a lesson and on any step. The picture is either a
 * drawn scene (`image:`) or a diagram of the kit (`diagram:` and its parts); both are wordless and
 * the same in every language.
 */
export const explainSchema = z
  .strictObject({
    /** A wordless drawing under public/media/shared/: one SVG file for every language. */
    image: publicPath
      .regex(/^media\/shared\/[\w./-]+\.svg$/, 'a wordless SVG drawing under media/shared/ (the same file in every language)')
      .optional(),
    /** Or a diagram of the kit: its layout, then the parts that layout reads. */
    diagram: z.enum(DIAGRAM_KINDS).optional(),
    /** flow (2 to 4, left to right) and cycle (3 or 4, clockwise from the top). */
    parts: parts(2, 4).optional(),
    /** compare: two sides, usually the wrong way and the right way. */
    left: diagramSide.optional(),
    right: diagramSide.optional(),
    /** before-after: what it was, an arrow, what it becomes. */
    before: diagramSide.optional(),
    after: diagramSide.optional(),
    /** what-goes-where: 2 or 3 rows of "this thing → that place", each with an optional badge. */
    rows: z
      .array(z.strictObject({ thing: diagramPart, place: diagramPart, mark: z.enum(DIAGRAM_MARKS).optional() }))
      .min(2)
      .max(3)
      .optional(),
    /** layers: 2 to 4 layers from the top down, each with one to three parts. */
    layers: z.array(parts(1, 3)).min(2).max(4).optional(),
    /** What the picture shows, in the lesson's language. */
    alt: z.string().min(1),
    /** The comparison in 2 to 4 short everyday sentences; **bold** is allowed. */
    lines: z.array(z.string().min(1)).min(2).max(4),
  })
  .superRefine((e, ctx) => {
    if (!e.image === !e.diagram) {
      ctx.addIssue({
        code: 'custom',
        message: 'an explanation has a picture: either image: (a drawn scene) or diagram: (the kit), not both',
      });
      return;
    }
    const kind = e.diagram;
    const wanted: readonly string[] = kind ? DIAGRAM_FIELDS[kind] : [];
    for (const field of ['parts', 'left', 'right', 'before', 'after', 'rows', 'layers'] as const) {
      const has = e[field] !== undefined;
      if (has && !wanted.includes(field)) {
        ctx.addIssue({
          code: 'custom',
          path: [field],
          message: kind
            ? `diagram: ${kind} does not use ${field}: (it reads ${wanted.join(', ')})`
            : `${field}: belongs to a diagram, not to image:`,
        });
      } else if (!has && wanted.includes(field)) {
        ctx.addIssue({ code: 'custom', path: [field], message: `diagram: ${kind} needs ${field}:` });
      }
    }
    if (kind === 'cycle' && e.parts && e.parts.length < 3) {
      ctx.addIssue({ code: 'custom', path: ['parts'], message: 'a cycle needs 3 or 4 parts' });
    }
  });

/** A short lowercase name, e.g. "start" or "work". */
const slug = z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, numbers and "-" only');

const unique = (list: string[]) => new Set(list).size === list.length;

/**
 * The devices a lesson, or one step of it, can be written for (`platforms:`, `only:`). Their
 * names for learners are in locales/<lang>.json › platforms. A lesson without `platforms:` works
 * on any device (it happens in a web page).
 */
export const PLATFORMS = ['android', 'iphone', 'windows', 'mac', 'chromebook'] as const;
export type Platform = (typeof PLATFORMS)[number];
export const platformList = z.array(z.enum(PLATFORMS)).min(1).refine(unique, 'a device is listed twice');

/**
 * What a step asks of the learner (docs/LESSONS.md, "Step kinds"). The kind decides what the page
 * shows and what `lessons:check` demands, so nobody has to remember a rule per step:
 * - `do`: they act now, on their device or on paper (press, type, open, write down). The only kind
 *   with the "I did it" tick; its picture marks where to act.
 * - `read`: an idea, a fact or advice for later. No tick; short.
 * - `spot`: an example to recognise (a scam message, a fake app), its signs marked in the picture.
 *   No tick.
 * A step with a "Try it" screen is a `do` step: practice.yaml says which one (`try.step`).
 */
export const STEP_KINDS = ['do', 'read', 'spot'] as const;
export type StepKind = (typeof STEP_KINDS)[number];

/**
 * A control of the browser or of the phone itself that sits in another place on each device
 * (`control:` on a step): the tabs, the way back, the address bar. Chrome on Android has the tabs
 * at the top right, Safari on an iPhone at the bottom, a computer a row of tabs and Ctrl + T. A step
 * that teaches one is written once per device (docs/LESSONS.md, "One lesson, several devices").
 */
export const CONTROLS = ['tabs', 'back', 'address-bar'] as const;
export type Control = (typeof CONTROLS)[number];

/**
 * Lesson recipes (docs/LESSONS.md, "Recipes"): the proven shapes a new lesson starts from.
 * - `how-to`: one task from start to end (create an email address): mostly `do` steps.
 * - `stay-safe`: a danger (scams, passwords): what it looks like (`read`, `spot`), then what to do.
 * - `understand`: an idea (what AI is): mostly `read` steps, one everyday comparison, one try.
 * - `app-tour`: the main places of one app (start with ChatGPT): open it, use it, its privacy settings.
 */
export const RECIPES = ['how-to', 'stay-safe', 'understand', 'app-tour'] as const;
export type Recipe = (typeof RECIPES)[number];

/** Does a step show the "I did it" tick? Only when the learner does something on it. */
export const hasTick = (step: { kind: StepKind }): boolean => step.kind === 'do';

/** The numbers of a lesson's steps with the tick, its tasks (src/lib/progress/state.ts counts them). */
export const ticksOf = (lesson: { steps: readonly { kind: StepKind }[] }): number[] =>
  lesson.steps.flatMap((step, i) => (hasTick(step) ? [i + 1] : []));

const KIND_HELP = 'docs/LESSONS.md#step-kinds';

/**
 * `open:` of a step or of the short version: a web address, or `{url, label, name, site}` (src/lib/open-link.ts).
 * `site:` names one of this country's websites (site.config.yaml › countrySites): where the site sets it,
 * the build opens that website in place of `url` (src/lib/lesson-versions.ts › withCountrySites); the
 * lesson file and `lessons:check` keep the general one.
 */
const openField = z
  .union([
    z.string(),
    z
      .object({ url: z.string(), label: z.string().optional(), name: z.string().optional(), site: z.enum(COUNTRY_SITES).optional() })
      .strict(),
  ])
  .superRefine((open, ctx) => {
    for (const message of openProblems(open)) ctx.addIssue({ code: 'custom', message });
  });

/**
 * `example:` on a step (src/components/ExampleChat.astro, docs/LESSONS.md "See, Do, Your own, Test"):
 * the whole thing done once, with real words: what somebody asked an AI app and what it answered.
 * Drawn as a chat in the page, so its words are text (translated, read aloud, found by search), never
 * a picture. `got:` is a message the learner received (who it is from, what it says), shown first
 * and quoted; `turns:` are the question and the answer, `me` or `ai`, in turn.
 */
export const exampleSchema = z
  .strictObject({
    /** The name over the chat ("ChatGPT"); needed with turns:. */
    app: z.string().min(1).max(30).optional(),
    /**
     * A message or an ad somebody received. **Bold** words in it are drawn marked: the two or three
     * spots that give it away.
     */
    got: z.strictObject({ from: z.string().min(1).max(40), text: z.string().min(1).max(300) }).optional(),
    /** Markdown in the words, as in a step's text: **bold**, short lists. */
    turns: z
      .array(
        z.union([
          z.strictObject({
            me: z.string().min(1).max(260),
            /** The learner's screenshot sent with the words: a small picture in their bubble. */
            image: z.strictObject({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
          }),
          z.strictObject({ ai: z.string().min(1).max(420) }),
        ]),
      )
      .min(1)
      .max(4)
      .refine((turns) => turns.every((turn, i) => 'ai' in turn === (i % 2 === 1)), 'the turns start with me: and alternate me:, ai:')
      .optional(),
    /** A phone call, line by line: them: (the caller) and me: (the learner), in any order. */
    call: z
      .array(z.union([z.strictObject({ them: z.string().min(1).max(200) }), z.strictObject({ me: z.string().min(1).max(200) })]))
      .min(1)
      .max(6)
      .optional(),
  })
  .refine((e) => e.got || e.turns || e.call, 'an example needs got:, turns: or call:')
  .refine((e) => !e.turns || e.app, "turns: need app: (the AI app's name over the chat)");

export type Example = z.infer<typeof exampleSchema>;

export const stepSchema = z.object({
  title: z.string().min(1),
  /** do, read or spot: what the step asks of the learner (STEP_KINDS). The same in every language. */
  kind: z.enum(STEP_KINDS, {
    error: `every step needs kind: do (the learner acts now; it gets the "I did it" tick), read (an idea or advice) or spot (an example to recognise): ${KIND_HELP}`,
  }),
  /** Plain language. Blank line = new paragraph; **bold** for button names. */
  text: z.string().min(1),
  /** A worked example, drawn as a chat with real words, in the place of a picture. */
  example: exampleSchema.optional(),
  /**
   * Two or three things side by side, each with its one-line reason, in the place of a picture:
   * passwords, search results, requests. good: true marks the right one(s).
   */
  compare: z
    .array(z.strictObject({ text: z.string().min(1).max(160), why: z.string().min(1).max(160), good: z.boolean() }))
    .min(2)
    .max(3)
    .optional(),
  /**
   * A box on the page to type or paste into, nothing saved: practising paste on a real field.
   * The words are its label ("Paste here").
   */
  field: z.string().min(1).max(60).optional(),
  /**
   * Words already in the `field:` box, for a step that has the learner fix them (lesson 23: one
   * wrong word to fix), so a beginner practises fixing, not copy and paste.
   */
  fieldText: z.string().min(1).max(200).optional(),
  /**
   * A box where the learner sees their own screenshot: picked from the phone's photos or pasted on a
   * computer, shown on the page, never sent (src/components/ProofBox.astro).
   */
  proof: z.literal(true).optional(),
  /**
   * Words the learner sends to an AI app: a card with a "Copy" key under the step's text
   * (src/components/PromptCopy.astro). Plain text, copied exactly as it is shown.
   */
  prompt: z.string().min(1).max(400).optional(),
  /**
   * What to do in the tab the step's "Open …" key opens, in one line ("Paste it into the box and
   * send it."): shown as the third numbered line, after 1 Copy and 2 Open.
   */
  there: z.string().min(1).max(140).optional(),
  image: image.optional(),
  video: video.optional(),
  tip: z.string().optional(),
  warning: z.string().optional(),
  /**
   * Gone: the "I did it" tick follows `kind:` now. Kept only to say so to a lesson from before
   * (a fork, an old branch); `npm run migrate -- step-kinds` turns the line into a kind.
   */
  confirm: z
    .never({ error: 'confirm: is gone: the "I did it" tick follows kind: now. Run npm run migrate -- step-kinds once (docs/FORKING.md)' })
    .optional(),
  /** A key under the step's text, "Explain it simply": this step's idea as a drawing and a few plain lines. */
  explain: explainSchema.optional(),
  /**
   * The step involves another app (src/lib/come-back.ts, docs/LESSONS.md "Doing it on the same
   * device"), and after its text the player says how to get back from one: "If you opened another
   * app: …". `true`: the learner does it in that app (an email from this website, read in their own
   * email app; a message they paste and send). `notice`: they stay on the site's tab while a code
   * arrives in a notice of another app (a text message), read without opening it; the step also
   * says how to switch to the site's tab. Both count for the come-back card, like a step whose text
   * or picture is not of this website. `none`: the step is done away from any screen, on paper or
   * by hand (write a password down, clean a label): the learner stays with
   * the lesson, so no card and no line about tabs or apps, whatever its drawing shows. `browser`:
   * the step is done in the browser's own menu or settings, which any tab opens (this lesson's
   * too), not in the tab an "Open …" key opened: no card and no "Do this step in the … tab" line,
   * and the site's steps end there.
   */
  away: z.union([z.literal(true), z.literal('notice'), z.literal('none'), z.literal('browser')]).optional(),
  /**
   * The learner's screen holds a secret on this step: a password, a PIN, a code to confirm with,
   * a bank or a card. "Stuck?" then never says to photograph the screen and send it to an AI app;
   * it says to ask a person they trust instead (src/components/HelpPanel.astro). Left out: the
   * lesson's `sensitive:`. `false` on a step of a sensitive lesson: this step shows no secret.
   * `lessons:check` (rule `sensitive`) stops a step to do that names a secret (meta.secretWords)
   * without it. The same in every language.
   */
  sensitive: z.boolean().optional(),
  /**
   * The step is done on a phone, whatever device reads the lesson (a phone's own app: lesson 04
   * step 4, "In the Phone app"): read on a computer, it opens with "Do this on your phone", and no
   * line about a computer's programs follows (src/components/WayBack.astro). A lesson for phones
   * only (`platforms`) needs none: all its steps are, except one on this very page (`away: none`)
   * that a computer can't do the same way (lesson 214, the phone browser's menu).
   */
  onPhone: z.literal(true).optional(),
  /**
   * A real QR code to practise on, shown on a computer only, after "Do this on your phone" (a
   * step done on a phone: `onPhone`, or a lesson for phones only). It opens the lesson's next step
   * on this site (`url` of site.config.yaml), so a phone pointed at the screen finds a link to a
   * known, harmless page and the learner carries on there (lesson 44, scan a QR code;
   * src/components/PracticeCode.astro). A phone does not see it: it cannot scan its own screen.
   */
  practiceCode: z.literal(true).optional(),
  /**
   * The real website this step sends the learner to: the player shows a big key, "Open gmail.com",
   * that opens it in a new tab, so the lesson keeps its own tab (src/lib/open-link.ts, docs/LESSONS.md
   * "Doing it on the same device"). A web address (`https://gmail.com`), or `{url, label}` when the
   * key should show another address than the url's own, with `name:` the site's name for the steps
   * after it, "Switch to the Gmail tab" (else the address). Nobody types an address into the
   * lesson's address bar: typing addresses is practised on a Try it screen.
   */
  open: openField.optional(),
  /**
   * A skill the step needs that some learners do not have yet (a screenshot): the short lesson
   * that teaches it, and the words of the key that leads there ("New to screenshots? Learn it
   * first"). That lesson then has a key back to this very step (src/scripts/detour.ts).
   */
  detour: z
    .object({ lesson: z.string().regex(/^\d{2,4}-[a-z0-9-]+$/, 'a lesson id, like 31-screenshot'), label: z.string().min(1) })
    .strict()
    .optional(),
  /**
   * The step goes on in the tab an earlier step's "Open …" key opened, not in the last one opened:
   * that step's number (lesson 26: the cinema's tab, after ChatGPT's was opened). The way-back
   * lines name that tab from here on (src/lib/come-back.ts › wayBackLines).
   */
  tabOf: z.number().int().min(1).optional(),
  /**
   * In the tab a `tab:` link opened (one of this website's own screens), an earlier key opened
   * another of the site's pages, so the tab shows another title from this step on: that title, as
   * the browser shows it ("Save my progress"). The way-back lines name the tab by it
   * (src/lib/come-back.ts › wayBackLines; outside review of clarity round 4, lesson 2 steps 4-6).
   */
  inTab: z.string().min(1).optional(),
  /**
   * This step teaches how to do a lesson's task on the same phone or computer and come back (lesson
   * 0): the come-back card links here. One step of one lesson per language.
   */
  comeBack: z.literal(true).optional(),
  /**
   * This step teaches a control that sits in another place on each device (CONTROLS: the tabs,
   * Back, the address bar). It is written once per device, with `only:` and a picture of that
   * device (lessons:check, rule `devices`). A `comeBack: true` step teaches the tabs too.
   */
  control: z.enum(CONTROLS).optional(),
  /**
   * The step is only for these devices (a subset of the lesson's `platforms:`). A step that
   * differs by device is written once per device, each as a step entry of its own with its own
   * picture; a learner sees the entries for their device and the steps without `only:`
   * (docs/LESSONS.md, "One lesson, several devices").
   */
  only: platformList.optional(),
  /**
   * The step as a browser with its own way between the tabs reads it (src/lib/open-link.ts ›
   * BROWSER_WAYS; review 2026-12-20: Chrome on an iPhone was taught Safari's ⋯ and All Tabs):
   * its own text, and its own picture and tip when they differ, in place of the step's. The page
   * shows the one for the learner's browser (src/scripts/open-link.ts); without JavaScript, and on
   * the print sheet, the step's own. Only on a step for that browser's device (`only:`,
   * lessons:check rule `devices`). Translated like the rest of the step.
   */
  browsers: z
    .object(
      Object.fromEntries(Object.keys(BROWSER_WAYS).map((way) => [way, browserVersion.optional()])) as Record<
        keyof typeof BROWSER_WAYS,
        z.ZodOptional<typeof browserVersion>
      >,
    )
    .strict()
    .optional(),
});

/** Where a lesson is in its life (docs/LESSONS.md). Only "published" lessons are in a production build. */
export const LESSON_STATUSES = ['draft', 'review', 'published'] as const;
export type LessonStatus = (typeof LESSON_STATUSES)[number];

/**
 * A place of a lesson that may hold a fact of one country (docs/LESSONS.md, "Country facts"):
 * `title`, `summary`, `short 2` (a line of the short version), `step 4 tip`, `step 4 warning`,
 * `step 2 open` (the site its "Open …" key opens).
 */
export const COUNTRY_PLACE = /^(title|summary|short [1-5]|step [1-9]\d{0,2} (tip|warning|open))$/;

/** The text at a country place of a lesson ("step 4 tip" → that step's tip), or undefined. */
export function countryPlaceText(
  lesson: {
    title: string;
    summary: string;
    short?: readonly string[];
    steps: readonly { tip?: string; warning?: string; open?: unknown }[];
  },
  place: string,
): string | undefined {
  if (place === 'title' || place === 'summary') return lesson[place];
  const short = place.match(/^short (\d+)$/);
  if (short) return lesson.short?.[Number(short[1]) - 1];
  const step = place.match(/^step (\d+) (tip|warning|open)$/);
  if (step?.[2] === 'open') return openLink(lesson.steps[Number(step[1]) - 1]?.open as OpenField | undefined)?.url;
  if (step) return lesson.steps[Number(step[1]) - 1]?.[step[2] as 'tip' | 'warning'];
  return undefined;
}

/** Switches of site.config.yaml > features a lesson's steps may depend on (`needs:`). */
export const LESSON_NEEDS = ['progressSync', 'emailCodeLogin'] as const;

/**
 * A lesson id: a number of two to four digits and a short name, the same in every language, e.g.
 * "01-email" or "120-first-photo". The first hundred keep two digits ("07-…"), so no address of
 * an older lesson ever changes; the number is the lesson's own (no two lessons share one).
 */
export const LESSON_ID = /^\d{2,4}-[a-z0-9-]+$/;

/** The number a lesson id starts with: "07-family-message" → 7, "120-first-photo" → 120. */
export const lessonNumber = (id: string): number => Number(id.match(/^\d+/)?.[0] ?? Number.NaN);

/**
 * A day, written 2026-12-14. Astro's YAML reader hands such a value over as a date, the
 * command-line tools as text: both are accepted, anything else (a year alone, "last spring") is not.
 */
const day = z.union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a day written as 2026-12-14')]).pipe(z.coerce.date());

/**
 * A git id written by hand without quotes can be read as a number by YAML: `rev: 7e95201` is
 * 7 x 10^95201 (Infinity), `0123456` loses its 0. `--mark` always writes quotes when needed; this
 * message tells a person who typed one what to do.
 */
const QUOTE_ID = 'write it in quotes, e.g. "7e95201": YAML reads an id like that as a number';
const gitId = (max: number, what: string) => z.string({ error: QUOTE_ID }).regex(new RegExp(`^[0-9a-f]{7,${max}}$`), what);

/** A translation's source: its language and that text as git blob ids (see lessonSchema). */
export const translatedFromSchema = z
  .object({
    lang: z.string().refine(isLocaleCode, `a language code like ${LOCALE_EXAMPLES}`),
    source: gitId(64, 'a git blob id (npm run i18n:status -- --mark writes it)').optional(),
    practice: gitId(64, 'a git blob id (npm run i18n:status -- --mark writes it)').optional(),
    rev: gitId(40, 'a git commit hash').optional(),
  })
  .refine((t) => t.source || t.rev, 'names no version of its source: npm run i18n:status -- --mark <lang>/<lesson-id> adds it');

export const lessonSchema = z
  .object({
    /** Same id (and folder name) in every language, e.g. "01-email". */
    id: z.string().regex(LESSON_ID),
    /**
     * draft: being written (only `npm run dev` shows it, with a ribbon);
     * review: ready for a native speaker and a maintainer (still hidden in production);
     * published: live. Left out = published (lessons from before the field existed).
     */
    status: z.enum(LESSON_STATUSES).default('published'),
    /**
     * For a translation: the language of the text it was translated from, and that text as git blob
     * ids (`source`: its index.md, `practice`: its practice.yaml), which a rebase never changes.
     * `npm run i18n:status` marks it outdated when that text changed since; `--mark` writes it.
     * `rev` (a commit id) is the old form, read until 0.3.0 (`npm run migrate -- stamps`).
     */
    translatedFrom: translatedFromSchema.optional(),
    /**
     * Why the words of this lesson are not yet read off the real screen (a sign-up nobody could
     * go through, buttons taken from a help page). `lessons:check` refuses to publish it unless
     * site.config.yaml has `allowUnverified: true`; then its pages carry a short note.
     */
    unverified: z.string().min(1).optional(),
    /**
     * The day somebody last checked this lesson's facts against the real thing (another company's
     * app, its menus, prices, age rules). For lessons whose facts go stale; leave it out for the
     * others. `npm run lessons:check` gives a hint once it is over 6 months old (REVIEW_MONTHS).
     */
    reviewed: day.optional(),
    /** Place inside its group (smaller comes first). Unique per language. */
    order: z.number().int().min(0),
    /** Which group of the lessons list it belongs to: an id from content/<lang>/groups.yaml. */
    group: slug,
    title: z.string().min(1),
    summary: z.string().min(1),
    minutes: z.number().int().positive(),
    /**
     * The lesson's shape, one of RECIPES. `lessons:check` compares the steps' kinds with it and
     * gives hints (never errors); left out, it asks for one. The same in every language.
     */
    recipe: z.enum(RECIPES, { error: `recipe: one of ${RECIPES.join(', ')} (docs/LESSONS.md#recipes)` }).optional(),
    /**
     * Try it first (docs/LESSONS.md#recipes, decision 008): the lesson opens with its practice on a
     * look-alike screen, step 1, before any step to read; its first page's key says "Try it right
     * away". Only with a practice.yaml whose `try:` is on step 1 (lessons:check). The practice still
     * comes before doing it for real (decision 006). The same in every language.
     */
    practiceFirst: z.boolean().optional(),
    /** How far along a learner is expected to be: an id from content/<lang>/levels.yaml (`start`, `everyday` …). */
    level: slug,
    /**
     * For a lesson that uses AI: its rung on the AI ladder, an id from `aiStages` in
     * content/<lang>/levels.yaml (`understand`, `ask`, `check`, `create`, `delegate`).
     */
    'ai-stage': slug.optional(),
    /** Skills a learner has after this lesson: ids from content/skills.yaml. */
    teaches: z.array(slug).default([]).refine(unique, 'a skill is listed twice'),
    /**
     * Skills this lesson builds on (ids from content/skills.yaml). The site offers the lesson
     * that teaches each as "good to know first"; it never locks anything.
     */
    uses: z.array(slug).default([]).refine(unique, 'a skill is listed twice'),
    /**
     * A new skill this lesson teaches, with its name in this language: `skills: {set-alarm: Set an
     * alarm on the phone}`. It counts as a skill of content/skills.yaml, so a new lesson does not edit
     * the shared skill files. Each id is in `teaches:`, and lives here or in content/skills.yaml, not both.
     */
    skills: z.record(slug, z.string().min(1)).optional(),
    /**
     * The devices the lesson is written for. Left out: any device (the lesson happens in a web
     * page). The same in every language.
     */
    platforms: platformList.optional(),
    /**
     * A lesson for computers only: the id of the lesson that does the same on a phone, linked when the
     * lesson is opened on a phone or tablet ("This lesson is done on a computer", src/components/DevicePicker.astro).
     * The same in every language.
     */
    phone: slug.optional(),
    /**
     * Lessons folded into this one and deleted (their ids): every old address of theirs forwards to
     * this lesson's first page (src/pages/[legacy]/[...rest].astro), so a saved link still leads to a
     * lesson. An id that is still a lesson stops the build. The same in every language.
     */
    replaces: z.array(z.string().regex(LESSON_ID)).optional(),
    /**
     * The short version: the answer in half a minute, shown before the steps.
     * 3 to 5 plain sentences; **bold** for the words to press or to type.
     */
    short: z.array(z.string().min(1)).min(3).max(5),
    /**
     * The lesson's main website, for those who read only the short version: an "Open chatgpt.com"
     * key under it opens the site in a new tab, like a step's `open:` (src/lib/open-link.ts,
     * docs/LESSONS.md "Doing it on the same device"). The short version names the key in bold
     * (**Open chatgpt.com**) instead of telling the learner to type the address. The same in every
     * language; the address on the key may differ.
     */
    open: openField.optional(),
    /**
     * A key under the short version, "Explain it simply": the lesson's idea as an everyday
     * comparison, a wordless drawing and 2 to 4 plain lines. Closed until the learner asks.
     */
    explain: explainSchema.optional(),
    /**
     * True while the steps are not written yet: only the short version is published (no player).
     * Not the same as `status: draft`, which keeps the whole lesson out of production builds.
     */
    draft: z.boolean().default(false),
    /**
     * Every step of the lesson shows a secret on the learner's screen (passwords, a bank's
     * confirmation): "Stuck?" offers a person, never a screenshot for an AI app. A step may say
     * `sensitive: false`. The same in every language.
     */
    sensitive: z.boolean().optional(),
    /**
     * A switch from site.config.yaml > features the steps cannot be followed without, e.g.
     * `needs: emailCodeLogin` for the lesson about logging in on this website. While the switch is
     * off the site shows only the short version, as for `draft: true`. The same in every language.
     */
    needs: z.enum(LESSON_NEEDS).optional(),
    /**
     * The places that hold a fact of one country (a phone number to report fraud, a national app,
     * an office, a law, an age rule), each with what the fact is about: a fork rewrites exactly
     * these for its own country. `step 4 tip: where to report a scam`. Places: COUNTRY_PLACE.
     * Country facts go only in these places; `lessons:check` stops a translation that left one
     * as its source has it, and any `{{country}}` (or "Adapt for your country") left in a published lesson.
     */
    country: z
      .record(
        z.string().regex(COUNTRY_PLACE, 'a place: title, summary, short <n>, step <n> tip, step <n> warning or step <n> open'),
        z.string().min(1),
      )
      .optional(),
    /**
     * A translation (translatedFrom): the places its source lists under country: that the
     * translator has rewritten for this site's country, or in general words. `lessons:check`
     * stops a published translation until every one is here; new-locale leaves it out of a copy.
     */
    countryChecked: z
      .array(z.string().regex(COUNTRY_PLACE, 'a place: title, summary, short <n>, step <n> tip, step <n> warning or step <n> open'))
      .optional(),
    steps: z.array(stepSchema).default([]),
  })
  .superRefine((l, ctx) => {
    for (const id of Object.keys(l.skills ?? {})) {
      if (!l.teaches.includes(id)) {
        ctx.addIssue({ code: 'custom', path: ['skills', id], message: `skills: names "${id}", which is not in teaches:` });
      }
    }
    for (const place of Object.keys(l.country ?? {})) {
      if (COUNTRY_PLACE.test(place) && !countryPlaceText(l, place)) {
        ctx.addIssue({ code: 'custom', path: ['country', place], message: `country: names "${place}", but the lesson has no text there` });
      }
    }
    if (!l.draft && l.steps.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['steps'],
        message: 'a lesson needs at least one step (or "draft: true" while only its short version is ready)',
      });
    }
    // `only:` names devices of this lesson, and every device of the lesson still has steps to follow.
    const devices: readonly string[] = l.platforms ?? [];
    let split = false;
    for (const [i, step] of l.steps.entries()) {
      if (!step.only) continue;
      split = true;
      const unknown = step.only.filter((p) => !devices.includes(p));
      if (unknown.length) {
        ctx.addIssue({
          code: 'custom',
          path: ['steps', i, 'only'],
          message: `only: names ${unknown.join(', ')}, which is not in the lesson's platforms: (${devices.join(', ') || 'none'})`,
        });
      }
    }
    for (const device of split ? devices : []) {
      if (!l.steps.some((s) => !s.only || (s.only as string[]).includes(device))) {
        ctx.addIssue({ code: 'custom', path: ['platforms'], message: `no step is left for ${device}: every device needs steps to follow` });
      }
    }
  });

/**
 * content/<lang>/levels.yaml: the levels of the curriculum, from the first rung to the last, and
 * the rungs of the AI ladder. Ids are the same in every language; the words are translated.
 */
export const levelsSchema = z
  .object({
    levels: z
      .array(
        z.object({
          id: slug,
          title: z.string().min(1),
          /** What the lessons of this level are about, in one line. */
          summary: z.string().min(1),
          /** "You can already …": what a learner can do before this level (who it is for). */
          canAlready: z.string().min(1),
          /** An everyday word for someone at this level ("Complete beginner"); shown on the levels page. */
          ladder: z.string().min(1).optional(),
          /**
           * Yes/no questions of "Where do I start?", easiest first. "Yes" to all of them: this
           * level fits. "No" to one: the level before it. The first level has none.
           */
          questions: z.array(z.string().min(1)).max(4).default([]),
        }),
      )
      .min(1)
      .refine((l) => unique(l.map((x) => x.id)), 'a level id is used twice')
      .refine((l) => !l[0]?.questions.length, 'the first level has no questions: everyone can start there'),
    /** The AI ladder: the order a learner grows in with AI, whatever the topic of the lesson. */
    aiStages: z
      .array(z.object({ id: slug, title: z.string().min(1), summary: z.string().min(1) }))
      .default([])
      .refine((l) => unique(l.map((x) => x.id)), 'a stage id is used twice'),
  })
  .strict();

/** content/skills.yaml: the skills lessons teach and use, as ids every language shares. */
export const skillsSchema = z.object({ skills: z.array(slug).min(1).refine(unique, 'a skill id is listed twice') }).strict();

/** content/<lang>/skills.yaml: the name of each skill in one language. */
export const skillNamesSchema = z.object({ names: z.record(slug, z.string().min(1)) }).strict();

/** Pictures a group (track) may carry (Lucide names; src/components/GroupIcon.astro holds the drawings). */
export const GROUP_ICONS = [
  'monitor-smartphone',
  'globe',
  'message-circle',
  'lightbulb',
  'house',
  'wrench',
  'landmark',
  'shield-check',
  'door-open',
  'book-open',
] as const;

/**
 * content/<lang>/groups.yaml: the tracks (topics) of the lessons, in the order they are shown. The
 * file and the lessons' `group:` field keep their old name.
 */
export const groupsSchema = z.object({
  groups: z
    .array(
      z.object({
        id: slug,
        title: z.string().min(1),
        summary: z.string().min(1),
        icon: z.enum(GROUP_ICONS).optional(),
      }),
    )
    .min(1)
    .refine((g) => new Set(g.map((x) => x.id)).size === g.length, 'a group id is used twice'),
});

export const pageSchema = z.object({
  title: z.string().min(1),
  /** Like lessons: a draft page (e.g. a copied legal text not yet adapted) is not published. Left out = published. */
  status: z.enum(LESSON_STATUSES).optional(),
  description: z.string().optional(),
});

export type Lesson = z.infer<typeof lessonSchema>;
export type Group = z.infer<typeof groupsSchema>['groups'][number];
export type Level = z.infer<typeof levelsSchema>['levels'][number];
export type AiStage = z.infer<typeof levelsSchema>['aiStages'][number];
export type Step = z.infer<typeof stepSchema>;
export type Explain = z.infer<typeof explainSchema>;
