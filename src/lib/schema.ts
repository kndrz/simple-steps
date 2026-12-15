import { z } from 'astro/zod';

/** A file under public/, written without a leading slash, e.g. "media/lt/01-email/step-1.webp". */
const publicPath = z.string().regex(/^(?!\/)(?!https?:)[\w./-]+$/, 'a path inside public/, no leading "/" and no web address');

const image = z.object({
  src: publicPath,
  /** Describe what the picture shows, in the lesson's language. */
  alt: z.string().min(1),
  /**
   * One line shown under the picture. Required for other companies' screenshots
   * (public/third-party/): the trademark line, e.g. "Gmail is a trademark of Google LLC."
   */
  credit: z.string().min(1).optional(),
});

const video = z
  .object({
    mp4: publicPath.optional(),
    webm: publicPath.optional(),
    /** WebVTT captions in the lesson's language. Captions are on by default. */
    captions: publicPath.regex(/\.vtt$/, 'captions must be a .vtt file'),
    poster: publicPath.optional(),
  })
  .refine((v) => v.mp4 || v.webm, 'a video needs an mp4 or a webm file');

/**
 * "Explain it simply": the same idea as an everyday comparison, opened on request (DESIGN.md,
 * "Explain-simply illustrations"). Optional on a lesson and on any step.
 */
export const explainSchema = z.object({
  /** A wordless drawing under public/media/shared/: one SVG file for every language. */
  image: publicPath.regex(/^media\/shared\/[\w./-]+\.svg$/, 'a wordless SVG drawing under media/shared/ (the same file in every language)'),
  /** What the drawing shows, in the lesson's language. */
  alt: z.string().min(1),
  /** The comparison in 2 to 4 short everyday sentences; **bold** is allowed. */
  lines: z.array(z.string().min(1)).min(2).max(4),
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
const platformList = z.array(z.enum(PLATFORMS)).min(1).refine(unique, 'a device is listed twice');

export const stepSchema = z.object({
  title: z.string().min(1),
  /** Plain language. Blank line = new paragraph; **bold** for button names. */
  text: z.string().min(1),
  image: image.optional(),
  video: video.optional(),
  tip: z.string().optional(),
  warning: z.string().optional(),
  /** The "I did it" tick under the step. Set false on steps that only explain something. */
  confirm: z.boolean().default(true),
  /** A key under the step's text, "Explain it simply": this step's idea as a drawing and a few plain lines. */
  explain: explainSchema.optional(),
  /**
   * The step is only for these devices (a subset of the lesson's `platforms:`). A step that
   * differs by device is written once per device, each as a step entry of its own with its own
   * picture; a learner sees the entries for their device and the steps without `only:`
   * (docs/LESSONS.md, "One lesson, several devices").
   */
  only: platformList.optional(),
});

/** Where a lesson is in its life (docs/LESSONS.md). Only "published" lessons are in a production build. */
export const LESSON_STATUSES = ['draft', 'review', 'published'] as const;
export type LessonStatus = (typeof LESSON_STATUSES)[number];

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
     * For a translation: the language and git commit of the text it was translated from.
     * `npm run i18n:status` marks it outdated when that text changed since.
     */
    translatedFrom: z
      .object({
        lang: z.string().regex(/^[a-z]{2,3}(-[A-Z]{2})?$/),
        rev: z.string().regex(/^[0-9a-f]{7,40}$/, 'a git commit hash'),
      })
      .optional(),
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
     * The devices the lesson is written for. Left out: any device (the lesson happens in a web
     * page). The same in every language.
     */
    platforms: platformList.optional(),
    /**
     * The short version: the answer in half a minute, shown before the steps.
     * 3 to 5 plain sentences; **bold** for the words to press or to type.
     */
    short: z.array(z.string().min(1)).min(3).max(5),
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
     * A switch from site.config.yaml > features the steps cannot be followed without, e.g.
     * `needs: emailCodeLogin` for the lesson about logging in on this website. While the switch is
     * off the site shows only the short version, as for `draft: true`. The same in every language.
     */
    needs: z.enum(LESSON_NEEDS).optional(),
    steps: z.array(stepSchema).default([]),
  })
  .superRefine((l, ctx) => {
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
