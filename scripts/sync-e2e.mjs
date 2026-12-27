#!/usr/bin/env node
/**
 * Browser tests for the optional backend, with no Docker needed:
 *   1. fetch PocketBase + mailpit (fake SMTP) for this OS, checksums from server/binaries.json
 *   2. build the site with saving progress switched on (dist-sync/, backend on 127.0.0.1)
 *   3. start mailpit and PocketBase (through server/entrypoint.sh, like the container)
 *   4. run tests/e2e-sync/ with Playwright, then stop everything
 * Part of `npm run gate`.
 */
import { execFileSync, spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, openSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { connect } from 'node:net';
import { join, resolve } from 'node:path';
import { parse, stringify } from 'yaml';
import { buildEmails } from './lib/emails.mjs';
import { parseConfig } from '../src/lib/config.ts';
import { ownPort } from './lib/port.mjs';

const root = resolve('.');
const cache = join(root, '.cache');
const work = join(cache, 'sync-e2e');
// Ports follow the checkout folder (like the other browser checks), so parallel worktrees
// never talk to each other's site, backend or mailbox. Even and odd slots never collide.
const ports = {
  site: ownPort(0) + 10000,
  backend: ownPort(1) + 10000,
  smtp: ownPort(0) + 30000,
  mailpit: ownPort(1) + 30000,
};
const bins = JSON.parse(readFileSync(join(root, 'server/binaries.json'), 'utf8'));

const os = { linux: 'linux', darwin: 'darwin' }[process.platform];
const arch = { x64: 'amd64', arm64: 'arm64' }[process.arch];
if (!os || !arch) {
  console.error(`sync-e2e: no PocketBase/mailpit build pinned for ${process.platform}/${process.arch}`);
  process.exit(1);
}

/**
 * The downloaded archive stays in .cache/ and is checked against server/binaries.json on every
 * run; the binary is unpacked from it fresh each time, so a changed cache never runs.
 */
async function fetchTool(name, binary) {
  const tool = bins[name];
  const dir = join(cache, 'bin', `${name}-${tool.version}-${os}-${arch}`);
  const exe = join(dir, binary);
  const url = tool.url.replaceAll('{version}', tool.version).replaceAll('{os}', os).replaceAll('{arch}', arch);
  const archive = join(dir, url.endsWith('.zip') ? 'download.zip' : 'download.tar.gz');
  const want = tool.sha256[`${os}_${arch}`];
  const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
  mkdirSync(dir, { recursive: true });
  if (!existsSync(archive) || sha(readFileSync(archive)) !== want) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`download failed ${res.status}: ${url}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const sum = sha(bytes);
    if (sum !== want) throw new Error(`checksum mismatch for ${url}: ${sum}`);
    writeFileSync(archive, bytes);
  }
  rmSync(exe, { force: true });
  if (archive.endsWith('.zip')) {
    try {
      execFileSync('unzip', ['-q', '-o', archive, binary, '-d', dir]);
    } catch {
      execFileSync('python3', ['-I', '-m', 'zipfile', '-e', archive, dir]);
    }
  } else {
    execFileSync('tar', ['-xzf', archive, '-C', dir, binary]);
  }
  chmodSync(exe, 0o755);
  return exe;
}

async function waitFor(url, what, ms = 30_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${what} did not start (${url})`);
}

