import { describe, expect, it } from 'vitest';
import { jsonForScript } from '../../src/lib/safe-json';

describe('JSON in a script block', () => {
  it('cannot close the element', () => {
    const out = jsonForScript({ title: '</script><img src=x>' });
    expect(out).not.toContain('<');
    expect(JSON.parse(out).title).toBe('</script><img src=x>');
  });
});
