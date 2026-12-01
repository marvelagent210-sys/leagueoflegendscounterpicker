/** Saved comparisons (saved.ts): each with the score it had, the score now, and whether the model or the settings changed since. */
import { buildsMatchup, shownMatrix, shownResults, BUILD_TEXT } from "../builds";
import { Score } from "../components/common";
import type { AppData } from "../data";
import { useResults, useSettings } from "../hooks";
import { routeHash } from "../routes";
import { type SavedComparison, useSaved } from "../saved";
import { fightKey } from "../settings";
import { needsSimulation } from "../sim/cache";

/** The score the app shows for a matchup now, with the model it comes from, if it can tell without running duels. */
export function currentScore(data: AppData, you: string, enemy: string, settings: ReturnType<typeof useSettings>["settings"], wanted: ReturnType<typeof useResults>["wanted"]): { results: string; fingerprint: string; score?: number } {
  const matrix = shownMatrix(data, wanted, settings);
  const shown = shownResults(data, wanted, settings);
  if (matrix && shown !== "plain") {
    const score = buildsMatchup(matrix, you, enemy, settings)?.score;
    return { results: shown, fingerprint: matrix.simulation?.fingerprint ?? data.simulationFingerprint, ...(score !== undefined ? { score } : {}) };
  }
  // The stored plain score stands only where the settings don't call for duels in the browser.
  const stored = needsSimulation(settings, data.precomputedCompatible) ? undefined : data.simulated.matchups[you]?.[enemy]?.[0];
  return { results: "plain", fingerprint: data.simulationFingerprint, ...(typeof stored === "number" ? { score: stored } : {}) };
}

const RESULT_TEXT: Record<string, string> = { plain: "plain stats", ...BUILD_TEXT };

export function SavedPage({ data }: { data: AppData }) {
  const { saved, remove } = useSaved();
  const { settings } = useSettings();
  const { wanted } = useResults();
  const name = (id: string) => data.byId.get(id)?.name ?? id;
  return (
    <section className="section" aria-labelledby="saved-head">
      <h2 id="saved-head">Saved comparisons</h2>
      {saved.length === 0 ? (
        <p className="note">Nothing saved yet. Open a matchup and save it to keep its score here, with the model it came from.</p>
      ) : (
        <>
          <p className="note">
            Each comparison keeps the score it had when saved and the model it came from. When the model has changed since, a patch or an improvement, the score
            now may differ: open it to see why.
          </p>
          <ol className="rows">
            {saved.map((entry) => (
              <SavedRow key={`${entry.you}|${entry.enemy}`} entry={entry} name={name} now={currentScore(data, entry.you, entry.enemy, settings, wanted)} settingsKey={fightKey(settings)} patch={data.patch} onRemove={() => remove(entry.you, entry.enemy)} />
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

function SavedRow({ entry, name, now, settingsKey, patch, onRemove }: {
  entry: SavedComparison;
  name: (id: string) => string;
  now: { results: string; fingerprint: string; score?: number };
  settingsKey: string;
  patch: string;
  onRemove(): void;
}) {
  const sameResults = now.results === entry.results;
  const modelChanged = sameResults && now.fingerprint !== entry.fingerprint;
  const notes = [
    entry.patch !== patch ? `saved on patch ${entry.patch}, now ${patch}` : undefined,
    modelChanged ? "the model has changed since" : undefined,
    entry.settingsKey !== settingsKey ? "saved with other fight settings" : undefined,
    !sameResults ? `saved with ${RESULT_TEXT[entry.results] ?? entry.results}, shown now with ${RESULT_TEXT[now.results] ?? now.results}` : undefined,
  ].filter((note): note is string => note !== undefined);
  return (
    <li className="row">
      <div className="row-main saved-row">
        <a className="name" href={routeHash({ page: "matchup", you: entry.you, enemy: entry.enemy })}>
          {name(entry.you)} vs {name(entry.enemy)}
        </a>
        <span className="muted">
          Saved {new Date(entry.savedAt).toLocaleDateString()}: {entry.score === undefined ? "no stored score" : <Score value={entry.score} />} ({RESULT_TEXT[entry.results] ?? entry.results})
          {sameResults && now.score !== undefined && entry.score !== undefined ? (
            <>
              {"; now "}
              <Score value={now.score} />
            </>
          ) : null}
        </span>
        <button type="button" className="button" onClick={onRemove}>
          Remove
        </button>
      </div>
      {notes.length ? <p className="note saved-note">Since: {notes.join("; ")}.</p> : null}
    </li>
  );
}
