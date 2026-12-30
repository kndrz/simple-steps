/**
 * "Which device do you have?" is asked once (docs/decisions/DECISIONS.md, 011). The first lesson
 * with steps per device asks; the answer is kept on this device, per learner, and the next lessons
 * open that device's steps without asking again. A phone and a computer are kept apart: someone
 * with an Android phone and a Windows laptop is asked once for each. Every lesson keeps the way to
 * change it ("Not your device? Choose another"), and a new pick replaces the old one.
 *
 * The start flow's first answer ("a phone" or "a computer") is kept beside them, so that question
 * shows that kind first (pickOrder).
 *
 * Kept in localStorage only (`<siteId>:device:v1`, docs/SECURITY-MODEL.md): never synced, printed
 * or put under a word code. Deleting a learner or their progress forgets it (src/lib/progress/index.ts).
 * The address still wins: a shared link to /lessons/<id>/iphone/ opens the iPhone steps for anyone.
 *
 * Pure but for the storage handed in: the browser script is src/scripts/my-device.ts.
 */
import { deviceFor, PHONES, type Variants } from './devices';
import type { KeyValueStorage } from './types';

export type Kind = 'phone' | 'computer';

/**
 * What is kept for one learner: their phone and their computer, and the kind they said they learn
 * on at the start ("What will you learn on?", /start/ question 1): until a device of that kind is
 * kept, a lesson's "Which device do you have?" shows that kind's devices first (pickOrder).
 */
export interface MyDevices {
  phone?: string;
  computer?: string;
  kind?: Kind;
}

export const kindOf = (device: string): Kind => (PHONES.includes(device) ? 'phone' : 'computer');

/**
 * The device this page is read on, as far as the browser tells it; undefined when it does not.
 * Only a hint ("It looks like you're reading this on: …") and a tie-breaker between a learner's
 * phone and computer: someone may read about their phone on a computer, so it never picks alone.
 * A tablet may ask for the desktop site: an iPad then says "Macintosh", an Android tablet "Linux".
 * Both have a touch screen, which a Mac and a Linux computer do not, so they are read as the tablet
 * (a Windows laptop with a touch screen still says Windows, a Chromebook CrOS). The one reading of
 * a browser's device: src/scripts/open-link.ts › pathOf and src/scripts/detour.ts › platformOf use it,
 * and public/frame-guard.js, which runs before any module, tells the same.
 */
export function browserDevice(userAgent: string, touchPoints = 0): string | undefined {
  if (/iPhone|iPad|iPod/.test(userAgent)) return 'iphone';
  if (/Android/.test(userAgent)) return 'android';
  if (/CrOS/.test(userAgent)) return 'chromebook';
  if (/Macintosh|Mac OS X/.test(userAgent)) return touchPoints > 1 ? 'iphone' : 'mac';
  if (/Windows/.test(userAgent)) return 'windows';
  if (/Linux|X11/.test(userAgent) && touchPoints > 1) return 'android';
  return undefined;
}

/**
 * Which of `choices` (the devices a lesson has steps for) the learner said they have, or undefined
 * (then the lesson asks). When the lesson has steps for both their phone and their computer (a
 * lesson for every device, lesson 0): the one of the kind this page is read on. Phones and tablets
 * always tell (Android, iPhone, or a touch screen behind a desktop name: browserDevice), so a
 * browser that tells nothing is a computer's: a pick on a phone-only lesson (lesson 27 on a laptop)
 * never takes the laptop's place. Read on a kind nothing is kept for, a lesson that has steps for
 * that kind asks (and keeps the answer); one without them opens the kept device's.
 */
export function remembered(mine: MyDevices, choices: readonly string[], reading?: string): string | undefined {
  const fits = [mine.phone, mine.computer].filter((d): d is string => d !== undefined && choices.includes(d));
  const kind = reading ? kindOf(reading) : 'computer';
  const own = fits.find((d) => kindOf(d) === kind);
  if (own) return own;
  // Read on the other kind, and the lesson has steps for that kind too (lesson 31 on a laptop when
  // only Android is kept, from a phone-only lesson): asked, so the phone's steps are not forced on it.
  if (choices.some((c) => kindOf(c) === kind)) return undefined;
  return fits[0];
}

/**
 * What a learner's progress from before this question was kept already says (decision 011): for
 * each kind, the device of the lesson they changed last whose steps tell the device (deviceFor:
 * steps every device has tell nothing, nor do two devices that share their steps). So someone who
 * walked the iPhone steps before is not asked again. `all`: every lesson's steps per device.
 */
export function fromProgress(
  lessons: Record<string, { seenSteps?: readonly number[]; updatedAt?: string } | undefined>,
  all: Record<string, Variants>,
): MyDevices {
  const latest: Partial<Record<Kind, { device: string; at: string }>> = {};
  for (const [id, variants] of Object.entries(all)) {
    const p = lessons[id];
    if (!p?.seenSteps?.length) continue;
    const guess = deviceFor(p.seenSteps, variants);
    if (!guess.known) continue;
    const kind = kindOf(guess.device);
    const at = p.updatedAt ?? '';
    const now = latest[kind];
    if (!now || at > now.at) latest[kind] = { device: guess.device, at };
  }
  const { phone, computer } = latest;
  return { ...(phone && { phone: phone.device }), ...(computer && { computer: computer.device }) };
}

