import { cardCodes, clientSettings, progressStore, syncAdapter } from '../progress';

/**
 * "Download my data": the active learner's data on this device (label, picture, progress, last word
 * code), plus the account's data when they are logged in. Never the other learners of the device:
 * each downloads their own after picking themselves in "Who is learning?".
 */
export async function exportMyData() {
  const sync = syncAdapter();
  const account = sync && (await sync.isSignedIn()) ? await sync.exportAccount() : null;
  const store = progressStore();
  const { learner, progress } = store.exportProfile();
  return {
    exportedAt: new Date().toISOString(),
    site: clientSettings().siteId,
    device: { learner, progress, wordCode: learner ? cardCodes().last(learner.id) : null },
    account,
  };
}
