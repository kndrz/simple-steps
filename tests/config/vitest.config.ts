import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Lives in tests/config/; tests run from the project root.
export default defineConfig({
  root: fileURLToPath(new URL('../..', import.meta.url)),
  test: {
    include: ['tests/unit/**/*.test.ts'],
    // Some tests copy lessons and run git or a whole lessons:check (tests/unit/lesson-tools.test.ts):
    // seconds on a quiet machine, many times that while other builds share a slow disk. Vitest's
    // defaults (5 s a test, 10 s a hook) then fail tests that are not broken.
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
