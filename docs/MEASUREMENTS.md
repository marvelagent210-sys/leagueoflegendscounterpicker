# In-game measurements

Roadmap step 2: the model is checked against what the game does, not only against the wiki and the
game files it reads. Each case is something done once in the game's **Practice Tool** and read off
the screen: one ability's damage to the target dummy, or how long one cast takes to land. The same
case is played in the engine (`pipeline/measurements.ts`), and a recorded value that disagrees with
the model beyond its tolerance fails the tests until the model is fixed, or the measurement is shown
wrong.

The cases live in `data/<dataset>/measurements.json`. A case without an `observed` value is
*planned*: `npm run check:measurements` prints what the model predicts for it, so whoever records
it knows what a match looks like.

## Setting up the Practice Tool

The model fights at **level 20 with every ability at its maximum rank**, and so does every case.

1. Start a Practice Tool game with the case's champion, on the patch the dataset is (16.21 is
   game version 26.21; the client shows it). A case recorded on another patch belongs to that
   patch's dataset.
2. Use the Practice Tool's controls to reach level 20, and put every skill point in, so each ability
   is at its maximum rank.
3. Take this rune page, whose runes do nothing to the damage or timing of a cast on a lone dummy:
   - **Resolve:** Guardian (no ally to guard), Demolish (towers only), Bone Plating (damage taken,
     not dealt), Unflinching (tenacity).
   - **Inspiration:** Magical Footwear, Cosmic Insight (movement and haste only).
   - **Shards:** Ability Haste, Move Speed, Health (5007, 5010, 5011): no attack damage, ability
     power or attack speed.

   The cases record these shards and the checker equips them; the runes aren't modeled because
   they change nothing measured.
4. Buy no items, unless the case lists some.
5. Place a target dummy. Select it and note its **health, armor and magic resistance** from its
   stat panel; if the Practice Tool lets you set them, prefer 0 armor and 0 magic resistance and
   plenty of health. Put the values you used into the case's `setup.target`: the model's
   prediction depends on them.
6. Mind the case's distance: `0` means touching the dummy; otherwise stand clearly inside the
   ability's range (the cases use 200 units, a little over a champion's width away).

## Recording

**Damage cases.** Read the dummy's health before the action, do exactly what the case's `steps`
say, wait until the health stops dropping (about six seconds, for burns and poisons to finish), and
read it again: the damage is the difference. If the dummy regenerates, add up the floating damage
numbers instead and say so in `method`. Do it twice; if the two differ, record the case's
conditions more carefully rather than averaging.

Some cases change one thing at a time from the basic ones: the dummy's armor or magic resistance
(set in the Practice Tool's dummy options), or one item bought before the action. Buy only the item
the case names, and nothing else, so the dummy's loss comes from that item's effect alone. A case
whose action is a sequence (`Q+attack`) is done in that order, the second as soon as the first ends.

**Timing cases.** Record the screen at **60 frames per second** with an input overlay or a visible
key press. Count the frames from the frame the key press (or click) shows to the first frame the
damage number appears, and divide by 60. The game's server works in ticks of a thirtieth of a
second, so a timing is only good to about ±0.07 s, which is the cases' tolerance.

Then add the observation to the case:

```json
"observed": {
  "value": 157,
  "recordedBy": "your name or handle",
  "recordedAt": "2026-12-01",
  "gameVersion": "26.21",
  "method": "dummy health before and after, twice",
  "evidence": "a link to the clip or screenshots, if shared"
}
```

and run `npm run check:measurements`. `ok` means the model agrees; `MISMATCH` means it doesn't,
and `npm test` fails on it too.

## When a case disagrees

A mismatch is a finding, not a failed test to silence. Check the case first (level, ranks, runes,
items, the dummy's values, the distance); then look for the cause in the model: the champion's
ability record and kit (`data/<dataset>/abilities/`, `kits/champions/`), the damage pipeline, or
the timing. Record what you found in ACCURACY.md with the case's id. Fix the model, or, when the
game itself is ambiguous, widen the case's tolerance with a written reason. Never delete a recorded
observation to make the tests pass.

## Adding cases

A good case has one clear number: one cast or one attack, on a still dummy, with nothing else
going on. Damage cases with damage over time need a window that lets it finish (`windowSeconds`).
Cases that depend on how the dummy counts (a champion, a minion or a monster: Cho'Gath's Feast,
smite-like effects) are left out until that's known. Planned cases are cheap: add them with the
model's prediction in view, and leave `observed` out until someone records them.
