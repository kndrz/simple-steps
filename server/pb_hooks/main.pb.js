/// <reference path="../pb_data/types.d.ts" />
/**
 * Simple Steps backend (optional "save my progress"). Handlers live in lib/app.js;
 * PocketBase isolates every handler, so each one require()s it.
 */

onBootstrap((e) => {
  e.next();
  require(`${__hooks}/lib/app.js`).applySettings(e.app);
});

// The public sees only /api/ss/* and /api/health. Everything else PocketBase serves (dashboard
// /_/, collections, realtime, its own auth routes) answers 404, unless the request comes straight
// from the operator's machine (SSH tunnel, no proxy header): see core.isOperatorRequest.
routerUse((e) => {
  const core = require(`${__hooks}/lib/core.js`);
  if (core.isPublicPath(e.request.url.path)) return e.next();
  const extra = ($os.getenv('TRUSTED_PROXY_HEADERS') || '').split(',');
  const headers = core.PROXY_HEADERS.concat(extra)
    .map((h) => h.trim())
    .filter((h) => h)
    .map((h) => e.request.header.get(h));
  if (core.isOperatorRequest(e.request.remoteAddr, headers)) return e.next();
  return e.json(404, { reason: 'not-found' });
});

const auth = $apis.requireAuth('users');
// Body limits per route (PocketBase's default is 32 MB): see core.BODY_LIMITS.
const limits = require(`${__hooks}/lib/core.js`).BODY_LIMITS;
const small = $apis.bodyLimit(limits.small);

routerAdd('POST', '/api/ss/code', (e) => require(`${__hooks}/lib/app.js`).requestCode(e), small);
routerAdd('POST', '/api/ss/verify', (e) => require(`${__hooks}/lib/app.js`).verifyCode(e), small);
routerAdd('POST', '/api/ss/refresh', (e) => require(`${__hooks}/lib/app.js`).refresh(e), auth, small);
routerAdd('POST', '/api/ss/logout', (e) => require(`${__hooks}/lib/app.js`).logout(e), auth, small);
routerAdd('GET', '/api/ss/progress', (e) => require(`${__hooks}/lib/app.js`).getProgress(e), auth);
routerAdd('PUT', '/api/ss/progress', (e) => require(`${__hooks}/lib/app.js`).putProgress(e), auth, $apis.bodyLimit(limits.progress));
routerAdd('GET', '/api/ss/export', (e) => require(`${__hooks}/lib/app.js`).exportAccount(e), auth);
routerAdd('DELETE', '/api/ss/account', (e) => require(`${__hooks}/lib/app.js`).deleteAccount(e), auth, small);
routerAdd('POST', '/api/ss/snapshot', (e) => require(`${__hooks}/lib/app.js`).createSnapshot(e), $apis.bodyLimit(limits.snapshot));
routerAdd('POST', '/api/ss/snapshot/find', (e) => require(`${__hooks}/lib/app.js`).findSnapshot(e), small);

// Daily at 03:30 (server time): retention rules from docs/ROPA.md.
cronAdd('simple-steps-purge', '30 3 * * *', () => {
  require(`${__hooks}/lib/app.js`).purge($app);
});

// Same job by hand: `pocketbase simple-steps-purge`.
$app.rootCmd.addCommand(
  new Command({
    use: 'simple-steps-purge',
    short: 'Delete expired codes, unverified sign-ups, idle accounts and old progress cards now',
    run: () => {
      const counts = require(`${__hooks}/lib/app.js`).purge($app);
      console.log(JSON.stringify(counts));
    },
  }),
);

// PocketBase's own email flows are not used: they would send English emails nobody asked for.
// Requests for them answer "204 No Content" whether the address has an account or not (a 403
// for existing accounts only would tell strangers who signed up). The proxy and routerUse
// above already keep them away from the public; this is the second wall.
const quietlyIgnore = (e) => e.noContent(204);
onRecordRequestOTPRequest(quietlyIgnore, 'users');
onRecordRequestVerificationRequest(quietlyIgnore, 'users');
onRecordRequestPasswordResetRequest(quietlyIgnore, 'users');
const notUsed = () => {
  throw new ForbiddenError('Not used on this site.');
};
onRecordRequestEmailChangeRequest(notUsed, 'users');
onRecordAuthWithPasswordRequest(notUsed, 'users');