/** Waits until a TCP port takes connections (mailpit's web page can be up before its SMTP port). */
async function waitForPort(port, what, ms = 30_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const open = await new Promise((done) => {
      const socket = connect(port, '127.0.0.1');
      socket.once('connect', () => {
        socket.end();
        done(true);
      });
      socket.once('error', () => done(false));
    });
    if (open) return;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${what} did not open port ${port}`);
}

const procs = [];
function start(cmd, args, env, logName) {
  const log = openSync(join(work, `${logName}.log`), 'w');
  const p = spawn(cmd, args, { env: { ...process.env, ...env }, stdio: ['ignore', log, log] });
  procs.push(p);
  return p;
}
function stopAll() {
  for (const p of procs) if (p.exitCode === null) p.kill('SIGTERM');
}
process.on('exit', stopAll);
process.on('SIGINT', () => process.exit(130));

rmSync(work, { recursive: true, force: true });
mkdirSync(join(work, 'generated'), { recursive: true });

// --- 1. tools
const pocketbase = await fetchTool('pocketbase', 'pocketbase');
const mailpit = await fetchTool('mailpit', 'mailpit');

// --- 2. the site with saving progress on
const original = parse(readFileSync(join(root, process.env.SITE_CONFIG || 'site.config.yaml'), 'utf8'));
const siteOrigin = `http://127.0.0.1:${ports.site}`;
const syncConfig = {
  ...original,
  // The quick look back switched off: the other way of features.lookBack (tests/e2e-sync/look-back.spec.ts).
  features: { ...original.features, progressSync: true, emailCodeLogin: true, lookBack: false },
  backend: { url: `http://127.0.0.1:${ports.backend}` },
};
const configFile = join(work, 'site.config.yaml');
writeFileSync(configFile, stringify(syncConfig));
const config = parseConfig(readFileSync(configFile, 'utf8'), configFile);
writeFileSync(join(work, 'generated/site.json'), JSON.stringify(buildEmails(config, root)));

// A test build (template operator values are allowed there; the pages say "test site").
const buildEnv = { ...process.env, SITE_CONFIG: configFile, ASTRO_OUT_DIR: 'dist-sync', NOINDEX: 'true' };
const astro = join(root, 'node_modules/astro/bin/astro.mjs');
execFileSync(process.execPath, [astro, 'build'], { env: buildEnv, stdio: ['ignore', 'ignore', 'inherit'] });
execFileSync(process.execPath, [join(root, 'scripts/check-dist.mjs'), 'dist-sync'], { env: buildEnv, stdio: 'inherit' });

// --- 3. fake mailbox + backend
start(mailpit, ['--smtp', `127.0.0.1:${ports.smtp}`, '--listen', `127.0.0.1:${ports.mailpit}`, '--quiet'], {}, 'mailpit');
const backendProcess = start(
  'sh',
  [join(root, 'server/entrypoint.sh')],
  {
    PB_HOME: join(root, 'server'),
    PB_BIN: pocketbase,
    PB_DATA: join(work, 'pb_data'),
    PB_HTTP: `127.0.0.1:${ports.backend}`,
    SS_GENERATED_DIR: join(work, 'generated'),
    SITE_ORIGIN: siteOrigin,
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: String(ports.smtp),
    SMTP_FROM: 'no-reply@example.org',
    // As in production: HMAC code hashes and encrypted settings (fresh secrets per run).
    CODE_HASH_SECRET: randomBytes(32).toString('hex'),
    PB_ENCRYPTION_KEY: randomBytes(16).toString('hex'),
  },
  'pocketbase',
);
await waitFor(`http://127.0.0.1:${ports.mailpit}/api/v1/info`, 'mailpit');
// The backend sends login codes over SMTP: a CI run saw 502 "send" on the first requests (2026-12-17).
await waitForPort(ports.smtp, 'mailpit SMTP');
await waitFor(`http://127.0.0.1:${ports.backend}/api/health`, 'PocketBase');

// --- 4. tests
let code = 0;
try {
  execFileSync(
    process.execPath,
    [join(root, 'node_modules/@playwright/test/cli.js'), 'test', '-c', 'tests/config/playwright.sync.config.ts', ...process.argv.slice(2)],
    {
      env: {
        ...buildEnv,
        SYNC_SITE_PORT: String(ports.site),
        SYNC_BACKEND: syncConfig.backend.url,
        SYNC_MAILPIT: `http://127.0.0.1:${ports.mailpit}`,
        // The server's own process (entrypoint.sh ends in exec) and data: tests/e2e-sync/y-load.spec.ts
        // measures its memory and counts its log rows.
        SYNC_PB_PID: String(backendProcess.pid),
        SYNC_PB_DATA: join(work, 'pb_data'),
      },
      stdio: 'inherit',
    },
  );
} catch {
  code = 1;
}
stopAll();
if (code) console.error(`sync-e2e: FAILED (server logs in ${work}/)`);
else console.log('sync-e2e: OK (code login, merge, export, delete, rate limits, word-code card)');
process.exit(code);
