/**
 * "Which device do you have?", asked once (src/lib/progress/my-device.ts, decision 011): the
 * device a learner presses is kept per learner, one phone and one computer, and a later lesson
 * opens the one it has steps for.
 */
import { describe, expect, it } from 'vitest';
import { browserDevice, fromProgress, kindOf, MyDeviceStore, myDeviceKey, notForMine, remembered } from '../../src/lib/progress/my-device';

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
  it('an iPad asking for the desktop site says Macintosh, but has a touch screen', () => {
    expect(browserDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe('iphone');
  });
});

describe('remembered', () => {
  it('the kept device when the lesson has steps for it, else nothing (the lesson asks)', () => {
    expect(remembered({ phone: 'iphone' }, ['android', 'iphone'])).toBe('iphone');
    expect(remembered({ phone: 'iphone' }, ['windows', 'mac'])).toBeUndefined();
    expect(remembered({}, ['android', 'iphone'])).toBeUndefined();
  });
  it('a lesson for phones and computers: the kind the page is read on, else the last picked', () => {
    const mine = { phone: 'android', computer: 'windows', last: 'phone' as const };
    const all = ['android', 'iphone', 'windows', 'mac', 'chromebook'];
    expect(remembered(mine, all, 'mac')).toBe('windows');
    expect(remembered(mine, all, 'iphone')).toBe('android');
    expect(remembered(mine, all)).toBe('android');
    expect(remembered({ ...mine, last: 'computer' }, all)).toBe('windows');
  });
});

describe('MyDeviceStore', () => {
  it('keeps one phone and one computer per learner; a new pick replaces the one of its kind', () => {
    const storage = new Memory();
    const store = new MyDeviceStore('site', storage);
    store.pick('a', 'iphone');
    store.pick('a', 'windows');
    store.pick('b', 'android');
    expect(store.get('a')).toEqual({ phone: 'iphone', computer: 'windows', last: 'computer' });
    store.pick('a', 'android');
    expect(store.get('a')).toEqual({ phone: 'android', computer: 'windows', last: 'phone' });
    expect(store.get('b')).toEqual({ phone: 'android', last: 'phone' });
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
    expect(fromProgress(lessons, all)).toEqual({ phone: 'iphone', computer: 'windows', last: 'computer' });
  });
  it('steps every device has, or two devices share, tell nothing', () => {
    const lessons = { 'a-lesson': { seenSteps: [1, 2], updatedAt: 'x' }, 'b-lesson': { seenSteps: [3], updatedAt: 'x' } };
    expect(fromProgress(lessons, all)).toEqual({});
  });
  it('fill keeps only the kinds nothing is kept for', () => {
    const store = new MyDeviceStore('site', new Memory());
    store.pick('a', 'android');
    expect(store.fill('a', { phone: 'iphone', computer: 'mac', last: 'computer' })).toBe(true);
    expect(store.get('a')).toEqual({ phone: 'android', computer: 'mac', last: 'phone' });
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
