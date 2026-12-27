/// <reference path="../../pb_data/types.d.ts" />
/**
 * Route handlers and jobs for Simple Steps. Loaded with require() inside each handler
 * (PocketBase runs every handler in its own isolated JS context).
 *
 * Everything the browser can do:
 *   POST   /api/ss/code       { email, lang }  → send a 6-digit code (creates the account if new)
 *   POST   /api/ss/verify     { email, code }  → { token, record } (PocketBase auth token)
 *   POST   /api/ss/refresh                     → new token (keeps the session alive)
 *   POST   /api/ss/logout                      → ends every login key of this account
 *   GET    /api/ss/progress                    → ProgressData: ticks and finished lessons (no steps seen)
 *   PUT    /api/ss/progress   SyncProgress     → each tick keeps its later change; returns the above
 *   GET    /api/ss/export?lang=xx              → everything we hold about this learner
 *   DELETE /api/ss/account                     → erase account + progress at once
 *   POST   /api/ss/snapshot   { code, card }   → store a progress card's QR text (no account needed)
 *   POST   /api/ss/snapshot/find { code }      → { card } for a word code ({ version: 1, lessons }
 *                                                for cards stored before; POST: the code never
 *                                                shows up in a URL or log)
 * Everything else PocketBase offers answers 404 to the public (operatorOnly in main.pb.js).
 */
const core = require(`${__hooks}/lib/core.js`);

/**
 * The level of this server's own log messages (slog: 0 info, 4 warn, 8 error). PocketBase writes
 * every refused request (404, 413, 429 …) as an error row of up to 15 KB, the URL and headers being
 * the visitor's: with those in the log, one visitor filled the disk (review O-18). logs.minLevel
 * stands above them (settings()), so only messages written at this level are kept.
 */
const OWN_LOG_LEVEL = 12;

/** A message of this server's own in the log (a failed email, a limit reached, a setting missing). */
function report(app, message, ...attrs) {
  app.logger().log(null, OWN_LOG_LEVEL, message, ...attrs);
}

function env(name, fallback) {
  const v = $os.getenv(name);
  return v === '' || v === undefined || v === null ? fallback : v;
}

/** site.json, built by `npm run build:server` from site.config.yaml + content/<lang>/emails/. */
function emails() {
  const dir = env('SS_GENERATED_DIR', `${__hooks}/../generated`);
  try {
    return JSON.parse(toString($os.readFile(`${dir}/site.json`)));
  } catch (err) {
    report($app, 'simple-steps: site.json missing, run `npm run build:server`', 'dir', dir);
    return null;
  }
}

function mailReady(app) {
  return app.settings().smtp.enabled && emails() !== null;
}

function sendMail(app, to, lang, name, vars) {
  const all = emails();
  if (!all) throw new Error('email templates missing');
  const l = core.pickLang(lang, all);
  const tpl = all.locales[l][name];
  if (!tpl) throw new Error(`email template ${name} missing for ${l}`);
  const message = new MailerMessage({
    from: { address: app.settings().meta.senderAddress, name: all.locales[l].siteName },
    to: [{ address: to }],
    subject: core.fillEmail(tpl.subject, vars),
    text: core.fillEmail(tpl.text, vars),
    html: core.fillEmail(tpl.html, vars),
  });
  app.newMailClient().send(message);
}

