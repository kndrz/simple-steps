import { describe, expect, it } from 'vitest';
import { firstImage } from '../../src/scripts/proof';

describe('the box that shows your own screenshot', () => {
  it('takes the first picture among the files', () => {
    const text = new File(['a'], 'a.txt', { type: 'text/plain' });
    const png = new File(['b'], 'b.png', { type: 'image/png' });
    const jpg = new File(['c'], 'c.jpg', { type: 'image/jpeg' });
    expect(firstImage([text, png, jpg])).toBe(png);
  });
  it('says nothing when no picture came (text pasted, nothing picked)', () => {
    expect(firstImage([new File(['a'], 'a.txt', { type: 'text/plain' })])).toBeUndefined();
    expect(firstImage([])).toBeUndefined();
    expect(firstImage(null)).toBeUndefined();
  });
});
