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
});

/** A short lowercase name, e.g. "start" or "work". */
const slug = z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, numbers and "-" only');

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
    level: z.enum(['beginner', 'intermediate', 'advanced']),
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
  .refine((l) => l.draft || l.steps.length > 0, {
    path: ['steps'],
    message: 'a lesson needs at least one step (or "draft: true" while only its short version is ready)',
  });

/** Pictures a group may carry (Lucide names; the pages hold the drawings). */
export const GROUP_ICONS = ['door-open', 'wrench', 'shield-check', 'book-open', 'lightbulb', 'house'] as const;

/** content/<lang>/groups.yaml: the groups of the lessons list, in the order they are shown. */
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
export type Step = z.infer<typeof stepSchema>;
export type Explain = z.infer<typeof explainSchema>;
