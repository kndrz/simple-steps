/**
 * Content lives outside src/ so translators only ever touch content/<lang>/:
 *   content/<lang>/lessons/<id>/index.md   one lesson, steps in the front matter (docs/LESSONS.md)
 *   content/<lang>/groups.yaml       the groups of the lessons list ("First steps", ...), in order
 *   content/<lang>/pages/<slug>.md   privacy, terms, accessibility, imprint (with {{placeholders}})
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { groupsSchema, lessonSchema, pageSchema } from './lib/schema';

// "lt/lessons/01-email/index.md" -> "lt/lessons/01-email", "lt/pages/privacy.md" -> "lt/pages/privacy", "lt/groups.yaml" -> "lt/groups"
const idFromPath = ({ entry }: { entry: string }) => entry.replace(/(\/index)?\.(md|yaml)$/, '');

export const collections = {
  lessons: defineCollection({
    loader: glob({ base: './content', pattern: '*/lessons/*/index.md', generateId: idFromPath }),
    schema: lessonSchema,
  }),
  groups: defineCollection({
    loader: glob({ base: './content', pattern: '*/groups.yaml', generateId: idFromPath }),
    schema: groupsSchema,
  }),
  pages: defineCollection({
    loader: glob({ base: './content', pattern: '*/pages/*.md', generateId: idFromPath }),
    schema: pageSchema,
  }),
};
