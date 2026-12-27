import { describe, expect, it, vi } from 'vitest';
import { firstImage, loadPicture } from '../../src/scripts/proof';

describe('the box that shows your own screenshot', () => {
  it('waits for the image to load and offers a retry on either error', () => {
    const file = new File(['broken'], 'a.png', { type: 'image/png' });
    const img = {} as HTMLImageElement;
    const done = vi.fn();
    const retry = vi.fn();
    let reader!: Reader;
    class Reader {
      result = 'data:image/png;base64,AA==';
      onload?: () => void;
      onerror?: () => void;
      readAsDataURL() {
        reader = this;
      }
    }
    vi.stubGlobal('FileReader', Reader);
    try {
      loadPicture(file, img, done, retry);
      reader.onerror?.();
      expect(retry).toHaveBeenCalledOnce();
      loadPicture(file, img, done, retry);
      reader.onload?.();
      expect(img.src).toBe(reader.result);
      img.onerror?.(new Event('error'));
      expect(retry).toHaveBeenCalledTimes(2);
      expect(done).not.toHaveBeenCalled();
      loadPicture(file, img, done, retry);
      reader.onload?.();
      img.onload?.(new Event('load'));
      expect(done).toHaveBeenCalledOnce();
    } finally {
      vi.unstubAllGlobals();
    }
  });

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
