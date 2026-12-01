import type { AppSettings } from "../settings";

/** Whether each champion plays its stored rune page (the default, as the precomputed results do). */
export function RunePageControls({ available, settings, onChange }: {
  available: boolean;
  settings: AppSettings;
  onChange(runePages: boolean): void;
}) {
  const on = settings.runePages !== false;
  return (
    <section className="panel" aria-labelledby="pages-head">
      <h3 id="pages-head">Rune pages</h3>
      {!available ? (
        <p className="note">This dataset has no stored rune pages: champions fight without runes.</p>
      ) : (
        <>
          <label className="check" htmlFor="rune-pages-enabled">
            <input id="rune-pages-enabled" type="checkbox" checked={on} onChange={(event) => onChange(event.target.checked)} />
            <span>Each champion plays its stored rune page</span>
          </label>
          <p className="note">
            Each champion has one rune page, chosen in advance by fights against a fixed sample of opponents, played with a
            declared mid-to-late game state: 25 minutes in, Legend runes and other stacking runes at full stacks. The
            precomputed results play them; turning them off runs the duels again in your browser without runes. Stat shards
            chosen below replace a page's shards. Each side's page is listed under a matchup's assumptions.
          </p>
        </>
      )}
    </section>
  );
}
