/**
 * "Which device do you have?", asked once (src/lib/progress/my-device.ts, decision 011): the
 * device a learner presses is kept per learner, one phone and one computer, and a later lesson
 * opens the one it has steps for.
 */
import { describe, expect, it } from 'vitest';
import {
  browserDevice,
  fromProgress,
  kindOf,
  MyDeviceStore,
  myDeviceKey,
  notForMine,
  pickOrder,
  remembered,
} from '../../src/lib/progress/my-device';

class Memory {
  data = new Map<string, string>();
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
}

describe('browserDevice', () => {
  it('reads the device the page is shown on', () => {
    expect(browserDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe('iphone');
    expect(browserDevice('Mozilla/5.0 (Linux; Android 15; Pixel 9)')).toBe('android');
    expect(browserDevice('Mozilla/5.0 (X11; CrOS x86_64 16093.0.0)')).toBe('chromebook');
    expect(browserDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('windows');
    expect(browserDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('mac');
    expect(browserDevice('Mozilla/5.0 (X11; Linux x86_64)')).toBeUndefined();
  });
  it('a tablet asking for the desktop site: an iPad says Macintosh, an Android tablet Linux, both with a touch screen', () => {
    expect(browserDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe('iphone');
    expect(browserDevice('Mozilla/5.0 (X11; Linux x86_64)', 5)).toBe('android');
    // A Linux computer without a touch screen (or with one point, a touch pad): a computer.
    expect(browserDevice('Mozilla/5.0 (X11; Linux x86_64)', 1)).toBeUndefined();
    // A touch-screen Windows laptop still says Windows; a Chromebook CrOS.
    expect(browserDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 10)).toBe('windows');
    expect(browserDevice('Mozilla/5.0 (X11; CrOS x86_64 16093.0.0)', 10)).toBe('chromebook');
  });
  it("such a tablet keeps its phone steps in a lesson for both, never the computer's", () => {
    const mine = { phone: 'iphone', computer: 'windows' };
    const all = ['android', 'iphone', 'windows', 'mac'];
    expect(remembered(mine, all, browserDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5))).toBe('iphone');
    expect(remembered({ phone: 'android', computer: 'mac' }, all, browserDevice('Mozilla/5.0 (X11; Linux x86_64)', 5))).toBe('android');
  });
});

describe('remembered', () => {
  it('the kept device when the lesson has steps for it, else nothing (the lesson asks)', () => {
    expect(remembered({ phone: 'iphone' }, ['android', 'iphone'])).toBe('iphone');
    expect(remembered({ phone: 'iphone' }, ['windows', 'mac'])).toBeUndefined();
    expect(remembered({}, ['android', 'iphone'])).toBeUndefined();
  });
  it('a lesson for phones and computers: the kind the page is read on', () => {
    const mine = { phone: 'android', computer: 'windows' };
    const all = ['android', 'iphone', 'windows', 'mac', 'chromebook'];
    expect(remembered(mine, all, 'mac')).toBe('windows');
    expect(remembered(mine, all, 'iphone')).toBe('android');
    // A browser that does not say what it is: a computer's (phones always say).
    expect(remembered(mine, all)).toBe('windows');
  });
});

describe('remembered, read on a kind nothing is kept for', () => {
  it('a lesson with steps for that kind asks; one without them opens the kept device', () => {
    // Only Android kept (picked on a phone-only lesson), read on a Windows laptop.
    expect(remembered({ phone: 'android' }, ['android', 'iphone', 'windows', 'mac'], 'windows')).toBeUndefined();
    expect(remembered({ phone: 'android' }, ['android', 'iphone'], 'windows')).toBe('android');
    // Read on the phone itself: its steps.
    expect(remembered({ phone: 'android' }, ['android', 'iphone', 'windows', 'mac'], 'android')).toBe('android');
  });
});

describe('MyDeviceStore', () => {
  it('keeps one phone and one computer per learner; a new pick replaces the one of its kind', () => {
    const storage = new Memory();
    const store = new MyDeviceStore('site', storage);
    store.pick('a', 'iphone');
    store.pick('a', 'windows');
    store.pick('b', 'android');
    expect(store.get('a')).toEqual({ phone: 'iphone', computer: 'windows' });
    store.pick('a', 'android');
    expect(store.get('a')).toEqual({ phone: 'android', computer: 'windows' });
    expect(store.get('b')).toEqual({ phone: 'android' });
    expect(kindOf('chromebook')).toBe('computer');
  });
  it('forgets a learner, and the key goes with the last one', () => {
    const storage = new Memory();
    const store = new MyDeviceStore('site', storage);
    store.pick('a', 'mac');
    store.forget('a');
    expect(store.get('a')).toEqual({});
    expect(storage.getItem(myDeviceKey('site'))).toBeNull();
  });
  it('drops what it does not know: an unknown name, a phone kept as the computer, broken text', () => {
    const storage = new Memory();
    const store = new MyDeviceStore('site', storage);
    store.pick('a', 'nokia');
    expect(storage.getItem(myDeviceKey('site'))).toBeNull();
    storage.setItem(myDeviceKey('site'), JSON.stringify({ a: { phone: 'mac', computer: 'android', last: 'x' } }));
    expect(store.get('a')).toEqual({});
    storage.setItem(myDeviceKey('site'), '{broken');
    expect(store.get('a')).toEqual({});
  });
  it('without storage it keeps nothing and does not throw', () => {
    const store = new MyDeviceStore('site', null);
    store.pick('a', 'iphone');
    expect(store.get('a')).toEqual({});
  });
});

describe('fromProgress (progress from before the device was kept)', () => {
  const all = {
    'a-lesson': { android: [1, 2, 3, 5], iphone: [1, 2, 3, 4] },
    'b-lesson': { windows: [1, 2], mac: [1, 3], chromebook: [1, 3] },
  };
  it('the device whose own steps were seen, the latest lesson per kind', () => {
    const lessons = {
      'a-lesson': { seenSteps: [1, 4], updatedAt: '2026-12-20T10:00:00Z' },
      'b-lesson': { seenSteps: [1, 2], updatedAt: '2026-12-21T10:00:00Z' },
    };
    expect(fromProgress(lessons, all)).toEqual({ phone: 'iphone', computer: 'windows' });
  });
  it('steps every device has, or two devices share, tell nothing', () => {
    const lessons = { 'a-lesson': { seenSteps: [1, 2], updatedAt: 'x' }, 'b-lesson': { seenSteps: [3], updatedAt: 'x' } };
    expect(fromProgress(lessons, all)).toEqual({});
  });
  it('fill keeps only the kinds nothing is kept for', () => {
    const store = new MyDeviceStore('site', new Memory());
    store.pick('a', 'android');
    expect(store.fill('a', { phone: 'iphone', computer: 'mac' })).toBe(true);
    expect(store.get('a')).toEqual({ phone: 'android', computer: 'mac' });
    expect(store.fill('a', { phone: 'iphone' })).toBe(false);
  });
});

describe('notForMine', () => {
  it('a lesson for none of the devices the learner has, once one is known', () => {
    expect(notForMine(['android', 'iphone'], { computer: 'windows' })).toBe(true);
    expect(notForMine(['android', 'iphone'], { computer: 'windows', phone: 'iphone' })).toBe(false);
    expect(notForMine(['android', 'iphone'], {})).toBe(false);
    expect(notForMine(['android', 'iphone'], {}, 'mac')).toBe(true);
    expect(notForMine(undefined, { computer: 'windows' })).toBe(false);
  });
});

describe('the kind said at the start ("What will you learn on?", first-visit review 2)', () => {
  it('is kept beside the devices, survives a pick and fill, and an edited value is dropped', () => {
    const storage = new Memory();
    const store = new MyDeviceStore('site', storage);
    store.sayKind('a', 'phone');
    expect(store.get('a')).toEqual({ kind: 'phone' });
    store.pick('a', 'windows');
    expect(store.fill('a', { phone: 'iphone' })).toBe(true);
    expect(store.get('a')).toEqual({ kind: 'phone', computer: 'windows', phone: 'iphone' });
    store.sayKind('a', 'computer');
    expect(store.get('a').kind).toBe('computer');
    store.sayKind('a', 'tablet');
    expect(store.get('a').kind).toBe('computer');
    storage.setItem(myDeviceKey('site'), JSON.stringify({ b: { kind: 'fridge' } }));
    expect(store.get('b')).toEqual({});
  });

  it('only a kind is no device: no lesson opens on it', () => {
    expect(remembered({ kind: 'phone' }, ['android', 'iphone', 'windows'], 'android')).toBeUndefined();
  });

  it("a lesson for both shows that kind's devices, the one read on first, the others later", () => {
    const all = ['android', 'iphone', 'windows', 'mac', 'chromebook'];
    expect(pickOrder(all, 'phone', 'iphone')).toEqual({ shown: ['iphone', 'android'], later: ['windows', 'mac', 'chromebook'] });
    expect(pickOrder(all, 'computer', 'android')).toEqual({ shown: ['windows', 'mac', 'chromebook'], later: ['android', 'iphone'] });
    expect(pickOrder(all, 'computer', 'mac')).toEqual({ shown: ['mac', 'windows', 'chromebook'], later: ['android', 'iphone'] });
  });

  it('nothing said, or a lesson for one kind only: every device as it is', () => {
    const all = ['android', 'iphone', 'windows'];
    expect(pickOrder(all, undefined, 'android')).toEqual({ shown: all, later: [] });
    expect(pickOrder(['windows', 'mac'], 'phone', 'android')).toEqual({ shown: ['windows', 'mac'], later: [] });
    expect(pickOrder(['android', 'iphone'], 'phone')).toEqual({ shown: ['android', 'iphone'], later: [] });
  });
});
