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
  snapshot: 16384,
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
const MAX_SNAPSHOT_BYTES = 8000;

const LESSON_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
/** What the site makes (src/lib/progress/card.ts makeWordCode): three folded words and 10-99. */
const NEW_WORD_CODE = /^[a-z]{2,24}-[a-z]{2,24}-[a-z]{2,24}-[1-9][0-9]$/;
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

/** Word codes: lower case, no accents (ą→a, ñ→n), words joined by single dashes. */
function normalizeWordCode(input) {
  if (typeof input !== 'string') return null;
  const folded = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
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
 * Check what a browser sends as progress ({ version: 1, lessons: { id: { seenSteps, finishedAt? } } }).
 * Returns a clean copy or throws an Error with a short reason. Client clocks can be wrong:
 * times in the future become "now".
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
  const lessons = {};
  let rows = 0;
  for (const id of ids) {
    if (!LESSON_ID.test(id)) throw new Error('bad lesson id');
    const l = data.lessons[id];
    if (!l || typeof l !== 'object' || !Array.isArray(l.seenSteps)) throw new Error('bad lesson progress');
    // Checked before the loop, and deduped with an object: work stays linear in the input size.
    if (l.seenSteps.length > MAX_STEP) throw new Error('too many steps');
    const seen = {};
    const steps = [];
    for (const n of l.seenSteps) {
      if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > MAX_STEP) throw new Error('bad step number');
      if (!seen[n]) {
        seen[n] = true;
        steps.push(n);
      }
    }
    steps.sort((a, b) => a - b);
    rows += steps.length;
    if (rows > MAX_ROWS) throw new Error('too much progress');
    const out = { seenSteps: steps, updatedAt: clamp(l.updatedAt) };
    if (l.finishedAt !== undefined && l.finishedAt !== null) out.finishedAt = clamp(l.finishedAt);
    if (out.finishedAt) rows += 1;
    lessons[id] = out;
  }
  if (rows > MAX_ROWS) throw new Error('too much progress');
  return { version: 1, lessons: lessons, updatedAt: clamp(data.updatedAt) };
}

/**
 * A progress card keeps no times (they could tell when someone studied): every date becomes the
 * day the card was made, so "finished" stays "finished" and nothing else is stored.
 */
function stripCardTimes(progress, nowMs) {
  const day = new Date(nowMs).toISOString().slice(0, 10) + 'T00:00:00.000Z';
  const lessons = {};
  for (const id of Object.keys(progress.lessons)) {
    const l = progress.lessons[id];
    const out = { seenSteps: l.seenSteps.slice(), updatedAt: day };
    if (l.finishedAt) out.finishedAt = day;
    lessons[id] = out;
  }
  return { version: 1, lessons: lessons, updatedAt: day };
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
 * Server storage is one row per finished step: (lesson, step, done_at).
 * Step 0 is the lesson's "finished" marker.
 */
function progressToRows(progress) {
  const rows = [];
  for (const id of Object.keys(progress.lessons)) {
    const l = progress.lessons[id];
    for (const n of l.seenSteps) rows.push({ lesson: id, step: n, done_at: l.updatedAt });
    if (l.finishedAt) rows.push({ lesson: id, step: 0, done_at: l.finishedAt });
  }
  return rows;
}

function rowsToProgress(rows) {
  const lessons = {};
  let updated = '';
  for (const r of rows) {
    const at = toIso(r.done_at);
    const l = lessons[r.lesson] || (lessons[r.lesson] = { seenSteps: [], updatedAt: at });
    if (r.step === 0) l.finishedAt = at;
    else if (l.seenSteps.indexOf(r.step) === -1) l.seenSteps.push(r.step);
    if (at > l.updatedAt) l.updatedAt = at;
    if (at > updated) updated = at;
  }
  for (const id of Object.keys(lessons)) lessons[id].seenSteps.sort((a, b) => a - b);
  return { version: 1, lessons: lessons, updatedAt: updated || new Date(0).toISOString() };
}

/**
 * Union of stored rows and incoming rows: which rows to insert and which to update.
 * Nothing is ever removed by a sync; a finished marker keeps the earliest time.
 */
function planMerge(existing, incoming) {
  const byKey = {};
  for (const r of existing) byKey[r.lesson + ':' + r.step] = r;
  const insert = [];
  const update = [];
  for (const r of incoming) {
    const key = r.lesson + ':' + r.step;
    const old = byKey[key];
    if (!old) {
      byKey[key] = r;
      insert.push(r);
    } else if (r.step === 0 && parseDate(r.done_at) < parseDate(old.done_at)) {
      update.push({ id: old.id, done_at: r.done_at });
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

/** Pick the email language: the asked one when we have templates for it, else the default. */
function pickLang(lang, emails) {
  if (typeof lang === 'string' && emails && emails.locales && Object.prototype.hasOwnProperty.call(emails.locales, lang)) return lang;
  return emails && emails.defaultLocale ? emails.defaultLocale : 'en';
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
  MAX_SNAPSHOT_BYTES,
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
  stripCardTimes,
  isNewWordCode,
  failedTriesBlock,
  siteCodeCap,
  isPublicPath,
  PROXY_HEADERS,
  isOperatorRequest,
};
