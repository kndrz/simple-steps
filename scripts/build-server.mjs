#!/usr/bin/env node
/**
 * Prepares server/generated/ for the optional PocketBase backend (docs/FORKING.md,
 * "Turn on saving progress"): the login emails in every language of site.config.yaml and
 * the retention period (legal.inactiveAccountMonths).
 * Run it after changing site.config.yaml or content/<lang>/emails/, then rebuild the container.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseConfig } from '../src/lib/config.ts';
import { buildEmails } from './lib/emails.mjs';

const configFile = resolve(process.env.SITE_CONFIG || 'site.config.yaml');
const config = parseConfig(readFileSync(configFile, 'utf8'), configFile);
const out = resolve(process.argv[2] || 'server/generated');
mkdirSync(out, { recursive: true });
const site = buildEmails(config);
writeFileSync(`${out}/site.json`, JSON.stringify(site, null, 2));
console.log(`build-server: ${out}/site.json (${Object.keys(site.locales).join(', ')}; purge after ${site.inactiveAccountMonths} months)`);
