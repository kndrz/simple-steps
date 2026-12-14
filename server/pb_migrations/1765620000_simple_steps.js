/// <reference path="../pb_data/types.d.ts" />
/**
 * Simple Steps data model. Deliberately tiny (GDPR data minimisation, docs/ROPA.md):
 *   users        email + verified flag (+ last activity, for the inactive-account purge)
 *   progress     user, lesson id, step number (0 = lesson finished), done_at
 *   login_codes  hashed 6-digit codes: 10 minutes, single use, 5 tries (kept 24 h for the send limits)
 *   snapshots    printable progress card: word code → finished steps (no user, no email)
 * No API rules: browsers only use the /api/ss/* routes in pb_hooks/main.pb.js.
 */
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users');
    for (const name of ['name', 'avatar']) {
      if (users.fields.getByName(name)) users.fields.removeByName(name);
    }
    users.fields.add(new DateField({ name: 'active_at' }));
    users.fields.add(new DateField({ name: 'warned_at' }));
    users.listRule = null;
    users.viewRule = null;
    users.createRule = null;
    users.updateRule = null;
    users.deleteRule = null;
    users.manageRule = null;
    users.authRule = '';
    users.passwordAuth.enabled = false;
    users.otp.enabled = false; // codes come from /api/ss/code (own limits, own emails per language)
    users.mfa.enabled = false;
    users.oauth2.enabled = false;
    users.authAlert.enabled = false;
    users.authToken.duration = 90 * 24 * 3600; // renewed on every visit while logged in
    app.save(users);

    const progress = new Collection({
      type: 'base',
      name: 'progress',
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: 'relation', name: 'user', collectionId: users.id, cascadeDelete: true, maxSelect: 1, required: true },
        { type: 'text', name: 'lesson', required: true, max: 64, pattern: '^[a-z0-9][a-z0-9-]*$' },
        { type: 'number', name: 'step', min: 0, max: 500, onlyInt: true },
        { type: 'date', name: 'done_at', required: true },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_progress_user_lesson_step ON progress (user, lesson, step)'],
    });
    app.save(progress);

    const codes = new Collection({
      type: 'base',
      name: 'login_codes',
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: 'relation', name: 'user', collectionId: users.id, cascadeDelete: true, maxSelect: 1, required: true },
        { type: 'text', name: 'code_hash', required: true, hidden: true, max: 128 },
        { type: 'number', name: 'tries', min: 0, onlyInt: true },
        { type: 'bool', name: 'used' },
        { type: 'date', name: 'expires', required: true },
        { type: 'autodate', name: 'created', onCreate: true, onUpdate: false },
      ],
      indexes: ['CREATE INDEX idx_login_codes_user ON login_codes (user)'],
    });
    app.save(codes);

    const snapshots = new Collection({
      type: 'base',
      name: 'snapshots',
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: 'text', name: 'code', required: true, max: 80, pattern: '^[a-z0-9]+(-[a-z0-9]+)+$' },
        { type: 'json', name: 'data', required: true, maxSize: 8000 },
        { type: 'date', name: 'used_at' },
        { type: 'autodate', name: 'created', onCreate: true, onUpdate: false },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_snapshots_code ON snapshots (code)'],
    });
    app.save(snapshots);
  },
  (app) => {
    for (const name of ['snapshots', 'login_codes', 'progress']) {
      try {
        app.delete(app.findCollectionByNameOrId(name));
      } catch (_) {
        /* already gone */
      }
    }
    const users = app.findCollectionByNameOrId('users');
    for (const name of ['active_at', 'warned_at']) {
      if (users.fields.getByName(name)) users.fields.removeByName(name);
    }
    app.save(users);
  },
);
