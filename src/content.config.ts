/**
 * Content lives outside src/ so translators only ever touch content/<lang>/:
 *   content/<lang>/lessons/<id>/index.md   one lesson, steps in the front matter (docs/LESSONS.md)
 *   content/<lang>/lessons/<id>/practice.yaml   optional: its "Try it" screen and "Check yourself" questions
 *   content/<lang>/groups.yaml       the tracks (topics) of the lessons ("Your device", ...), in order
 *   content/<lang>/levels.yaml       the levels ("Start", "Everyday", ...) and the AI ladder, in order
 *   content/skills.yaml              the skills lessons teach and use: ids every language shares
 *   content/<lang>/skills.yaml       the name of each skill in that language
 *   content/<lang>/pages/<slug>.md   privacy, terms, accessibility, imprint (with {{placeholders}})
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { practiceSchema } from './lib/practice';
import { groupsSchema, lessonSchema, levelsSchema, pageSchema, skillNamesSchema, skillsSchema } from './lib/schema';

// "lt/lessons/01-email/index.md" -> "lt/lessons/01-email", "lt/pages/privacy.md" -> "lt/pages/privacy", "lt/groups.yaml" -> "lt/groups",
// "lt/lessons/01-email/practice.yaml" -> "lt/lessons/01-email/practice"
const idFromPath = ({ entry }: { entry: string }) => entry.replace(/(\/index)?\.(md|yaml)$/, '');

export const collections = {
  lessons: defineCollection({
    loader: glob({ base: './content', pattern: '*/lessons/*/index.md', generateId: idFromPath }),
    schema: lessonSchema,
  }),
  practice: defineCollection({
    loader: glob({ base: './content', pattern: '*/lessons/*/practice.yaml', generateId: idFromPath }),
    schema: practiceSchema,
  }),
  groups: defineCollection({
    loader: glob({ base: './content', pattern: '*/groups.yaml', generateId: idFromPath }),
    schema: groupsSchema,
  }),
  levels: defineCollection({
    loader: glob({ base: './content', pattern: '*/levels.yaml', generateId: idFromPath }),
    schema: levelsSchema,
  }),
  skills: defineCollection({
    loader: glob({ base: './content', pattern: 'skills.yaml', generateId: idFromPath }),
    schema: skillsSchema,
  }),
  skillNames: defineCollection({
    loader: glob({ base: './content', pattern: '*/skills.yaml', generateId: idFromPath }),
    schema: skillNamesSchema,
  }),
  pages: defineCollection({
    loader: glob({ base: './content', pattern: '*/pages/*.md', generateId: idFromPath }),
    schema: pageSchema,
  }),
};