/** Apply deployment settings from the environment on every start (docs/FORKING.md). */
function applySettings(app) {
  const s = app.settings();
  const all = emails();
  const siteName = all ? all.locales[all.defaultLocale].siteName : 'Simple Steps';
  s.meta.appName = siteName.slice(0, 255);
  if (env('SITE_ORIGIN', '')) s.meta.appURL = env('SITE_ORIGIN', '');
  if (env('SMTP_FROM', '')) s.meta.senderAddress = env('SMTP_FROM', '');
  s.meta.senderName = siteName.slice(0, 255);
  s.meta.hideControls = true;

  const host = env('SMTP_HOST', '');
  s.smtp.enabled = host !== '';
  s.smtp.host = host;
  s.smtp.port = Number(env('SMTP_PORT', '587'));
  s.smtp.username = env('SMTP_USERNAME', '');
  s.smtp.password = env('SMTP_PASSWORD', '');
  s.smtp.tls = env('SMTP_TLS', 'false') === 'true'; // true = implicit TLS (port 465); false = STARTTLS when offered
  s.smtp.authMethod = env('SMTP_AUTH_METHOD', 'PLAIN');
  s.smtp.localName = env('SMTP_LOCAL_NAME', '');

  s.rateLimits.enabled = true;
  s.rateLimits.rules = core.RATE_LIMITS;

  // Logs: this server's own messages only (a failed email, a limit hit), no IP, no account id, 7
  // days. Requests are not logged at all, refused ones neither (GDPR minimisation; rate limits see
  // IPs in memory only; a refused request's row let one visitor fill the disk: OWN_LOG_LEVEL).
  s.logs.maxDays = Number(env('LOG_MAX_DAYS', '7'));
  s.logs.minLevel = OWN_LOG_LEVEL - 3; // above PocketBase's error level (8), below ours
  s.logs.logIP = false;
  s.logs.logAuthId = false;

  const proxy = env('TRUSTED_PROXY_HEADERS', '');
  s.trustedProxy.headers = proxy ? proxy.split(',').map((h) => h.trim()) : [];
  s.trustedProxy.useLeftmostIP = false;
  s.batch.enabled = false;
  app.save(s);
  // One row per start: the log works, and keeps only this server's own messages (tests/e2e-sync/y-load.spec.ts).
  report(app, 'simple-steps: started; the log keeps this server\'s own messages only');
  if (!s.smtp.enabled) report(app, 'simple-steps: SMTP_HOST not set, login codes cannot be sent');
  if (!env('CODE_HASH_SECRET', '')) {
    report(app, 'simple-steps: CODE_HASH_SECRET not set, login codes are stored as plain SHA-256 hashes');
  }
}

/**
 * Login codes are stored only as a hash. With CODE_HASH_SECRET (recommended) it is an HMAC, so a
 * copied database alone does not let anyone try the million codes offline.
 */
function codeHash(userId, code) {
  const secret = env('CODE_HASH_SECRET', '');
  return secret ? $security.hs256(`${userId}:${code}`, secret) : $security.sha256(`${userId}:${code}`);
}
const nowMs = () => Date.now();

function findUser(app, email) {
  try {
    return app.findAuthRecordByEmail('users', email);
  } catch (_) {
    return null;
  }
}

function touch(app, user) {
  const last = core.parseDate(user.getString('active_at'));
  if (!isNaN(last) && nowMs() - last < 12 * 3600 * 1000 && !user.getString('warned_at')) return;
  user.set('active_at', core.pbDate(nowMs()));
  user.set('warned_at', '');
  app.save(user);
}

function body(e) {
  const b = e.requestInfo().body;
  return b && typeof b === 'object' ? b : {};
}

