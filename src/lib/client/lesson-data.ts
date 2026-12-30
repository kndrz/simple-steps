/**
 * Fetches one list of lesson facts (src/lib/lesson-data.ts) from this site, once per page: every
 * script that asks for the same address shares the answer. A list that cannot be read (offline, an
 * old cached page) gives undefined, and the page keeps what it showed as built; the next ask tries again.
 */
const asked = new Map<string, Promise<string | undefined>>();

export function lessonDataText(href: string | undefined): Promise<string | undefined> {
  if (!href) return Promise.resolve(undefined);
  let answer = asked.get(href);
  if (!answer) {
    answer = fetch(href, { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.text() : undefined))
      .catch(() => undefined)
      .then((text) => {
        if (text === undefined) asked.delete(href);
        return text;
      });
    asked.set(href, answer);
  }
  return answer;
}

/** Whether the device holds any lesson progress: without it no list is needed (a first visit). */
export function anyLessonProgress(lessons: Record<string, unknown>): boolean {
  return Object.keys(lessons).length > 0;
}
