// The deployment config for plain-Node scripts: the same validation and defaults as the build
// (src/lib/config.ts), so a script never acts on a config the site would reject.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseConfig } from '../../src/lib/config.ts';

export function loadConfigFile(path = process.env.SITE_CONFIG || 'site.config.yaml') {
  return parseConfig(readFileSync(resolve(path), 'utf8'), path);
}