function requestCode(e) {
  const app = e.app;
  const b = body(e);
  const email = core.normalizeEmail(b.email);
  if (!email) return e.json(400, { reason: 'email' });
  if (!mailReady(app)) return e.json(503, { reason: 'mail-off' });

  // Check the limits and store the code in one transaction: PocketBase runs write transactions
  // one at a time, so parallel requests cannot all pass the same check.
  const now = nowMs();
  const code = $security.randomStringWithAlphabet(core.CODE_LENGTH, '0123456789');
  let refusal = null;
  let codeId = '';
  app.runInTransaction((tx) => {
    const sent = tx.countRecords('login_codes', $dbx.exp('created > {:since}', { since: core.pbDate(now - 3600 * 1000) }));
    const cap = core.siteCodeCap(env('MAX_CODE_EMAILS_PER_HOUR', ''));
    if (sent >= cap) {
      report(app, 'simple-steps: site-wide limit of code emails per hour reached', 'limit', cap);
      refusal = [503, { reason: 'busy' }];
      return;
    }
    let user = findUser(tx, email);
    if (!user) {
      user = new Record(tx.findCollectionByNameOrId('users'));
      user.setEmail(email);
      user.setRandomPassword();
      user.setVerified(false);
      tx.save(user);
    }
    const today = tx.findRecordsByFilter('login_codes', 'user = {:user} && created > {:since}', '-created', 500, 0, {
      user: user.id,
      since: core.pbDate(now - 24 * 3600 * 1000),
    });
    if (core.failedTriesBlock(today.map((c) => ({ tries: c.getInt('tries') })))) {
      refusal = [429, { reason: 'locked' }];
      return;
    }
    const hourAgo = now - 3600 * 1000;
    const recent = today.filter((c) => core.parseDate(c.getString('created')) > hourAgo);
    // Wait a minute between codes, unless the last one was already used to log in (other device).
    if (recent.length > 0 && !recent[0].getBool('used')) {
      const ago = (now - core.parseDate(recent[0].getString('created'))) / 1000;
      if (ago < core.RESEND_SECONDS) {
        refusal = [429, { reason: 'wait', seconds: Math.ceil(core.RESEND_SECONDS - ago) }];
        return;
      }
    }
    if (recent.length >= core.MAX_CODES_PER_HOUR) {
      refusal = [429, { reason: 'too-many' }];
      return;
    }
    const rec = new Record(tx.findCollectionByNameOrId('login_codes'));
    rec.set('user', user.id);
    rec.set('code_hash', codeHash(user.id, code));
    rec.set('tries', 0);
    rec.set('expires', core.pbDate(now + core.CODE_TTL_MINUTES * 60 * 1000));
    tx.save(rec);
    codeId = rec.id;
  });
  if (refusal) return e.json(refusal[0], refusal[1]);

  try {
    sendMail(app, email, b.lang, 'login-code', {
      CODE: code,
      CODE_SPACED: core.spacedCode(code),
      MINUTES: core.CODE_TTL_MINUTES,
    });
  } catch (err) {
    try {
      app.delete(app.findRecordById('login_codes', codeId));
    } catch (_) {
      /* already gone */
    }
    report(app, 'simple-steps: could not send login code', 'error', core.withoutAddresses(err));
    return e.json(502, { reason: 'send' });
  }
  return e.json(200, { ok: true, minutes: core.CODE_TTL_MINUTES });
}

function verifyCode(e) {
  const app = e.app;
  const b = body(e);
  const email = core.normalizeEmail(b.email);
  const code = core.normalizeCode(b.code);
  if (!email) return e.json(400, { reason: 'email' });
  if (!code) return e.json(400, { reason: 'format' });
  const user = findUser(app, email);
  if (!user) return e.json(400, { reason: 'expired' });

  // Find, compare and count the try in one transaction (PocketBase runs them one at a time):
  // 5 tries per code stays 5 even when hundreds of guesses arrive at once.
  const hash = codeHash(user.id, code);
  let answer = null;
  app.runInTransaction((tx) => {
    const now = core.pbDate(nowMs());
    const active = tx.findRecordsByFilter(
      'login_codes',
      'user = {:user} && expires > {:now} && tries < {:max}',
      '-created',
      20,
      0,
      { user: user.id, now: now, max: core.MAX_TRIES },
    );
    if (active.length === 0) {
      answer = [400, { reason: 'expired' }];
      return;
    }
    const match = active.some((c) => $security.equal(c.getString('code_hash'), hash));
    if (!match) {
      let left = core.MAX_TRIES;
      for (const c of active) {
        const tries = c.getInt('tries') + 1;
        left = Math.min(left, core.MAX_TRIES - tries);
        c.set('tries', tries); // kept (dead) so the per-email send limits still count it
        tx.save(c);
      }
      answer = [400, { reason: left > 0 ? 'wrong' : 'tries', left: Math.max(left, 0) }];
      return;
    }
    // Single use: every open code of this user expires now (rows stay for the send limits).
    for (const c of active) {
      c.set('used', true);
      c.set('expires', now);
      tx.save(c);
    }
    const u = tx.findRecordById('users', user.id);
    u.setVerified(true);
    u.set('active_at', now);
    u.set('warned_at', '');
    tx.save(u);
  });
  if (answer) return e.json(answer[0], answer[1]);
  return $apis.recordAuthResponse(e, app.findRecordById('users', user.id), 'otp');
}

function refresh(e) {
  touch(e.app, e.auth);
  return $apis.recordAuthResponse(e, e.auth, '');
}

/** Log out: a new token key ends every login key of this account (this device and others). */
function logout(e) {
  e.auth.refreshTokenKey();
  e.app.save(e.auth);
  return e.noContent(204);
}

