import { useState } from "react";
import type { AppData } from "../data";
import { type OfflineCopy, offlineSupported, saveForOffline, savedCopy } from "../offline";

/** Saving the app for offline use, and installing it (offline.ts). */
export function OfflineControls({ data }: { data: AppData }) {
  const [copy, setCopy] = useState<OfflineCopy | undefined>(savedCopy);
  const [progress, setProgress] = useState<{ done: number; total: number } | undefined>();
  const [error, setError] = useState<string | undefined>();
  const supported = offlineSupported();
  const current = copy?.fingerprint === data.simulationFingerprint && copy.dataset === data.dataset;
  const save = () => {
    setError(undefined);
    setProgress({ done: 0, total: 1 });
    saveForOffline(data, (done, total) => setProgress({ done, total }))
      .then((saved) => setCopy(saved))
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : String(cause)))
      .finally(() => setProgress(undefined));
  };
  return (
    <section className="panel" aria-labelledby="offline-head">
      <h3 id="offline-head">Offline and on your phone</h3>
      {!supported ? (
        <p className="note">This browser can't keep the app for offline use; it works online as usual.</p>
      ) : (
        <>
          <p className="note">
            The app keeps what it loads, so pages you've opened work offline. Save it for offline use to keep every champion and matchup on this
            device ({data.champions.length + 12} files, about 20 MB). Online, the app always loads the current model first, so a saved copy never hides an update.
          </p>
          <p className="note">
            {copy
              ? `Saved ${new Date(copy.savedAt).toLocaleString()}: patch ${copy.patch}, model ${copy.fingerprint.slice(0, 7)}${current ? ", the current one." : ". The model has changed since: save again to keep the current one."}`
              : "Not saved for offline use yet."}
          </p>
          <div className="row-links">
            <button type="button" className="button" disabled={progress !== undefined} onClick={save}>
              {progress ? `Saving ${progress.done} of ${progress.total}…` : copy && current ? "Save again" : "Save for offline use"}
            </button>
          </div>
          {error ? <p className="note" role="alert">{error}</p> : null}
          <p className="note">
            To install it like an app: on Android, open the browser's menu and choose Install app or Add to Home screen; on an iPhone, tap Share, then Add to
            Home Screen; on a computer, use the install button in the address bar.
          </p>
        </>
      )}
    </section>
  );
}