/**
 * A lesson for none of the learner's devices: its `platforms:` names devices, the learner said
 * which they have (or the page's address does, `also`), and none of those is among them. A laptop
 * learner is then not sent on to "Bigger text on the phone". Nothing known: every lesson is theirs.
 */
export function notForMine(platforms: readonly string[] | undefined, mine: MyDevices, also?: string): boolean {
  const have = [mine.phone, mine.computer, also].filter((d): d is string => !!d);
  return !!platforms?.length && have.length > 0 && !platforms.some((p) => have.includes(p));
}

/**
 * The order "Which device do you have?" shows a lesson's devices in: when the learner said at the
 * start which kind they learn on and the lesson has devices of both kinds, that kind's devices
 * (`shown`, the one the page is read on first) and the others behind "Show computers too"
 * or "Show phones too" (`later`). Said nothing, asked again on purpose, or a lesson for one kind only: all shown as they are.
 */
export function pickOrder(choices: readonly string[], kind: Kind | undefined, reading?: string): { shown: string[]; later: string[] } {
  const own = choices.filter((c) => kindOf(c) === kind);
  if (!kind || own.length === 0 || own.length === choices.length) return { shown: [...choices], later: [] };
  if (reading && own.includes(reading)) own.sort((a, b) => Number(b === reading) - Number(a === reading));
  return { shown: own, later: choices.filter((c) => kindOf(c) !== kind) };
}

/** A lesson's first page as this learner opens it: on the device they said they have, when the lesson has steps for it, so no question page stands before it. */
export function ownHref(href: string, steps: Record<string, unknown> | number | undefined, mine: MyDevices): string {
  if (!steps || typeof steps === 'number') return href;
  const device = remembered(mine, Object.keys(steps), browserDevice(navigator.userAgent, navigator.maxTouchPoints));
  return device ? `${href}${device}/` : href;
}

/**
 * The device the learner said they have, for a lesson's devices, as the page they read on would pick
 * it (remembered): handed to lessonView, so "Continue from step n" opens that step on their device
 * instead of the lesson's first page, which would ask again (devices.ts › deviceFor › `guess`).
 */
export function saidDevice(mine: MyDevices): (devices: readonly string[]) => string | undefined {
  return (devices) => remembered(mine, devices, browserDevice(navigator.userAgent, navigator.maxTouchPoints));
}

/** The storage key (one per site, so two forks on one domain don't mix). */
export const myDeviceKey = (siteId: string) => `${siteId}:device:v1`;

const KNOWN = new Set(['android', 'iphone', 'windows', 'mac', 'chromebook']);

/** The learners' devices on this browser, by learner id. */
export class MyDeviceStore {
  private readonly key: string;

  constructor(
    siteId: string,
    private readonly storage: KeyValueStorage | null,
  ) {
    this.key = myDeviceKey(siteId);
  }

  private read(): Record<string, MyDevices> {
    try {
      const v = JSON.parse(this.storage?.getItem(this.key) || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch {
      return {};
    }
  }

  private write(all: Record<string, MyDevices>) {
    try {
      if (Object.keys(all).length) this.storage?.setItem(this.key, JSON.stringify(all));
      else this.storage?.removeItem(this.key);
    } catch {
      /* storage switched off: the lessons ask each time, as before */
    }
  }

  get(profileId: string): MyDevices {
    const mine = this.read()[profileId];
    if (!mine || typeof mine !== 'object') return {};
    // Only names this site knows, each in its own kind's place: an edited value is dropped.
    const ok = (d: unknown, kind: Kind) => (typeof d === 'string' && KNOWN.has(d) && kindOf(d) === kind ? d : undefined);
    const phone = ok(mine.phone, 'phone');
    const computer = ok(mine.computer, 'computer');
    const kind = mine.kind === 'phone' || mine.kind === 'computer' ? mine.kind : undefined;
    return { ...(phone && { phone }), ...(computer && { computer }), ...(kind && { kind }) };
  }

  /** The learner said at the start which kind of device they learn on (/start/, question 1): replaces what they said before. */
  sayKind(profileId: string, kind: string) {
    if (kind !== 'phone' && kind !== 'computer') return;
    const all = this.read();
    all[profileId] = { ...this.get(profileId), kind };
    this.write(all);
  }

  /** The learner picked `device`: it replaces the one of its kind. */
  pick(profileId: string, device: string) {
    if (!KNOWN.has(device)) return;
    const all = this.read();
    const kind = kindOf(device);
    all[profileId] = { ...this.get(profileId), [kind]: device };
    this.write(all);
  }

  /** Keep what progress from before says (fromProgress) for the kinds nothing is kept for yet. True when something was added. */
  fill(profileId: string, found: MyDevices): boolean {
    const kept = this.get(profileId);
    const phone = kept.phone ?? found.phone;
    const computer = kept.computer ?? found.computer;
    if (phone === kept.phone && computer === kept.computer) return false;
    const all = this.read();
    all[profileId] = { ...(phone && { phone }), ...(computer && { computer }), ...(kept.kind && { kind: kept.kind }) };
    this.write(all);
    return true;
  }

  forget(profileId: string) {
    const all = this.read();
    if (!(profileId in all)) return;
    delete all[profileId];
    this.write(all);
  }
}