/**
 * An account's progress rows as plain values, straight from SQL: as Record objects a full account
 * took about 49 MB a read, and nine parallel reads of one account stopped the server in its 512 MB
 * (review O-18; tests/e2e-sync/hardening.spec.ts measures it).
 */
function progressRows(app, userId) {
  const rows = arrayOf(new DynamicModel({ id: '', lesson: '', step: 0, done_at: '', undone: false }));
  app
    .db()
    .newQuery('SELECT id, lesson, step, done_at, undone FROM progress WHERE user = {:user} ORDER BY lesson, step LIMIT {:limit}')
    .bind({ user: userId, limit: core.MAX_ROWS + 1 })
    .all(rows);
  const out = [];
  for (const r of rows) out.push({ id: r.id, lesson: r.lesson, step: r.step, done_at: r.done_at, undone: r.undone });
  return out;
}

/**
 * Answers 409 and says true when the site's step numbering is not this server's (core.STEP_REVISION,
 * review O-19): the caller then stops, so nothing is read or stored. e.json() gives back no value once
 * it has written the answer, so its result cannot tell the caller to stop.
 */
function otherRevision(e, moves) {
  if (core.sameRevision(moves)) return false;
  e.json(409, { reason: 'revision', moves: core.STEP_REVISION });
  return true;
}

function getProgress(e) {
  if (otherRevision(e, Number(e.request.url.query().get('moves') || NaN))) return;
  touch(e.app, e.auth);
  return e.json(200, core.rowsToProgress(progressRows(e.app, e.auth.id)));
}

function putProgress(e) {
  const app = e.app;
  const sent = body(e);
  if (otherRevision(e, sent && sent.moves)) return;
  let clean;
  try {
    clean = core.cleanProgress(sent, nowMs());
  } catch (err) {
    return e.json(400, { reason: 'progress', message: String(err.message || err) });
  }
  const userId = e.auth.id;
  const plan = core.planMerge(progressRows(app, userId), core.progressToRows(clean));
  if (plan.total > core.MAX_ROWS) return e.json(413, { reason: 'too-much' });
  if (plan.insert.length || plan.update.length) {
    app.runInTransaction((tx) => {
      const col = tx.findCollectionByNameOrId('progress');
      for (const r of plan.insert) {
        const rec = new Record(col);
        rec.set('user', userId);
        rec.set('lesson', r.lesson);
        rec.set('step', r.step);
        rec.set('done_at', core.pbDate(core.parseDate(r.done_at)));
        rec.set('undone', !!r.undone);
        tx.save(rec);
      }
      for (const u of plan.update) {
        const rec = tx.findRecordById('progress', u.id);
        rec.set('done_at', core.pbDate(core.parseDate(u.done_at)));
        rec.set('undone', !!u.undone);
        tx.save(rec);
      }
    });
  }
  touch(app, e.auth);
  return e.json(200, core.rowsToProgress(progressRows(app, userId)));
}

function exportAccount(e) {
  const u = e.auth;
  // The page asks in its own language (?lang=); the text comes from locales/<lang>.json via site.json.
  const all = emails();
  const lang = core.pickLang(e.request.url.query().get('lang'), all);
  return e.json(200, {
    exportedAt: new Date().toISOString(),
    about: all && all.locales[lang] ? all.locales[lang].exportAbout || '' : '',
    account: {
      email: u.email(),
      verified: u.verified(),
      created: u.getString('created'),
      updated: u.getString('updated'),
      lastActive: u.getString('active_at'),
      inactivityWarningSent: u.getString('warned_at'),
    },
    // Step 0: the lesson finished (undone: withdrawn, a task taken away since); any other step: its "I did it" tick (undone: taken away then).
    progress: progressRows(e.app, u.id).map((r) => ({ lesson: r.lesson, step: r.step, done_at: r.done_at, undone: r.undone })),
    // The codes themselves are never stored (only a hash, left out here).
    loginCodes: e.app
      .findRecordsByFilter('login_codes', 'user = {:user}', '-created', 500, 0, { user: u.id })
      .map((c) => ({ created: c.getString('created'), expires: c.getString('expires'), tries: c.getInt('tries'), used: c.getBool('used') })),
  });
}

function deleteAccount(e) {
  // progress and login_codes go with it (cascadeDelete).
  e.app.delete(e.auth);
  return e.noContent(204);
}

