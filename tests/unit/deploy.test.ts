/** The backend's pinned versions agree everywhere; no secrets or providers in the repo. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

const bins = JSON.parse(readFileSync('server/binaries.json', 'utf8'));
const dockerfile = readFileSync('server/Dockerfile', 'utf8');
const compose = parse(readFileSync('deploy/docker-compose.yml', 'utf8'));
const arg = (name: string) => dockerfile.match(new RegExp(`^ARG ${name}=(.+)$`, 'm'))?.[1];

describe('backend deployment files', () => {
  it('Dockerfile, compose and the test harness pin the same PocketBase', () => {
    expect(arg('PB_VERSION')).toBe(bins.pocketbase.version);
    expect(arg('PB_SHA256_AMD64')).toBe(bins.pocketbase.sha256.linux_amd64);
    expect(arg('PB_SHA256_ARM64')).toBe(bins.pocketbase.sha256.linux_arm64);
    expect(compose.services.pocketbase.image).toBe(`simple-steps-pocketbase:${bins.pocketbase.version}`);
  });

  it('mailpit (fake SMTP) only in the dev profile, same version as the tests', () => {
    expect(compose.services.mailpit.image).toMatch(new RegExp(`^axllent/mailpit:v${bins.mailpit.version}@sha256:[0-9a-f]{64}$`));
    expect(compose.services.mailpit.profiles).toEqual(['dev']);
  });

  it('the backend listens on localhost only, has a healthcheck and a volume', () => {
    const pb = compose.services.pocketbase;
    expect(pb.ports.every((p: string) => p.startsWith('127.0.0.1:'))).toBe(true);
    expect(pb.healthcheck.test.join(' ')).toContain('/api/health');
    expect(pb.volumes[0]).toMatch(/^pb_data:/);
    expect(pb.environment.SITE_ORIGIN).toMatch(/SITE_ORIGIN:\?/);
  });

  it('base images pinned by digest; memory and process limits set (audit BE-1, BE-12)', () => {
    expect(dockerfile).toMatch(/^FROM [^\s]+@sha256:[0-9a-f]{64}$/m);
    const pb = compose.services.pocketbase;
    expect(pb.mem_limit).toBeTruthy();
    expect(pb.pids_limit).toBeGreaterThan(0);
  });

  it('no admin password on the command line or in the environment (audit BE-10)', () => {
    expect(readFileSync('server/entrypoint.sh', 'utf8')).not.toMatch(/superuser upsert|PB_SUPERUSER/);
    expect(readFileSync('deploy/.env.example', 'utf8')).not.toMatch(/PB_SUPERUSER/);
  });

  it('.env.example has no real secrets and no hardcoded email provider', () => {
    const env = readFileSync('deploy/.env.example', 'utf8');
    for (const line of env.split('\n').filter((l) => /^(SMTP_PASSWORD|CODE_HASH_SECRET|PB_ENCRYPTION_KEY)=/.test(l))) {
      expect(line).toMatch(/=$/);
    }
    expect(env).toMatch(/^SMTP_HOST=smtp\.example\.org$/m);
  });
});

describe('the live-site check after a deploy', () => {
  it('gives each lesson page several tries, so one CDN 5xx does not turn main red', () => {
    type Step = { name?: string; run?: string };
    const jobs = parse(readFileSync('.github/workflows/deploy.yml', 'utf8')).jobs as Record<string, { steps?: Step[] }>;
    const step = Object.values(jobs)
      .flatMap((j) => j.steps ?? [])
      .find((s) => s.name === 'Compare the live catalog with the built one');
    const run = step?.run ?? '';
    // The per-page loop: the curl of a page sits inside a retry loop that stops at the first 200.
    const pageLoop = run.slice(run.indexOf('while read -r path'));
    expect(pageLoop).toMatch(/for try in [^;]*; do\s+code=\$\(curl [^\n]*\n\s+\[ "\$code" = "200" \] && break\n\s+sleep \d+/);
  });
});
