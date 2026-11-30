import type { AppSettings } from "../settings";
import { STAGES, type StageId, stageOf, withStage } from "../stages";

/** The game-stage presets, at level 20 throughout (stages.ts). */
export function StageControls({ settings, onChange }: { settings: AppSettings; onChange(next: AppSettings): void }) {
  const current = stageOf(settings);
  return (
    <section className="panel" aria-labelledby="stage-head">
      <h3 id="stage-head">Game stage</h3>
      <div className="chips" role="radiogroup" aria-labelledby="stage-head">
        {(Object.keys(STAGES) as StageId[]).map((id) => (
          <button key={id} type="button" className="chip" role="radio" aria-checked={current.id === id} aria-current={current.id === id ? "true" : undefined}
            onClick={() => onChange(withStage(settings, id))}>
            {STAGES[id].label}
          </button>
        ))}
      </div>
      <p className="note">{current.description}</p>
      <p className="note">
        Every stage is still a level-20 duel with every ability at its maximum rank: a stage changes the plain-stat gold, the farmed stacks the kits
        declare and the rune pages' history, which is what the model can vary today. It approximates an earlier game rather than playing one, and the
        item-build results stay late game. Choosing a stage sets the gold and the stacks below, which you can still change.
      </p>
    </section>
  );
}