function createSnapshot(e) {
  const app = e.app;
  const b = body(e);
  const code = core.normalizeWordCode(b.code);
  if (!code || !core.isNewWordCode(code)) return e.json(400, { reason: 'code' });
  // The text of the card's QR code (at most core.CARD_MAX characters), never anything else, and
  // of it only the ticks and finished lessons: the steps only opened are not kept.
  const card = core.cardWithoutVisits(core.cleanCardText(b.card));
  if (card === null) return e.json(400, { reason: 'progress' });
  try {
    app.findFirstRecordByFilter('snapshots', 'code = {:code}', { code: code });
    return e.json(409, { reason: 'taken' });
  } catch (_) {
    /* free */
  }
  const rec = new Record(app.findCollectionByNameOrId('snapshots'));
  rec.set('code', code);
  rec.set('data', { card: card });
  rec.set('used_at', core.pbDate(nowMs()));
  try {
    app.save(rec);
  } catch (_) {
    return e.json(409, { reason: 'taken' }); // the same code saved a moment ago (unique index)
  }
  return e.json(201, { code: code });
}

function findSnapshot(e) {
  const app = e.app;
  const code = core.normalizeWordCode(body(e).code);
  if (!code) return e.json(404, { reason: 'unknown' });
  let rec;
  try {
    rec = app.findFirstRecordByFilter('snapshots', 'code = {:code}', { code: code });
  } catch (_) {
    return e.json(404, { reason: 'unknown' });
  }
  rec.set('used_at', core.pbDate(nowMs()));
  app.save(rec);
  return e.json(200, JSON.parse(toString(rec.get('data'))));
}

/** Daily job: expired codes, never-verified sign-ups, idle accounts (warn, then delete), old cards. */
function purge(app) {
  const site = emails();
  const c = core.purgeCutoffs(nowMs(), env('PURGE_INACTIVE_MONTHS', site ? String(site.inactiveAccountMonths) : '24'));
  const d = core.pbDate;
  const counts = { codes: 0, unverified: 0, warned: 0, deleted: 0, snapshots: 0 };
  const each = (col, filter, params, fn) => {
    for (;;) {
      const batch = app.findRecordsByFilter(col, filter, '', 200, 0, params);
      if (batch.length === 0) return;
      let changed = 0;
      for (const r of batch) changed += fn(r) ? 1 : 0;
      if (changed === 0) return;
    }
  };
  each('login_codes', 'created < {:t}', { t: d(nowMs() - 24 * 3600 * 1000) }, (r) => (app.delete(r), counts.codes++, true));
  each('users', 'verified = false && created < {:t}', { t: d(c.unverifiedBefore) }, (r) => (app.delete(r), counts.unverified++, true));

  const idle = "((active_at != '' && active_at < {:t}) || (active_at = '' && created < {:t}))";
  const mail = mailReady(app);
  if (mail) {
    each('users', `verified = true && warned_at = '' && ${idle}`, { t: d(c.warnBefore) }, (u) => {
      try {
        sendMail(app, u.email(), '', 'inactive-warning', { MONTHS: c.months, DAYS: 30 });
      } catch (err) {
        report(app, 'simple-steps: inactivity warning not sent', 'error', core.withoutAddresses(err));
        return false;
      }
      u.set('warned_at', d(nowMs()));
      app.save(u);
      counts.warned++;
      return true;
    });
  }
  const deletable = mail ? `${idle} && warned_at != '' && warned_at < {:w}` : idle;
  each('users', deletable, { t: d(c.deleteBefore), w: d(c.warnedAtLeast) }, (u) => (app.delete(u), counts.deleted++, true));
  each(
    'snapshots',
    "((used_at != '' && used_at < {:t}) || (used_at = '' && created < {:t}))",
    { t: d(c.deleteBefore) },
    (r) => (app.delete(r), counts.snapshots++, true),
  );
  report(app, 'simple-steps: purge done', 'months', c.months, 'counts', JSON.stringify(counts));
  return counts;
}

module.exports = {
  applySettings,
  requestCode,
  verifyCode,
  refresh,
  logout,
  getProgress,
  putProgress,
  exportAccount,
  deleteAccount,
  createSnapshot,
  findSnapshot,
  purge,
};
