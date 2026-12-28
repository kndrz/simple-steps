/**
 * Pure helpers for the Simple Steps PocketBase hooks. No PocketBase globals in here, so vitest
 * can load this file too (tests/unit/server-core.test.ts). Plain CommonJS + ES2015: PocketBase
 * runs hooks in goja, which has no ES modules (and we avoid `?.` / `??` to be safe).
 */

/** Login code rules (docs/decisions, 001): 6 digits, 10 minutes, single use, 5 tries. */
const CODE_LENGTH = 6;
const CODE_TTL_MINUTES = 10;
const MAX_TRIES = 5;
/** Per email: wait this long before another code, and at most this many codes per hour. */
const RESEND_SECONDS = 60;
const MAX_CODES_PER_HOUR = 5;
/**
 * Per email: after this many wrong tries in 24 hours, no new codes for that email until the
 * oldest of them is a day old (stops slow, long guessing; about 20 guesses a day at most).
 */
const MAX_FAILED_TRIES_PER_DAY = 15;
/** Whole site: at most this many code emails an hour (env MAX_CODE_EMAILS_PER_HOUR overrides). */
const SITE_MAX_CODES_PER_HOUR = 300;

/** Request body limits in bytes ($apis.bodyLimit), per route. */
const BODY_LIMITS = {
  small: 2048, // code, verify, logout, card lookup
  snapshot: 4096, // a word code and a card text of at most CARD_MAX characters
  progress: 262144,
};

/**
 * Per IP (PocketBase's own rate limiter). A label is "METHOD /exact/path", "/exact/path" or a
 * "/prefix/" (trailing slash). Only POST routes carry secrets, and they have exact labels, so
 * no other method (HEAD, GET) can reach them under the looser "/api/ss/" rule.
 */
const RATE_LIMITS = [
  { label: 'POST /api/ss/code', maxRequests: 20, duration: 3600, audience: '' },
  { label: 'POST /api/ss/verify', maxRequests: 30, duration: 600, audience: '' },
  { label: 'POST /api/ss/snapshot', maxRequests: 20, duration: 3600, audience: '' },
  { label: 'POST /api/ss/snapshot/find', maxRequests: 30, duration: 600, audience: '' },
  { label: '/api/ss/', maxRequests: 300, duration: 60, audience: '' },
  // Everything else PocketBase offers is not used by the site; keep it tight.
  { label: '/api/', maxRequests: 60, duration: 60, audience: '' },
];

/**
 * Size limits for what a learner may store: room for a site of a thousand lessons (a lesson has
 * about ten steps, and one row more once it is finished).
 */
const MAX_LESSONS = 1000;
const MAX_STEP = 500;
const MAX_ROWS = 12000;
/**
 * The step numbering of the ticks this server stores: the number of rows of STEP_MOVES
 * (src/lib/progress/moves.ts) in the tree it was built from, whose renumbering its migrations
 * (server/pb_migrations/) bring along. A site sends its own with each sync (syncPayload › moves,
 * PocketBaseSync.pull); any other number is refused with 409 "revision" and nothing is stored.
 * Without it a site updated before its server sent ticks in the new numbering, the server kept them
 * under the old one (ticks on tasks never done), and a later migration that moved a step onto an
 * occupied place stopped the server from starting (review O-19). A unit test holds it to
 * STEP_MOVES.length: a new row there means a new server build (docs/FORKING.md › Staying up to date).
 */
const STEP_REVISION = 77;

