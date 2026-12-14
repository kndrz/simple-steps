import { clientSettings, progressStore, syncAdapter } from '../progress';

/** "Download my data": the device's progress, plus the account's data when logged in. */
export async function exportMyData() {
  const sync = syncAdapter();
  const account = sync && (await sync.isSignedIn()) ? await sync.exportAccount() : null;
  return {
    exportedAt: new Date().toISOString(),
    site: clientSettings().siteId,
    device: JSON.parse(progressStore().exportAll()),
    account,
  };
}
