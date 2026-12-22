import { cardCodes, clientSettings, progressStore, SyncError, syncAdapter } from '../progress';

/**
 * "Download my data": the active learner's data on this device (label, picture, progress, last word
 * code), plus the account's data when they are logged in. Never the other learners of the device:
 * each downloads their own after picking themselves in "Who is learning?".
 *
 * One learner only (the 2026-12-21 recheck): the device's part is read before the account's request
 * starts, and the file is made only when the tab still works for that learner when the account
 * answers (the login key it used is theirs). Otherwise it fails like a network error, and the
 * learner presses again.
 */
export async function exportMyData() {
  const store = progressStore();
  const { learner, progress } = store.exportProfile();
  const device = { learner, progress, wordCode: learner ? cardCodes().last(learner.id) : null };
  const sync = syncAdapter();
  const account = sync && (await sync.isSignedIn()) ? await sync.exportAccount() : null;
  if (learner && store.activeProfile().id !== learner.id) throw new SyncError('network');
  return {
    exportedAt: new Date().toISOString(),
    site: clientSettings().siteId,
    device,
    account,
  };
}