/** An error text for the log without the email addresses in it (a mail server names the recipient it refused). */
function withoutAddresses(text) {
  return String(text).replace(/[^\s<>"'(),;:@]+@[^\s<>"'(),;:@]+/g, '‹address›');
}

/** Is this the step numbering of this server (STEP_REVISION)? A missing or other number is not. */
function sameRevision(moves) {
  return typeof moves === 'number' && moves === STEP_REVISION;
}
/**
 * A word code keeps the same short text as the card's QR code (src/lib/progress/card.ts
 * encodeProgress, CARD_MAX): never longer than this, however many lessons the site has.
 */
const CARD_MAX = 1800;
/** Lesson numbers on a card: ids start with at most four digits (src/lib/schema.ts). */
const MAX_LESSON_NUMBER = 9999;

const LESSON_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
/**
 * What the site makes (src/lib/progress/card.ts makeWordCode): three folded words and 10-99. A word
 * is 2 to 24 letters with their marks in any alphabet (μηλο, яблоко, 사과), or one letter of a
 * script without small and capital letters (猫).
 */
const CODE_WORD = '(?:[\\p{L}\\p{M}]{2,24}|\\p{Lo})';
const NEW_WORD_CODE = new RegExp(`^${CODE_WORD}-${CODE_WORD}-${CODE_WORD}-[1-9][0-9]$`, 'u');
const ISO = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

/** Lower-case, trimmed email, or null when it does not look like one. */
function normalizeEmail(input) {
  if (typeof input !== 'string') return null;
  const email = input.trim().toLowerCase();
  if (email.length < 6 || email.length > 254) return null;
  if (!/^[^\s@"<>()[\],;:\\]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(email)) return null;
  return email;
}

/** Code as typed: keep the digits only (people type spaces or dashes). */
function normalizeCode(input) {
  if (typeof input !== 'string' && typeof input !== 'number') return null;
  const digits = String(input).replace(/\D/g, '');
  return digits.length === CODE_LENGTH ? digits : null;
}

/**
 * Word codes: lower case, no accents (ą→a, ñ→n, ή→η, a Greek final ς as σ), words in any alphabet
 * joined by single dashes. The same folding as the site (src/lib/progress/card.ts foldWord).
 */
function normalizeWordCode(input) {
  if (typeof input !== 'string') return null;
  const folded = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/ς/g, 'σ')
    .replace(/[^\p{L}\p{M}0-9]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  if (folded.length < 5 || folded.length > 80) return null;
  if (folded.split('-').length < 2) return null;
  return folded;
}

/** PocketBase's date format: "2026-12-13 12:00:00.000Z". */
function pbDate(ms) {
  return new Date(ms).toISOString().replace('T', ' ');
}

/** Parse a PocketBase or ISO date string to ms (NaN when empty). */
function parseDate(s) {
  if (!s) return NaN;
  return Date.parse(String(s).replace(' ', 'T'));
}

function toIso(s) {
  const ms = parseDate(s);
  return isNaN(ms) ? '' : new Date(ms).toISOString();
}

/**
 * Check what a browser sends to sync (src/lib/progress/merge.ts syncPayload):
 * { version: 1, lessons: { id: { doneSteps: [n], tickedAt: { n: iso }, finishedAt? } } }.
 * Only explicit completions are kept: the "I did it" ticks (a step in tickedAt and not in
 * doneSteps had its tick taken away then) and the time a lesson's end was reached. Steps only
 * seen (`seenSteps`, sent by sites from before) are dropped, never stored (finding 14 of the
 * 2026-12-20 review). Returns { version, lessons: { id: { ticks: { n: { done, at } }, finishedAt? } } }
 * or throws an Error with a short reason. Client clocks can be wrong: times in the future become "now".
 */
function cleanProgress(data, nowMs) {
  if (!data || typeof data !== 'object' || data.version !== 1 || !data.lessons || typeof data.lessons !== 'object') {
    throw new Error('progress must be { version: 1, lessons: {...} }');
  }
  const ids = Object.keys(data.lessons);
  if (ids.length > MAX_LESSONS) throw new Error('too many lessons');
  const clamp = (s) => {
    if (typeof s !== 'string' || !ISO.test(s)) return new Date(nowMs).toISOString();
    const ms = parseDate(s);
    return new Date(isNaN(ms) || ms > nowMs ? nowMs : ms).toISOString();
  };
  const step = (n) => {
    if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > MAX_STEP) throw new Error('bad step number');
    return n;
  };
  const lessons = {};
  let rows = 0;
  for (const id of ids) {
    if (!LESSON_ID.test(id)) throw new Error('bad lesson id');
    const l = data.lessons[id];
    if (!l || typeof l !== 'object') throw new Error('bad lesson progress');
    const done = l.doneSteps === undefined ? [] : l.doneSteps;
    const times = l.tickedAt === undefined ? {} : l.tickedAt;
    if (!Array.isArray(done) || !times || typeof times !== 'object' || Array.isArray(times)) throw new Error('bad lesson progress');
    // Checked before the loops: work stays linear in the input size.
    const keys = Object.keys(times);
    if (done.length > MAX_STEP || keys.length > MAX_STEP) throw new Error('too many steps');
    const ticks = {};
    for (const k of keys) {
      if (!/^\d{1,3}$/.test(k)) throw new Error('bad step number');
      ticks[step(Number(k))] = { done: false, at: clamp(times[k]) };
    }
    for (const n of done) {
      const old = ticks[step(n)];
      ticks[n] = { done: true, at: old ? old.at : clamp(undefined) };
    }
    const out = { ticks: ticks };
    if (l.finishedAt !== undefined && l.finishedAt !== null) out.finishedAt = clamp(l.finishedAt);
    rows += Object.keys(ticks).length + (out.finishedAt ? 1 : 0);
    if (rows > MAX_ROWS) throw new Error('too much progress');
    if (Object.keys(ticks).length || out.finishedAt) lessons[id] = out;
  }
  return { version: 1, lessons: lessons };
}

/** "1-3,5": whole numbers from `min` to `max`, single or as a rising range, split by commas. */
function validRanges(text, min, max) {
  const spans = text.split(',');
  for (let i = 0; i < spans.length; i++) {
    const ends = spans[i].split('-');
    if (ends.length > 2) return false;
    for (let j = 0; j < ends.length; j++) if (!/^\d{1,4}$/.test(ends[j])) return false;
    const a = Number(ends[0]);
    const b = ends.length === 2 ? Number(ends[1]) : a;
    if (a < min || b < a || b > max) return false;
  }
  return true;
}

/**
 * What a word code keeps: the card's QR text as the site makes it (src/lib/progress/card.ts
 * encodeProgress), "v4~m8~f=0-21,30~5=1-3,7.2!~12=1-4": the card's revision ("m8", the step moves
 * its numbers follow), lesson numbers, step ranges seen, after "." the steps ticked "I did it",
 * "!" = end reached, "f=" = lessons finished with every task done, without their steps. Older
 * cards ("v3~…" with ticks, "v2~…" without) are taken too. No times, no names, no ids. Returns
 * the text, or null for anything else (another type or version, other characters, too long, a
 * number out of range): the server stores only what a real card holds.
 */
function cleanCardText(input) {
  if (typeof input !== 'string' || input.length > CARD_MAX) return null;
  if (!/^(v[23]|v4~m\d{1,4})(~[0-9f=,!.-]+)+$/.test(input)) return null;
  const v3 = input.charAt(1) !== '2'; // v3 and v4 carry ticks
  const parts = input.split('~');
  // A v4 card's second part is its revision ("m8": the step moves it follows, src/lib/progress/moves.ts).
  for (let i = input.charAt(1) === '4' ? 2 : 1; i < parts.length; i++) {
    const finished = /^f=([0-9,-]+)$/.exec(parts[i]);
    if (finished) {
      if (!validRanges(finished[1], 0, MAX_LESSON_NUMBER)) return null;
      continue;
    }
    const lesson = (v3 ? /^(\d{1,4})=([0-9,-]*)(?:\.([0-9,-]+))?(!?)$/ : /^(\d{1,4})=([0-9,-]*)()(!?)$/).exec(parts[i]);
    if (!lesson) return null;
    const seen = lesson[2];
    const ticked = lesson[3];
    if (seen !== '' && !validRanges(seen, 1, MAX_STEP)) return null;
    if (ticked && !validRanges(ticked, 1, MAX_STEP)) return null;
    // A lesson is on a card when it has steps seen or ticked, or its end was reached ("7=!").
    if (seen === '' && !ticked && lesson[4] !== '!') return null;
  }
  return input;
}

/**
 * A sound card text (cleanCardText) as a word code keeps it: the ticks, the end marker and the
 * "f=" list, never the steps only opened (finding 14 of the 2026-12-20 review, the 2026-12-21
 * recheck: the word code kept the visits the QR code carries). "v4~m8~5=1-3.2!~7=1-4" →
 * "v4~m8~5=.2!" (lesson 7 had only steps opened). Null when nothing is left, or for null. The site
 * sends it so already (src/lib/progress/card.ts › forServer); this keeps an older page's copy the same.
 */
function cardWithoutVisits(card) {
  if (card === null) return null;
  const parts = card.split('~');
  const head = card.charAt(1) === '4' ? 2 : 1;
  const kept = parts.slice(0, head);
  for (let i = head; i < parts.length; i++) {
    if (parts[i].indexOf('f=') === 0) {
      kept.push(parts[i]);
      continue;
    }
    const lesson = /^(\d{1,4})=[0-9,-]*(?:\.([0-9,-]+))?(!?)$/.exec(parts[i]);
    if (!lesson || (!lesson[2] && !lesson[3])) continue; // only steps opened: not kept
    kept.push(lesson[1] + '=' + (lesson[2] ? '.' + lesson[2] : '') + lesson[3]);
  }
  return kept.length > head ? kept.join('~') : null;
}

/** A new card code must look like the ones the site makes (lookups stay lenient). */
function isNewWordCode(code) {
  return typeof code === 'string' && NEW_WORD_CODE.test(code);
}

/** Wrong tries for one email in the last 24 h (codes: [{ tries }]) → may it get a new code? */
function failedTriesBlock(codes) {
  let failed = 0;
  for (const c of codes) failed += Number(c.tries) || 0;
  return failed >= MAX_FAILED_TRIES_PER_DAY;
}

/** Site-wide cap from the environment (a positive whole number), else the default. */
function siteCodeCap(envValue) {
  const n = Number(envValue);
  return n > 0 && n % 1 === 0 ? n : SITE_MAX_CODES_PER_HOUR;
}


/**
 * Server storage, one row per (lesson, step): step 0 = the lesson finished (done_at = when, the
 * first time wins; the site sends it only for a lesson finished by its one rule of done, every task
 * ticked, or finished before we changed it: src/lib/progress/merge.ts › syncPayload, so an end with
 * a task skipped never gets here); any other step = its "I did it" tick, done_at = when it last changed, `undone` = the tick
 * was taken away then (kept, so the learner's other devices learn it).
 */
function progressToRows(progress) {
  const rows = [];
  for (const id of Object.keys(progress.lessons)) {
    const l = progress.lessons[id];
    for (const n of Object.keys(l.ticks || {})) {
      const t = l.ticks[n];
      rows.push({ lesson: id, step: Number(n), done_at: t.at, undone: !t.done });
    }
    if (l.finishedAt) rows.push({ lesson: id, step: 0, done_at: l.finishedAt, undone: false });
  }
  return rows;
}

/** Stored rows → what the browser merges (ProgressData; no steps seen, the server keeps none). */
function rowsToProgress(rows) {
  const lessons = {};
  let updated = '';
  for (const r of rows) {
    // A lesson's end withdrawn (a task of it taken away since, planMerge) says nothing.
    if (r.step === 0 && r.undone) continue;
    const at = toIso(r.done_at);
    const l = lessons[r.lesson] || (lessons[r.lesson] = { seenSteps: [], updatedAt: at });
    if (r.step === 0) l.finishedAt = at;
    else {
      l.tickedAt = l.tickedAt || {};
      l.tickedAt[r.step] = at;
      if (!r.undone) (l.doneSteps = l.doneSteps || []).push(r.step);
    }
    if (at > l.updatedAt) l.updatedAt = at;
    if (at > updated) updated = at;
  }
  for (const id of Object.keys(lessons)) if (lessons[id].doneSteps) lessons[id].doneSteps.sort((a, b) => a - b);
  return { version: 1, lessons: lessons, updatedAt: updated || new Date(0).toISOString() };
}

/**
 * Stored rows and incoming rows → which rows to insert and which to update (council 2026-12-20,
 * the same rule as src/lib/progress/merge.ts mergeProgress). Nothing is ever deleted by a sync.
 * A tick: the later change wins, on the same time the tick; when both say the same, the earlier
 * time stays.
 *
 * The lesson finished (step 0) agrees with its ticks (the second 2026-12-21 recheck): it holds
 * only while no tick of the lesson is taken away. A tick taken away withdraws it (`undone`, kept
 * so the account says so), and a lesson's end that comes in while a tick of it is taken away is
 * not stored. The site sends the end again once every task is ticked (merge.ts › syncPayload); it
 * then holds again, with that time. Otherwise the end keeps its earliest time. The server does not
 * know the lessons' tasks: a lesson with a task never ticked is the site's to leave out, and one
 * finished before we changed it is finished here with fewer ticks than it has tasks now.
 */
function planMerge(existing, incoming) {
  const byKey = {};
  for (const r of existing) byKey[r.lesson + ':' + r.step] = r;
  const insert = [];
  const update = [];
  const ends = [];
  for (const r of incoming) {
    if (r.step === 0) {
      ends.push(r);
      continue;
    }
    const key = r.lesson + ':' + r.step;
    const old = byKey[key];
    if (!old) {
      byKey[key] = r;
      insert.push(r);
      continue;
    }
    const at = parseDate(r.done_at);
    const oldAt = parseDate(old.done_at);
    let wins;
    if (!r.undone === !old.undone) wins = at < oldAt;
    else wins = at > oldAt || (at === oldAt && !r.undone);
    if (wins) {
      const next = { id: old.id, done_at: r.done_at, undone: !!r.undone };
      update.push(next);
      byKey[key] = { lesson: r.lesson, step: r.step, id: old.id, done_at: next.done_at, undone: next.undone };
    }
  }
  // After the ticks: which lessons have a tick taken away now, and since when.
  const takenAway = {};
  for (const key of Object.keys(byKey)) {
    const r = byKey[key];
    if (r.step === 0 || !r.undone) continue;
    const at = parseDate(r.done_at);
    if (!(r.lesson in takenAway) || at > takenAway[r.lesson].at) takenAway[r.lesson] = { at: at, done_at: r.done_at };
  }
  const incomingEnd = {};
  for (const r of ends) incomingEnd[r.lesson] = r;
  const lessonsWithEnd = {};
  for (const key of Object.keys(byKey)) if (byKey[key].step === 0) lessonsWithEnd[byKey[key].lesson] = true;
  for (const lesson of Object.keys(incomingEnd)) lessonsWithEnd[lesson] = true;
  for (const lesson of Object.keys(lessonsWithEnd)) {
    const key = lesson + ':0';
    const old = byKey[key];
    const r = incomingEnd[lesson];
    const away = takenAway[lesson];
    if (away) {
      // Not finished: a stored end is withdrawn, an incoming one is not stored.
      if (old && !old.undone) {
        update.push({ id: old.id, done_at: away.done_at, undone: true });
        byKey[key] = { lesson: lesson, step: 0, id: old.id, done_at: away.done_at, undone: true };
      }
      continue;
    }
    if (!r) continue;
    if (!old) {
      const row = { lesson: lesson, step: 0, done_at: r.done_at, undone: false };
      byKey[key] = row;
      insert.push(row);
    } else if (old.undone || parseDate(r.done_at) < parseDate(old.done_at)) {
      // Finished again (every task ticked once more), or an earlier time for the same end.
      update.push({ id: old.id, done_at: r.done_at, undone: false });
      byKey[key] = { lesson: lesson, step: 0, id: old.id, done_at: r.done_at, undone: false };
    }
  }
  return { insert: insert, update: update, total: Object.keys(byKey).length };
}

/** Fill {CODE}, {MINUTES}, … in an email template (site values were filled at build time). */
function fillEmail(template, vars) {
  return String(template).replace(/\{([A-Z_]+)\}/g, (whole, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : whole,
  );
}


/** The 6-digit code shown in the email, spaced for reading aloud: "123 456". */
function spacedCode(code) {
  return code.slice(0, 3) + ' ' + code.slice(3);
}

/** Retention: an account is idle after this many months without login or sync. */
function purgeCutoffs(nowMs, months) {
  const m = Number(months) > 0 ? Number(months) : 24;
  const day = 24 * 3600 * 1000;
  const deleteBefore = nowMs - Math.round(m * 30.44 * day);
  return {
    months: m,
    /** idle longer than this → delete (if warned at least 14 days ago or mail is off) */
    deleteBefore: deleteBefore,
    /** idle longer than this → send the warning email (30 days before deletion) */
    warnBefore: deleteBefore + 30 * day,
    warnedAtLeast: nowMs - 14 * day,
    /** never-verified sign-ups are removed after a day */
    unverifiedBefore: nowMs - day,
  };
}

/**
 * Pick the language of an email or a text: the asked one when site.json has it, else the site's
 * default language (else its first one). Never a fixed language: a fork's default is its own.
 */
function pickLang(lang, emails) {
  const locales = (emails && emails.locales) || {};
  if (typeof lang === 'string' && Object.prototype.hasOwnProperty.call(locales, lang)) return lang;
  if (emails && emails.defaultLocale) return emails.defaultLocale;
  return Object.keys(locales)[0] || '';
}

/** Paths the public may reach; everything else PocketBase serves answers 404 to them. */
function isPublicPath(path) {
  return String(path).indexOf('/api/ss/') === 0 || path === '/api/health';
}

/** Headers a reverse proxy adds; a request carrying one came through the public proxy. */
const PROXY_HEADERS = ['X-Forwarded-For', 'X-Real-IP', 'Forwarded', 'CF-Connecting-IP', 'True-Client-IP'];

/**
 * The operator (dashboard at /_/, superuser API) reaches the container directly, through an SSH
 * tunnel to 127.0.0.1:8090: from a loopback or private address and with no proxy header.
 * Visitors come through the HTTPS proxy, which always adds X-Forwarded-For (docs/FORKING.md).
 */
function isOperatorRequest(remoteAddr, proxyHeaderValues) {
  for (const v of proxyHeaderValues) if (v) return false;
  let host = String(remoteAddr || '');
  const bracket = host.match(/^\[([^\]]+)\]/);
  if (bracket) host = bracket[1];
  else if (host.split(':').length === 2) host = host.split(':')[0];
  host = host.toLowerCase().replace(/^::ffff:/, '');
  if (host === '::1') return true;
  if (/^f[cd][0-9a-f]{2}:/.test(host)) return true;
  const m = host.match(/^(\d+)\.(\d+)\.\d+\.\d+$/);
  if (!m) return false;
  const a = Number(m[1]);
  const b = Number(m[2]);
  return a === 127 || a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}

module.exports = {
  CODE_LENGTH,
  CODE_TTL_MINUTES,
  MAX_TRIES,
  RESEND_SECONDS,
  MAX_CODES_PER_HOUR,
  MAX_FAILED_TRIES_PER_DAY,
  SITE_MAX_CODES_PER_HOUR,
  BODY_LIMITS,
  RATE_LIMITS,
  MAX_LESSONS,
  MAX_ROWS,
  STEP_REVISION,
  sameRevision,
  withoutAddresses,
  CARD_MAX,
  normalizeEmail,
  normalizeCode,
  normalizeWordCode,
  pbDate,
  parseDate,
  cleanProgress,
  progressToRows,
  rowsToProgress,
  planMerge,
  fillEmail,
  spacedCode,
  purgeCutoffs,
  pickLang,
  cleanCardText,
  cardWithoutVisits,
  isNewWordCode,
  failedTriesBlock,
  siteCodeCap,
  isPublicPath,
  PROXY_HEADERS,
  isOperatorRequest,
};
