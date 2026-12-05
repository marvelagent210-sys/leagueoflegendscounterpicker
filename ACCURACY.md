# Accuracy and validation

The counter score describes the repository's controlled level-20 1v1 model. Both sides
receive the same gold budget for plain stats. Each result should expose its scenario
scores, kit assumptions, fight timeline, and source revisions. A simulated result is
not an observed player win rate. The app distinguishes simulated fights from
interaction estimates; neither label certifies every interaction or behavior.

## Evidence first

Champion numbers and mechanics are read from the committed patch dataset. Kit code
must use the recorded wiki values and exact notes, including exceptions and level-19–20
scaling. A familiar matchup outcome is not enough evidence to change a mechanic.
Conflicting sources must remain documented until resolved.

There are two complementary checks:

- Mechanics regressions exercise synthetic fighters or source-backed champion kits
  with exact expected damage, timing, status, and resource behavior.
- Golden matchups are player-review drafts under the declared model. Their winner and
  margin expectations must not be used to tune undocumented damage, budgets, or weights.

## Corrections made in this audit

- True damage follows its distinct reduction rules and the post-V25.S1.3 amplification
  rules. Life steal uses post-mitigation damage, including shield absorption.
- Riposte resolves shields and healing in the recorded order. Parrying an immobilize
  empowers Fiora's shock; it does not automatically stun the incoming caster.
- On-hit effects keep expected-value scaling and explicit spell-shield exceptions.
  Attack hooks distinguish a damage block from a dodge and a resolved attack from a hit.
- Temporary protection ends before incoming effects on its expiry tick. Damage over
  time keeps its final scheduled pulse; expired walls and traps cannot block or trigger.
- Formula-based channels deliver the exact pulse count over their duration. Dashes
  cannot skip contact or an anti-dash aura within one tick. Interrupted overlay dashes
  preserve their underlying cast.
- Crowd control respects the documented minimum shortened duration, slow-resist
  stacking, independent cripple stacking, and distinctions between slow and cripple
  immunity. Forced-action crowd control cannot voluntarily sidestep a skillshot.
- Stat allocation accounts for innate effects, damage floors, critical multipliers,
  mutually exclusive spell versions, target-scaled incoming DPS, feasible purchases,
  and the actual attack opportunities within timed empowerment windows.
- Kit variant selection treats both players symmetrically and returns the actual
  selected pair's builds and scenarios.
- The interaction ledger respects defense-specific exceptions, empowered attacks,
  non-dispellable effects, delayed defensive states, vulnerable channel phases, and
  committed effects that survive untargetability.
- Source-backed kit regressions cover Fiora, Poppy, Ornn, Mundo, Urgot, Camille, Jax,
  Garen, Quinn, and Trundle, including King’s Tribute at its recorded level-20 value,
  Vault's exceptional windup interruption, and Perseverance's shield-damage exception.
- Yasuo's Last Breath locks him out of actions during suspension, respects its spell
  shield exception, and ignores bonus armor only for critical damage. Critical and
  ordinary outcomes receive their own mitigation before being averaged into one hit,
  preserving shield, health-floor, vamp, and hook ordering. Steel Tempest uses its
  separate source-backed thrust and whirlwind cast-time curves and static cooldown.
- Budget candidates and behavior predictions evaluate dynamic cast times and cooldowns
  with combat's tick rounding. Ability haste does not shorten static cooldowns.
- Browser caches include source identity and every setting that affects variant
  choice. Old default variants cannot silently pin a run with changed settings.
  Cancelling a run frees its worker without rejecting other active jobs; synchronous
  worker failures also settle their jobs and release the worker slot.
- Generated rankings, CLI results, and the browser use the same full-precision aggregate
  score. Scenario columns round only for storage/display. Equal scores use a stable
  champion identifier order.
- Stateful damage formulas now resolve once against the pre-hit state. Darius's stack
  multiplier and Riven's missing-health multiplier participate in the same mitigation,
  shield, health-floor, healing, and hook transaction as their base damage. Nested caster
  effects retain the victim's stats when their formula refers to the target.
- Explicitly permitted casts preserve an attack at its original launch tick, including
  Darius W into Q and Malphite W into R. Critical chance is captured when the attack is
  declared. Whole-attack spell-shield exceptions and empowered shield destruction are
  represented separately from ordinary shieldable on-hit crowd control.
  Defensive perception includes the preserved attack alongside its cast, uses committed
  critical and shield metadata, and excludes attacks directed at pets. Future attack
  forecasts still use the stats available when the forecast is made.
- Yasuo's Q retains stacks and Q3 knockup when attack defenses deny damage; blind does
  not deny it. E crosses the target with its fixed distance, grants its special Flow,
  and respects knockdown exceptions. R places Yasuo on the target's opposite side.
- Malphite's Granite Shield starts its regeneration clock on the first absorbed hit
  without refreshing it on later shield-only hits. Q steals the enemy's actual raw
  movement-speed loss. Thunderclap's extra damage excludes life steal and its protected
  windup gates Q and E.
- Aatrox's shielded Q contacts reduce his passive cooldown. Darius applies one bleed
  stack per W attack, and his R multiplier uses the stacks present before damage.
  Renekton's empowered Dice and multi-strike W no longer duplicate damage; W's critical
  strike, Fury, and shield destruction follow their specific exceptions. Riven's passive
  respects defenses and life steal, while Exile's buff and cooldown use their actual clocks.
  Renekton's first-strike critical bonus uses the declared critical chance, including
  when a formula multiplies it by attack damage.
- Urgot's execution recast launches a homing chain, then starts its mobile channel only
  after successful suppression. Cleansing suppression cancels the execution. Immunity,
  untargetability, source death, delayed casts, cooldown release, Purge pauses, and
  Tryndamere's one-health exception have explicit lifecycle coverage.
- Tryndamere's Mocking Shout reduces total attack damage, with bonus AD floored separately.
  His instant Q/R preserve an attack windup. Teemo's stocked mushrooms use ability hit
  defenses, and persistent damage does not cancel Move Quick. Tahm Kench's attachment
  follows successful suppression; Tongue Lash's stun and stack consumption use the stacks
  present at impact, and Tongue Lash and Regurgitate enforce their own lockouts.
- Courage and Brittle use the newer, ability-specific additive exception from Courage
  revision 4064595. Independent tenacity groups continue to combine multiplicatively.
- The matchup stats table shows the selected builds both before kit initialization and
  after initial effects/hooks. This captures innate critical modifiers and immediate
  resistance changes without advancing combat to produce a misleading passive snapshot.
- Reflected range boundaries use the same spatial tolerance for completing an attack
  and ending an escape/trade. Floating-point differences can no longer select an extra
  attack or regeneration tick solely from swapping the two champion positions.
- Fiora can cast W/E/R during Lunge. A timed Riposte preserves the dash, fires from its
  ending position at the original cast time, and keeps its remaining lockout. Lunge's
  420-unit stab search uses centers. Bladework's first attack cannot critically strike;
  its second guaranteed critical uses the declaring attack's chance for its adjustment.
- Apprehend's airborne lasts one second while its approximate forced movement lasts
  half a second. Those clocks are represented independently.

## Rebuilding and checking results

After changing simulator, kit, scoring, or parsed input files, run:

```sh
npm run typecheck
npm run build:sim -- --threads 4
npm run build:sim -- --check
npm test
npm run build:web
```

`build:sim` uses committed parsed data without a raw download. It refreshes all
supported simulated pairs, kit simulation sections, counter pages, ledger rankings,
and reports. Generated outputs carry a content fingerprint of their model and inputs.
The browser and CLI reject stale or incomplete matrices. A refresh checks that its
inputs stayed unchanged before writing its results.

Completed pairs are saved atomically under the ignored `.cache/sim/` directory. A retry
reuses only checkpoints whose fingerprint, pair, budget, scenario values, aggregate,
builds, and variants validate. A refresh discards its checkpoints if its inputs change.
The web exporter checks its input fingerprint before and after copying, retries changed
snapshots, and preserves the previous complete export if it cannot publish a replacement.

The pinned rules used in this audit include [True damage revision 4052642](https://wiki.leagueoflegends.com/en-us/True_damage?oldid=4052642),
[Life steal revision 4060425](https://wiki.leagueoflegends.com/en-us/Life_steal?oldid=4060425),
[Perseverance revision 4038338](https://wiki.leagueoflegends.com/en-us/Template:Data_Garen/Perseverance?oldid=4038338),
and [Steel Tempest revision 4072892](https://wiki.leagueoflegends.com/en-us/Template:Data_Yasuo/Steel_Tempest?oldid=4072892).
Champion ability JSON files retain the source revision and exact notes used by kit code.
The specific Courage/Brittle grouping follows [Courage revision 4064595](https://wiki.leagueoflegends.com/en-us/Template:Data_Garen/Courage?oldid=4064595),
with the older [Tenacity revision 4021927](https://wiki.leagueoflegends.com/en-us/Tenacity?oldid=4021927)
retained as conflicting generic evidence. The latest lifecycle audit also checks
[Devour revision 4063964](https://wiki.leagueoflegends.com/en-us/Template:Data_Tahm_Kench/Devour?oldid=4063964),
[Granite Shield revision 3973718](https://wiki.leagueoflegends.com/en-us/Template:Data_Malphite/Granite_Shield?oldid=3973718),
and the remaining exact notes recorded by each kit's compiled evidence.
The final source review also uses [Lunge revision 4007770](https://wiki.leagueoflegends.com/en-us/Template:Data_Fiora/Lunge?oldid=4007770),
[Bladework revision 3906658](https://wiki.leagueoflegends.com/en-us/Template:Data_Fiora/Bladework?oldid=3906658),
and [Apprehend revision 3906616](https://wiki.leagueoflegends.com/en-us/Template:Data_Darius/Apprehend?oldid=3906616)
for casting permissions, centered stab range, critical exceptions, and independent movement/control clocks.

Use `npm run duel -- <you> <enemy> --log <scenario>` to inspect a result. Compare live
browser runs with the refreshed matrix, including champions with kit variants.

## Validation on 13 October 2026

- Both TypeScript projects pass `npm run typecheck`.
- All 1,176 supported unordered duels were recomputed with four workers. The refresh
  wrote 226 simulator and ledger files and retained the parsed champion, ability,
  profile, rule, rune, pet, and glossary inputs.
  That snapshot's model fingerprint is `b1311dfa0642fc86d3a56e9fc15813dd6c5e9fd884918287d3c16eab1c97194b`.
- `npm run build:sim -- --check` passes. Repeating the refresh reused all 1,176
  validated checkpoints in 6.9 seconds and left all 733 dataset files byte-for-byte
  identical.
- The full suite (`npm test -- --maxWorkers=4`) has **1,161 passing tests, 2 failing
  tests, and 5 skipped tests** across 68 files. The existing five disputed skips and
  every golden winner/margin remain unchanged.
- The full Heimerdinger–Udyr variant-search regression passes with a finite
  180-second limit; its completed search took 106.5 seconds in the final suite.
- The production build passes. Production Chromium passes all 12 checks: current matrix
  admission, cached picker ranks, live scores and initialized stats, changed weights,
  cancellation, worker-failure retry, unsupported champion labels, mobile table scrolling,
  and complete stale-matrix fallback. All 48 fallback rankings match exactly; the maximum
  score difference is `7.77e-16` (tolerance `1e-10`). Browser, HTTP/request, and worker
  error counts are zero, with no unfinished posted jobs in all three contexts.

The active draft failures are:

| Expected winner | Opponent | Corrected score for expected winner |
|---|---|--:|
| Garen | Yasuo | −0.775843 |
| Malphite | Yasuo | −0.775933 |

Fiora–Darius now holds at **+0.078503**. Its source review corrected Lunge's stab
reach/casting permissions, Bladework's first-hit critical restriction, and Apprehend's
airborne clock. The plain-stat allocations stayed the same in the logged comparison.
The default reaction window still equals Apprehend's cast time, so that policy cannot
respond before its instant effect lands; this remains a behavior limit.

These expectations describe real individual interactions, but none establishes the
winner under level-20, equal-15,000-gold, plain-stat rules. Last Breath's additive
critical-only bonus armor ignorance and Steel Tempest's attack-speed scaling are now
source-backed and separately tested. These disagreements remain visible for model
and player review; **the full test command still exits with failure**. No damage,
budgets, scenario weights, or fixtures were tuned to force those winners.

The generated simulator report supplies current scores for all 69 draft expectations.
Existing dispute explanations retain their historical numbers; use the current Score
and Status columns when reviewing the new model.

## All-champion expansion on 14 October 2026

The first expansion batch adds Amumu, Annie, Ashe, Brand, Leona, Lux, Master Yi,
Morgana, Nautilus, Rammus, Vayne, and Xin Zhao. The registry now contains 61 of the
173 champions, giving 1,830 unordered simulated pairings. The generated
[coverage report](data/16.20/reports/coverage.md) lists each implemented kit's source
reads and assumptions and the 112 champions still awaiting kits.

All twelve kits read their numbers and exact notes from the committed 16.20 data.
Their focused regressions and shared-engine integration cases total **240 passing
tests**, including damage packets, resources, cooldowns, interrupted casts, spell
shields, attack defenses, projectile travel, and normal duel behavior. Both TypeScript
projects pass. These checks establish specific mechanics; they do not certify every
interaction in a newly registered kit.

The first full-suite run exposed slow allocation and fight checks as well as the
expected stale matrix while expansion results were being rebuilt. A short CPU profile
located repeated derived-stat reads in the allocation loop. Replacing status
filter/reduce and filter/map chains with indexed loops preserves the value order and
arithmetic while avoiding intermediate arrays. The optimized source passes **274
focused tests**, including all 240 new cases, existing derived-stat rules, budget
symmetry, and variant selection. Source changes receive a new result fingerprint;
diagnostic loaders are not part of the app or the production refresh.

Shared combat now represents Black Shield's protection through the damage/CC packet
that breaks it, separate slow and cripple immunity, per-packet flat damage reduction,
distance-based damage immunity, connected on-hit notifications, permitted channel
overlays, interrupted/natural dash endings, accelerating missiles, and traveling
ground-target projectiles. Cast-start origins and directions prevent displacement
from extending the checked spells' reach. An empowered attack can have its bonus
spell-shielded while retaining its ordinary attack damage. Wall knockback ends when
the target actually reaches the wall rather than retaining the unclamped travel clock.

The source review also corrected mechanics that older versions of these champions
would suggest incorrectly: Ashe's current Frost Shot bonus applies continuously,
and the pinned Rammus rework derives attack damage from resistances, grants no E
attack-speed steroid, and gives his R aftershocks slow without repeated damage.
Brand's Pyroclasm follows the recorded acceleration and speed cap on both legs.
Golden winners, margins, and the existing disputed skips remain unchanged.

The new kits retain explicit source or model limitations:

- Brand's source gives a 2% maximum-health burn per stack but conflicting illustrative
  totals for multiple stacks. The explicit per-stack formula is used; its quarter-second
  tick cadence and velocity reset on each Pyroclasm leg are assumptions.
- Lux's wand acceleration curve and Light Binding's unlabeled alternative range are
  unresolved. Her behavior immediately detonates E on arrival rather than optimizing
  how long to hold its field. Leona's E dash speed and Nautilus's separate pull/dash
  distances are not quantified by their sources.
- Yi's Alpha Strike selects only the enemy champion, and Tibbers has no pet-specific
  blind/disarm, recovery, leash, or post-owner-death phase. Vayne's Silver Bolts does
  not implement pet stacks or the source's stasis exception. Pet targeting and spell
  reflection still need broader integration coverage.
- Xin Zhao's E does not continuously track an enemy teleporting across its initial
  dash direction. Vayne's Condemn uses the current one-dimensional axis at impact.
  Rammus's R uses the recorded minimum dash speed because the full speed formula is
  absent. These approximations stay visible in the compiled kit assumptions.
- New defensive/on-hit mechanics resolve in combat, but the generic stat allocator
  does not fully price flat damage reduction, conditional refunds, or every temporary
  resistance contribution. Nautilus's budget hint omits situational outer E rings.

## Validation before the reflected-boundary corrections

- Both TypeScript projects pass. All **274 focused tests** pass, including the 240 new
  mechanics cases and existing derived-stat, allocation-symmetry and variant checks.
- The actual production worker reproduces the complete saved results for
  Aatrox–Darius, Akali–Pantheon and Aatrox–Rammus exactly after the status-read
  optimization, normalizing only the pool index. Scores, scenarios, spent stats and
  variants match; no diagnostic loader is used in the production refresh.
- All **1,830 unordered duels** have fresh checkpoints and the written matrix has
  **61 complete rows and 3,660 directed entries**. All 61 kit simulation sections and
  the generated coverage report are present.
- `npm run build:sim -- --check` passes with model fingerprint
  `e527b9e149827b9574085565bc1182b7a868bef6de36a2ec3c5f1190d8d231f9`.
- The full suite (`npm test -- --maxWorkers=2`) has **1,425 passing tests, 2 failing
  tests and 5 existing skipped tests** across 75 files. Only the unchanged Garen–Yasuo
  and Malphite–Yasuo draft expectations fail; their scores remain −0.775843 and
  −0.775933. The command still exits with failure, and no winner, margin or skip was
  changed to produce these outcomes.
- The former timeout failures all pass within their existing limits. The complete
  Heimerdinger–Udyr variant search takes 161.7 seconds within its 180-second window;
  Teemo–Udyr takes 37.9 seconds within 60 seconds. The complete suite takes 234.7 seconds.

Source audits for twelve further casters are recorded in
[docs/next-wave](docs/next-wave/README.md). They retain pinned formulas, exceptions,
missing evidence, shared-engine requirements, behavior and budget considerations,
and regression plans. They are preparation documents and do not increase implemented
coverage above 61.

## Reflected geometry corrections on 15 October 2026

Production browser validation found two discrepancies when a live calculation
reversed the precomputed pairing: Lux–Darius differed by 0.000952331481 and
Xin Zhao–Darius by 0.000000476316. The other 58 live scores against Darius agreed
within the comparison tolerance, and all 60 rankings agreed. These discrepancies
prevented release of that build.

Light Binding's predicted journey rounded to 13 or 14 ticks from physically
identical reflected positions, postponing one Q cast. Projectile forecasts now
use the shared rounding tolerance and canonical zero travel. Darius's Decimate
positioning also uses the shared tolerance: a gap rounding just below 280 units
previously caused an extra movement step and shortened one Xin Zhao trade by a tick.
Neither Lux nor Xin Zhao's kit needed a source change.

Ten new regressions cover the actual AI boundaries, full swapped matchups and
allocations, and forecast versus actual projectile stepping. The corrected
Lux–Darius aggregate differs from its reversed negative by only 2.6e-15. The
Xin Zhao regression also requires equal trade durations. These checks retain
meaningful movement and extra travel ticks outside the tolerance.

The final source fingerprint is
`890500814e355bdf3a7f082268996e10be8c61c2ffe3b4eca4347e155bdcb1b5`.

### Final validation on 15 October 2026

- Both TypeScript projects pass. The **258 focused mechanics checks** and **10 new
  reflection regressions** pass on the final source.
- All **1,830 unordered pairs** have fresh verified checkpoints. The refresh wrote
  239 simulator and ledger files; the matrix has **61 complete rows and 3,660 directed
  entries**. `npm run build:sim -- --check` passes with the fingerprint above.
- The full suite (`npm test -- --maxWorkers=2`) has **1,435 passing tests, 2 failing
  tests and 5 existing skips** across **78 files**. Only the original Garen–Yasuo and
  Malphite–Yasuo draft expectations fail, at the same scores of −0.775843 and
  −0.775933. The command exits with failure. Winners, margins and skips are unchanged.
- The suite takes 82.3 seconds in the current cloud instance. The complete
  Heimerdinger–Udyr variant check takes 58.0 seconds within its existing 180-second
  limit; Teemo–Udyr takes 11.1 seconds within 60 seconds. These are instance-specific
  timings rather than mobile performance guarantees.
- `npm run build:web` passes. The production matrix and source matrix are
  byte-for-byte identical, and the browser dataset index has the final fingerprint.

- All **13 production Chromium checks pass**, including the new Lux–Morgana live
  duel, current cached ranking, initialized stats, settings reruns, cancellation,
  worker-failure recovery and accurate labels for unsupported champions.
- Deliberately stale matrix data triggers all **60 live rival calculations** against
  Darius. Every rank agrees with the matrix; the largest score difference is
  **2.6e-15**. Lux and Xin Zhao's earlier discrepancies are resolved.
- At a 390-pixel phone width, the document remains 390 pixels wide while the numbers
  table scrolls inside its container. Unexpected page, console, HTTP and request
  error counts are zero, with no unfinished posted worker jobs.

## Second expansion batch: six casters, 15 October 2026

The second batch implements Ahri, Cassiopeia, Kassadin, Lissandra, Veigar and
Vladimir. Coverage is now **67 of 173 champions**, with **106 remaining** and
**2,211 unordered supported pairs** (4,422 directed entries). Every numeric kit
value reads the pinned 16.20 ability records; individual source revisions and
interpretations remain visible in each compiled kit page.

Shared mechanics now support real mana formulas and dynamic cast-cost snapshots,
reserved resources for overlapping casts, persistent facing, caster notifications,
knockdown and channel disruption, replacement empowered on-hits, declared ground
spell delays, and opt-in deliveries that continue after death. Piercing projectiles
track independent champion/pet contacts and support return trajectories and changing
speeds. Pet splash evaluates dynamic damage against a pet target rather than silently
using a zero-stack or target-free reference. Center-based blink reach uses the same
geometry in combat, behavior and scenario setup.

Vladimir's bonus-health/AP conversion is solved simultaneously without converting
its own results again. Cassiopeia's positive movement bonuses use her recorded
level-20 effectiveness. Derived-stat cache validation now observes mutable base,
purchased, conversion and status inputs, including in-place decaying buffs; the
previous length-only status cache could return stale combat stats. The stronger
validation adds allocation work; correctness takes precedence over reusing stale
values.

Source review and reflected-matchup checks cover each new kit. Additional cases
exercise spell-shield and parry consumption, dynamic mana tiers, poison snapshots,
cage boundaries, the rear origin of Petrifying Gaze, cast cancellation, trade-mode
retreat, and damage/CC ordering. Golden winners, margins and disputed skips remain
unchanged. Completed source preparation for the six remaining audited casters is
listed in [docs/next-wave](docs/next-wave/README.md).

These kits retain explicit limitations rather than guessed source precision:

- Ahri's flame orbit has conflicting angular units in the source. Orbit geometry,
  lateral coverage and fallback expected-value return contacts retain stated
  approximations. Her qualifying takedown heal and extra dash apply on Sion's first
  death while his zombie phase continues; each opponent's death is credited once. Lissandra's claw acceleration and spreading ice use documented
  one-dimensional interpretations; her thrall after an ordinary final enemy death
  cannot continue a duel that has already ended.
- Kassadin's arrival damage uses the stated 270-unit center convention, since the
  source does not identify hitbox measurement. His allocator uses a finite,
  resource-aware Riftwalk reference, and the generic pet attack path still omits
  Nether Blade's champion on-hit and mana restoration.
- Cassiopeia's seven-cloud Miasma is represented on the duel axis. Poison timing,
  slow refresh and the distinction between facing and forced movement are modeled;
  lateral cloud coverage, unquantified facing exceptions and pet-specific effects
  remain assumptions rather than certified interactions.
- Veigar starts at an explicit adjustable stack count, default zero, without farming
  during the duel. Q's pet collision/two-target allowance and pet kill stacks remain
  unsupported. Dark Matter uses the recorded 1.221-second declaration-to-impact
  delay, while the source omits Primordial Burst's missile speed; 1500 units/s is
  retained as a visible assumption.
- Vladimir's charge nova uses its target-facing bolt. The source does not establish
  Hemoplague owner-death persistence, so it does not keep an otherwise ended duel
  alive. Rush resets, charge interpolation and unquantified movement curves retain
  the interpretations stated in his kit.

### Second-batch pre-release validation (superseded metadata)

The frozen source fingerprint is
`5fd8b3c43a2ee4635ffccb39885eea2866300d8eeebdb4aeba1944f11f0426c0`.

- Both TypeScript projects pass. All **440 focused tests across 11 new files** pass,
  including all six kits, shared caster lifecycles, mana formulas, stat conversions,
  mutable-stat caching, pet damage and centered blink boundaries.
- A separate read-only preflight runs every **66 supported Darius opponents in both
  orientations**, using **132 complete production variant searches**. Purchased stats
  and chosen options reflect exactly. Maximum aggregate sum is **2.45e-15** and
  maximum reflected scenario sum is **6.22e-15**, within the **1e-10** limit. The
  fingerprint is checked before, during and after the run. No diagnostic loaders,
  virtual source patches, matrix writes or checkpoint reuse are involved. The run
  takes 142.5 seconds on the current instance.

- All **2,211 unordered pairs** were freshly recomputed with four workers, with no
  prior-fingerprint checkpoints copied or relabeled. The refresh wrote **245** simulator
  and ledger files and preserved parsed source data and profiles. The final matrix has
  **67 complete rows and 4,422 directed entries**. `npm run build:sim -- --check` passes.
- The production build passes. Its matrix is byte-for-byte equal to the source matrix,
  and its HTTP dataset index exposes the frozen fingerprint above. Recomputing the
  matrix took 2,587.2 seconds on the current four-core instance.

### Finite internal-effect metadata correction

The first complete suite exposed non-finite cooldown metadata on Ahri's Q-return/R-bolt
and Lissandra's ice-field helper effects. These are internal effects with an explicit
`usable: () => false` guard. Their cooldown metadata is now zero, preserving that guard
and satisfying the same finite-number contract used for every other registered kit.
The existing assertions remain unchanged. Both TypeScript projects and **583 focused
checks across 12 files**, including the complete 67-kit general contract suite, pass.
This source correction requires a new matrix rather than relabeling prior checkpoints.
The corrected fingerprint is
`cc2d36964b514dc2d86ccc2e550d794c04b361e0d345b3fbdbd8ec4fda11c209`.

### Final corrected-source validation

- All **2,211 unordered pairings** have fresh checkpoints under the corrected
  `cc2d3696…` fingerprint; none were copied or relabeled from the earlier pass. The
  refresh wrote **245** generated files in **2,574.8 seconds**, with **67 complete rows
  and 4,422 directed entries**. The final freshness check passes.
- Comparing both complete generations, every score, scenario, purchased build and
  selected kit variant is exactly equal; only their model provenance differs. The
  finite internal-effect metadata correction changes no saved combat result.
- The final production build passes. Its matrix is byte-for-byte equal to the source
  matrix, and its HTTP dataset index carries the full corrected fingerprint above.

- The final full suite has **1,887 passing tests, 2 failing draft expectations and
  5 existing skips across 89 files**. Only Garen–Yasuo and Malphite–Yasuo fail; their
  scores and the original winners/margins/skips are unchanged. The full test command
  still exits with failure. Both newly exposed finite-metadata failures are fixed.
- The corrected source also passes **132 complete production side-swap searches**
  covering all 66 Darius opponents, with exactly reflected spending and selected
  options. Maximum aggregate and scenario sums remain **2.45e-15** and **6.22e-15**.
  Provenance stays equal to the corrected fingerprint throughout this run.

- All **16 production Chromium checks pass**, including Ahri–Lissandra,
  Kassadin–Vladimir and Cassiopeia–Veigar live/matrix comparisons, initialized stats,
  visible source assumptions, current cached ranks, settings reruns, cancellation and
  worker-failure recovery. Deliberately stale data triggers all **66** Darius rivals;
  every rank agrees and maximum score difference is **2.45e-15** at tolerance **1e-10**.
- At a **390-pixel phone width**, document width remains 390 pixels and the wide stats
  table scrolls inside its 356-pixel container. The actual screenshot is visually
  checked. Page, console, HTTP and request errors are all zero; all three worker
  contexts have zero unfinished jobs. The final full suite takes 233.4 seconds while
  the independent reflection preflight runs concurrently on this four-core instance.

## Third expansion batch: six casters, 16 October 2026

Anivia, Karthus, Malzahar, Vel'Koz, Ziggs and Zyra bring implemented coverage to
**73 of 173 champions**. **100 remain**, and the supported matrix requires
**2,628 unordered pairs / 5,256 directed entries**. These are controlled kit
simulations, not measured player win rates or certification of every mechanic.

The five new champion test files contain **351 passing checks**. They exercise
actual damage, resources, defenses, timing, ordinary policies and full-budget
Darius matchups. Shared tests cover the lifecycle, CC, shield-order and pet APIs;
the complete registered-kit contract also checks all 73 kits. Both TypeScript
projects pass. Goldens, margins, tolerances and the five existing skips are unchanged.

- Anivia separates Q passage from its controlled explosion and checks Iced when E
  actually lands. Her storm has independent growth, damage, slow and resource clocks.
  W raises terrain and ejects overlapping units through guarded displacement; its
  unquantified push timing remains an explicit approximation. Rebirth creates an
  attackable six-second egg with sourced level-20 resistances, preserves declared
  cast times, interrupts ordinary channels and retains surviving current health.
- Karthus Q counts actual eligible bodies for isolation. Wall of Pain tracks
  contact and crossings independently for each wall, including pet debuffs. Defile
  has its own pulse/drain clocks and is forced active during Death Defied. The
  seven-second post-death window permits free spells without attacks or voluntary
  movement; R's cutoff and cast-plus-channel timing are explicit. Counted champion
  and actual pet kills trigger the resource refund once; expiry does not.
- Malzahar applies ordinary damage shields before Void Shift's reduction, preserves
  its spell-shield priority and true-damage exceptions, and distinguishes pet damage
  from passive-consuming champion hits. Allied CC bypasses only its sourced hostile
  immunity. E has sixteen absolute ordinal ticks, target-specific pet bounces and
  a pinned level-20 execute threshold of 48. Its AP snapshot/refresh phase policy is
  disclosed. R's tether, suppression, reveal and persistent pool have distinct
  lifetimes, including movement/different-target attack cancellation after 0.5 s,
  immediate reveal loss on suppression removal and the Anivia resurrection exception.
- Vel'Koz tracks passive stacks and research independently. Q uses its real first
  collision, W has two charges and a progressive formed rift, E uses its declared
  origin and variable landing clock, and R creates thirteen directed pulse areas
  with independent research/stack decisions and interruption cleanup. Forecasts
  expose each W packet once rather than adding collapse damage to both stages.
- Ziggs uses three finite Q landing checks and one explosion; W retains its ground
  position, recast and independent self displacement. E places eleven finite mines
  with projected two-dimensional geometry, per-victim falloff and current hitbox
  sizes, including pet triggers. R follows its absolute declaration-to-impact clock
  and separate epicenter. Bounce scaling, inner mine radius, self-dash timing and
  other unresolved geometry remain explicit assumptions; turret execution is not
  applied to champions. Short Fuse on pet-directed attacks remains unimplemented.
- Zyra seeds retain identity, source, charges, lifetime, stepping and growth rules.
  Plants snapshot level/AP, have individual health categories, CC, targets, windups
  and projectile travel, and use shared target marks with separate owner priorities.
  Lasher slows retain contributing plant identity. R's in-flight flurry behavior and
  expiry, same-target damage falloff and independent plant defenses are covered.

Shared pet combat uses the actual pet as the attacking actor. Retaliation cannot
hit its owner by accident; pets do not inherit champion on-hits, critical chance or
life steal. Resistance debuffs apply before owner penetration. Dynamic targetability,
stasis and invulnerability are distinct from already-active damage-over-time, and
status expiry is evaluated at the actual tick. Stationary pets remain stationary.
Launched plant missiles retain their source snapshot after the plant dies. Copies
of a fight preserve independent pet statuses, windups, missiles and zone memory.
A separate champion-to-pet contact hook records Zyra's actual attacked-pet priority
without enabling champion-only procs against every pet.

Supplemental wiki quotations retain their own exact page/revision attribution.
Selected game-file excerpts retain the exact **16.20.8248524+branch.releases-16-20.content.release**
version, URL, object path and SHA-256, separately from wiki citations. Strict readers
reject absent text and unversioned game evidence. Client targeter fields do not
prove server geometry: those interpretations remain assumptions. Kit pages display
these source links and continuous toggle drain. Planning archives are not runtime
inputs.

Defensive forecasting remains a model policy: it does not predict future Iced
changes, and Anivia's pending hook-driven storm pulses are not individually exposed
by the generic threat extractor. Her kit page states that limitation. One-axis
geometry and deterministic policies remain approximations for all six kits.

Frozen model fingerprint:
`393ffdb2b3fa8fa0fd910745f60cf7cf4836df42875ea6d69abde5411a822220`.
All **72 Darius opponents / 144 directed searches** passed through the unmodified
production worker with complete variant searches. Purchased builds and selected
options reflect exactly. Maximum absolute aggregate score sum is
**2.456368441983159e-15**; maximum absolute reflected scenario sum is
**3.2862601528904634e-14**.

Before refresh, the full stable preflight executed **2,342 tests across 97 files**:
**2,330 passed, 7 failed and 5 were skipped**, in **324.3 seconds** while reflection
checks ran concurrently. Five failures compare against the previous 67-kit matrix;
the other two are the original draft Garen–Yasuo and Malphite–Yasuo expectations.
All combat, kit, pet and source regressions pass. The refresh has now completed
all 2,628 verified pair checkpoints and written 251 simulator/ledger files. The
resumed run reused only 364 validated checkpoints of this same frozen model and
computed the remaining 2,264 pairs in 4,604.9 seconds; no older-model result was
copied or relabeled. All 73 matrix rows and 5,256 directed entries are complete,
and `npm run build:sim -- --check` passes for the exact fingerprint above. Both
TypeScript projects and the production web build also pass. Final browser and
post-refresh suite results are recorded below.

The production Chromium run passed **all 17 checks**. Every one of the **72 live
stale-matrix fallback scores** agrees with the refreshed matrix; maximum difference
is **2.456368441983159e-15**, and the entire ranking order agrees. Logged matchups
for all six new champions reproduce the matrix with finite initialized stats,
six scenario results and rendered assumptions. All six kit pages display correct
wiki/game source attribution, with no game evidence linked as wiki revision zero.
Toggle drain is visible, and both new source evidence and combat tables fit the
390-pixel phone viewport; wide tables scroll inside their containers. Page, console,
HTTP and request errors are all zero, with no unfinished worker jobs.


The final complete suite runs serially on this four-core environment: **2,335
passing tests, the two original draft winner failures, and five existing skips**,
across **97 files / 2,342 tests**, in **489.2 seconds**. Its Heimerdinger–Udyr full
variant search passes in **145.0 seconds** within its unchanged 180-second limit.
The preceding two-worker run had one additional timeout at 188.2 seconds; it had
already resolved all five stale-data failures. The complete serial rerun verifies
the same builds, score, scenarios and variant options. No assertion, golden winner,
margin, skip or timeout was weakened. Source identity remains the frozen hash above.

## Fourth expansion batch: six marksmen, 18 October 2026

Caitlyn, Ezreal, Jhin, Jinx, Lucian and Miss Fortune bring implemented coverage to
**79 of 173 champions**, leaving **94**. The matrix requires **3,081 unordered
pairs / 6,162 directed entries**. These remain controlled level-20 kit simulations,
with programmed policies and plain-stat budgets, rather than observed win rates.

The three new champion test files contain **250 passing checks**. They exercise
actual numbers, casts, contact defenses, target identity, resources, cooldowns,
ordinary policies and full-budget reflected Darius cases. The shared regressions
cover attack snapshots, one-packet critical/additive damage, fixed attack speed,
actual pet protection and contact callbacks, timed casts over channels, terrain
endpoints and projectile perception. All 79 registered kits pass the ordinary
fight/finite-metadata contract. Both TypeScript projects pass.

- Caitlyn separates Count from independent trap/net Headshots. Their added physical
  damage remains inside one basic packet with only ordinary AD critically striking.
  Q widens and reduces after actual first contact; trap revelation preserves its full
  packet. Net's missile, suppression failure, recoil and endpoint terrain checks have
  distinct clocks. Ace in the Hole preserves a pre-existing spell shield through its
  cast/channel and checks it on the real homing shot. That shot is forecast throughout
  the channel with its own flight time and defense metadata.
- Jhin has real four-round ammunition, launch-time consumption, fourth-shot critical
  and missing-health damage, reloads and fixed growth-only attack speed. Manual R
  shots are excluded from one-second independent budget valuation. Their projectiles
  leave at 0.2 seconds while the 0.25-second lock retains the original parent channel.
  Accepted CC ends the retained channel while its committed shot completes. Normal
  policy fires all four shots against an uninterrupted target; Darius's real airborne
  correctly stops the tested channel after the third shot.
- Ezreal distinguishes successful spell contact from HP damage and basic-attack
  classification. Q's spell-shield cooldown refund, on-hits, passive stacks and blind
  exception are separate. W detonates only on eligible real contacts, with its mana
  refund. E chooses an actual target after the blink, including its mark priority,
  without converting ordinary sight into true sight. R is a real piercing projectile.
- Lucian's second shot is an independent delayed basic attack with full on-hits and
  life steal, actual target identity and its own critical outcome. His E can overlay
  the mobile channel and cross terrain only with a clear endpoint. Culling emits real
  fixed-axis projectiles using its exact pinned critical-dependent shot count;
  perception follows emitted bullets instead of treating the full channel as one hit.
- Jinx snapshots weapon, critical chance, rocket scale and speed per attack. Minigun
  stacks, first-rocket consumption, mana and weapon policies do not drift or starve
  offensive actions. Internal impact helpers cannot be cast as free spells. Chomper
  toss, arming, shielded control and independent explosion are separate. R accelerates,
  scales by real traveled distance and collides with the champion before collateral.
- Miss Fortune tracks Love Tap across actual targets and folds it into one basic
  packet. Q chooses a real secondary body behind its primary, handles shielded/invalid
  contacts separately and retains its killed-primary critical exception. W's refunds,
  capped AS uptime and Strut buildup are distinct. E ticks and eighteen traveling R
  waves have their own timing and damage; budget hints do not confuse an initial
  forecast with sustained damage or award repeated same-target Love Taps.

Exact versioned game calculations supply three level-20 values omitted from the wiki's
ordinary-level tables: Jhin's 52% innate AD increase, Lucian's 70% AD second shot and
Miss Fortune's 110% AD Love Tap. Each retains its precise URL/version/object/SHA-256
separately from wiki quotations. Jhin's contradictory idle-reload/trap client constants
remain documented; the explicit wiki timings are retained without server-script proof.

New test fixture corrections use the pinned 0.681 Caitlyn base attack speed, Jhin's
15.625% windup and Jinx's max-rank ten-second E cooldown. A zero-cast Chomper spell
is tested through its real tossed packet. Existing golden files remain byte-for-byte
unchanged: no winner, margin, skip or acceptance tolerance was tuned to this batch.

The frozen model is
`bc04dfd2c7fa0a9f58423fdc473b499b4233a2d74c14119a9e324ac36db5e7d9`.
All **3,081 unordered pairs / 6,162 directed entries** were freshly computed with
four workers in **3,099.7 seconds**, writing **257** simulator and ledger files.
All 79 rows are complete and the final freshness check passes. No checkpoint was
copied or relabeled from an earlier model. Jhin's zero external AS ratio retains
his level growth, giving an actual level-20 rhythm of **0.99371875**; external AS
and cripples leave that rhythm unchanged while bonus AS still contributes to AD.

The final serial suite has **2,684 passing tests, the two original draft winner
failures and five existing skips**, across **103 files / 2,691 tests**, in
**350.9 seconds**. All stale-data assertions are resolved. The Heimerdinger–Udyr
full variant search passes in **106.7 seconds** within its unchanged 180-second
limit. Both TypeScript projects and the production build pass. Golden files,
winners, margins, skips, acceptance tolerances and timeout limits remain unchanged.

The corrected source passes **156 complete production side-swap searches** for
all 78 Darius opponents, plus **30 searches** covering both directions of all 15
pairings among the six new champions. Purchased spending and selected variants
reflect exactly. Maximum aggregate/scenario sums in the Darius check are
**3.83e-15 / 3.29e-14**; the new-champion checks stay within
**6.67e-16 / 2.67e-15**. The exact frozen fingerprint is verified throughout.

All **17 production Chromium checks pass**. Every one of the **78 live stale-matrix
fallback scores** agrees with the rebuilt matrix, with maximum difference
**3.774758283725532e-15**, and every ranking position agrees. Live logged matchups
cover all six new champions with finite initialized stats and actual worker runs.
Their kit pages preserve exact pinned ability, pet and versioned game attribution;
no game evidence is linked as wiki revision zero. The citation verifier includes
Jhin's separate Lotus Trap pet-page revision as well as ability-template revisions.

At **390 pixels**, all six source pages and the matchup page stay at a 390-pixel
document width. The wide combat stats table scrolls within its 356-pixel container
(the full table is 582 pixels). The actual screenshot was visually checked. Page,
console, HTTP and request errors are all zero; all three worker contexts have zero
unfinished jobs. Private delivery packages the compiled build and exact source
snapshot; packaging/startup and remote-byte receipts accompany that delivery.

## Fifth expansion batch: validated on 19 October 2026

Corki, Draven, Kog'Maw, Sivir, Tristana and Twitch bring registered coverage to
**85 of 173 champions**, leaving **88**. This model requires **3,570 unordered
pairs / 7,140 directed entries**. All pairs were freshly recomputed from the frozen
model. The completed 79-champion report above remains a historical validation snapshot.

The frozen source fingerprint is
`5d28e2451925b24ce97f0b72890ba8fb1047125bd6b1da3b3e2cd637530a06c4`.
The three champion suites pass **241 focused checks** (Corki/Draven 80,
Kog'Maw/Tristana 90, Sivir/Twitch 71), including actual post-death effects and pet
contacts. Source review corrected Draven Q/W refresh legality, preserved Tristana's
independent stun after a wall stops knockback, retained Corki's due pet burn pulse
and full lingering interval, and kept champion rocket splash dodgeable after a
summon intercepts the missile. Cloned active, pending and resumed windups retain
independent on-hit arrays; Kog'Maw's W cannot duplicate damage across branches.

The fallback profiles were also regenerated from the reviewed records. Corki's retired
Special Delivery is retained as an explicitly historical source, supported by the
pinned client spell registry, and excluded from current kit lookups and displays.
Draven's profile no longer misattributes the slow's two-second duration to knock-aside;
Kog'Maw's uncertain spacing note retains its pending-test qualifier. Nine additional
profile/archive regressions and both TypeScript projects pass.

All 31 ability templates were retrieved by their exact pinned revisions and checked
against the existing records. Versioned game-file excerpts retain separate URL,
version, object and SHA-256 attribution. The pair audits in
[docs/next-wave](docs/next-wave/README.md) document formulas, source conflicts and
explicit geometry and policy limits.

Shared work adds ordered critical basic packets, piercing basic skillshots using the
existing finite branch budget, genuine spell-shield consumption callbacks, actual-pet
contact state, moving post-death phases and finite persistent aftermath. Ordinary
registered-kit behavior and stat-reference contracts pass before the matrix refresh.
Before regeneration, all 84 Darius opponents and all 15 pairings among the six new
champions pass independent production-worker searches in both orientations, including
complete variant selection and exact reflected spending. The unchanged score tolerance
is `1e-10`; maximum aggregate sums are `3.83e-15` and `3.05e-15`, respectively.
The corresponding maximum scenario sums are `3.29e-14` and `1.08e-14`.
The new Corki–Tristana regression also reproduces the actual allocated short trade:
using the shared spatial margin at maximum Q reach keeps the declaration and impact
on the same ticks after reflection. Its three checks pass without changing score
tolerances or golden expectations. Adjacent custom new-kit range checks use the same
engine margin.

Final validation:

- All **3,570** unordered pairs were recomputed with four workers from an empty
  fingerprint-specific checkpoint directory. The refresh wrote **263** simulator
  and ledger files in **3,119.9 seconds**, preserving parsed source data and profiles.
  Every one of the **7,140** directed entries matches its checkpoint. Freshness and
  both TypeScript projects pass.
- The full serial suite completes with **3,026 passing tests, two existing draft
  winner failures, and five existing skips** (**3,033 total**). The two failures
  remain Garen–Yasuo and Malphite–Yasuo, at scores `−0.7758431083` and
  `−0.7759328978`. There are no additional failures. All five golden files remain
  byte-for-byte unchanged, and the command still exits with failure for those two
  disagreements. The full Heimerdinger–Udyr variant-search regression passes in
  **104.5 seconds** with its unchanged **180-second** limit.
- The production build passes. Chromium passes **17 checks**, including live
  agreement for all three new marksman pairs, the six source pages at **390-pixel**
  phone width, cached ranks, changed weights, cancellation and retry. Every one of
  **84** live fallback rankings against Darius matches the refreshed matrix within
  the existing `1e-10` tolerance; the largest score difference is **`3.77e-15`**.
  Corki's archived Special Delivery remains in source data and is absent from
  current ability headings. The phone screenshot was also inspected visually.
- Page, console, HTTP, request and worker error counts are zero. All three browser
  contexts have no unfinished posted jobs. Independent delivery review confirms
  coverage, source pins, variant selections and checkpoint correspondence.
- Private delivery includes the compiled app and exact parsed source snapshot.
  Publication requires every archive member and source digest to match, a valid
  archive CRC, and all five startup checks, including freshness from extracted
  `SOURCE`. It uses a new private preview branch and preserves the previous ZIP
  and the repository's main commit.

## Sixth expansion batch: six more marksmen

Kai'Sa, Kalista, Samira, Smolder, Varus and Xayah bring implemented coverage to
**91 of 173 champions**, leaving **82**. This model covers **4,095 unordered pairs /
8,190 directed entries** with simulation fingerprint
`158c0a49217720e7f577473a978738b4398ba1ad18390275c2d4ebad164a57a9`.
The preceding 85-champion report remains a historical snapshot.

The independent source audit checks **31 exact primary wiki templates** (including
Kalista's basic attack page), six binary hashes, and **26 game-source records with
54 exact excerpts**. Every revision, URL, game version, object value and SHA matches.
Source conflicts remain explicit, including Kalista's unresolved positive
attack-speed contribution to hop velocity. The chosen policies and limits are
recorded in [Kai'Sa/Kalista](docs/next-wave/Kaisa-Kalista.md),
[Samira/Smolder](docs/next-wave/Samira-Smolder.md), and
[Varus/Xayah](docs/next-wave/Varus-Xayah.md).

Shared integration covers pre-physical target-local passives, visible fixed-time
projectiles, interception during flight, actual-pet contact guards, independent
channel/dash clocks, terrain flight and legal landing positions. Summons retain
the targeting class stated by their pinned source; unknown units do not inherit
minion-only damage modifiers. Lethal pet packets retain ability and persistence
attribution for exact refunds and stack credit. Already-launched basic missiles can
complete after their owner's death, including reflected trade kills.

Validation of this snapshot:

- All **4,095** unordered pairs were recomputed with four workers from an empty
  fingerprint directory. No prior-fingerprint checkpoints were reused. All **269**
  generated simulator and ledger files pass freshness checks. Both TypeScript
  projects and the production build pass.
- Independent comparison checks every checkpoint against all **8,190** generated
  directions, including scenarios, aggregates, spending and selected variants.
  All **180** Heimerdinger/Udyr variant selections and all 91 spending summaries
  match. Every supported counter page contains the correct 90-rival ranking.
- Actual production-worker searches pass both orientations for all **90** Darius
  rivals and all **15** pairings among the six new champions. Swapped spending
  and options match exactly. The largest scenario reflection difference is
  **`3.29e-14`**, below the unchanged **`1e-10`** tolerance.
- The final serial suite records **3,397 passing tests, 2 failing draft winner
  expectations and 5 existing skips**. The failures remain Garen–Yasuo and
  Malphite–Yasuo. All five golden files are byte-for-byte unchanged, and the
  test command still exits with failure for those disagreements. The complete
  Heimerdinger–Udyr search passes in **150.2 seconds** under its unchanged
  **180-second** limit.
- Chromium passes all **17 browser checks**, including live agreement for all
  three new pairs, seven source pages at **390-pixel** phone width, cached ranks,
  changed weights, cancellation and retry. All **90** live fallback rankings
  against Darius match the refreshed matrix within the unchanged `1e-10`
  tolerance; the largest score difference is **`3.78e-15`**.
- Long assumption formulas wrap within phone width, while numeric tables scroll
  inside their containers. The phone screenshot was inspected visually. Page,
  console, HTTP and request errors are zero; all three browser contexts have no
  unfinished posted jobs. Corki's historical Special Delivery record remains
  byte-identical to batch 5 and absent from current ability headings.
- Private delivery includes the compiled app and exact parsed source snapshot.
  Publication requires every archive member and source digest to match, valid
  archive CRCs, and all five startup checks, including freshness from extracted
  `SOURCE`. It uses a new private preview branch and preserves the previous ZIP
  and the repository's main commit.

## Seventh expansion batch: Gragas, Hecarim, Warwick and Wukong, 18–20 October 2026

Gragas, Hecarim, Warwick and Wukong bring implemented coverage to **95 of 173
champions**. **78 remain**, and the supported matrix requires **4,465 unordered pairs /
8,930 directed entries**. These are controlled kit simulations, not measured player win
rates or certification of every mechanic. The batch also merges the private 91-kit
build into this branch (below).

The four new champion test files contain **100 passing checks** (Warwick 23, Gragas 18,
Wukong 34, Hecarim 25). Each quoted restriction was also broken on purpose, one at a
time, to confirm that a test fails. Rerun on the merged engine, **21 of 21** Warwick
mutations, **14 of 14** Gragas, **63 of 63** Wukong and **47 of 47** Hecarim mutations
are caught. Wukong's first pass left two survivors, and each became a new test: a
cooldown cut from ability hits on a running Crushing Blow cooldown, and the clone's
shared knock-up, which only shows when the clone and Wukong first reach the enemy on
different ticks. On the merged engine one Hecarim mutation, letting any damage give
Rampage a stack, first survived: the one-stack-per-cast guard also blocks stacks before
the first cast, which is when the test attacked. The test now also attacks after a
missed cast.

- Warwick's Eternal Hunger heals for 100% of its damage below 50% health and 250%
  below 25%. Jaws of the Beast is the tapped bite: it lunges, unless he is rooted or
  grounded, and heals for 75% of its own damage, without its on-hits. Blood Hunt's
  attack speed comes from damage to a hunted enemy, or from starting an attack on one
  when he has none (without refreshing it). Its trail speed is lost for 0.5 s on
  champion combat and builds back over 3.5 s. Primal Howl's damage reduction ends
  with its recast, which fears and slows and locks him out for 0.25 s. Infinite
  Duress leaps 250% of his movement speed averaged over the last 2.5 s (ten samples
  0.25 s apart), never less than 275. It channels only on a target the suppression
  took hold of. Its six strikes deal 2/9 (with on-hits) and 1/9 of the total, and it
  heals for all of its damage. A cleansed suppression keeps him striking for no
  damage. A howl in progress recasts at the channel's start, keeping its damage
  reduction. The leap's speed is in neither the wiki nor the game data and is an
  explicit assumption.
- Gragas's Happy Hour heals 5.5% of his maximum health on Q, W, E and R (not the
  cask's detonation), on its own 6-second static cooldown. Barrel Roll ferments from
  where it lands, goes off when recast or after 4 s, and is set off only once it has
  landed. Drunken Rage channels for 0.75 s, reducing damage from its start; its
  empowered attack reaches 50 farther and can't be cancelled, and a spell shield
  blocks only its bonus. Body Slam stuns and refunds 40% of its remaining cooldown on
  a hit. Explosive Cask lands 0.5 s after it is thrown however far it goes (new
  circle `flight`), knocking back away from where it lands. With walls nearby, its
  900-unit knock back stops at the lane's 300-unit wall.
- Wukong's Stone Skin gives 10.47 armor and 0.35% maximum health every 5 s,
  multiplied by Strength of Stone's stacks. A stack comes from his attacks (blocked
  ones included, on-hit), his ability hits and his clone's hits on champions, none
  from hits on an invulnerable enemy. Crushing Blow reaches 175 farther with an
  uncancellable windup, and abilities cast during that windup keep it (new
  `preserveAttackWindup: "uncancellable"`). Every hit by Wukong or his clone cuts
  0.5 s off its cooldown while it runs, not while its empowered attack still waits.
  The Warrior Trickster clone is left where he cast it, for 4 s, with his current
  health. It attacks for 60% of his attack damage at his live attack speed, and it
  copies Crushing Blow (reset timer, reach and 60% of the bonus). Its attacks are
  basic attacks for dodges, blinds and disarms. Cast during a spin, it carries the
  spin on for the time left. Nimbus Strike dashes at the pinned game-file speed of
  1050 and interrupts cancellable windups on him. It strikes up to two enemy pets
  near the target, and its attack speed lasts while he spins. Cyclone is a mobile,
  uninterruptible 2-second spin of eight pulses. It knocks up once a cast, shared
  with the clone, with a blocked pulse still using it up. It can be recast after
  0.5 s, and ending it with another ability counts as the recast. The second spin
  comes 1 s after that, within 8 s of the first, and the cooldown waits for it.
- Hecarim's Warpath turns 24% of his bonus movement speed into attack damage, read every
  0.25 s, never less than none when he is slowed. Rampage's stacks come only from its
  own damage: one a cast however many enemies it damages, pets included, and every enemy
  a cast hits takes the stacks it started with. It deals 60% to the summons their pet
  data classes as minions. Each stack adds 3% (+ 3% per 100 bonus AD), up to three, and
  they set its base cooldown from 4 down to 1.75 s. They last 8 s after its last hit,
  then go one a second. Spirit of Dread pulses four times, through spell shields, and
  gives 25 armor and magic resistance. It heals him for 25% of the damage he deals to
  the enemy in its 525-unit area while it lasts. Devastating Charge's run-up is ghosted
  and 25% faster, 3.33% more every 0.25 s up to 65% at 3 s, and stands still during
  Onslaught of Shadows' dash. The charge takes the place of his attack: silence and
  blindness don't stop it, stuns and disarms do, and roots and grounds hold it. It
  reaches 50 to 250 farther and deals 90 (+ 50% bonus AD) up to double. It knocks back
  150 to 350 units, stopping at the lane wall, and stuns for 0.25 s after the knock
  back. All of these follow the distance he had traveled when he charged; being knocked
  about doesn't count. Dodges and blocks stop its damage, not its knock back. An enemy
  gone out of reach by his arrival leaves the charge for later. Onslaught of Shadows
  dashes 300 to 1000 units with displacement immunity, and its riders (a projectile
  wave) strike once. Its fear on arrival lasts 0.75 to 1.5 s by the distance dashed,
  within 315 of where he stops. Its slow follows the enemy's distance from him (none
  within 150, 99% at 300) as a negative share of speed, and ends with the fear, a
  cleansed one included. The run-up's ramp time disagrees with the pinned game file
  (TimeToMaxMoveSpeed 2.5 s against the wiki's 3 s): the wiki is used and the excerpt is
  recorded. The charge's dash speed and its knock back's duration are in neither source
  and are explicit assumptions.

Shared engine changes are small and opt-in. Dashes can resolve their distance from the
caster's stats at declaration (`distanceFor`, Infinite Duress). Ground areas can land
after a fixed flight time (`flight`, Explosive Cask). A cast can keep only an
uncancellable attack windup (Crushing Blow). Kits can quote a field's value label
(`fieldLabel`). No other kit uses them, and their tests are unchanged.

The build now reproduces the curated evidence the imported 73-kit build had added to
ability records by hand. `pipeline/abilities/evidence.ts` re-reads every pinned
game-file excerpt from the downloaded character file, with its game version, URL and
SHA-256. It also adds the wiki notes the template parser drops. Each note must still
be on its ability's template, or the build fails until the note is checked again. Text
rendered by hand from another wiki page is pinned to that page's revision: a fetch
that brings a newer revision fails the build. All **173** ability records rebuild
byte-identically from `data/raw`. This batch adds Cyclone's interaction table and the
glossary's uncancellable-windup rule, which Nimbus Strike's interruption honors, and
Devastating Charge's two game-file values.

Wukong's behavior ends a spin early once its knock-up has landed, if his attacks would
deal more than its pulses. Measured against 27 opponents when it was introduced, it
changed 9 scores. Eight rose, the largest from **−0.82 to +0.73** against Gwen and from
**−0.81 to +0.53** against Xin Zhao; one fell, from **+0.72 to +0.45** against Volibear.
Later kit corrections came after that comparison; the matrix below is the reference.
Winners and margins were not tuned toward any expectation.

### Merging the private 91-kit build

The private workspace published its 91-kit build (`158c0a49`) only as an archive and a
preview branch based on `main`. Its `SOURCE` folder was imported as one commit on the
73-kit build it started from, then merged with this branch. The three code conflicts
were mechanical: both sides added a dash option in the same place (`distanceFor` and
`crossTerrain`), changed the same dash-distance line, and registered kits. The private
build's attack hooks now say which attack started and whether it targets a pet. With
that, Warwick's Blood Hunt counts an enemy pet by its own health, and the active's mark
only on the champion, as the wiki's text reads; a new test covers it.

The private build had added evidence to 17 marksmen's ability records by hand, which a
rebuild from `data/raw` would have dropped, and with it text their kits quote. The
pipeline now reproduces all of it. There are 54 game-file excerpts: 44 quote the file
exactly as written ("2250.0", new `exact`), 8 re-serialize it, and 2 are lines written
by hand that the build checks against the file (new `lines`). There are 13 texts
rendered by hand from templates, each pinned to its revision, and Varus's note on his
Hail of Arrows damage type. Five corrections (new `RECORD_CORRECTIONS`) each state what
the parser gives and fail the build if that changes: Corki's retired Special Delivery is
marked historical, Draven's Stand Aside knock aside loses the slow's 2 seconds,
Kog'Maw's and Tristana's notes keep text the parser drops, and Varus's Hail of Arrows is
physical damage, as its text and formula say. The 17 records' content is identical to
the private build's, and all 173 records rebuild byte-identically.

Three fight profiles (Anivia, Malzahar, Wukong) were older than their records' curated
interaction tables; they now match a rebuild, as do all 173 profiles and the glossary.
Nine kits' assumptions from the private builds had lost the spaces around their numbers
("A300radius desecrated field lasts4seconds"); only spaces, leading zeros, formula
spacing and glued words were restored. The engine's pet classes, read from each pet's
wiki targeting, let Rampage deal 60% to minion-class summons and gain its stack from
damaging a pet. After the refresh, all 8,190 directed results among the 91 champions the
private build simulated match its `158c0a49` matrix: 8,166 bit for bit and 24 within
2.2e-16 of floating-point rounding, with every scenario value and every Heimerdinger and
Udyr kit choice the same. The merge changes none of those duels.

### 76-kit snapshot (superseded)

Before the merge, Gragas, Warwick and Wukong were validated on a 76-kit matrix
(fingerprint `c280f431…`, commit `9a217e2`). All 2,850 pairs were computed afresh,
and the 73 earlier kits' results were unchanged apart from rounding (at most
2.2e-16). The full suite had 2,419 passing tests, the two draft winner failures and
five skips; the Heimerdinger–Udyr search timed out only under full parallel load and
passed alone in 148.6 seconds. All 18 browser checks passed, and all 75 live fallback
scores against Darius matched the matrix within 2.46e-15. The validation below
supersedes it.

### Seventh-batch validation

Model fingerprint:
`090fdf2d6feba7dec518d2eab5665eb2365f70a7691fa5107e9d9b5f36107ac5`.

The refresh computed all **4,465 pairs** afresh on four workers. A container restart
stopped it after 492 verified pair checkpoints of this same fingerprint; the resumed run
reused those and computed the other 3,973 in **3,815.6 seconds**, writing **273**
simulator and ledger files. All 95 rows and 8,930 directed entries are complete,
`npm run build:sim -- --check` passes for the fingerprint above, and every directed
score is the exact negative of its mirror. Both TypeScript projects pass. All 173
ability records, all 173 fight profiles and the glossary rebuild identically from the
downloads.

Against the 76-kit snapshot, 5,502 of the 5,700 shared directed entries are unchanged.
Of the 198 that change, 192 are the private build's corrections among the original 73
kits and 6 involve Gragas, Warwick or Wukong. The largest is Annie against Warwick, from
+0.12 to −0.78, with two sources: the merged engine flips the brawl, and Blood Hunt's
fix flips the enemy engage (with the fix reverted Annie scores −0.28).

By mean score against the other 94, Warwick ranks **23rd** (+0.195, 61 wins), Wukong
**46th** (+0.032, 50 wins), Gragas **67th** (−0.202, 35 wins) and Hecarim **93rd**
(−0.616, 9 wins). Warwick's best matchup is Wukong (+0.86) and his worst Xayah (−0.89);
Wukong's are Draven (+0.80) and Darius (−0.88), Gragas's Vladimir (+0.83) and Fiora
(−0.86), and Hecarim's Vladimir (+0.80) and Kayle (−0.87). Hecarim's logged fights use
his kit as written: from range, Onslaught of Shadows' full 1000-unit dash fears for
1.5 s and the charge lands at nearly double its base damage. He loses on sustained
damage at level 20, often against heavy armor: Darius spends 3,500 gold on it against him.

The full suite ran **3,521 tests across 125 files** on four workers in **157.1
seconds**: **3,514 passed**, the five existing tests were skipped, and only the two
original draft Garen–Yasuo and Malphite–Yasuo expectations failed. The Heimerdinger–Udyr
full variant search passed within its unchanged 180-second limit.

The production Chromium run passed **all 41 checks** for Hecarim, Gragas, Warwick,
Wukong and three merged marksmen (Varus, Xayah, Kalista). The picker lists all 95
simulated champions, and each of the seven counter pages ranks all 94 opponents. Their
matchup pages against Darius show the matrix scores. Each kit page shows its assumptions
without horizontal scrolling at 1,200 pixels; Wukong's, Hecarim's and Xayah's cite their
pinned game files (Xayah's exact `mSpell.missileSpeed: 2500.0`), and Varus's shows the
respaced text. The matchup page fits a 390-pixel phone. With the stored results marked
stale, the production workers reran all **94 Darius opponents** in the browser in 60.7
seconds, Heimerdinger's and Udyr's kit-option searches included. Every live score agrees
with the matrix within **3.83e-15**, every scenario within its three-decimal rounding,
and the whole ranking order agrees. Page, console, HTTP and request errors are all zero.

## Review of the Yasuo golden matchups, 20 October 2026

Two draft expectations, Garen beats Yasuo and Malphite beats Yasuo, had failed since the
wave-3 import corrected Yasuo's kit: both scored −0.776 for the expected winner. Undoing
the import's Yasuo corrections one at a time shows what decides them: Last Breath's
critical-strike bonus armor ignorance, alone. Without it Garen and Malphite win every
all-in (+0.78 each). Undoing Steel Tempest's cast-time scaling, life steal, the parry
rules, Sweeping Blade's Flow or its ghosting leaves both lost; only the cast time moves
Garen at all, to −0.73. The ignorance is read from
[Template:Data Yasuo/Last Breath revision 4027670](https://wiki.leagueoflegends.com/en-us/Template:Data_Yasuo/Last_Breath?oldid=4027670):
for 15 seconds his critical strikes ignore 60% of the target's bonus armor, and its note
says this "stacks additively with sources of percentage armor penetration". With the
capped 35% armor penetration and Intent's doubled crit chance (100%), every attack
Yasuo lands after Last Breath ignores 95% of the target's bonus armor.

Two other readings were checked, and neither changes the winners. If the ignorance
multiplied with armor penetration instead (74% ignored), Garen would still lose at
−0.78 and Malphite at −0.74. The stat budget values stats at the start of a fight and
doesn't see this mid-fight buff, so Garen and Malphite buy armor against Yasuo (3,043
and 8,314 gold); a budget that sees it moves their gold out of armor, and they still
lose (−0.77). Firing Garen's Demacian Justice below 20% or 35% of his health, rather
than only when it kills, changes neither score either.

On review the additive stacking stands, as the wiki has it, and both expectations now
say Yasuo wins, resting on that interaction. A multiplicative version was committed
and reverted on the way; the engine and every kit end up exactly as they were, so no
simulated score changes. The matrix is refreshed only because the golden file is part
of the simulation fingerprint.

### Validation of the review

Model fingerprint:
`248fa67b24bbbef9305f9a394077dedefcd1c386fd5759199fd0bc2e5e6598d2`.

The refresh computed all **4,465 pairs** on four workers in **5,184.2 seconds** and
rewrote 273 simulator and ledger files; only `simulated.json` and the simulator report
changed. All 8,930 directed scores, every scenario and every kit choice are identical
to the previous matrix (`090fdf2d…`), and only the fingerprint differs.
`npm run build:sim -- --check` passes, both TypeScript projects pass, and the report
now shows 65 of 69 expectations holding.

The full suite ran **3,521 tests across 125 files** on four workers in **191
seconds**: **3,516 passed** and the five disputed matchups were skipped. No test failed,
for the first time since the wave-3 import.

The production build passes. In Chromium, the matchup pages for Yasuo against Garen and
Malphite, both ways round, show the stored ±0.78 within about two seconds, without the
rerun banner. Yasuo's, Garen's and Malphite's counter pages rank all 94 opponents, their
matchups against Darius show the matrix scores, their kit pages show their assumptions
without horizontal scrolling, and the matchup page fits a 390-pixel phone. Page, console
and HTTP errors are all zero.

## Item catalog, 20 October 2026

The first step of M8 (PLAN.md §13): the items the build search will choose from, read from
pinned sources. The simulator doesn't use them yet, so no simulated score changes, and
`npm run build:sim -- --check` still matches fingerprint `248fa67b…`.

- **Sources.**
  - Data Dragon 16.20.1's item list decides which items the Summoner's Rift shop sells, and their gold.
  - The items' game file gives stats and item groups. It comes from CommunityDragon 16.20.8248524, the dataset's own game build.
  - [Module:ItemData/data revision 4082420](https://wiki.leagueoflegends.com/en-us/Module:ItemData/data?oldid=4082420) gives stats, effects and limits.
- **The wiki's per-item subpages are out of date.** The `Module:ItemData/data/<item>` pages are an older copy, last edited in June 2025. There, Infinity Edge has 65 AD and 40% critical strike damage; the 16.20 game file and the combined module give 75 AD and 30%. The catalog reads the combined module.
  - Triple Tonic's elixirs are still read from those subpages. Moving them is a follow-up, since it changes `runes.json` and so the simulation fingerprint.
- **The catalog has 106 finished items and 7 tier-2 boots,** the counts confirmed on review.
- **Cross-check:** all 323 stats the wiki gives for those items match the game file, once its float noise is rounded (30.000001% is 30%). The one difference is Redemption's gold: 2,250 on the wiki, 2,300 in Data Dragon. The catalog uses Data Dragon's.
- **One-per-build groups:**
  - Nine game-file caps bind the catalog. Besides the boots, the wiki's limits name the same items in each.
  - They differ in three places from the rules confirmed on review (PLAN.md §13):
    - The Tear items are one per build.
    - Mortal Reminder and Morellonomicon can be combined.
    - Penetration is two groups: LastWhisper (Lord Dominik's Regards, Mortal Reminder, Serylda's Grudge, Black Cleaver) and VoidPen (Void Staff, Cryptbloom, Bloodletter's Curse). Terminus is in both.
  - Shown these differences, the review kept its rules. `pipeline/items/rules.ts` gives them to the build search.
  - Counted from the catalog, those rules allow 1,538,705,768 builds per side with six items and 661,723,587 with five items and boots: 2,200,429,355 together, before the two formats became a toggle (20 October). The game file's caps would allow 2,164,239,404 together.
- **Effects:**
  - All 163 effect and restriction texts render without wiki markup, with both melee and ranged values.
  - The shared evaluator shows only the melee value of `{{rd}}`, so the item step spells out both before rendering. Melee/ranged values that scale by level render as level progressions.
- **Tests:** `tests/items.test.ts` (14 tests) covers the selection, the text, the records, the cross-check, the groups, the build counts and the committed catalog.
- **Full suite:** 3,529 of 3,535 tests pass and 5 are skipped. The one failure is the browser's full Heimerdinger–Udyr variant search (`tests/web/run.test.ts`), which ran past its 180-second limit on this machine. It passes alone in about 150 seconds, and the code from before the item work takes as long on this machine (162 s); the earlier validation measured 106 seconds. It doesn't involve items.

## Item effects, 20 October 2026

The second step of M8: what each item does in a duel, read from its wiki text the way kits
read their abilities. The precomputed matrix doesn't use items yet; `npm run build:sim --
--check` still matches fingerprint `248fa67b…`, and no simulated score changes.

- **Catalog additions.**
  - The wiki module's further description paragraphs were dropped before; seven items keep rules there. For example, Hextech Rocketbelt and Titanic Hydra reset the attack timer, and Spear of Shojin gives one stack per cast per second.
  - Each effect now carries its value templates as series with their sentences, its active range and the item's tags (`OnHitAppliesLifeSteal` decides whether on-hit damage heals through life steal).
  - Muramana, Seraph's Embrace and Fimbulwinter join as transforms, their `=>` fields resolved from the base item. Their stats match the game file too (332 stats in all, the same one difference).
- **Rules beyond the items' text** come from pinned wiki pages fetched with the items:
  - [Template:Tip data/Energized revision 4013385](https://wiki.leagueoflegends.com/en-us/Template:Tip_data/Energized?oldid=4013385): 6 charges an attack, one per 24 units travelled, full at 100.
  - [Combat status revision 4058480](https://wiki.leagueoflegends.com/en-us/Combat_status?oldid=4058480): out of combat 5 seconds after the last damage or crowd control.
  - [Vamp revision 4058226](https://wiki.leagueoflegends.com/en-us/Vamp?oldid=4058226): omnivamp heals from post-mitigation physical, magic and true damage.
  - [Critical strike revision 4059009](https://wiki.leagueoflegends.com/en-us/Critical_strike?oldid=4059009) and [Template:Critical damage revision 4001015](https://wiki.leagueoflegends.com/en-us/Template:Critical_damage?oldid=4001015): crit damage adds up, and a champion's modifier scales the total. Infinity Edge makes most crits 230%, and Yasuo's 218.5%.
  - A quote no longer on these pages, or in an item's text, fails the build.
- **Coverage** (`reports/item-effects.md`), of 116 items:
  - 5 have stats only, and 83 have every effect modeled. The rest leave part out, each with its reason.
  - 12 have no effect that can act in a duel: their effects work through allies, a takedown (which ends the duel), summoner spells or other enemies.
  - Actualizer's active isn't cast, since its costs aren't modeled.
- **Findings while modeling.**
  - A stat effect in a kit's `start` replaces another of the same stat (their memo key is `effect:<stat>`). So items keep each stat under their own key: Lord Dominik's Regards' 35% armor penetration stays a separate source next to Darius's innate.
  - The engine's stasis state makes a unit invulnerable and untargetable, but it can still attack and cast. Item stasis (Zhonya's Hourglass, Guardian Angel) adds the no-attack and no-movement states and blocks casts itself. Lissandra's self-cast Frozen Tomb has the same gap; its fix is in the engine, for the next refresh.
  - When item actives can be used (confirmed on review, 20 October): under any crowd control but knock-ups and stuns, and the cleanse item (Mercurial Scimitar) under stuns too, never knocked up. Suppression counts as a stun (confirmed on review, 1 November), and so do sleep and stasis: they stop a champion at least as fully, and Mercurial Scimitar removes suppression and sleep. A dash (Hextech Rocketbelt) still can't be used while rooted or grounded. The wiki's [Cast-inhibiting crowd control revision 4035713](https://wiki.leagueoflegends.com/en-us/Template:Tip_data/Cast-inhibiting_crowd_control?oldid=4035713) page says every cast-inhibiting type stops items, silence included; the review's rule is used for items, and kit abilities keep the wiki's (`items/equip.ts` `STOPS_ITEMS`).
  - Leona's W and an item are both called Eclipse. Item damage is labeled with the item's name, so her W would have counted as the item's damage, and the item's passive would have skipped it. When a kit has an ability of the item's name, the item's damage now reads "Eclipse (item)".
  - An Energized attack that hits a pet (Tibbers, the Maiden of the Mist) spends the charges there; before, the next attack on the champion fired them. Its effects don't hit the pet, which is stated as an assumption.
  - Hollow Radiance's Desolate was left out as needing a kill, but its smaller eruption follows any non-champion kill, and a duel's pets are those. Killing a pet now erupts where it died, on the enemy within 350 units; only the champion-takedown eruption stays out. The effects that reach other enemies (the Hydras' Cleave, Runaan's Hurricane's bolts, Statikk Shiv's bounces, Luden's Echo's orbs) now say those can only be pets in a duel, and that the model leaves them out; Luden's Echo puts all its orbs' damage on the target, as with no other enemies.
- **Tests:** 64 item tests pass (`tests/items.test.ts`, `tests/items/effects.test.ts`, `tests/items/mechanics.test.ts`):
  - every item builds for a melee and a ranged champion;
  - a changed quote fails the build;
  - each shared mechanic plays as its wiki text says in synthetic fights (Spellblade, Lifeline, Energized, Annul, Guardian Angel, Death's Dance, auras, item haste, burns and executes);
  - the build rules the duel command checks, the label of an item named like a kit's ability, and the crowd control each kind of item active can be used under.
- **Speed:** with both builds fixed, a matchup's six scenarios took 0.25 to 0.85 s on four sample matchups. With the stat budget the same matchups took 1.8 to 3.1 s, its allocation included.
- **Full suite:** 3,579 of 3,585 tests pass and 5 are skipped. The one failure is again the browser's Heimerdinger–Udyr variant search (`tests/web/run.test.ts`), past its 180-second limit under the suite's load (193 to 229 s); alone it passes in 156 seconds. It doesn't involve items: nothing outside the item tests imports `items/`. `npm run build:sim -- --check` still matches `248fa67b…`.

## Seventh expansion batch (private workspace): validated model and private delivery

The private workspace continued from the 91-kit build; its batches 7 to 15 follow as it
recorded them, before they were merged into this branch on 30 October.

Akshan, Aphelios, Graves, Kindred, Senna and Zeri bring coverage to **97 of 173
champions**, with **76 remaining**. All **4,656 unordered pairings / 9,312 directed
entries** were freshly generated with four workers under fingerprint
`f5ee5ef463912c6f174e508dbec6048b257131ffddc1550d4a034afc061d84bd`.
The refresh took **8,997.1 seconds** and updated **275** simulator and ledger files.
Parsed source records and profiles remain preserved.

The source review checks **41 exact primary wiki templates**, the separately pinned
Aphelios Sentry pet page and **seven versioned binary hashes**, including Kindred's
Wolf. All **39 game-source records / 121 exact excerpts** match those binaries.
Source conflicts and explicit limits remain with [Akshan](docs/next-wave/Akshan.md),
[Aphelios](docs/next-wave/Aphelios.md), [Graves/Zeri](docs/next-wave/Graves-Zeri.md)
and [Kindred/Senna](docs/next-wave/Kindred-Senna.md).

Shared contracts cover actual pet contacts and projectile lifetimes, independent
cast/dash clocks, anchored nearsight, camouflage detection and shared health-floor
protection. Duskwave skips a follow-up whose initial hit removed its target; a
surviving pet still receives its actual off-hand attack and returned Chakram.
Failed simulation workers now stop and await their siblings, suppress late progress
and report the failed dataset and pair without discarding valid checkpoints.

- All **539 focused tests** pass, including the production Aphelios–Heimerdinger
  regression, lethal/surviving pet contacts and worker failure cleanup. Both
  TypeScript projects, provenance freshness and the production build pass.
- An independent read-only audit validates every one of the **4,656 checkpoints**,
  all matrix directions and six scenarios, rounded display scores, finite spending,
  generated budget means, legal variant selections, all 97 counter rankings,
  exact coverage and seven source pages. It reports **zero issues**.
- Production searches pass strict side reflection for **192 Darius directions**
  covering all 96 rivals and **30 directions** among the six new champions. Spending
  and selected options match exactly. The largest scenario reflection difference is
  **3.2862601528904634e-14**, below the unchanged **1e-10** tolerance.
- The final unfiltered serial suite records **3,877 passing tests, 2 retained draft
  winner failures and 5 existing skips**. Garen–Yasuo and Malphite–Yasuo remain the
  two failures; all five golden files are byte-for-byte unchanged. The command
  honestly exits with failure. The full Heimerdinger–Udyr search passes in
  **148.01 seconds**, under its unchanged **180-second** limit, without concurrent
  heavy jobs.
- Chromium passes all **17 browser check groups**, including the three new live
  pairings and seven source pages at **390-pixel** phone width. Every one of the
  **96** live stale-cache fallback results and ranks agrees with the fresh matrix;
  the largest score difference is **3.774758283725532e-15**. Page, console, HTTP
  and request errors are zero, and no posted worker jobs remain unfinished.
  The phone screenshot was inspected visually.
- Private delivery packages the compiled app and exact working source. Archive
  CRCs, every member digest, source inventory and five startup checks must pass
  before publication to a new private fingerprint branch. Earlier previews, local
  source HEAD, golden files and externally updated main commits are preserved.

## Eighth expansion validation (103-kit snapshot)

Diana, Ekko, Evelynn, Fizz, Katarina and LeBlanc bring coverage to **103 of 173
champions**, with **70 remaining**. All **5,253 unordered pairings / 10,506 directed
entries** were freshly computed with four production workers under fingerprint
`50faa12336b7e4b5c3fbc5a0290ba7ec2dc32a6cb919e7cf50b43a01cdb585ad`.
The refresh started with zero checkpoints, completed in **7,155.1 seconds**, updated
**281** simulator/ledger files and preserved parsed inputs and profiles. No checkpoint
was copied from another model. Source HEAD and all five golden files remain unchanged.

The exact source audit verifies **33 primary revisions** (32 ability templates and
LeBlanc's separate clone article), **six** versioned binaries, **24** curated game
objects and **33** numeric excerpts. Arrays and scalars are compared exactly with
Decimal parsing; URLs, object paths, bytes, SHA-256, version and source attribution
are checked independently. Primary/bin conflicts remain explicit, including Diana's
E cast/speed metadata, Ekko's E distance/W delay/R cost, Katarina's E range and
LeBlanc's W radius. Individual audits are linked in [docs/next-wave](docs/next-wave/README.md).

Shared changes distinguish spell dodge and block, preserve actual pet/clone classes
and pathing radii, make clone attacks cosmetic without hit/retaliation events, and
report pet attack resolution separately. Missile destruction uses the first actual
wall/aura coordinate. Voluntary channel cancellation respects opening/closing locks;
CC still interrupts. A per-dash callback tracks targets after same-tick cast completions,
and opted-in targeted dashes revalidate range/visibility before paying cast costs.

Production checks exposed and corrected exact-overlap direction choices after Shunpo:
Diana's Q/E, Evelynn's R/Q recasts and Fizz's R now use reflected facing. A last-tick
blink during empowered Whiplash cancels without mana/cooldown/empowerment loss, while
post-commit target loss gives no refund. Custom policies preserve completed-trade
retreat and reserve offensive ultimates in hold/trade modes, using tests where R is
actually eligible. Defensive reactions remain available against real incoming threats.

- All **676 focused tests** pass. Both TypeScript projects, final provenance freshness
  and production build pass.
- An independent read-only audit checks every one of the **5,253 checkpoints**, all
  matrix directions/scenarios, legal variants/spending, 103 budget means and rankings,
  complete coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **204 Darius directions** and **30 directions**
  among the six new champions. Spending and selected variants match exactly. The
  largest scenario difference is **3.2862601528904634e-14**, below unchanged **1e-10**.
- The final unfiltered serial suite records **4,283 passing tests, 2 retained draft
  winner failures and 5 existing skips / 4,290 total**. Garen–Yasuo and Malphite–Yasuo
  remain the two failures; the command honestly exits with failure. The full
  Heimerdinger–Udyr variant search passes in **109.40 seconds** under its
  unchanged **180-second** limit, with no concurrent heavy jobs.
- Chromium passes all **17 browser check groups**, including three new live matchups,
  all **102** live stale-cache fallback score/rank and seven source pages at
  **390-pixel** phone width. The largest fallback score difference is **3.774758283725532e-15**.
  Page, console, HTTP and request errors are zero; no posted worker jobs remain pending.
  The phone screenshot is inspected before private packaging.
- Private delivery packages the compiled app and exact working source. Every ZIP member,
  CRC, source inventory and five startup checks must pass before publication to a new
  private fingerprint branch. Older previews, main, local source HEAD and golden files
  are preserved; no Codespace or public hosting is created by this work.

Unquantified dash speeds retain explicit earliest-tick approximations; lateral geometry,
Diana's orbital phase and Q projection, Katarina's unsourced pickup trigger radius, Ekko's
path interpolation and LeBlanc's clone health snapshot interpretation remain documented.
Each kit links its retained source conflicts and model interpretations.

## Ninth expansion validation (109-kit snapshot)

Kha'Zix, Naafiri, Nocturne, Rengar, Talon and Zed bring coverage to **109 of 173 champions**, with
**64 remaining**. All **5,886 unordered pairings / 11,772 directed entries** were
freshly computed with four production workers under fingerprint
`d2cb2f6a86c2ddf52db35ee35fc28c7e9f84f3526adf3c8f8783155d55c00e8b`. The initial attempt started with zero checkpoints and
was interrupted after saving 854 pairs. Their exact bytes were verified and retained
under the same fingerprint; the resumed invocation computed the remaining 5,032 pairs.
No checkpoint was copied from another model, and no raw checkpoint index was rewritten.
The audit validates each recorded worker index against its actual invocation's
dispatch map and checks every final matrix direction in canonical pair order.
The local source HEAD and all five
retained golden files remain unchanged.

The strict source audit verifies **36 primary revisions** (34 ability templates and
the separate Naafiri and Zed pet articles), **six** exact versioned binaries,
**37** curated game objects and **115** exact numeric excerpts. Every full raw
wiki revision is retained in its authored record. Arrays and scalar values are
compared exactly with Decimal parsing, including object paths, SHA-256 and version.
Primary/bin conflicts and unquantified movement timing remain explicit in the
[individual audits](docs/next-wave/README.md).

Kha'Zix has four legal combinations of three evolutions. Isolation uses actual
nearby target classes and summons, with the lane-minion proxy declared as an
assumption. Naafiri uses the pinned W Call of the Pack and R Hounds' Pursuit layout,
actual Packmate bodies and target-local bleed consumption. Nocturne's declared
missile and trail, spell-shield trigger, fear tether and nearsight use separate
clocks and guards. Rengar's Ferocity and healing use actual duel events. Talon's
close-range Q retains its independent cast clock during movement. Zed uses actual
independent shadows, grouped E damage and accepted damage accounting for Death Mark.

Shared engine changes add independent movement multipliers before soft caps,
explicit opt-ins for death-persistent statuses and pets, reflected basic-attack
facing at exact overlap, casts that retain declaration-time dashes, instant overlays
on those dashes, and lines released at declaration without duplicate completion.
Standard sight remains distinct from true sight. Each new champion has source,
counterplay, target-identity, lifecycle and ordinary-mode regressions.

- All **1,147 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The final unfiltered serial suite records **4,686 passing tests, 2 retained
  draft winner failures and 5 existing skips / 4,693 total**.
  Garen–Yasuo and Malphite–Yasuo remain the two failures; the command honestly exits
  with failure. The Heimerdinger–Udyr full search passes within its unchanged
  180-second limit with no concurrent heavy work.
- A separate read-only audit checks all **5,886 checkpoints**, every matrix
  direction/scenario, legal variants and spending, all 109 budget means and counter
  rankings, complete coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **216 Darius directions** and **30 directions**
  among the six added champions. Spending and selected variants match exactly;
  scenario differences remain within the unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live
  matchups, all **108** supported live fallback scores and rankings, and seven
  source pages at **390-pixel** phone width. Page, console, request and HTTP errors
  are zero, with no pending worker jobs. The phone screenshot is inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, CRC, source inventory and five actual startup checks must pass before
  publication to a new private fingerprint branch. The nine older previews,
  historical helper/proof files, remote main, local HEAD and golden files are
  preserved. This work creates no Codespace or public hosting.

One-dimensional projection, finite skillshot branching, abstract lane minions and
brush, unavailable preduel history and missing source timing remain model limits.
Coverage does not claim exact reproduction of every champion interaction; each
individual audit records its remaining approximations and evidence conflicts.

## Tenth expansion validation (115-kit snapshot)

Hecarim, Jarvan IV, Lee Sin, Wukong, Vi and Warwick bring coverage to **115 of 173 champions**, with
**58 remaining**. All **6,555 unordered pairings / 13,110 directed entries** were
freshly computed with four production workers under fingerprint
`d9b033ae559724a9cef49565920eb1e9d2d40eb32d8e61328e29f0f316ab134c`. The actual refresh began with **zero checkpoints**
and completed all 6,555 pairs under this exact source freeze. A separate audit
verifies every raw worker index against the fresh canonical dispatch and every
final matrix direction. No checkpoint came from another model and no raw index
was rewritten. The local source HEAD and all five golden files remain unchanged.

The strict source audit verifies **34 primary revisions**: **33 ability templates**
and Wukong's separate pet article. It checks **six** exact versioned binaries,
**56 distinct game objects** across **59 source records** and **185 exact excerpts**.
Every full raw revision remains in the authored data. Complete arrays, scalar
values, object paths, versions and SHA-256 hashes are compared exactly with
Decimal parsing. Primary/game-file conflicts and missing timing remain explicit
in the [individual source audits](docs/next-wave/README.md).

Hecarim derives his passive from current movement speed and heals from resolved
damage around Spirit of Dread. Jarvan IV retains target-local passive clocks,
actual flag auras, Dragon Strike contacts and Cataclysm terrain. Lee Sin keeps
energy, Flurry, target marks, recast windows, real anchors and source-classified
shields distinct. Wukong's clone has its own identity, health, statuses, attacks
and copied spell contacts, with shared target history for Cyclone knockups.
Vi preserves charge/release clocks, target-local Denting Blows and actual tracking
contacts. Warwick heals from resolved packets and separates attached bites,
fear, flight projection and suppression lifecycles.

Damage-based healing follows the retained Riposte revision's explicit vamp rule:
it uses post-mitigation damage before late parry negation, including shield damage.
Actual health loss and shield absorption remain separate for stacks, hunts and
combat events. The same ordering preserves actual allied pet-spell damage for
Hecarim's healing, while parry still denies debuffs and hit callbacks. Invulnerability
and stasis grant no damage-based healing. Focused regressions and an independent
review cover the correction; the earlier incomplete model and its stopped-run
evidence are retained separately and none of its checkpoints enters this model.

Shared changes add opt-in damage observation with real source and victim identity,
including pets and clone actors, and separate accepted health/shield damage from
immunity. Typed shields now protect actual pets. Explicit pet state immunity
preserves source exceptions, and non-damage pet contacts retain exact stage keys
when several stages share a display name. Existing champion-only damage hooks keep
their scope. Missing finite dash speeds, one-dimensional displacement and terrain,
unavailable allies and preduel history remain stated limits rather than guessed data.

- All **891 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The final unfiltered serial suite records **5,097 passing tests, 2 retained
  draft winner failures and 5 existing skips / 5,104 total**.
  Garen–Yasuo and Malphite–Yasuo remain the two failures; the full command honestly
  exits with failure. The Heimerdinger–Udyr full search passes in
  **102.100 seconds** within its unchanged 180-second limit.
- The independent audit checks all **6,555 checkpoints**, both matrix directions
  and every scenario, complete legal variants and spending, all **115** budget means
  and counter rankings, coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **228 Darius directions** and **30 directions**
  among the six added champions: **258 directions** in total. Spending and selected
  variants match exactly; all aggregate and scenario differences remain within
  the unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live
  matchups, every **114** supported live fallback score/ranking and seven source
  pages at **390-pixel** phone width. Page, console, HTTP and request errors are
  zero, with no pending worker jobs. The actual phone screenshot was visually inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, safe inventory, CRC, source bytes and five actual startup checks must pass
  before publication to a new private fingerprint branch. All **ten** older previews,
  historical helper/proof files, remote main, local HEAD and golden files are
  preserved. This workflow creates no Codespace or public hosting.

Coverage does not certify every mechanic or every player decision. One-dimensional
geometry, finite skillshot branching, abstract lane minions and brush, absent
preduel events and unquantified source timing remain model limits.

## Eleventh expansion validation (121-kit snapshot)

Alistar, Blitzcrank, Braum, Galio, Gragas and Maokai bring coverage to **121 of 173 champions**, with
**52 remaining**. All **7,260 unordered pairings / 14,520 directed entries** were
freshly computed with four production workers under fingerprint
`0678eb2da46eec316542e5b47a8cb9849ed6bb3a7dc1dc63af3752bb05ade074`. The actual refresh began with **zero checkpoints**
and completed every pair under this exact source freeze. A separate audit checks
every raw worker index against that invocation's canonical dispatch and every
final matrix direction. No checkpoint came from another model and no raw index
was rewritten. The local source HEAD and all five golden files remain unchanged.

The strict source audit verifies **31 primary revisions**: **30 ability templates**
and Maokai's separate Sapling article. It checks **six** exact versioned binaries,
**61 distinct game objects** across **61 source records** and **1058 exact excerpts**.
Every full raw revision remains in the authored data. Arrays, scalar values,
object paths, versions and SHA-256 hashes are compared exactly with Decimal
parsing. Source conflicts, unquantified timings and geometry assumptions remain
in the [individual source audits](docs/next-wave/README.md).

Alistar observes actual nearby combat deaths and deduplicates passive stack
credits for simultaneous control from one cast on one target. Buffered
Headbutt/Pulverize and Trample keep their separate contact clocks. Blitzcrank's Mana
Barrier absorbs only damage beyond the health threshold on its triggering packet,
after existing shields; it scales from maximum mana. Rocket Grab preserves actual
body selection and guarded displacement, and Static Field removes real shields.
Braum's guard uses the damage's ground or traveled projectile origin, resolves
collision effects before ending intercepted flights and keeps the first frontal
nontrue packet's shield/vamp ordering. Rear-departing shots and genuine newly
emitted collision bounces keep their independent lifecycles. Returning missiles
and curved rays preserve source-specific destruction and collision rules.

Galio retains actual curved gust contacts, the passive cooldown's qualifying
bodies, channel interruption exceptions and charged taunt. His ultimate requires
an explicitly eligible real allied champion body; ordinary duels acquire no ally
or invented ultimate budget. Gragas keeps real drink completion, fermenting barrel
age, body collision refunds and center-relative explosions. Maokai's saplings
retain actual identities, brush-qualified empowerment and real pursuit; his
ultimate models the central traveling branch and its trailers, with unsized
lateral branches explicitly omitted. Shared pet movement and death observation use
actual combat bodies and preserve immunity, terrain and despawn boundaries.

- All **2,671 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The final unfiltered serial suite records **5,536 passing tests, 2 retained
  draft winner failures and 5 existing skips / 5,543 total**.
  Garen–Yasuo and Malphite–Yasuo remain the two failures; the full command honestly
  exits with failure. The Heimerdinger–Udyr full search passes in
  **145.757 seconds** within its unchanged 180-second limit.
- The independent audit checks all **7,260 checkpoints**, both matrix directions
  and every scenario, complete legal variants and spending, all **121** budget means
  and counter rankings, coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **240 Darius directions** and **30 directions**
  among the six added champions: **270 directions** in total. Spending and selected
  variants match exactly; aggregate and scenario differences stay within the
  unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live
  matchups, all **120** supported live fallback scores/rankings and seven source
  pages at **390-pixel** phone width. Page, console, HTTP and request errors are
  zero, with no pending worker jobs. The actual phone screenshot was visually inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, safe inventory, CRC, source bytes and five actual startup checks must pass
  before publication to a new private fingerprint branch. All **eleven** older
  previews, historical helper/proof files, remote main, local HEAD and golden files
  are preserved. This workflow creates no Codespace or public hosting.

Coverage does not certify every mechanic or player decision. Scalar geometry,
finite skillshot branching, abstract lane minions and brush, absent preduel
history, unavailable allies and unquantified source timing remain model limits.

## Twelfth expansion validation (127-kit snapshot)

Nunu & Willump, Rakan, Rell, Sejuani, Taric and Thresh bring coverage to **127 of 173 champions**, with
**46 remaining**. All **8,001 unordered pairings / 16,002 directed entries** were freshly
computed with four production workers under fingerprint
`60f98b364c8647567737d7153792fb92e8116ea03324cc7358e548a6cc76d89d`. The actual refresh began with **zero checkpoints**
and completed every pair under this exact source freeze. A separate audit checks
every raw worker index against that invocation's canonical dispatch and every
final matrix direction. No checkpoint came from another model and no raw index
was rewritten. The local source HEAD and all five golden files remain unchanged.

The strict source audit verifies **31 ability-template revisions**, including both
independently pinned Rell W forms, with **zero separate pet-article pins**. It
checks **six** exact versioned binaries, **49 distinct game objects** across
**49 source records** and **126 exact excerpts**. Every full raw revision
remains in the authored data. Arrays, scalar values, object paths, versions and
SHA-256 hashes are compared exactly with Decimal parsing. The final strict report
requires original primary values to remain preserved and rejects unpromoted game
evidence. Source conflicts and unquantified timings remain explicit in the
[individual source audits](docs/next-wave/README.md).

The six kits use actual cast and resource clocks, target-local contacts, defensive
guards and real body identities. Rell's two W records remain distinct while the
runtime forms share their cooldown. Her passive snapshots each target's first
resistances, her Q removes accepted non-monster shields and her ultimate keeps
nondisabling kinematics separate from the initial pull. Conditional ally spells
across the batch require real eligible bodies; ordinary duels acquire no invented
teammate. Farm history, unsupported lateral geometry and missing finite movement
timings remain declared model boundaries.

- All **3,314 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The final unfiltered serial suite records **6,075 passing tests, 2 retained
  draft winner failures and 5 existing skips / 6,082 total**.
  Garen–Yasuo and Malphite–Yasuo remain the two failures; the full command honestly
  exits with failure. The Heimerdinger–Udyr full search passes in
  **175.570 seconds** within its unchanged 180-second limit.
- The independent audit checks all **8,001 checkpoints**, both matrix directions and
  every scenario, complete legal variants and spending, all **127** budget means and
  counter rankings, coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **252 Darius directions** and **30 directions**
  among the six added champions: **282 directions** in total. Spending and selected
  variants match exactly; aggregate and scenario differences stay within the
  unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live matchups,
  all **126** supported live fallback scores/rankings and seven source pages at
  **390-pixel** phone width. Page, console, HTTP and request errors are zero, with no
  pending worker jobs. The actual phone screenshot was visually inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, safe inventory, CRC, source bytes and five actual startup checks must pass
  before publication to a new private fingerprint branch. All **twelve** older
  previews, historical helper/proof files, remote main, local HEAD and golden files
  are preserved. This workflow creates no Codespace or public hosting.

Coverage does not certify every mechanic or player decision. Scalar geometry,
finite skillshot branching, abstract lane minions and brush, absent preduel history,
unavailable allies and unquantified source timing remain model limits.

## Thirteenth expansion validation (133-kit snapshot)

Janna, Karma, Lulu, Nami, Sona and Soraka bring coverage to **133 of 173 champions**, with
**40 remaining**. All **8,778 unordered pairings / 17,556 directed entries** were freshly
computed with four production workers under fingerprint
`1c41a50fa21c36ec6e1705bcc7efd7ba3efea5855a5f73fb6007f1ac23ec8eda`. The actual refresh began with **zero checkpoints**
and completed every pair under this exact source freeze. A separate audit checks
every raw worker index against that invocation's canonical dispatch and every
final matrix direction. No checkpoint came from another model and no raw index
was rewritten. The local source HEAD is unchanged. All golden expectations remain
intact: four golden files match their original checksums, and the golden-search
driver differs only in its CI deadline, raised from 60 to 180 seconds.

The strict source audit verifies **33 ability-template revisions**, including the
three independently pinned Karma Mantra forms, with **zero separate pet-article pins**. It
checks **six** exact versioned binaries, **100 distinct game objects** across
**115 source records** and **115 exact excerpts**. Every full raw revision
remains in the authored data. Arrays, scalar values, object paths, versions and
SHA-256 hashes are compared exactly with Decimal parsing. The final strict report
requires original primary values to remain preserved and rejects unpromoted game
evidence. Source conflicts and unquantified timings remain explicit in the
[individual source audits](docs/next-wave/README.md).

The six kits use actual cast and resource clocks, target-local contacts, defensive
guards and real body identities. Karma retains separate primary records for her
three Mantra forms. Shield-dependent bonuses end with their exact source's shield;
polymorph's flat movement penalty ends with its accepted control. Damage reports
identify the standard shield and exact amount absorbed, including actual pet
recipients. Target cancellation preserves each spell's explicit free or paid rule,
including early loss of visibility. Actual pet basic declarations stay separate
from connected hits, and explicitly released ally buffs can finish after caster
death without enabling new actions. Temporary pet health, refresh, expiry and
healing reduction use the recipient's own state. Hook-created uncertain packets
retain normal finite skillshot branching and independent cloned queues. Ground
delivery preserves actual per-cast delays, initialized zone identity and centered
champion/pet contacts. Ally effects require real eligible bodies; ordinary duels
acquire no invented teammate. Each kit audit retains its source conflicts and
remaining limits. Farm history, unsupported lateral and size geometry, and missing
finite movement timings remain declared model boundaries.

- All **3,754 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The actual unfiltered serial suite records **6,526 passing tests, 3 failures
  and 5 existing skips / 6,534 total**, and exits with failure.
  It retains the Garen–Yasuo and Malphite–Yasuo draft winner failures plus an
  exhaustive Heimerdinger–Udyr timing failure. The subsequent complete browser-file
  retest records **7 passes, 0 failures and 0 skips**. Its Heimerdinger–Udyr search
  passes in **284.473 seconds** with a revised **900-second CI deadline**.
  Across both actual commands, distinct assertion coverage is **6,527 passes,
  2 retained failures and 5 skips / 6,534 total**, counting the six repeated
  successful assertions once. This derived coverage does not change the raw
  failed full-suite verdict. The deadline changed from 180 to 360, then 900
  seconds for cloud runtime variation; each failed attempt remains preserved.
  Golden searches now allow 180 seconds per case and the configured default is
  30 seconds. All 60 variant pairings and every result assertion remain intact;
  earlier timing failures are preserved. These are revised CI allowances; custom live searches
  can still take minutes. Default rankings use the precomputed matrix.
- The independent audit checks all **8,778 checkpoints**, both matrix directions and
  every scenario, complete legal variants and spending, all **133** budget means and
  counter rankings, coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **264 Darius directions** and **30 directions**
  among the six added champions: **294 directions** in total. Spending and selected
  variants match exactly; aggregate and scenario differences stay within the
  unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live matchups,
  all **132** supported live fallback scores/rankings and seven source pages at
  **390-pixel** phone width. Page, console, HTTP and request errors are zero, with no
  pending worker jobs. The actual phone screenshot was visually inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, safe inventory, CRC, source bytes and five actual startup checks must pass
  before publication to a new private fingerprint branch. All **thirteen** older
  previews, historical helper/proof files, remote main, local HEAD and golden expectations
  are preserved. This workflow creates no Codespace or public hosting.

Coverage does not certify every mechanic or player decision. Scalar geometry,
finite skillshot branching, abstract lane minions and brush, absent preduel history,
unavailable allies and unquantified source timing remain model limits.

## Fourteenth expansion validation (139-kit snapshot)

Hwei, Orianna, Ryze, Syndra, Taliyah and Viktor bring coverage to **139 of 173 champions**, with
**34 remaining**. All **9,591 unordered pairings / 19,182 directed entries** were
freshly computed with four production workers under fingerprint
`d2a43acafdaaa5cfc3f9999c23903335f60717713b8dd4b9c9b07de80e711858`. The actual refresh began with **zero checkpoints**
and completed every pair under this exact source freeze. A separate audit checks
every raw worker index against that invocation's canonical dispatch and every
final matrix direction. No checkpoint came from another model and no raw index
was rewritten. The local source HEAD is unchanged. **All five current golden
files** and the existing test harness match their batch 14 starting checksums.
Original golden expectations remain preserved; batch 14 changes no test deadline.

The strict source audit verifies **40 ability-template revisions** and **one
separately pinned Orianna Ball article**, retaining **41 full raw revisions**.
It checks **six** exact versioned binaries, **85 distinct game objects** across
**85 source records** and **169 exact excerpts**. Arrays, scalar values,
object paths, versions and SHA-256 hashes are compared exactly with Decimal
parsing. Original primary values remain preserved and unpromoted game evidence
is rejected. Source conflicts and unquantified timings remain explicit in the
[individual source audits](docs/next-wave/README.md).

The six kits preserve actual cast clocks, resource costs, recipient identities
and finite histories. Hwei uses eligible-body isolation snapshots, exact rotated
rectangle contacts and accepted Despair slow renewal. Orianna's Ball retains its
actual position, travel, attachment and local command origin. Ryze derives mana
without recurring resource refills and transports only actual eligible bodies.
Syndra collects actual Splinters on their delayed arrival, including large-minion
mana restoration. Taliyah commits mine rows at declaration time and responds to
actual accepted movement; completed landings resolve before terminal observers.
Viktor preserves ray-local travel decisions and snapshots storm recipients before
a packet can grow the field. Shared rules retain independent empowered attack
packets, multiplicative ability power, source-grouped slows, carried pet state and
accepted movement transitions. A separate legacy follow-up corrects Wukong's
Nimbus Strike so protected current and pending attacks retain their own windup
and timer. Ordinary basic windups remain interruptible; ability-like pet deliveries,
other recipients and launched projectiles remain independent. This follow-up
preserves all five original primary records and game evidence, verifies 42 exact
game fields, and restores the separately pinned Uncancellable windup revision
4072133 plus Cyclone's exact interaction-table note. The previous complete matrix
and its failed evidence checks are retained, and the corrected model receives a
new source freeze and fresh matrix. These modeled mechanics do not imply exhaustive
server equivalence. Missing allies, absent farm history, lateral geometry and
unquantified timing retain the explicit limits in each champion audit.

- All **4,327 focused tests** pass. Both TypeScript projects, final provenance
  freshness and the production build pass.
- The actual unfiltered serial suite records **7,091 passing tests, 2 retained
  failures and 5 existing skips / 7,098 total**, and exits with failure. Its only
  failures are the unchanged Garen–Yasuo and Malphite–Yasuo draft winner expectations.
  Every previous assertion identity is retained, including all **6,527** previously
  passing assertions. The exhaustive Heimerdinger–Udyr case passes within this same
  unfiltered run in **118.862 seconds**. The existing 30-second default,
  180-second golden driver and 900-second exhaustive-search allowances remain
  unchanged. All legal variant searches and result assertions remain intact;
  earlier failed attempts remain preserved. Custom live searches can still take
  minutes; default rankings use the precomputed matrix.
- The independent audit checks all **9,591 checkpoints**, both matrix directions,
  every scenario, legal variants and spending, all **139** budget means and counter
  rankings, coverage and seven source pages. It reports **zero issues**.
- Strict production reflection passes **276 Darius directions** and **30 directions**
  among the six added champions: **306 directions** in total. Spending and selected
  variants match exactly; aggregate and scenario differences stay within the
  unchanged **1e-10** limit.
- Chromium passes all **17 browser check groups**, including three new live matchups,
  all **138** supported live fallback scores/rankings and seven source pages at
  **390-pixel** phone width. Page, console, HTTP and request errors are zero, with no
  pending worker jobs. The actual phone screenshot was visually inspected.
- Private delivery packages the compiled app and exact working source. ZIP member
  hashes, safe inventory, CRC, source bytes and five actual startup checks must pass
  before publication to a new private fingerprint branch. All **fourteen** older
  previews, historical helper/proof files, remote main, local HEAD and original
  golden expectations are preserved. This workflow creates no Codespace or public hosting.

Coverage does not certify every mechanic or player decision. Scalar geometry,
finite skillshot branching, abstract lane minions and brush, absent preduel history,
unavailable allies and unquantified source timing remain model limits.

## Fifteenth expansion validation (145-kit snapshot)

Neeko, Swain, Twisted Fate, Vex, Xerath and Zoe bring coverage to **145 of 173 champions**, with
**28 remaining**. All **10,440 unordered pairings / 20,880 directed entries** were
computed from zero checkpoints under the actual frozen source fingerprint
`244198f803f736138620972d8074c840a983121b91aa6dadb54a3856ad1df2b6`, using four production workers. No old-model checkpoint was reused or
restamped. The independent audit verifies every raw dispatch index against this
fresh invocation, both matrix directions, spending, legal options, all 145 budget
means and rankings, complete roster coverage and seven generated source pages.

All **4,766 focused checks** and both TypeScript projects pass. The actual
unfiltered full suite reports **7,542 passes, two retained draft winner
failures and five existing skips out of 7,549 assertions**, with exit code 1.
Only Garen–Yasuo and Malphite–Yasuo retain their draft winner failures. All **7,098
previous assertion identities** and all **7,091 previously passing assertions**
are preserved. The full Heimerdinger–Udyr case passes in
**134.297 seconds** within the unchanged 900-second allowance.
All five current golden files and the established test harness match their
batch 15 starting checksums; original golden expectations remain preserved.
No test deadline changes in this batch.

The strict source audit verifies **31 original ability-template revisions**,
retaining their full raw text and original primary values. **3 separately pinned
wiki supplements** retain Champion summoned units (revision 4023248); Flash (revision 4008665); Module:SpellData/data (revision 4089805). The audit checks **six exact
versioned binaries**, **61 distinct game objects**, **63
object-scoped source records** and **87 excerpts** using exact numeric,
complete-array and dictionary-fragment comparisons. Every comparison stays
inside the cited binary object. Missing sources and unpromoted records fail the
audit. The individual champion audits document assumptions and any unsupported
mechanics; coverage alone does not certify every mechanic or in-game decision.

Final provenance freshness and the production build pass. Strict production
reflection verifies **288 Darius directions** and **30 directions among the six
new champions**: **318 directions** total, with unchanged `1e-10` tolerance and
exact reflected spending and options. All **17 production browser groups** pass,
including the three new live pairs, all **144** fallback rivals, default legal
option metadata, seven source pages at 390-pixel width, worker lifecycles,
initialized stats, reruns, cancellation, retry and unsupported labels. Root
visually inspected the actual final phone screenshot. No unexpected page,
console, HTTP or request errors and no pending worker jobs remain.

The package contains the exact compiled app and working source, with five actual
startup checks required before publication. Publication is restricted to a new
fingerprint branch of the existing private repository. The fifteen earlier
private previews, main branch and local HEAD must remain unchanged. No Codespace
or public hosting is created by this delivery workflow.

## Merge into this branch, 30–31 October 2026

Batches 7 to 15 were merged on the 91-kit import they grew from, so this branch keeps
its own Gragas, Hecarim, Warwick and Wukong (with their tests and data), the Yasuo
review and the item work.

Model fingerprint:
`3f85249931932b5e6580192c3834a28abcd8ce49689ddba6900eeb5059660975`.

The refresh computed all **10,440 pairs** on four workers. A container restart stopped
it after 4,746 verified pair checkpoints of this same fingerprint; the resumed run
reused those and computed the other 5,694 in **8,583.3 seconds**, writing **323**
simulator and ledger files. All 145 rows and 20,880 directed entries are complete,
`npm run build:sim -- --check` passes for the fingerprint above, and every directed
score is the exact negative of its mirror. Both TypeScript projects pass.

Against the private build's matrix (`244198f8…`), **19,740 of the 20,880 directed
entries** are identical, every scenario value included. The **1,140** that differ are
exactly the entries of Gragas, Hecarim, Warwick and Wukong, whose kits are this
branch's. The largest is Warwick against Xayah, from +0.74 in the private build to
−0.89 here. By mean score against the other 144, Warwick ranks **29th** (+0.302, 102
wins), Wukong **57th** (+0.150, 89 wins), Gragas **81st** (−0.054, 67 wins) and Hecarim
**130th** (−0.519, 22 wins); the private build's versions ranked 47th, 84th, 104th and
133rd.

The full suite ran **7,478 tests across 190 files** on one worker in **1,203.2
seconds**: **7,473 passed** and the five existing tests were skipped, the Heimerdinger–Udyr
full variant search included within its unchanged 180-second limit. `npm run build:web`
passes.

## Batches 16 to 19: the last 28 champions (173-kit snapshot), 31 October 2026

Batches 16 to 19 were written in this repository after the merge above. They complete
the roster: **173 of 173 champions** have kits, with **14,878 unordered pairings /
29,756 directed entries**.

- Batch 16: Briar, Lillia, Nidalee, Rek'Sai, Shyvana and Zac.
- Batch 17: Bel'Veth, Elise, Kayn, Nilah, Pyke and Qiyana.
- Batch 18: Fiddlesticks, Renata Glasc, Shaco, Sylas, Viego and Zilean.
- Batch 19: Aurelion Sol, Azir, Bard, Ivern, Locke, Mel, Milio, Seraphine, Yunara and Yuumi.

Each kit reads its values from the pinned ability records at level 20 and quotes the
wiki for each rule it applies; a quote no longer on the wiki fails the build. Each has its
own test file for its values and quoted restrictions, and passes the shared kit checks:
every formula finite, budget hints still evaluable after the kit is sealed, and fights in
which it deals damage and uses at least three abilities. What a duel can't hold is left
out with a stated assumption on the kit page. Among them:

- **Played alone.** With no ally, Yuumi can't attach, so You and Me! does nothing and her spells keep their unattached forms; Milio's shields and heals go on himself.
- **Gathered over the game.** Aurelion Sol's Stardust (200) and Bard's Chimes (40) are kit options with those defaults.
- **Two forms.** By level 20 Kayn has both forms, so like Udyr's rank split he plays whichever does better in the matchup.
- **Rules from the wiki's tables.** Aurelion Sol stands still to breathe: by Breath of Light's channel table, moving, attacking or casting an ability ends it, so he opens with Singularity.
- **One-dimensional lane.** Azir's soldiers stab only the enemy champion, and Emperor's Divide's wall spans the whole line, as Crystallize's does.

The shared engine gained three things for them, none of which changes an earlier kit:

- the kit reader finds an ability by its template page when two records share a name (Kayn's);
- `fieldSeries` reads a field's raw series (Nilah's Formless Blade cast time, by bonus attack speed);
- a channel's pulses can pass spell shields while its completion can't (Apotheosis: "Spell shield will only block the burst damage").

`npm run build:data` also rebuilds the private workspace's curated ability evidence for its
50 kits, so all 173 ability records rebuild from the downloads.

Before the refresh, a smoke round robin played each new kit, in every variant, against
every other kit from both sides: **4,438 pairs and 9,972 runs** of the stat budget's hints
and all six scenarios (one branch each), with no runtime error.

Model fingerprint:
`d28cd1a6862d54eb5b53314b8a6ca90d9d30ea029fde49646ea316d47b84ebfa`.

The refresh computed all **14,878 pairs** on four workers. The container was reclaimed
twice while the session sat idle, after 4,810 and 5,049 verified pair checkpoints of this
fingerprint; each resumed run reused them, and the last computed the other 9,829 in
**13,330.9 seconds**, writing **351** simulator and ledger files. All 173 rows and 29,756
directed entries are complete, `npm run build:sim -- --check` passes for the fingerprint
above, and every directed score is the exact negative of its mirror. Both TypeScript
projects pass.

All **20,880** directed entries among the 145 earlier kits are identical to the 145-kit
matrix (`3f852499…`), every scenario value included: the engine's additions change none of
their duels.

By mean score against the other 172, Ivern ranks highest of the 28 (**7th**, +0.657, 163
wins: Daisy fights beside him for 45 s), then Shyvana (**15th**) and Zac (**36th**). Pyke
(**172nd**, 4 wins), Yuumi (**171st**, 4 wins), Qiyana (**169th**) and Renata Glasc
(**167th**) rank lowest. Over all 173, Yorick, Nasus, K'Sante, Vayne and Fiora lead, and
Thresh, Pyke and Yuumi trail.

The full suite ran **7,898 tests across 219 files** on one worker in **1,014.5 seconds**:
**7,893 passed** and the five existing tests were skipped, the Heimerdinger–Udyr full
variant search included within its unchanged 180-second limit. `npm run build:web`
passes. The Kit Counter Picker's page renders all 173 at 390 pixels with no console error.

## The build matrix, 1–2 November 2026

`npm run build:builds -- --threads 4` played the build search (`pipeline/items/search.ts`)
for all **14,878 pairings**, six items each, under inputs fingerprint
`3b4c26efe9c32989484794ee19bec409fec573420da63ad4a2d8461f1f939dab` (the simulation's
inputs, the item code, the build search and the item catalog).

- **Smoke runs first.** The first smoke run (each kit against the next, 172 pairings)
  failed for Aurelion Sol's and Azir's pairings: their calibrated estimate of an empty
  build was inflated, so no item looked useful and the search found no build. The estimate
  now scales a calibrated kit's own damage the same way with items and without, and the
  search falls back to every item when too few help alone (a regression test holds both).
  The second smoke run played all 172 without failures in 12.8 minutes.
- **The run.** 19.4 hours on four threads, resuming the smoke run's 172 checkpoints:
  **77.8 processor-hours**, 18.8 s a pairing on its thread (12 s alone). No pairing failed.
  The process held about 3.2 GB throughout. `npm run build:builds -- --check` passes.
- **The builds.** 29,756 directed builds, 2,680 of them distinct, from 76 of the catalog's
  113 items. 94% hold Guardian Angel or Zhonya's Hourglass (29% both): a revive or a stasis
  decides a duel, as fights showed before the run. Guardian Angel is in 90% of builds,
  Yun Tal Wildarrows in 72%, Terminus in 62%, Frozen Heart in 41% and Infinity Edge in 40%
  (`reports/builds.md` has each champion's). Mages whose damage is their abilities build
  ability power (Cassiopeia, Aurelion Sol, Azir); many others, tanks and some mages among
  them, build for basic attacks.
- **Against plain stats.** Over all pairings the scores with builds correlate with the plain
  matrix's (`d28cd1a6…`, from before M8's changes to the stat budget) at r = 0.65; 2,160
  pairings change winner where both scores are beyond ±0.2. With builds, Fiora, Aphelios,
  Yorick, Jax and Nasus lead on average, and Pyke, Thresh, Yuumi, Qiyana and Karthus trail.
- **Two limits the results show.**
  - When a matchup is lopsided (71% of directed scores are beyond ±0.5), the losing side's
    build barely moves it, so the build listed for that side is close to arbitrary. Against
    Darius's build, Malphite's found build scores +0.77 for Darius; a tank build (Sunfire
    Aegis, Thornmail, Frozen Heart, Randuin's Omen, Force of Nature, Dead Man's Plate) +0.75;
    an ability power build with Zhonya's Hourglass, Rabadon's Deathcap and Guardian Angel
    +0.74.
  - A ranged champion with a basic-attack build keeps a melee champion out of reach when the
    melee kit has no gap-closer as long as its range: Annie with a critical strike build
    beats Darius at +0.91 (−0.14 with plain stats). The duel has no summoner spells,
    terrain or second dimension to close the gap, and in the six-item format no boots.

The app shows these results by default where the dataset has them (`web/src/builds.ts`),
with plain stats a toggle away; a headless browser check of the picker and matchup pages
with this file found the builds, Udyr's rank split and the item catalog's revision in place,
with no console error.

## Plain-stats refresh after the build search, 2–3 November 2026

The build search changed the stat budget (`engine/budget.ts`: it now reads damage dealt and
taken modifiers and healing modifiers, as fights apply them), so the plain-stats matrix was
refreshed under the new inputs fingerprint
`b9e4777795b1350531f40334eef0e55d25236fc9d8a18bd7ccc9a819399255e7`.

- `npm run build:sim -- --threads 4` computed 14,486 pairs in about 6.7 hours before the
  container restarted; the relaunched run verified those checkpoints, computed the other
  392 and wrote 351 simulator and ledger files in 429.8 seconds. Aphelios's pairings, with
  every weapon variant played, took about 13 s each against about 1.6 s for most.
- **14,734 of the 14,878 pairings are identical** to the previous matrix (`d28cd1a6…`),
  every scenario value included. The other **144 all involve Kassadin**, the one kit that
  starts with a damage modifier (10% less magic damage taken), which the stat budget now
  reads: both sides of his matchups buy differently, and some of his duels change winner
  (Amumu against Kassadin from −0.74 to +0.76). The variants played are unchanged.
- `npm run build:sim -- --check` and `npm run build:builds -- --check` both pass.
- The full suite ran **7,969 tests across 224 files** on four workers in 218 seconds:
  **7,964 passed** and the five disputed golden expectations were skipped, the
  stale-matrix check among those that pass again. Both TypeScript projects and
  `npm run build:web` pass.

## Incremental refresh, 3 November 2026

Refreshes now reuse every pairing whose inputs are unchanged (`pipeline/sim/pairKeys.ts`,
`pipeline/sim/reuse.ts`; README, "Incremental refreshes"). What was checked:

- **The keys cover what a fight reads.** The workers read `champions.json`, the stat prices
  in `rules.json`, `runes.json`, each kit's `abilities/<id>.json` and `pets/<id>.json`, and,
  for item builds, `items.json`; nothing else (a scan of every module the two workers import
  for file reads, `require` and computed imports). Kit modules import only the shared
  `kits/champions/util.ts`, which is in the shared key with the engine, and the kit registry
  holds only the map from ids to kits. A test holds both committed matrices' recorded inputs
  to the inputs computed from the current code and data.
- **Both matrices were stamped while verified current.** Before the inputs were written into
  `simulated.json` and `simulated-builds.json`, both passed their fingerprint checks; the
  plain matrix's stat spending (`simulated-spent.json`) came from its 14,878 checkpoints, each
  checked against the score in the file.
- **A reused pairing reads back exactly as computing it again writes it.** Six pairings
  computed again (Darius–Garen, Udyr–Yasuo, Ahri–Kayn, Heimerdinger–Jax, Annie–Malphite,
  Aphelios–Vayne) gave the reused scores, scenario scores, spending and kit variants
  exactly; a test repeats this for two of them. Scenario scores are now kept at three
  decimals with symmetric rounding, and spending in whole gold, in every output: 2,761 of the
  counter pages' 178,536 scenario cells (1.5%) moved by 0.01 once, from being rounded twice
  before, and the simulator report's spending moved by up to 1 gold. No aggregate score or
  rank changed.
- **A refresh with nothing changed reuses everything.** `npm run build:sim` reused all
  14,878 pairings and wrote its 352 files in 2.6 seconds; `npm run build:builds` reused all
  14,878 in about a second. A second run of both left every file in `data/16.20/`
  byte-for-byte identical. `--check` passes for both, with fingerprints `30202eca…` (plain)
  and `210a6675…` (builds).
- **What a patch would reuse.** Against 26.21's data as fetched, with the current kit
  modules, 69 kits' keys differ from 26.20's, so 9,522 of the 14,878 plain-stats pairings
  (64%) would be computed again. The item catalog changed too, so the whole build matrix
  would be.
- The full suite passed: **7,975 tests across 225 files** on four workers in 220 seconds,
  with the five disputed golden expectations skipped as before. Both TypeScript projects pass.

## Sharded refresh on GitHub Actions, 3 November 2026

The refresh workflow's first run ([run 41566738646](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/41566738646))
checked it end to end. Its request had Darius's pairings computed again in both matrices,
whatever was stored, so that what GitHub's runners compute could be compared with the
committed results.

- The plan job found 172 pairings to compute in each matrix (14,706 reused) and split them
  as requested: two plain-stats shards and three item-build shards, each on its own
  four-core runner.
- The runners worked out the same fingerprints as local refreshes (`30202eca…` for plain
  stats, `210a6675…` for builds), so their checkpoints are for the same inputs. Side by side,
  the plain-stats shards took 1.1 and 2.7 minutes and the item-build shards 2.3, 2.8 and 4.7
  minutes (0.6 processor-hours for the 172 build pairings, 13.0 s each on average).
- The last job found every shard's checkpoints (172 for each matrix), wrote the outputs and
  checked them. **Every pairing computed on the runners equals the committed result**:
  `simulated.json`, `simulated-spent.json`, `simulated-builds.json`, the counter and kit pages
  and the simulator report came out byte-for-byte unchanged. The one change, which it
  committed as `3de79cb`, is the build report's line on how the refresh ran.
- The outputs were committed six minutes after the push. Both TypeScript projects and the
  full suite (7,980 tests across 226 files, the five disputed golden expectations skipped)
  then passed on the runner in another eight minutes.

## Patch 26.21, 3 November 2026

The dataset moved to patch 26.21 (Data Dragon 16.21.1, CommunityDragon 16.21, the wiki as
fetched on 3 November). `data/16.21/` holds it; `data/16.20/` stays as the previous patch's
snapshot, and the tests, the app and the kits' tests now read 16.21.

- **Curated evidence.** 27 wiki pages that kits' evidence pins at a revision had new
  revisions. Each was read again against the previous revision (`pipeline/abilities/`) and
  re-pinned: 12 carry the patch's number changes, 14 wiki edits (new or reworded notes for
  Kha'Zix, Rengar, Sejuani, Syndra, Taric, Thresh, Twisted Fate and Zeri; Maokai's
  restructured Sapling Toss; Vex's reworded blurb), and Neeko's changed revision without
  changing its text.
  Caitlyn's and Varus's hand-rendered excerpts take 26.21's text; Taliyah's game-file excerpt
  lines take the 26.21 file's values, as the build checks them. Zoe's Sleepy Trouble Bubble
  gets back, as an anchored note, a sentence 26.21 moved where the parser doesn't read.
- **Kits.** All 173 compile against 26.21. 15 needed their quotes changed for new wording or
  numbers; four rules changed:
  - Caitlyn: a champion that springs a trap can't spring another anywhere for 3 seconds (the
    note that let another spot's trap catch them is gone);
  - Zoe: the wake-up damage has a fixed window of 3.25 seconds from the sleep's start, which
    tenacity, a cleanse or an early wake no longer shorten;
  - Varus: Piercing Arrow's charge raises Blight, the empowered W and the cooldown refund by
    up to 70% (was 50%), now read from the wiki rather than written in the kit;
  - Maokai: 26.21 dropped the minion damage row; minions take the ordinary explosion.
  Compiling each kit whose code didn't change against both patches, every changed value is
  one the patch notes list (Darius's Q cooldown, Lee Sin's W and R, Locke's mana, W cost and
  E, Nidalee's E and Pounce, Nunu's R, Orianna's ratios, Qiyana's Q, Yone's Q, the base
  stats), and values the notes change at ranks a duel doesn't use stay put (Gwen's R at rank
  3, Tristana's Q and Zyra's W at rank 5). Assumption texts that wrote 26.20's numbers (Lee
  Sin, Nunu, Ryze, Varus) now read them from the kit's values.
- **Items.** Bastionbreaker's Shaped Charge (40 / 20), Bloodletter's Curse's Vile Decay (no
  rate limit on stacks) and Dawncore's First Light (15 AP per 100% base mana regeneration)
  follow the new text.
- **Tests.** Every test that pinned a 26.20 value was checked against the patch and moved to
  26.21; two new tests pin Caitlyn's and Zoe's new rules.
- **The refresh.** The refresh workflow's
  [run 41575445956](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/41575445956)
  computed both matrices on GitHub's runners.
  - The plan job found 10,222 plain-stats pairings to compute, reusing 4,656 from 26.20, and
    all 14,878 build pairings, since the item catalog changed.
  - 76 kits' inputs differ from 26.20's: 68 kits' records changed, and 8 kits (Alistar,
    Corki, Ekko, Ezreal, Karthus, Kindred, Vayne, Veigar) changed only because a comment or
    assumption text named 16.20. The engine, stat prices and runes didn't change, so the
    shared key is 26.20's.
  - Five plain-stats shards took 36 to 75 minutes and twenty build shards 34 to 76 minutes:
    24.5 runner-hours, or 98 processor-hours. That is 7.2 processor-seconds a plain pairing
    (6.7 estimated) and 18.8 a build pairing (as estimated).
  - The runners took 20 jobs at a time, so five build shards waited 34 to 48 minutes for
    one. The outputs were committed (`1e2f19e`) two hours after the push; with 20 shards in
    all, about 75 minutes would have done, which the plan now does (`planShards`).
  - In the same job, the typecheck passed and the tests failed only on Trundle–Sion (below).
- **Checks.**
  - `npm run build:sim -- --check` and `npm run build:builds -- --check` pass locally, with
    fingerprints `fd1489b1…` (plain stats) and `8f33771f…` (builds).
  - Runners and local machines agree. The 804 plain-stats pairings computed again only for
    the eight text-only changes equal 26.20's exactly, in scores, scenarios and kit variants,
    and so do the 4,656 reused ones. Aphelios–Urgot's build search, run again locally, gives
    the runners' +0.45.
- **What moved with plain stats.** 3,243 of the 9,418 pairings with a changed kit record
  moved (34%): 107 changed winner, and 84 moved by 0.5 or more. None of the other 5,460
  moved.
  - Each champion whose average moved most has a matching change in the patch.
  - Risers: Vel'Koz +0.094 (Organic Deconstruction 35 – 205 (+ 65% AP), was 35 – 180
    (+ 60% AP)), Miss Fortune +0.058 (Bullet Time's waves crit for 145%, was 130%), Sion
    +0.044 (health growth), Darius +0.035 (Decimate's cooldown 4 seconds at rank 5, was 5),
    Nunu +0.028 (Absolute Zero).
  - Fallers: Rammus −0.057 (Defensive Ball Curl's resistances), Jinx −0.051 (610 base
    health, was 630; 3 attack damage a level, was 3.25), Lee Sin −0.049 (Dragon's Rage 550
    at rank 3, was 625), Varus −0.042 (Blighted Quiver's on-hit and maximum-health damage),
    Caitlyn −0.040 (the trap rule).
  - One of the largest moves runs against a buff and tips a near tie. Under 26.20, Orianna beat
    Kassadin in the engage and spacing fights with 0.2% to 3% of her health left
    (Kassadin's score −0.82). Her 26.21 ability power ratios move about 100 gold of her
    budget out of attack speed, health and resistances, mostly into ability power, and
    Kassadin's magic damage now wins those fights first (+0.38).
- **What moved with item builds.** 2,981 of the 9,418 pairings moved (32%): 234 changed
  winner, and 250 moved by 0.5 or more. Ryze rose most (+0.076) and Lee Sin fell most
  (−0.067).
  - Between kits that didn't change, 183 of 5,460 pairings moved and 6 changed winner. 165
    of the 183 hold one of the five changed items (Bastionbreaker, Bloodletter's Curse,
    Dawncore, Gluttonous Greaves, Hubris) in either patch's builds.
  - In the other 18, the search settled on other builds. Those items are the only inputs
    that differ, and the search weighs them among its candidates.
  - Builds move further than plain stats because the search can settle on different builds
    once a kit changes. Xin Zhao's 26.21 build loses to Jayce's at −0.86; his 26.20 build
    would hold the same Jayce build to −0.51. The search's limit, listed below, shows
    whenever a patch moves it.
- **Golden matchups.** Trundle beats Sion (clear) no longer held, leaving 64 of 69
  expectations holding:
  - Trundle wins by +0.18; the expectation needs +0.25, and he won by +0.46 under 26.20.
  - The brawl, which Trundle used to win, ends with both champions dead, and the
    enemy-engage scenario falls from +0.85 to +0.66.
  - Sion's health growth alone accounts for it (95 a level, was 87). With 26.20's 87, the
    26.21 data gives +0.456 again, whichever patch's abilities Sion has. With 95, it gives
    +0.181 either way. His R changes (40% bonus AD on the minimum damage, was 60%; 450 / 900
    / 1350 base maximum, was 400 / 800 / 1200) don't move this matchup.
  - On review the expectation is now slight: the winner holds, and the patch took the
    margin. The simulator report shows 65 of 69 holding again. Only the report's golden
    table and the two matrices' fingerprints changed; every pairing was reused.
- **Suite and app.**
  - The full suite ran 7,987 tests across 226 files on four workers: 7,981 passed, the five
    disputed golden expectations were skipped as before, and Trundle–Sion failed. With its
    margin at slight, the golden suites pass (64 tested, 5 disputed skipped). Both
    TypeScript projects pass.
  - The production build exports 16.21 with both matrices' fingerprints. In Chromium:
    - the picker lists all 173 champions;
    - the matchup pages for Trundle–Sion, Kassadin–Orianna and Xin Zhao–Jayce show the
      stored scores, with builds and with plain stats, without a rerun;
    - Zoe's, Caitlyn's, Varus's and Sion's kit pages show 26.21's rules;
    - the matchup page fits a 390-pixel phone;
    - page, console and HTTP errors are all zero.
- **Assumption texts.** 35 kits from the imported batches had lost the spacing in their
  assumption texts, which the kit pages list. Two examples: "for216magic and1.75second stun
  at level20" and "doesnot resetEcooldown".
  - The fix follows `571b782`'s. It restores spaces, leading zeros (.5 is 0.5), hyphens
    before a noun ("a 1.75-second stun") and spaces in sums ("255 + 2.5% own max HP").
  - It splits run-together words from a reviewed table: 336 splits, found with an English
    word list. Names, game-file fields (`lineWidth`, `ZoneDuration`) and ability keys
    ("W2/E2", "Q1/W2/E4/R8") stay as written. Twisted Fate's and Viktor's option labels get
    the same.
  - With whitespace and hyphens removed, every compiled text keeps its characters (bar
    inserted zeros), so no number or claim changed.
  - Compiled against 16.21, each kit's fight spec is identical to before, with every
    function's source, its variants and its option defaults.
  - A kit's key hashes its module, so the refresh workflow's
    [run 41613091138](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/41613091138)
    computed the 5,425 pairings in each matrix that involve those kits again.
  - The plan sized both matrices together for the first time: 3 plain-stats shards and 7
    build shards, all running at once.
    - The plain-stats shards took 51 to 69 minutes and the build shards 38 to 86.
    - That is 10.4 runner-hours, about 7.7 processor-seconds a plain pairing and 19.6 a build
      pairing.
    - The outputs were committed (`80926e4`) 1 hour 27 minutes after the push.
  - Every result came out identical: scores, scenarios, kit variants, stat spending and
    builds.
  - Only the 35 kit pages' assumption lists, the kits' input keys, the fingerprints and the
    build report's line on the refresh changed.
  - Both matrices pass `--check`, with fingerprints `788b7364…` (plain stats) and
    `98e3750f…` (builds).
  - The full suite passes: 7,988 tests across 226 files, with the five disputed golden
    expectations skipped, on four workers in 327 seconds. The run's own test job passed as
    well.

## Rune catalog and page structure (4 November 2026)

The rune foundation contains 62 runes across five paths and seven stat shards,
with layout from versioned Data Dragon 16.21.1 and CommunityDragon 16.21 sources.
All 62 wiki rune templates and the Rune rules article are retained in full,
with revision IDs, timestamps and content hashes. The deterministic offline build
checks source-file hashes, versioned URLs, cross-source rune IDs, paths and rows.
Its check mode rejects stale catalog/report output without writing either file.

The page validator checks one primary selection in each of four rows, two
secondary lesser runes in different rows of an allowed second path, and one shard
per slot. Reusing the same shard across two eligible rows is valid. Validation
is structural only: it does not apply the rules article's champion-specific
substitutions or equip a rune in a fight.

Original client markup, unresolved placeholders and wiki formulas remain intact.
The sources disagree on the scaling-health shard: the rules article specifies
10 health per level through level 20 (200), while the client says 10–180.
Neither description is silently converted into a combat bonus by this catalog.
Each new rune remains explicitly unimplemented; Triple Tonic's status means only
its existing Udyr-specific behavior. Numeric effects, timing, history-dependent
stacks, rune-page search and UI selections require later implementation and tests.

The legacy combat `runes.json`, champion kits, engine runtime and both committed
matchup matrices are unchanged by this foundation. The [rune audit](docs/runes/README.md)
provides commands, provenance details and the next implementation steps.

## Stat shards in manual duels (5 November 2026)

All seven stat-shard types can be selected explicitly for either side of a
manual duel. Their numeric rules and stacking semantics are read from six complete
pinned revisions, whose content hashes and exact formula excerpts are checked
before use. The existing catalog's Rune article is bound to the same raw revision.

Shard bonuses are applied once before the kit's initialization. They do not
replace innate health/AD start effects, and existing stat conversions see them.
Permanent movement, tenacity and slow-resist statuses have their own keys and
survive protected death. Forms and branched worlds retain independent state.

Adaptive shards compare raw purchased bonus AD with purchased AP, excluding
champion passive stats. Equal purchases use the champion's adaptive type; all
adaptive shards share the choice before any is added. Item passive eligibility
has several source-specific exceptions. The initial batch rejected adaptive
shards with item builds; the fixed-item follow-up below adds reviewed support.
Nonadaptive shards work with fixed items. Shards with
build search are rejected until its valuation accounts for them.

The initial shard batch rejected Kai'Sa's adaptive and attack-speed shards to
avoid false evolution unlocks. The follow-up below replaces that restriction
with explicit rune-origin accounting.

The plain-stat allocation remains its no-shard reference; actual fights and
kit-variant comparisons include the selected shards. This is an explicit
allocation approximation, not a shard-aware optimal allocation. Scaling health
follows the wiki's level-20 formula (200 per selection) while retaining the client
180-endpoint discrepancy. Tenacity follows the existing newer Courage-specific
exception rather than silently changing the simulator's grouping model.

Default simulation workers, legacy rune data and both precomputed matchup
matrices are unchanged. The manual CLI and its explicit flags use the new code;
full rune-page effects, shard controls in the browser and rune-page search remain
future work. Numeric reads, duplicate/unknown selections, source drift, adaptive
choices, fixed items, crowd control, slow resistance, Ornn/Jhin, forms, branch
isolation and protected death have targeted regression tests.

Spacing applicability still uses base movement speed. The movement-speed shard
affects actual movement in fights but does not make a previously inapplicable
spacing scenario qualify. The CLI prints this inherited scorer limitation along
with the allocation approximation.

## Kai'Sa shard evolution eligibility (5 November 2026)

Kai'Sa's current passive source (revision 4089050) restricts Living Weapon to
permanent stats from items and stat growth. Rune AD, AP and attack speed now
retain separate scalar origin records in each unit's memory. Her Q/W/E
qualification checks subtract exactly those contributions from the bonus pool.
Combat damage, Plasma scaling and Supercharge charge timing continue to use all
combat stats. Existing purchased-stat thresholds and growth contributions are
retained. The source's adaptive-force item exclusion and the current limitation
for item-passive stats outside the direct bonus pool remain explicit.

All seven shard types can therefore be selected for Kai'Sa in plain-stat manual
duels and reviewed fixed item builds. The five-item and changing-base-AD Sterak
restrictions below remain explicit, as does the shard build-search restriction.
Default workers select no shards.

The origin amounts initialize once before kit setup, remain private to each
world, and survive branch cloning, form changes and protected death through the
existing unit-memory contract. Budget reference worlds disable initialization,
so their no-shard allocation and qualifying stat pool remain unchanged.

## Adaptive shards with reviewed fixed items (5 November 2026)

Adaptive force can now accompany fixed item builds whose eligible AD/AP is
represented by the direct bonus pool. The pinned Adaptive force source
(revision 4063874) includes fixed item passives, excludes champion passives and
specifically excludes Awe and Void Infusion. Sterak, Rod of Ages and
Dawncore have eligible fixed bonuses in the pool; excluded conversions retain
their combat effects as separate statuses. Both shards share one choice made
before either is added. Each side and each kit variant uses its own build.

The reviewer pins the complete 16.21 catalog and 114 item implementation files.
It rejects changed sources/code, unknown items and duplicates, and resolves Tear
transformations using the equipment rules. The returned descriptor is an API
contract for the caller's matching build, not authentication of arbitrary
external fighter specs. The CLI supplies the same names and Tear-stacking choice
to review and equipment; equipment applies item options to the eligible bonus
pool. The supported set contains 108 purchasable catalog entries plus three
transformed entries, subject to ordinary build legality.

Rabadon's Deathcap, Overlord's Bloodmail and Blackfire Torch need dynamic
source-qualified selection and remain blocked. Rabadon's amplification of
otherwise excluded passive AP qualifies, while amplification of the adaptive
shard itself must be excluded; the current total derived stat is insufficient.
Hubris also remains blocked because its Eminence AD buff is unmodelled.
Mejai also rejects: Glory gains and losses can change AP during post-death
combat, while the current module fixes its initial stacks. Sterak
with different-base-AD forms rejects because the current form-switch path
carries the old bonus pool rather than updating Claws. These restrictions apply
to adaptive choices; nonadaptive shards retain their existing item behavior.

Kai'Sa's source-qualified rune accounting continues to exclude adaptive rune
AD/AP from evolutions while retaining combat scaling. Item-passive evolution
eligibility outside her direct bonus pool remains an explicit limitation.
Shard-aware build search, dynamic adaptive reevaluation, full rune pages and
browser rune controls remain future work.

## Browser stat-shard selections (5 November 2026)

Both sides can select all seven reviewed shard types in browser Settings. These
choices trigger live plain-stat duels, enter the result cache key and disable
both precomputed modes for that run. Legacy stored settings with no selection
keep their default fight key. Settings are validated row by row as a complete
three-choice selection, and clearing/resetting restores the default path.

Every candidate variant is wrapped before best-matchup selection. Stat snapshots
use that wrapped variant, so Fight setup includes actual shard bonuses while
Equipped remains the purchased-stat reference. Per-side assumptions identify the
selected names and IDs. Side swapping moves selections with the champions.
Scaling-health labels use the compiled wiki value of 200 at level 20, rather than
the retained conflicting client tooltip endpoint of 180.

The export compiles a compact seven-shard bundle from the exact retained catalog
and six-page rules bundle. Its revision must match the app or worker’s requested
model. Changed, incomplete or invalid sources preserve the previous atomic web
export. Lazy worker loads retry failures and isolate source caches by revision;
legacy default runs never require optional shard data. Full rune pages,
shard-aware budget allocation and item-build shard search remain unfinished.

Global provenance now includes the browser worker’s complete runtime import
closure, the shard compiler, export code and all seven retained shard input
files. This covers transitive form-mapping code and prevents stale live caches.
The default pipeline workers have unchanged inputs, so a normal incremental
refresh reuses every default pairing while regenerating current provenance.
No results are manually restamped.

## First partial manual combat-rune effects (6 November 2026)

Manual plain-stat duels accept explicit selections of Coup de Grace (8014),
Cut Down (8017), Last Stand (8299) and Second Wind (8444) for each side.
Selections must fit a source-defined legal page; the three Precision choices
share a row and cannot be combined. Compatibility fillers are not equipped.
Actual fights and kit-variant comparisons include the selections, while the
purchased-stat allocation keeps its no-rune reference. Fixed items and build
search reject combat-rune selections pending item-amplifier composition review.
Full pages, keystones, browser combat effects and rune search remain unfinished.

The compiler reads twelve complete pinned Wiki revisions and the full versioned
16.21 CommunityDragon perks file. It verifies the retained content hashes,
versions, exact excerpts and catalog bindings, and cross-checks current numeric
fields. Cut Down's obsolete health-difference fields are not used. The
[rune audit](docs/runes/README.md) records commands and exact rules.

Health-threshold conditions use pre-packet champion health, including the owner
health for Last Stand when an owned pet deals damage. Eligible true damage
follows the retained V25.S1.3 amplification rule, with exact Smite and Ignite
labels excluded. Recipients must be the actual champion body; clone and pet
targets do not receive these amplifiers or their own Second Wind. Owned-pet
damage sources count. Full clone eligibility is not established by the reviewed
pages. Additional summoner and jungle classifications are unsupported.
The amplifier adapter adds to the engine's existing outgoing-damage status
bucket. It retains the existing flat-reduction and victim-hook order. It rejects
the unsupported case where the existing outgoing multiplier is nonpositive but
the rune would restore positive damage.

The retained V26.09 source also specifies separate amplifier damage instances.
The engine still aggregates these effects, so pre-modifier interactions such as
Illaoi E and Zed R remain approximate. This batch does not establish full
amplifier-event fidelity or item-amplifier compatibility.

Second Wind uses its HP5 formula and the general half-second regeneration
cadence. Current missing health at each pulse, the first pulse half a second
after the first trigger, and duration refresh without postponing an active
clock are declared interpretations, not live-game measurements. Positive actual
health damage triggers it; shield-only, zero and invulnerable damage do not.
Regeneration uses existing modifiers and death handling rather than heal events.

This is the first partial batch of step 1 in the [ordered improvement
roadmap](docs/IMPROVEMENT_ROADMAP.md), not completion of full rune combat or the
eleven-step roadmap.

## Absorb Life and retained rune gaps (6 November 2026)

Absorb Life (9101) is the fifth partial manual combat effect. It heals **27 health
at level 20**, read from the Wiki's explicit level-1-to-20 formula and checked
against the client's character-level breakpoints. The client tooltip's 23
maximum is its level-18 endpoint and is not used as a cap. The combat compiler
now checks seventeen complete pinned Wiki revisions alongside the unchanged
versioned 16.21 perks file, including kill, unit and healing rules.

The runtime uses actual hostile combat kills, including real enemy combat pets.
An owned pet's kill is credited to the champion owner once. The ordinary healing
path retains modifiers, anti-heal, caps, no-healing states and dead-owner
restrictions. Damage, assists, resurrection-protected zero health, despawn,
replacement and natural pet expiry do not manufacture kill heals. No farm, ward
or monster population is added merely to trigger the rune.

This follows the generic enemy-unit wording, not an independently measured
rune-specific ward/trap/clone eligibility table. Unsupported game populations
and per-category exceptions require further evidence. All five effects remain
restricted to explicit plain-stat duels; fixed items, search, full pages and
browser combat effects remain unfinished.

The [persistent rune gap audit](docs/runes/MECHANICS_GAPS.md) records unresolved
separate-packet ordering and provenance, Conditioning's resistance classes and
recursion, Unflinching's simultaneous-damage/CC and cleanse phases, and Legend
initialization/stat-origin requirements. It also records an existing Garen
Judgment defect: derived rune attack speed can incorrectly increase spins
despite the source restricting scaling to items and growth. That issue needs
channel pulse support and a genuine result refresh; it is not fixed here.
Conditioning, Legend and Unflinching remain unimplemented. The roadmap's step 1
therefore remains in progress, and no controlled in-game measurements are
claimed by this source audit.

## Garen Judgment: recorded rune attack-speed exclusion (6 November 2026)

The known shard-origin error identified above is corrected: Judgment's pulse
count now subtracts the recorded `rune-shards:attackSpeed` contribution from
derived bonus attack speed. The attack-speed shard still improves Garen's basic
attacks. The numeric spin formula remains seven base spins plus one per 25%
eligible bonus attack speed, with no animation-cap truncation of damage ticks.

The complete pinned [Judgment revision 4009435](https://wiki.leagueoflegends.com/en-us/?oldid=4009435)
is retained in [garen-judgment-source.json](data/16.21/garen-judgment-source.json).
Its wikitext SHA-256 is
`7b959d744e3382571260f04570f76fd38a7341f8b29df7a1cf287af519f3d653`.
Both its description and notes restrict spin scaling to bonus attack speed from
item stats and level growth. [Attack speed revision 4073067](https://wiki.leagueoflegends.com/en-us/?oldid=4073067)
independently repeats that restriction. These sources support excluding rune
attack speed, including the already modeled shard; they do not prove every
item-passive or mid-channel timing rule.

`ChannelSpec.pulsesFor` provides a pure source-qualified callback. A shared
helper evaluates it once for actual cast scheduling, so pulse count and interval
use one cast snapshot. The budget's cached damage terms retain the callback and
evaluate it against the candidate's current stats instead of reducing it to an
unqualified attack-speed formula. Generic formula and interval channels retain
their existing path. Source-neutral ability descriptions expose callback-based
pulses without presenting an unevaluated formula as the actual count.

The correction is deliberately limited to the recorded shard origin. Other
current attack-speed sources retain existing behavior. [Garen's patch history
4051881](https://wiki.leagueoflegends.com/en-us/?oldid=4051881) explicitly records
Trinity Force's former Mythic passive contributing to spins, so all item
passives cannot be excluded as a class. The checked current Guinsoo source does
not settle temporary Seething Strike eligibility. Capturing spin count once at
cast remains the simulator's scheduling assumption; no live-game snapshot
measurement was performed. Legend: Alacrity remains unimplemented and needs its
own origin-aware exclusion when added.

**The full matrix refresh completed.** [Workflow 42225042960](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42225042960)
computed all 14,878 unordered pairings in each default matrix, using five
plain-stat and fifteen item-build shards. All 22 jobs succeeded, including the
combined TypeScript checks and full test suite. The build matrix recorded 70.3
processor-hours, or 17.0 seconds per pairing; the complete workflow took about
2 hours 29 minutes, including validation.

The rebuilt default scores, scenario results, builds, variants and stat spending
match the pre-change baseline exactly. Default matrices select no optional
attack-speed shard; opt-in shard duels use the corrected count. Calculation keys
and provenance now identify the new shared runtime and Garen kit source.
The refresh workflow passed its full test suite and typechecks. Local typechecks,
the production web build and both matrix freshness checks also pass; the pull
request records the final local full-suite result. This does not establish a
measured live-game ranking improvement.
The [remaining gap audit](docs/runes/MECHANICS_GAPS.md) and step 1 of the
[roadmap](docs/IMPROVEMENT_ROADMAP.md) remain open beyond this narrow correction.

## Legend: Alacrity with declared starting points (6 November 2026)

The manual inventory now includes Legend: Alacrity (9104), bringing the supported
partial effects to six. Each selected side must explicitly declare starting
Legend points with `--legend-points` or `--enemy-legend-points`, including zero.
Level 20 does not imply a fully stacked history. Nonnegative safe integer inputs
are capped to an effective 1,000 points before runtime increments.

The numeric rule is 3% bonus attack speed plus 1.5 percentage points per completed
100-point stack, capped at ten stacks and 18% total. Partial progress is retained:
99 plus a 100-point award becomes 199, with one completed stack. The exact
[Alacrity template 3958705](https://wiki.leagueoflegends.com/en-us/?oldid=3958705)
and [article 3980881](https://wiki.leagueoflegends.com/en-us/?oldid=3980881) are now
in the complete twenty-one-page combat bundle. Named client fields establish
base AS, AS per stack and maximum stacks within float32 representation tolerance.
The Wiki supplies semantic 100-point rules; opaque 100-valued client keys are
retained without pretending their names are decoded.

Full [Takedown 4081718](https://wiki.leagueoflegends.com/en-us/?oldid=4081718) and
[Champion summoned units 4023248](https://wiki.leagueoflegends.com/en-us/?oldid=4023248)
revisions support the first progression subset. Actual enemy champion-body kills
credited to the owner grant 100 points, including real kills scored by owned
pets or clones. Clone and Spirit victims do not qualify through champion-like
targeting. Protected resurrection entry gives no award; an actual counted death
gives one, including a post-death window retaining positive health. Native kill
credit and deduplication remain authoritative. A dead owner's committed damage
or pet can earn progress without healing or revival.

Starting points may represent prior real assists, farm and monster credit, but
this 1v1 progression path creates none of those events. Runtime minion/monster
rewards, generic assist simulation and their full category rules remain deferred.
The full source retains the epic-plus-large double-credit bug fix. The current
after-kit kill-hook update phase is a stated model choice; complete live ordering
relative to every champion kill effect is not established by these sources.

Alacrity is installed before the kit's `onStart` hook as a permanent attack-speed
status, with point state and stat changes local to each unit, form and branch. Supported death
transitions preserve the grant. Independent fights, scenarios and variants start
from the same declared state. Garen subtracts active rune-AS statuses in addition
to direct shard origins when calculating spins. Kai'Sa's evolution qualification
still reads eligible permanent stats, while her combat speed and E charge benefit.
Jhin's existing conversion increases AD while his fixed attack rate stays fixed.
Item-passive eligibility and live Garen snapshot timing retain their earlier
qualifications.

The plain-stat allocation remains its no-rune reference. Full pages, other
Legend runes, item mode, browser combat-rune controls and rune search remain
unfinished. No in-game measurements or completed rune-page fidelity are claimed.
See the [rune audit](docs/runes/README.md) and
[remaining mechanics gaps](docs/runes/MECHANICS_GAPS.md).

Release validation, 7 November 2026:

- [Refresh 42382830823](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42382830823)
  computed all **172 affected Garen pairings per matrix** with the actual workers,
  using two plain-stat shards and six build shards. Each matrix reused the other
  **14,706** pairings because their calculation inputs were unchanged. All ten
  workflow jobs succeeded.
- All **344 new checkpoints** were checked against the final forward and reverse
  matrix cells, including scenarios, selected variants, decoded builds and stat
  spending. The 173-champion roster and all **29,756 directed cells per matrix**
  are complete. Default numerical result payloads match `fa3704e` exactly.
- Shared dependency keys remain unchanged; Garen is the only changed kit key.
  Calculation provenance now identifies the recomputed Garen pairings.
- The refreshed-data workflow passed **8,735 tests across 252 files**, with the
  five existing disputed expectations skipped, and passed TypeScript checks.
  Both local matrix freshness checks, all 24 provenance regressions and the final
  production web build also pass. Independent runtime and source reviews found
  no material defects.

## Legend: Haste and qualified ability cooldowns (7 November 2026)

The seventh partial manual combat effect is Legend: Haste (9105). Each selecting
side must explicitly declare starting Legend points, including zero, using
`--legend-points` or `--enemy-legend-points`. Nonnegative safe integer values cap
to an effective 1,000 points. Every completed 100-point stack grants 1.5 basic
ability haste, with zero base haste and a maximum of ten stacks and 15 haste.
Point remainders survive progress: 99 plus a 100-point award becomes 199.
Alacrity and Haste occupy the same source row and cannot share one side's loadout.

The [template 3958696](https://wiki.leagueoflegends.com/en-us/?oldid=3958696)
and [article 3980882](https://wiki.leagueoflegends.com/en-us/?oldid=3980882)
establish those numeric rules. Named client fields cross-check base haste,
haste per stack and maximum stacks. The complete versioned client file remains
retained; opaque 100-valued fields remain undecoded. The combat bundle now
contains thirty complete pinned Wiki revisions, preserving all twenty-one
previous pages and adding full cooldown, haste and Udyr classification evidence.
The focused compiler suite passes all 146 tests.

Runtime progress retains Alacrity's explicit-history subset: only actual enemy
champion-body kills credited by the engine add 100 points. Native owner credit
and victim deduplication remain authoritative. Owned pets can earn their owner's
credit; clone or Spirit victims do not become champion takedowns through a
champion-like targeting class. Protected resurrection entry grants no points;
actual counted post-death deaths grant once. Dead-owner progress neither heals
nor revives. Farm, assists and minion/monster rewards are not manufactured.
Per-unit point and stat state survives supported death/form transitions, while
independent worlds, scenarios and variants restart from the declared history.
The stat is installed before the kit's `onStart` hook, and kill progress uses the
existing after-kit callback phase. The retained sources do not establish complete
live ordering relative to every champion's kill effects.

The shared cooldown contract distinguishes basic abilities, ordinary ultimates
and other/internal timers. Full spell definitions, parent aliases and explicit
reviewed exceptions determine the eligible specialized stat. The full
[Haste revision 4070414](https://wiki.leagueoflegends.com/en-us/?oldid=4070414)
combines generic haste additively with eligible basic, ultimate and
ability-specific haste, capped at 500. Native cast scheduling, charge recharge,
held cooldown release and total-cooldown refunds use that qualified value.
Shared timers retain the initiating spell and its classification through aliases,
form changes and branch copies. Charge recharge retains its own initiating spell,
independently of a later cast sharing the same cooldown key. Total refunds use
that timer's actual source; this also corrects differing Gnar Q/QM cooldowns.
Static cast cooldowns and separately governed charge timers retain their source
rules. Champion-owned timers are audited individually; passive and internal
clocks do not receive basic haste merely because they use a cooldown. A stack
gain affects later scheduling without rescaling a cooldown already running.
The full [Cooldown revision 4050188](https://wiki.leagueoflegends.com/en-us/?oldid=4050188)
and [cooldown-reduction rules 4039444](https://wiki.leagueoflegends.com/en-us/?oldid=4039444)
retain total-versus-remaining refunds and target-specific exceptions.

Qualified item haste uses the same contract: unconditional basic and ultimate
bonuses are separate stats, and conditional bonuses remain attached to their
eligible ability. This replaces slot-only cooldown scaling and carries the
contribution through recharge, refunds and reviewed champion-owned clocks.
The reference estimator uses the equipped abilities' qualified item haste;
selected combat runes still remain outside the no-rune allocation reference.
Combat-rune flags continue to reject fixed items and item search pending the
remaining composition and valuation review.

Udyr requires an explicit distinction. Specific
[Bridge Between revision 3983420](https://wiki.leagueoflegends.com/en-us/?oldid=3983420)
defines all four stance abilities, including R, as basic and marks the ordinary
1.5-second global stance lock as affected by haste. His Awakened Spirit tooltip
explicitly excludes generic ability haste and accepts ultimate haste only.
These rules correct the earlier generic-haste scaling of Awaken and fixed
ordinary global lock. The generic
[Champion ability revision 4086204](https://wiki.leagueoflegends.com/en-us/?oldid=4086204)
also lists Wingborne Storm as a pseudo-ultimate for ultimate interactions; the
specific basic cooldown rule is retained without generalizing it to every
ultimate damage or item interaction. The 0.5-second empowered global lock keeps
its fixed interpretation because its haste eligibility is not established by
the retained sources.

This does not complete every champion-specific haste interaction. Shyvana's
ultimate-haste bonus to Fury generation remains unmodeled, including when an
equipped item supplies that stat. Custom kit budget hints retain their existing
approximations; the shared reference timer now reads qualified item haste.

**Release validation completed on 8 November 2026.** The genuine
[full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42468696945)
ran from 09:48:03 to 12:23:57 UTC (2 hours, 35 minutes and 54 seconds).
All 22 jobs succeeded: five plain-stat workers, fifteen build workers, planning
and aggregation. Source commit `e3a2a08615e4d1400fcf329dcdaaf69d1407b800`
produced data commit `5a305f9f7313b5a4fc67507e1bf0f599bf23ebec`.
Both matrices genuinely recomputed all **14,878 unordered pairings**, with
**zero reused pairs** in each.

The complete checkpoint audit verified all **29,756 genuine checkpoints** against
the final files, including exact forward and reverse aggregate and scenario
scores, selected variants, decoded build lists and spending. Both matrices cover
all **173 champions and 29,756 directed cells**. The frozen calculation inputs
match the worker source commit, both shared calculation keys changed, and the
33 reviewed champion kits have updated keys.

Comparison against baseline `6bb16c1b941f06cac8a9a6ac23e92813147acbda`
records the numerical changes rather than assuming the earlier Alacrity result:

- **Plain stats:** 172 pairings changed, all involving Udyr; no other plain-stat
  pairing changed. Aggregate scores and spending changed in all 172, scenario
  results in 171 and selected variants in 105.
- **Build matrix:** 186 pairings have changed result payloads. Aggregate scores
  and scenario results changed in 182, decoded build lists in 179, item sets in
  171 and selected variants in 123. Spending is unchanged. These counts overlap;
  an item-dictionary reindex alone is not counted as a build change.

Build selection remains sensitive to the generated candidates and the existing
conservative policy, which independently chooses maximin/minimax routes. Their
intersection need not be a mutual best response or a global optimum. In a
current-engine fixed-build check of K'Sante versus Sett, the previous K'Sante
build scores +0.3082 and the newly selected build −0.7851 against the identical
selected Sett item list: the new route performs worse in this fixed matchup.
Four selected-build reruns exactly reproduce the stored aggregate and scenario
results, establishing stored-fight consistency while leaving candidate generation
and route selection as model limitations. This observation does not establish
dominance across all candidate routes or improved live-game accuracy.

Default fights select no optional combat runes; these observed changes reflect
the source-backed Udyr, item and cooldown corrections. The workflow's full suite
passed **8,977 tests across 258 files**, with **five existing skipped tests**
(8,982 total). Both TypeScript projects, both normal matrix freshness checks
and the final production web build also pass. The full checkpoint and semantic-diff receipts are retained as
`refresh-validation-final-01.json` and `refresh-validation-final-01-diff.json`
in the external Haste audit.

Full rune pages, keystones, Bloodline, general farm/assist/monster progression,
browser combat-rune controls and rune-aware allocation/search remain unfinished.
No new controlled in-game measurements or completed rune-page fidelity are
claimed. Step 1 of the [ordered roadmap](docs/IMPROVEMENT_ROADMAP.md) stays in progress.

## Legend: Bloodline (full refresh and core release checks, 10 November 2026)

Bloodline (9103) is the eighth partial combat effect in manual plain-stat duels.
Its implementation
began on 8 November, resumed on 10 November and completed its genuine full refresh
and checkpoint audit on 10 November. Full pages, keystones, browser combat-rune
controls, general item/rune composition and rune-aware allocation/search remain
unfinished. Step 1 of the [ordered roadmap](docs/IMPROVEMENT_ROADMAP.md) remains
in progress.

Each selected side must declare starting history with `--legend-points` or
`--enemy-legend-points`, including explicit zero. Values are nonnegative safe
integers; points retain their remainder and cap at 1,500. Bloodline has zero
base life steal and grants **0.45% per completed 100-point stack**, up to fifteen
stacks and **6.75%**. It awards **85 direct bonus health once, only at 1,500
points**. Thus 1,499 points gives 6.3% life steal and no health. Alacrity, Haste
and Bloodline share Precision's Legend row and cannot share one side's loadout.

The complete [template 3971359](https://wiki.leagueoflegends.com/en-us/?oldid=3971359)
and [article 4021767](https://wiki.leagueoflegends.com/en-us/?oldid=4021767)
establish the rule. Named client fields cross-check zero base life steal,
0.45 percentage points per stack, fifteen stacks and 85 health; compilation
converts the percentage to the runtime fraction `0.0045`. Three opaque
100-valued fields remain unnamed; the Wiki wording establishes the stack and
champion reward rules. The compiler's combat bundle now retains **42 complete
Wiki pages**, preserving all thirty earlier source objects and adding twelve.
The complete frozen client bytes and descriptor remain unchanged, with SHA-256
`f0212502bb1180c0920a1be7074af8de2e6d4cefe3fc51f2a0ca9e08116a2c9f`.

An independent refetch of the versioned client URL found a single unrelated
Electrocute VFX resource-map change; Bloodline's complete object is identical.
The refetched bytes, hashes and recursive difference are retained in the
external source audit. The mutable remote URL does not replace the frozen
client source or its hash. Health's historical Bloodline 100-HP trivia is also
retained but does not supply the current rune amount.

Runtime progress adds 100 only for actual hostile champion-body kills credited
by the engine, including native owned-pet credit and body deduplication.
Clone/Spirit victims, protected resurrection entry and unrepresented farm,
assists or monster rewards do not create points. Counted post-death kills grant
once. Declared history may represent earlier real events; level 20 does not
imply maximum stacks. Points and permanent stats persist through supported
death/form transitions, remain local to worlds and copied branches, and restart
from declared history for independent scenarios and variants. The existing
after-kit kill-hook phase is retained; exact live ordering against other kill
effects and the lethal packet's own life steal versus its new stack is unmeasured.

Life steal adds to the existing stat and uses the normal eligible packet/healing
path. Physical, magic and true basic damage can qualify; ordinary spells do not
qualify merely by dealing damage. The complete
[Life steal 4060425](https://wiki.leagueoflegends.com/en-us/?oldid=4060425)
specifically includes Kled W's fourth-hit damage and K'Sante's All Out bonus
from attacks. Those packets receive explicit life-steal eligibility with attack
blocking and scaling. K'Sante's mark and ordinary spell packets remain excluded;
his existing **20% omnivamp is separate**. Life steal retains Grievous Wounds,
healing modifiers, health caps and the existing `noHealing` life-steal exception.
The existing shield/overkill/damage-hook conventions are retained model rules,
and broader source-specific pet-vamp inheritance remains qualified.

The cap award uses direct maximum-health restoration rather than healing.
[Health 4073062](https://wiki.leagueoflegends.com/en-us/?oldid=4073062) says an
increase to maximum health restores the same current health, while
[Healing 4041638](https://wiki.leagueoflegends.com/en-us/?oldid=4041638)
distinguishes this gain from healing. An ordinary living owner therefore gains
85 maximum and current HP once, independent of Grievous Wounds, heal
amplification, `noHealing` and healing totals. Treatment of an otherwise living
owner at a protected healing floor composes these general rules; it is not a
Bloodline-specific game measurement. Reinitialization and later capped kills
cannot restore the award again.

The retained champion rules bound that direct award:

- [Ornn's Living Forge 4089066](https://wiki.leagueoflegends.com/en-us/?oldid=4089066)
  adds 10% plus 4% per upgrade from all sources. The frozen kit assumes five
  upgrades and 30%, so Bloodline grants **110.5 HP**. The 18%/100.3-HP case
  would require a separately declared two-upgrade history.
- [Pyke's Gift of the Drowned Ones 4007005](https://wiki.leagueoflegends.com/en-us/?oldid=4007005)
  converts the 85 to **85/14 bonus AD**, with zero maximum/current-HP gain.
- [Vladimir's Crimson Pact 4073468](https://wiki.leagueoflegends.com/en-us/?oldid=4073468)
  converts external 85 health to **2.83305 AP** at 3.333%. Its own outputs do not
  feed each other, and only the direct 85 restores current HP. Broader external
  multiplier and item loops remain outside this contract.
- [Mounted Skaarl 4058479](https://wiki.leagueoflegends.com/en-us/?oldid=4058479)
  assigns bonus health to Skaarl. [Dismounted Skaarl 4038397](https://wiki.leagueoflegends.com/en-us/?oldid=4038397)
  permits direct restoration while dismounted, up to Kled's unchanged own cap.
  Later remount uses Skaarl's increased maximum and preserves Kled's own health.
- [K'Sante's All Out 4051537](https://wiki.leagueoflegends.com/en-us/?oldid=4051537)
  keeps its original absolute healing/regeneration ceiling of **65% of maximum
  HP on entry**. Direct health can exceed it; later healing retains that ceiling.
  The source does not quantify the brief threshold reset, so no tick is invented.
- Seeded health precedes [Malphite's Granite Shield 3973718](https://wiki.leagueoflegends.com/en-us/?oldid=3973718)
  and [Galio's Shield of Durand 3990299](https://wiki.leagueoflegends.com/en-us/?oldid=3990299)
  setup, adding 8.5 ordinary shield and 11.475 rank-five magic shield. Later
  recharge reads the new maximum, and future Galio casts use new bonus health.
  An earned award does not immediately resize an existing shield or resnapshot
  active damage reduction; the retained sources do not establish that behavior.

Dead, zero-HP, fallen, death-defied or resurrecting owners preserve points and
permanent stats but receive **no current-health restoration**. This conservative
simulator policy prevents revival; exact restoration in those windows remains
unmeasured. Neither `alive` nor positive HP alone establishes the game behavior.
The [mechanics gap audit](docs/runes/MECHANICS_GAPS.md) records these proof limits.

**The genuine full refresh and core release checks completed on 10 November 2026.**
[Workflow 42769645596](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42769645596)
ran from 06:36:30 to 09:17:57 UTC (2 hours, 41 minutes and 27 seconds).
All 22 jobs succeeded: five plain-stat shards, fifteen build shards, planning
and aggregation. Frozen source commit `e7bdb57b070054d484cff1ff9e75696c12b31b8d`
produced data commit `0fcdf2178c17db7aa573b87c995dec3c8e4fdcf7`.
Both matrices genuinely computed all **14,878 unordered pairings**, with
**zero reused pairs** in each. No old calculation was restamped.

The complete audit verified all **29,756 genuine checkpoints** against every
forward and reverse aggregate and scenario score, selected variant, decoded
build list and spending record. Both matrices cover all **173 champions and
29,756 directed cells**. All twenty original artifact archives match their API
sizes and hashes and contain the audited checkpoint archives. The **1,525 frozen
non-Markdown input files** match both the worker source commit and final working
tree. Both shared calculation keys changed; Kled, K'Sante, Ornn and Pyke have
updated kit keys.

The complete comparison against baseline
`b6f393e2c6394a6e3349beee2b08ae86043a2892` measures the actual default changes:

- **Plain stats:** all 14,878 result payloads are unchanged, including aggregate
  scores, all six scenarios, selected variants and stat spending.
- **Build matrix:** 22 pairings (44 directions) have changed payloads, eleven
  involving Kled and eleven involving K'Sante. Aggregate scores changed in all
  22, scenario results in 19, and decoded build lists and item sets in nine
  pairings (eleven directions). Selected variants and spending are unchanged;
  the item dictionary is unchanged. These counts overlap and compare exact
  stored values, including two machine-precision aggregate differences and one
  further aggregate-only change below displayed scenario precision.

Default fights select no optional combat runes. Their observed changes reflect
the shared health and life-steal packet corrections. The existing build search
remains heuristic: changed candidates or selected builds do not establish a
global optimum or improved live-game accuracy.

Bounded current-engine checks also find worse selected routes at the same
opponent build. Against the identical selected K'Sante build, Gwen's previous
build scores **−0.2775263918183582**, while her newly selected build scores
**−0.8288135739703565**. With Bard's build held identical, Bard scores
**+0.2927861043339177** against K'Sante's previous build and
**+0.37550792506599184** against K'Sante's newly selected build, so that new
K'Sante choice also performs worse at this intersection. The existing
conservative policy independently selects maximin/minimax routes; their
intersection need not be a mutual best response or global optimum. These
observations are selected-route regressions, not evidence of improved opponent
builds or live-game accuracy. Native reruns of the four largest changed fights
and the largest Kled change exactly reproduce the current stored aggregates and
scenarios, establishing stored-fight consistency within those limits.

The refresh workflow passed **9,151 tests across 262 files**, with **five existing
skipped tests** (9,156 total), and both TypeScript projects against the refreshed
data. Both normal matrix freshness checks and the final local production web
build pass. The two formerly stale-matrix test files pass all 24 tests against
the refreshed data. Final pull-request CI follows this documentation update.
The full checkpoint and semantic-diff receipts are
retained as `refresh-validation-final-01.json` and
`refresh-validation-final-01-diff.json` in the external Bloodline audit.

Full rune pages, keystones, general farm/assist/monster progression, browser
combat-rune controls, item/rune composition and rune-aware allocation/search
remain unfinished. No controlled in-game measurements or complete rune-page
fidelity are claimed. Step 1 of the [ordered roadmap](docs/IMPROVEMENT_ROADMAP.md)
remains in progress.

## Triumph: ninth partial manual effect (11 November full refresh)

Triumph (9111) joins the manual plain-stat inventory as its ninth partial effect.
Implementation began on **11 November 2026** against main
`4ffaef9a8ea5d21a936d985a6575e776d51d8d46` (merged PR #25), on
`codex/triumph-20261111`. The genuine full matrix refresh, complete checkpoint
audit and core release checks completed on **11 November**. Complete default
result payloads are unchanged against that merged-main baseline. The offline
catalog freshness check passed again on **12 November**; final delivery CI is
tracked in [PR #26](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/pull/26) for its actual delivery head.
The completed Legend releases above remain historical evidence for those batches.

The retained Summoner's Rift rule is **2.5% maximum HP plus 5% missing HP**, with
a **one-second delay**. The full article explicitly snapshots missing HP at
takedown. The complete template and frozen client fields corroborate the
formula; the short client description omits the maximum-HP component. The
compiled `bonusGold: 20` is **economic reference only**: no combat award, wallet,
spending, fixed-budget increase, shopping or search change is implemented.

The combat bundle contains **47 complete Wiki page objects**: all 42 previous
objects remain exactly equal, with these five additions:

| Complete source | Exact revision |
|---|--:|
| Template:Rune data Triumph | 3825924 |
| Triumph | 3980916 |
| Assist | 4016680 |
| Heal and shield power | 4021804 |
| Template:Healing modifiers | 4021803 |

Fourteen independently re-fetched pinned complete Wiki revisions on 11 November
match their retained content hashes, including nine already present pages.
The full frozen client remains 2,177,672 bytes, SHA-256
`f0212502bb1180c0920a1be7074af8de2e6d4cefe3fc51f2a0ca9e08116a2c9f`,
with the same descriptor. Its relevant Triumph and visual-missile objects equal
the earlier independently fetched complete client response. That restricted
object equality neither establishes whole-response equality nor represents a
fresh 11 November client fetch. The known unrelated Electrocute VFX drift was
not incorporated into the frozen client. These receipts establish retained
source correspondence, not measured live behavior.

Native `notifyKill` captures immutable scalar credited-owner health/lifecycle
facts after existing deduplication and owned-pet owner choice, before **all**
composed `onKill` callbacks. Triumph stores
`0.025 × maxHpAtCredit + 0.05 × missingHpAtCredit` as a fixed raw amount. The
source supports missing HP at takedown; choosing this exact native frame and
maximum HP from the same frame is an explicit local policy. It does not prove
global live phase or maximum-HP snapshot timing. The native frame follows the
victim's lethal transition and precedes kit kill-heals, Legend awards and the
killing packet's later life steal; it is not a pre-lethal or pre-packet frame.

Credit is limited to an actual hostile champion body killed under the existing
native dispatch, including owner credit for an owned pet's kill and existing
deduplication. Counted positive-HP fallen victims qualify. Pet/clone victims,
farm, friendlies, assists, despawns and protected victim resurrection entry do
not create an entitlement. There is no Triumph history flag or inferred
pre-duel entitlement. Triumph and Absorb Life share Precision row 1 and cannot
coexist; Triumph with one Legend is legal, with that side's explicit Legend
points still required.

Pending amount and deadline belong to the actual body's primitive memory.
Same-body forms preserve them, world copies have independent state, fresh
replacement bodies start empty, and copied pet hooks cannot redeem the owner's
entitlement. There is no side-only scheduled heal. At the first due upkeep tick,
30 ticks after credit, state is consumed before applying ordinary healing.
Current healing modifiers/denial, Grievous Wounds, maximum HP and absolute or
fractional caps govern delivery under a declared modifier-timing policy. This
does not establish support for every heal/shield-power or Revitalize stacking
interaction. Pending healing neither adds persistent hostile output nor
extends a completed duel; existing hostile output alone can keep it running.

Dead, zero-HP, fallen, death-defied and counted-dead recipients receive no new
entitlement and cancel pending healing. The counted-death guard stays sticky
even if a fixture restores positive HP before upkeep, preventing banking for a
later return. Positive-HP attackable resurrection uses ordinary healing, and
stasis alone remains eligible. These are explicit, unmeasured Triumph recipient
policies. General respawn, replacement-memory transfer and possession remain
outside this lifecycle contract.

Focused tests cover actual Kled's combined-maximum formula with fixed own-health
healing ceiling, and K'Sante's retained maximum HP with All Out's original
absolute **65%-of-entry-maximum** healing ceiling. The latter is not a formula
denominator and does not grow with later maximum HP. A legal Triumph/Bloodline
fixture at **1,499 points** snapshots before Bloodline's one-time +85 award.
Dismounted Kled can receive +85 maximum HP but only +20 current HP at his cap,
increasing missing HP by 65; a post-award snapshot would change both formula
terms. Renata's native kit kill-save also cannot rewrite the prior entitlement.
These tests prove the declared local phase/caps, not live callback order.

Focused native-credit, source/compiler, manual-selection, champion and CLI checks
have passed under Node v22.23.4. Champion fixtures include an ordinary victory
ending before the heal, actual Twitch venom preserving hostile output, and
Karthus packets immediately before, at and after the deadline using existing
engine phases. Actual CLI coverage includes both sides, shards, variant choices
and budget sweeps; the Sion example can redeem during Glory in Death. No
project-wide release result is inferred from these bounded checks.

This timer omits the visual missile and documented unintended friendly missile
pops (including Fizz Trickster and Lissandra's self Frozen Tomb). Sourced Wind
Wall-unblockable behavior and stasis eligibility do not establish full missile
parity. One pending slot is bounded by the current single-hostile-body duel;
general queues and the article's repeat-takedown pending-heal update bug remain
unsupported. Full pages, keystones, general assists/farm, browser combat-rune
controls, item/rune composition and rune-aware allocation/search remain
unfinished. Roadmap step 1 remains in progress.

### Genuine full refresh and complete default comparison

The genuine [11 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/43056538392)
ran frozen compute source `683e726b4ab3c029b3f1530bf8df86332c69bdff` and completed
at 19:04 UTC. All **22 jobs** succeeded: plan, five plain-stat workers, fifteen
build workers and assembly. The actual plan and assembly logs record
**14,878 computed and zero reused per matrix**. Generated outputs are committed
at `f0a25fe1f11026e94a18f553351507d95c0f308b`, directly after that source commit.
Both shared input keys and simulation fingerprints changed; no champion-kit
input key changed.

All **20 original worker artifacts** are retained with their GitHub API run,
source and artifact identities, original ZIP byte sizes and SHA-256 digests,
and matching TGZ member bytes. The read-only validator checked all **29,756
genuine checkpoints**: exactly 14,878 distinct unordered pairs per matrix,
covering all **173 champions and 29,756 directed cells per matrix**. Every final
forward/reverse aggregate score, all six scenarios, selected variants, decoded
build lists and spending match their actual checkpoints. Frozen calculation
and raw-source inputs match the compute commit; the six release documents were
updated after the audit. A fingerprint update alone was not used as evidence
of computation.

The complete numerical comparison against
`4ffaef9a8ea5d21a936d985a6575e776d51d8d46` found **zero changed pairs and zero
changed directions in either matrix**. Aggregate scores, every scenario,
selected variants, decoded builds and item sets, and rounded stat spending are
unchanged. Apart from the separately recorded input/provenance changes, the
comparison reports no matrix metadata changes. The earlier Bloodline
selected-build regressions remain documented above and are not fixed by this
change; unchanged defaults establish neither a globally optimal search nor
measured live-game accuracy.

### Integrated checks and retained receipts

The successful assembly job ran both TypeScript projects and the complete test
suite: **9,280 passed, five existing skips, 9,285 total across 266 files**.
The post-refresh local closeout used pinned Node **v22.23.4** and passed both
ordinary matrix freshness checks, all **24 tests** in the two formerly stale
generated-data test files, and the production web build (**265 modules**).
The three pre-refresh stale-data failures cleared after the genuine outputs
landed; assertions and numerical tolerances were retained. The existing large
web-chunk warning remains. On **12 November**, the offline rune catalog
freshness check passed again: 62 runes in five paths and all seven shards match
the committed catalog outputs. Final pull-request validation is tracked on the
actual delivery head in [PR #26](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/pull/26); the completed refresh
and core checks above apply to the source/generated commits identified here.

External evidence is retained under
`/workspace/counter-browser/triumph-20261111-audit/`:

- `refresh-run-final-01.json`, `refresh-run-monitor-final-01.json`,
  `refresh-plan-proof-01.json` and `refresh-aggregate-job-api.log`: actual run,
  source, plan, assembly and full-suite evidence.
- `closeout-after-refresh-01-artifact-preservation.json` and
  `refresh-artifacts/`: original twenty ZIP/API identities, verified digests
  and matching TGZ bytes.
- `refresh-validation-closeout-after-refresh-01.json` and
  `refresh-validation-closeout-after-refresh-01-diff.json`: complete real
  checkpoint correspondence and default-payload comparison. The unchanged
  `validate-refresh.py` SHA-256 is
  `c31661b85008376109afb52f80b2d5679222aca46c7729e2f916fe2f6455f740`.
- `FINAL-REFRESH-INDEPENDENT-REVIEW-20261112.json`: independent artifact,
  source-seal and complete default-payload comparison, with no blocking findings.
- `source-freeze-01.json`, `compute-source-commit-01.json` and
  `closeout-after-refresh-01.json`: exact worker/source seal, guarded generated
  commit fast-forward and all completed local closeout stages.
- `closeout-after-refresh-01-sim-freshness.json`,
  `closeout-after-refresh-01-builds-freshness.json`,
  `closeout-after-refresh-01-formerly-stale-results.json` and
  `closeout-after-refresh-01-web-build.json`: successful post-refresh checks.
- `catalog-freshness-release-20261112-01.json`: the 12 November offline catalog
  check. Each command has its own retained log and exact invocation.
- `ARCHITECTURE.md`, `sources/SOURCE-CONTRACT.md`,
  `sources/COMPILER-FINAL-RECEIPT.json`, `NATIVE-KILL-CREDIT-RECEIPT.json`,
  `champion-tests/CHAMPION-TESTS-FINAL-RECEIPT.json` and
  `cli-integration-receipt.txt`: the bounded source, native, runtime, actual
  champion and manual CLI contracts described above.

These local audit paths retain reproducible evidence locations. The checks do
not measure exact live global phase, every recipient protected window or full
visual-missile behavior. Full rune combat remains roadmap step 1, in progress.

## Presence of Mind: tenth partial manual effect (13 November local validation)

Presence of Mind (8009) joins the explicit manual plain-stat inventory as its
tenth partial effect. Source preparation and design began on 11–12 November;
runtime implementation began on **13 November 2026**, from merged main
`a775b5ffdd694502a68c6457dd4d59865dd98225` after Triumph PR #26. Its normal local
provenance refresh completed on 13 November, reusing all 14,878 pairings per
matrix with zero new computation. Independent complete comparison found
unchanged default result payloads. Local validation completed with **9,510
passed tests and five existing skips**; pull-request checks run separately
against the actual delivery head. The completed Legend and
Triumph sections above retain their own historical evidence; their counts do
not establish validation for this new effect.

### Retained source contract and conflicts

The current combat bundle contains **63 complete Wiki page objects**: all 47
previous objects are preserved exactly and sixteen direct dependencies are
added. They include the complete Presence template/article, Mana and Energy,
Ability resource, Mana regeneration, Range type and its rendering template,
Rune, Cast time, Death and protected-state definitions, plus Ryze's passive and
Akali's shroud. Twenty-five directly used pinned complete pages were
independently re-fetched on 13 November with matching metadata and content.
The frozen complete client bytes and descriptor remain unchanged, SHA-256
`f0212502bb1180c0920a1be7074af8de2e6d4cefe3fc51f2a0ca9e08116a2c9f`.
The compiler retains exact identities, full-content hashes and normal-mode
fields; ARAM/KINGPORO's 10% takedown override does not replace the normal 15%.

| Direct source | Revision | Rule used or conflict retained |
|---|---:|---|
| Template:Rune data Presence of Mind | 3985219 | Flat damage restoration, eight-second cooldown, Mana-only ranged reduction and delayed 15% maximum-resource restoration. |
| Presence of Mind | 4062635 | Current effect versus retired regeneration/stacking effects, and a bug-labelled full-Mana consumption note. |
| Template:Range difference | 4060743 | The second arm is ranged; the 0.8 factor applies to Mana, not the separate six Energy. |
| Template:Data Ryze/Arcane Mastery | 4059875 | Current AP-derived maximum Mana must be derived rather than read from the unconverted base pool. |
| Template:Data Akali/Twilight Shroud | 4007406 | Shroud adds 100 maximum Energy; the older Presence article's 280/42 example is stale. |

The complete 31-entry `ByCharLevelFormulaCalculationPart` starts at level zero.
Its detailed table and complete Wiki piecewise formula agree through the
model's level 20: level 18 gives 44 mana, level 19 gives 52 and level 20 gives
**56**. The current ranged form receives **44.8** at level 20; Energy receives
**6** regardless of range type. Named `MinFlatRestore=6`, `MaxFlatRestore=50`
and abbreviated 6–50 tooltip text conflict with that detailed curve. They
remain retained evidence; the implementation neither interpolates 6–50 nor
caps the supported level-20 amount at 50. No live script expression was
measured. This manual interface does not introduce a general lower-level rune
system or the retired resource-regeneration/maximum-pool stacking effects.

### Resource events and declared local timing

One existing damage observer handles the actual owner or a native ordinary
owned-pet actor damaging the actual opposing champion body. Released pet
missiles retain their actor identity after pet removal; no live-pet lookup or
whole-hit bridge invents another proc. The chosen damage policy requires
individually finite, nonnegative HP loss and shield absorption whose sum is
positive. Shield-only damage qualifies; zero-effective late parries do not.
The current owner's form determines Mana's ranged factor at the callback, not
numeric reach, projectile presence or the pet's range type.

The damage clock lasts **eight seconds / 240 ticks**, without ability-haste
scaling, and is consumed before ordinary resource restoration even when the
pool is full. The full-Mana rule interprets the article's bug-labelled
consumption note; full-Energy consumption and exact callback sampling are
explicit unmeasured policies. A form change retains the same body's clock.
A normal damaging cast spends its captured cost before the damage callback;
restoration is not approximated in `onCast`.

Native actual hostile champion-body kill credit creates one body-local
**one-second / 30-tick** entitlement, with existing owner credit and
deduplication. No pre-fight entitlement, assist, farm or general multiplayer
queue is inferred. The immutable credit frame establishes the actual body
kill and tick, but supplies no resource or maximum-resource snapshot. This
rune saves the current resource kind and deadline, then computes **15% of the
current derived maximum at delivery**. A changed kind consumes the pending
entitlement without transferring it into another resource. Delivery-time cap
sampling is a local policy, not a sourced snapshot instant. Ryze's AP-to-Mana
conversion and Akali's temporary maximum Energy therefore use their current
derived caps; the stale Akali article example is not hardcoded.

Restoration uses the engine's capped resource effect, separate from healing,
regeneration, Grievous Wounds, heal amplification and `noHealing`. The delayed
resource policy permits living, fallen, counted-dead or ordinary dead owners
when the world is already active; it does not heal or revive them. Both upkeep
paths consume primitive Unit memory before applying the effect. Cloned worlds
and same-body forms retain independent/correct state without closure-owned
pending data. The timer never prolongs an otherwise ended duel, and no extra
post-duel second is fabricated to demonstrate a benefit. This resource policy
is distinct from Triumph's bounded HP-healing eligibility.

### Focused local checks and verified commands

The retained focused checks passed on 13 November: 317 source/compiler tests,
80 Presence runtime tests, twelve new actual-champion cases alongside fifteen
existing resource-formula cases, and 108 CLI/selection/catalog tests. The last
group comprises 25 Presence CLI cases, 51 selection cases and 32 catalog cases;
the actual exhaustive selection check accepts **128 of 1,024 subsets** for the
ten effects. A later filtered run passed all three strengthened native-benefit
and sweep cases; its 22 deliberately unselected cases are not full-suite skips.
These counts overlap and must not be added into a project-wide total. Both
TypeScript projects passed their retained integrated check. Both ordinary
matrix freshness checks, offline catalog freshness and the production browser
build also passed. The complete local suite result is recorded below;
pull-request CI runs separately against the delivery head.

The native champion cases include Ryze paying W before restoration makes Q
affordable, and Kennen's first attack supplying the six Energy needed for Q
before any third-mark refund. Native Akali shroud expiry distinguishes a
300-Energy cap and 45 restored from a 200-Energy cap and 30 restored at the
chosen delivery phase. Jayce transformations retain one cooldown and select the
current form's Mana amount. These checks validate the stated model policies,
not the unmeasured server phases.

The actual CLI cases include both selected sides:

```sh
npm run duel -- Cassiopeia Sion --dataset 16.21 --gold 0 --combat-runes 8009 --log brawl
npm run duel -- Sion Cassiopeia --dataset 16.21 --gold 0 --enemy-combat-runes 8009 --log brawl
npm run duel -- Cassiopeia Akali --dataset 16.21 --gold 0 --combat-runes 8009 --enemy-combat-runes 8009 --shards 5005,5001,5011 --enemy-shards 5008,5008,5001 --log brawl
npm run duel -- Cassiopeia Sion --dataset 16.21 --gold 0 --sweep --combat-runes 8009,9105 --legend-points 99 --enemy-combat-runes 8009,9104 --enemy-legend-points 199
```

At zero gold, Cassiopeia's own aggregate against Sion improves from about
**−0.800403 to −0.787862** on either selected side, with **26 versus 24 brawl
casts**. The complete native scenarios and timelines are compared with the
command output. In the 5,000-gold sweep, the same declared Legend selections
score about **−0.658737 without Presence versus −0.619947 with Presence**
(displayed −0.66 versus −0.62). This does not claim rune-aware stat allocation
or a globally optimal loadout.

Focused evidence under the current external audit includes
`compiler-tests-20261113-01.json`, `compiler-results-20261113-01.json`,
`runtime-tests/PRESENCE-UNIT-FINAL-RECEIPT-20261113.json`,
`champion-tests/CHAMPION-TESTS-FINAL-RECEIPT.json`,
`cli-selection-catalog-20261113-01.json`,
`cli-tests/native-benefit-summary-01.json`,
`cli-strengthened-cases-20261113-02.json` and
`cli-tests/strengthened-results-02.json`. `typecheck-02.json` records the later
integrated check of both TypeScript projects. These bounded results remain distinct
from the complete default comparison and full local suite recorded below;
pull-request CI runs separately against the actual delivery head.

### Completed local provenance, comparison and integrated checks

The normal local refresh completed on **13 November**. Each actual driver
reported **14,878 unchanged/reused pairings and zero to compute**. The plain
refresh regenerated its outputs from compatible stored results; the build
refresh did the same for its matrix. No new pair calculations or checkpoint
files are claimed. This is the repository's normal dependency-checked reuse
path, not a manual fingerprint rewrite. The rune-local addition left pair
inputs reusable while the catalog change altered global provenance.

The independent complete comparison against
`a775b5ffdd694502a68c6457dd4d59865dd98225` covers all **173 champions**,
**14,878 unordered pairs and 29,756 directed cells per matrix**. It found
**zero changed payload pairs or directions**: every aggregate score and all
six scenarios, selected variants, raw and decoded build lists/item sets and
rounded stat-spending vector remain equal. The 75-item dictionary is also
unchanged. Both entire stored input maps and every pairing's shared/two-kit
key tuple remain equal; only simulation provenance changed in the three
generated matrix files. The result is independently cross-checked, rather
than inferred solely from reused counts. **Zero new checkpoints** were
generated; the older Triumph checkpoint proof remains historical evidence
for that release.

Both ordinary matrix freshness checks passed against the current output
files, as did the offline catalog freshness check and both TypeScript
projects. The production browser build passed under pinned Node v22.23.4.
The retained command/log receipts are `normal-refresh-sim-01.json`,
`normal-refresh-builds-01.json`, `sim-freshness-01.json`,
`builds-freshness-01.json`, `catalog-freshness-01.json`, `typecheck-02.json`
and `web-build-01.json`. `REUSE-VALIDATION-20261113.json` and its full diff
retain the complete payload/key comparison;
`REUSE-INDEPENDENT-CROSS-CHECK-20261113.json` records its independent
verification. `PRODUCTION-REVIEW-FINAL-20261113.json` seals all nine reviewed
production files and the bounded source/runtime review, with no blocking
findings.

The complete local suite passed on **13 November**: **9,510 passed, zero
failed and five existing skips — 9,515 total across 269 test files**. All
configured files ran with `--maxWorkers=2`, without filtering or changed
assertions/tolerances. The five skipped test names exactly match the earlier
Triumph preflight; they are the retained disputed golden cases, not newly
skipped Presence failures. `full-suite-02.json`,
`full-suite-results-02.json` and `full-suite-summary-02.json` retain the exact
command, complete results and checked arithmetic/file count. The production
browser build transformed **265 modules**.

Pull-request checks run separately against the actual delivery head. These
local receipts establish no claim about an unobserved remote CI run; the
delivery pull request and its external release receipt retain that evidence.

### Event limits and delivery validation boundary

The existing damage observer visits only alive, positive-HP recipients, which
can include fallen/death-defied or protected bodies. Ordinary dead/zero-HP
owners therefore lack the damage arm. Execute-only engine effects can create
native takedown credit but emit no post-damage observation for the damage arm.
Actual reported clone actors and clone/pet victims are outside this subset.
Some kit effects with a causal clone origin report the owner instead, such as
Shaco's clone explosion; those owner-emitted packets can qualify, and there is
no universal causal-origin marker. General zero-damage, reflected/indirect
attribution and complete visual-missile parity remain unresolved. These are
explicit model limits, not claims about faithful live-game exclusions.

Presence, Absorb Life and Triumph share Precision's first lesser row. A side
may choose only one of them; one Legend can accompany Presence with that
side's explicit starting points. Presence itself has no history flag. Exact
Mana or Energy resource types are required; unsupported types are rejected
rather than silently ignored or automatically substituted to Triumph.
Explicit stat shards remain legal; fixed items and build search remain
blocked pending composition review. Allocation remains its no-rune reference.
Full pages, browser combat-rune controls, substitutions, item/rune composition
and rune-aware allocation/search remain unfinished. Roadmap step 1 stays in
progress.

The actual dependency plan and normal local provenance refresh record all
14,878 pairings reused per matrix, with zero new computation, and independent
complete comparison finds unchanged default result payloads. The complete
local suite and integrated checks passed as recorded above. No new checkpoints
or full recomputation are claimed. Pull-request checks apply to the actual
delivery commit; local receipts do not substitute for that remote evidence.
Earlier documented optimizer regressions remain unfixed, and no
controlled live-game accuracy or globally optimal build search is claimed.

The working external audit is
`/workspace/counter-browser/presence-of-mind-20261112-audit/`. The retained
local receipts above record the actual commands and counts; the delivery
pull request and external final receipt record source/data commits and
checks on the actual delivery head. The source/design preparation under the earlier Triumph audit is
retained as preparation, not as completed Presence release evidence.

## Press the Attack: eleventh partial manual effect (17 November implementation)

Implementation began on **17 November 2026** from merged main
`2a71197b02f96422abb1fccbdb7b3aa695cabfbb`, after the user merged Presence of Mind
PR #27. Rune 8005 adds the first Precision keystone to the partial manual
plain-stat interface. The 17 November refresh computed both default matrices from this source and passed the complete configured test suite.

### Source and implementation contract

The combat source bundle retains **71 complete Wiki objects**, preserving all
63 prior objects and adding eight full pages. The closed preparation read
thirteen complete pinned pages; the five already present remain retained in
full. The frozen complete client remains 2,177,672 bytes, SHA-256
`f0212502bb1180c0920a1be7074af8de2e6d4cefe3fc51f2a0ca9e08116a2c9f`.
The Precision style, complete PTA main record and six VFX records equal that
frozen file. Both 14 November whole-client refetch attempts failed HTTP 522;
no successful fresh whole-client equality is claimed. The first attempt lacks
a separately retained response body/headers, and VFX identities do not prove
executable spell behavior. There are no live-game measurements.

| Direct source | Revision | Rule or qualification retained |
|---|---:|---|
| [Template:Rune data Press the Attack](https://wiki.leagueoflegends.com/en-us/?oldid=4015574) | 4015574 | Three stacks, four-second refresh, six-second post-consumption cooldown, 8% amplification and the explicit level-1–20 formula. |
| [Press the Attack](https://wiki.leagueoflegends.com/en-us/?oldid=4082445) | 4082445 | Multiple on-hit applications, AoE/secondary exceptions, proc and same-frame order, later buffed procs, current true-damage history. |
| [Attack effects](https://wiki.leagueoflegends.com/en-us/?oldid=4084301) | 4084301 | On-hit families and the distinction between attack, hit and damage effects. |
| [Basic attack](https://wiki.leagueoflegends.com/en-us/?oldid=4091314) | 4091314 | Basic-attack application and damage defenses. |
| [Stack](https://wiki.leagueoflegends.com/en-us/?oldid=4093072) | 4093072 | Stack-duration and refresh context. |
| [Adaptive force](https://wiki.leagueoflegends.com/en-us/?oldid=4063874) | 4063874 | Adaptive force and adaptive damage are separate decisions; force stat-origin rules are not automatically transferred. |
| [Template:Tip data/Adaptive damage](https://wiki.leagueoflegends.com/en-us/?oldid=4015091) | 4015091 | Bonus AD versus AP and champion adaptive tie type. |
| [Combat status](https://wiki.leagueoflegends.com/en-us/?oldid=4058480) | 4058480 | Damage/CC, zero events, spell-shield exclusion, pet/clone distinctions and old/modern ambiguities. |
| [Damage modifier](https://wiki.leagueoflegends.com/en-us/?oldid=4050138) | 4050138 | Outdated-marked context; V26.09 separate-instance note does not establish aggregate-model parity. |
| [Damage](https://wiki.leagueoflegends.com/en-us/?oldid=4084890) | 4084890 | Damage classification context, retaining its outdated/confusing warning. |
| [Champion summoned units](https://wiki.leagueoflegends.com/en-us/?oldid=4023248) | 4023248 | Case-specific pet/clone inheritance, without universal rune eligibility. |
| [Rune](https://wiki.leagueoflegends.com/en-us/?oldid=4091810) | 4091810 | Primary/secondary structure and source context. |
| [Unit](https://wiki.leagueoflegends.com/en-us/?oldid=4085583) | 4085583 | Actual unit classification context. |

The explicit Wiki formula `40 + 120/17 × (level − 1)` gives **`2960/17`
(174.11764705882354) at model level 20**, rather than silently capping at the
client's named MaxDamage endpoint of 160. The client has no detailed level
calculation or hidden Lua cap proof. Current derived bonus AD versus AP chooses
physical/magic at proc delivery, using the source champion's carried
`Physical`/`Magic` tie type. This local dynamic sampling rule is independent of
adaptive-force shard origin exclusions and works without an adaptive shard.

An optional immutable source-side native snapshot records each accepted
on-hit application, distinct from its declaration or split damage packets.
It captures tick/sequence, source and target classification, ability metadata,
block state and scale before legacy callbacks; delivery follows the existing
on-hit/victim callback phase. Explicit per-ability eligibility preserves sourced
AoE exclusions and exceptions. Explicit Renekton two/three-strike metadata
creates separate rune application events; other attached on-hit effects retain
the pre-existing once-per-attack approximation. Per-application event ordering
within the shared tick is not full per-strike item or live-phase parity.

Custom native adapters cover Master Yi's second Double Strike application,
Senna Q's primary-target on-hits with its sourced spell-shield exception, and
Bel'Veth E's individual slash contacts. Bel'Veth's extra dodge/stasis/parry
qualification is a conservative local policy; existing Feast guard gaps are
not fixed by the event adapter. Twitch R captures its declared target at bolt
launch and excludes collateral contacts, including an earlier pet interception;
its retained R template is revision 4063223. The named native on-hit ability
families carry explicit opt-in/exclusion metadata. Nocturne passive secondary
on-hits, Yunara spread and Kayle secondary splash remain omitted native kit
mechanics. The [rune audit](docs/runes/README.md#press-the-attack-first-keystone-and-declared-event-policies)
lists the concrete reviewed families and custom-path boundaries.

Three qualified living champion-body applications consume stacks and start the
six-second cooldown before the independent adaptive proc. The proc ignores
on-hit scale and does not invoke ability-hit hooks. Newly gained amplification
excludes the entire activation simulation tick; later procs while already
buffed keep the old activation tick and can be amplified. Four-second expiry
and six-second readiness use inclusive tick deadlines. These callback,
equality-boundary and 30 Hz frame mappings are declared local policies.

One five-second clock since qualified accepted damage, CC or connected eligible
on-hit activity controls expiry. Accepted native zero damage and ordinary
pet-to-champion activity qualify; events classified as actual clone actors do
not. Expiry precedes a late clock
refresh, so a new event cannot revive a previously expired buff. This chosen
single clock does not stack two five-second fields into ten seconds. Native
invulnerability/stasis/parry guards, pet-victim paths and source-specific modern
combat exceptions remain outside the bounded activity surface. Owner-emitted
packets without causal clone markers cannot establish universal clone behavior.

The target-qualified pure amplifier affects actual living champion-body source
damage against the opposing champion body, including true damage except exact
`Smite` labels. It does not inherit the health-runes' `Ignite` exclusion. Pet or
clone stacking/amplifier inheritance, clone-victim resets, universal summoner
classification, post-death stacking, lethal/reflection priority and complete
protected-state behavior remain qualified. Dead bodies immediately stop
stacking and amplification; the first dead-body upkeep clears stored stacks
and amplification. No timer prolongs an ended duel. Primitive state survives
same-body forms and copies independently with a branched world.

The shared outgoing-rune resolver sums PTA and compatible health-rune increases
before one pure target-qualified adapter, avoiding multiplicative rune cross
terms. It shares the existing additive outgoing bucket. Separate V26.09
amplifier damage instances and pre-modifier interactions are not represented;
item raw-hook composition remains unreviewed. Full pages, remaining keystones,
browser effect controls, substitutions, item/rune composition and rune-aware
allocation/search remain unfinished. Allocation retains its no-rune reference.
Roadmap step 1 remains in progress, and the earlier documented optimizer
regressions remain unresolved.

### Refresh verification

The 17 November run computed 14,878 plain-stat and 14,878 six-item pairings from
source `1523ecd` with zero reuse. Five plain-stat shards and fifteen build
shards finished. All 22 jobs passed. Both TypeScript projects passed, and
the refresh ran 9,755 passing tests with five existing skips across 274 files.
[Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44141258128)

The independent audit checked the downloaded artifacts against their SHA-256
digests and verified all 29,756 new checkpoints against both directions of the
final matrices. Compared with the previous release at `2a71197`, all 173
champions have identical default scores, scenario outcomes, variants, encoded
and decoded builds, item sets, item dictionary, stat allocations and rankings.
The generated files update input fingerprints, provenance, build timing and
the Renekton and Twitch kit reports. Both matrix freshness checks passed.

PR #28 merged while the refresh was computing. The earlier PR and main Pages
checks each had three failures on the old matrices' freshness and reuse.
The refresh suite tested the generated output and passed all three checks.
[Pre-refresh PR run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44141322965)
[Pre-refresh main run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44143955443)

The working external audit is
`/workspace/counter-browser/press-the-attack-20261117-audit/`. The [rune audit](docs/runes/README.md#press-the-attack-first-keystone-and-declared-event-policies)
and [mechanics gap audit](docs/runes/MECHANICS_GAPS.md#press-the-attack-event-boundaries-and-local-policies)
record the chosen policies and unsupported mechanics. Source/code tests cannot
establish controlled live-game accuracy or globally optimal build search.

## Fleet Footwork (17–18 November 2026)

Rune 8021 is the twelfth partial manual effect for dataset 16.21. The source
compiler retains all 71 prior Wiki pages and adds nine. The Fleet review covers
19 complete pages, nine named normal-mode client values, three calculation
records and eight complete client objects. The melee base formula evaluates to
`124257/680` HP at the model’s level 20. The sources give 160 at level 18.
Client healing missile metadata leaves the exact HP delivery time unresolved.
[Fleet template](https://wiki.leagueoflegends.com/en-us/?oldid=4051351) · [Fleet article](https://wiki.leagueoflegends.com/en-us/?oldid=4052588)

The selection tests examine all 4,096 subsets of the twelve supported effects.
384 fit a legal page layout. Runtime and CLI checks exercise independent
starting charges, round trips, overlapping missiles, blocked hits, healing
modifiers, melee/ranged forms and the one-second speed buff. Real duels cover
separate loadouts, shards, Legend points, champion variants and budget sweeps.
Champion-specific tests cover Zeri’s Burst Fire spending, Azir’s soldier
commands, Aphelios’s weapon attacks and the extra strikes from Akshan, Lucian
and Master Yi. [Rune audit](docs/runes/README.md#fleet-footwork)

### Matchup refresh and recovery

The new movement and attack observations changed the shared simulator inputs.
The initial item-build refresh stopped on Annie versus Nunu because contact
with a pet could end Nunu’s snowball channel before the movement observer read
its timing. The fix captures the timing before contact and records the end of
the movement segment when the channel is interrupted. The corrected worker
reproduced the previous Annie–Nunu result. [Initial refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44332825336)

All 19 successful original archives and seven recovery archives passed digest
verification. The recovery computed the missing build shard and all Nunu
matchups under the repaired inputs. The generator reused original results
only where the shared key and both kit keys matched.
[Recovery run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44347234045)

| Matrix | Matching original checkpoints | Corrected checkpoints | Total pairings |
|---|---:|---:|---:|
| Plain stats | 14,706 | 172 | 14,878 |
| Item builds | 13,732 | 1,146 | 14,878 |

Both directions of all 29,756 pair results match the verified checkpoint
data. The comparison with the previous published matrices found zero changes
to default scores, scenario scores, selected variants, encoded and decoded
builds, or spending. The item dictionary and ledger rankings also match.
Both TypeScript projects, both matrix freshness checks, the rune catalog
check and the production web build passed. The full local suite passed
9,991 tests across 279 files with five existing skips.

## Lethal Tempo (18 November 2026)

Rune 8008 is the thirteenth partial combat effect for manual plain-stat duels.
The compiler adds two complete Wiki revisions and retains the 80 earlier
page objects and the full 2,177,672-byte versioned client file. The level-20
base bolt evaluates to `552/17` melee and `46023/2125` ranged. The frozen
perk calculation records confirm the ranged speed and damage multipliers.
Four complete client bolt objects agree on their nested 2,500-unit/s
nontracking movement. The client also retains older displayed ranged values
and different outer spell timing fields. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4065934) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4060427) · [Mechanics gaps](docs/runes/MECHANICS_GAPS.md#lethal-tempo)

The simulator uses separate events for a completed windup and a qualified
contact from an attack replacement or extra strike. The selection tests
cover 8,192 subsets of the thirteen manual effects. Of those, 512 fit
a legal page. Combat tests cover exact expiry ticks, immediate form changes,
distinct bolts in flight, clone targets, ordinary defense and spell-shield
behavior. They exercise Zeri’s first accepted primary round, Azir’s
self-only soldier commands and Urgot’s 50% proc damage. A zero-gold
Lucian–Sion CLI duel verifies both fighters can equip the keystone and deliver
it. [Manual duel rules and command](docs/runes/README.md#lethal-tempo)

The 19 November refresh computed all 14,878 pairings in each default matrix
with zero reuse. All 22 jobs passed. The audit verified the digests of all
21 workflow archives and matched all 29,756 checkpoints against both
matchup directions. Every default score, scenario, selected variant, encoded
and decoded build, and stat allocation matches the previous published
results. The item dictionary and ledger rankings also match.
[Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44416317879)

The refresh passed both TypeScript projects and 10,019 tests across 280
files, with five existing skips. Both native matrix freshness checks, the
rune catalog check and the production web build also passed locally on the
generated commit.

## Conqueror (19 November 2026)

Rune 8010 is the fourteenth partial combat effect for manual plain-stat duels.
The compiler retains all 82 earlier pages and adds eight complete revisions.
The original versioned client file is retained byte for byte. Its numeric
fields confirm twelve stacks, a five-second lifetime, a four-second
same-cast cooldown, the adaptive force endpoints and the 8% melee and 5%
ranged healing coefficients. The sourced growth formula gives `362/85`
adaptive force per stack at level 20. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4060685) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4091967)

Native cast identities travel through windups, flight stages, channels,
fields, scheduled effects and damage over time. Accepted on-hit observations
handle ordinary basic applications. A separate resolved damage observation
records source, target, classification and post-mitigation damage. The
selection checks cover all 16,384 subsets of fourteen effects, of which 640
fit a legal page. Source and runtime cases cover repeated casts of the same
spell, exact lockout and expiry ticks, form changes, absorption, healing
modifiers, reviewed champion contacts and summoned attacks.
[Manual duel rules](docs/runes/README.md#conqueror)

The 19 November refresh recalculated all 14,878 pairings per matrix with
zero reuse. The audit matched all 29,756 checkpoints to both directions in
the delivered matrices. Aggregate scores, all six scenarios, chosen kit
variants, decoded item builds and stat spending reproduced the previous
results. The item dictionary and interaction-ledger rankings also match.
Both native matrix freshness checks, the offline catalog check, 24 tests
covering the matrices and browser caches, and the production web build
passed locally on the generated commit.
[Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44447951398)

## Grasp of the Undying (19 November 2026)

Rune 8437 adds the first manual Resolve keystone and the fifteenth partial
manual combat effect. The compiler verifies 95 complete Wiki revisions, the
original versioned client file, and the normal-mode damage, healing, health
and timing values. The selection tests cover all 32,768 subsets and accept
714 legal selections, including 74 with Grasp. [Rune rules and sources](docs/runes/README.md#grasp-of-the-undying)

Native tests cover charge renewal, exact deadline ticks, accepted zero and
shielded damage, attack defenses, classified pets and clones, independent
world copies, form changes, and champion-specific health conversions. The
separate proc retains full damage when a native application reduces on-hit
damage, including Purge and Azir's primary soldier. Parrrley uses the ranged
coefficients. The heal uses a local 12-tick schedule informed by the client
missile. [Timing and interaction limits](docs/runes/MECHANICS_GAPS.md#grasp-of-the-undying)

The 19 November refresh recalculated all 14,878 pairings per default matrix
with zero reuse. The audit matched all 29,756 checkpoints to both directions
in the generated matrices. Aggregate scores, all six scenarios, selected kit
variants, decoded item builds and stat spending reproduced the previous
results. The item dictionary and interaction-ledger rankings also match.
The two native matrix freshness checks, the offline catalog check, all 24
matrix and browser-cache tests, and the production web build passed on the
generated commit. [Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44526299017)

## Bone Plating (19 November 2026)

Rune 8473 adds the sixteenth partial manual combat effect. The compiler
verifies 99 complete Wiki revisions and the original versioned client file.
The explicit level-20 formula gives `1080/17` reduction per plate. The
selection validator checks all 65,536 subsets and accepts 1,071, including
357 with Bone Plating. It shares a Resolve row with Second Wind. [Rune rules and sources](docs/runes/README.md#bone-plating)

Native damage resolution arms Bone Plating after the first positive health
loss. A later packet from the same cast can consume one of three plates.
Tests cover Kled's fourth hit, Braum's first frontal block, shields, revival,
exact timing boundaries, and a cast that continues through a missile,
delayed damage and a periodic status. The model specifies shield ordering
and when the cooldown begins. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#bone-plating)

The hook composition change also required updating the fixed-item adaptive
shard implementation digest. The review compared all 114 covered files
and traced the two added cases to numeric damage modifier composition.

A 346-duel smoke check equipped Bone Plating on both sides and covered all
173 champion kits. Every kit activated the rune, and each recorded spend
followed its 1.5-second window and three-plate limit.

The 19 November refresh recalculated all 14,878 pairings in each default
matrix with zero reuse. All 29,756 checkpoints match the assembled results
in both directions. Aggregate scores, all six scenarios, selected variants,
decoded item builds, and stat spending reproduce the previous results.
The item dictionary and interaction-ledger rankings also match.
Local assembly from the checkpoints reproduced all four generated files
byte for byte. Both matrix freshness checks, the offline rune catalog
check, 54 targeted tests, and the production web build passed.
[Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44559485221)

## Shield Bash (19 November 2026)

Rune 8401 adds the seventeenth partial manual combat effect. The source
compiler verifies 107 complete Wiki revisions and the retained client file.
At level 20 the packet uses `560/17` base adaptive damage plus 2.5% of
bonus health and 15% of the eligible shield peak. The selection test checks
all 131,072 subsets and accepts 2,142, including 1,071 with Shield Bash and
357 with both Shield Bash and Bone Plating. [Rune rules and sources](docs/runes/README.md#shield-bash)

The 19 November refresh recalculated all 14,878 pairings in each default
matrix with zero reuse. Every one of the 29,756 checkpoints matches the
assembled outputs in both directions. Both matrices reproduce the previous
scores, six scenario results and selected kit variants. Item builds and
plain-stat spending also match. Independent local assembly reproduced the
four generated files byte for byte. Both matrix freshness checks, the
offline rune catalog check, 59 targeted tests and the production web build
passed. [Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44597602882)

The roster check ran 346 duels across all 173 kits with Shield Bash and
Bone Plating equipped. Its most likely timelines recorded 271 Shield Bash
procs across 48 kits. A separate check reproduced all 346 rune-free
outcomes and combat timelines. A 16-pair plain-stat replay produced the same
raw results in each of four runs, with each batch taking about 13 seconds.

Shield observation keeps distinct peak and expiry histories. The native
cases cover full absorption of a shield, natural expiry, a shield-breaking
attack, multiple on-hit applications, and branch copies. Champion fixtures
cover Camille's passive, Hwei's growing pool shield, Mordekaiser's shield
conversion, and Nunu's early release. A separate case checks Shield Bash
against Bone Plating within the same native attack. Shield grant eligibility,
stat sampling and runtime timing decisions follow the documented policies.
[Open mechanics questions](docs/runes/MECHANICS_GAPS.md#shield-bash)

## Overgrowth (19 November 2026)

Rune 8451 adds the eighteenth partial manual combat effect. The compiler
cross-checks five named normal-mode client fields with the complete
template and retains 109 Wiki revisions. The manual duel uses each side's
declared qualifying death count. At 120 the 3.5% multiplier applies
separately to base and bonus health. The selection audit checks all
262,144 subsets and accepts 3,718, including 1,576 with Overgrowth.
[Rune rules and sources](docs/runes/README.md#overgrowth)

The 20 November refresh recomputed all 14,878 pairings in each matrix
with zero reuse. All 29,756 checkpoints match the delivered results in
both directions. Default scores, six scenario results, kit variants,
item builds and plain-stat spending match the previous release. Independent
assembly reproduced all four generated files byte for byte. The refresh
passed all 22 jobs and 10,184 tests, with five existing skips.
[Refresh run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44635062907)

Native coverage includes the 119-to-120 breakpoint, later permanent
awards, independent sides and branch copies. The champion fixtures cover
Pyke's AD conversion, Ornn's Living Forge, Vladimir's nonrecursive stats,
Malphite's setup shield, Kled's dismount and remount, and Shield Bash's
bonus-health ratio. The source-backed rule and model-specific ordering are
recorded with the remaining live questions. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#overgrowth)

## Aftershock (20 November 2026)

Rune 8439 adds a second Resolve keystone and brings the manual inventory
to nineteen. The offline compiler cross-checks ten named normal-mode
client fields, retains 116 complete Wiki revisions and verifies the
level-20 resistance cap against both stat references. The selection audit
checks all 43,796 subsets within the six-rune limit and accepts 4,162,
including 444 with Aftershock. A separate case checks the size limit.
[Rune rules and sources](docs/runes/README.md#aftershock)

Native cases cover the accepted immobilization kinds, a shielded Leona
attack, displacement immunity, separate resistance snapshots and caps,
world copies, the 350-unit boundary, Bone Plating and attackable
resurrection. The two-sided Leona–Malphite CLI example records each
champion's resistance grant and shockwave at the expected interval.
The damage curve beyond level 18 and lifecycle ordering need live
measurements. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#aftershock)

The 20 November refresh recomputed 14,878 pairings in each default matrix
across all 173 champions with zero reuse. All 29,756 checkpoints reproduced
Overgrowth's scores, scenarios, kit variants, item builds and stat spending.
Independent assembly produced the same four generated files byte for byte.
All 22 workflow jobs and 10,224 tests passed, with five existing skips.
[Refresh workflow](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44661901431)

## Font of Life (20 November 2026)

Rune 8463 brings the inventory to twenty partial manual effects. Its
fixed level-20 heal is `930/17`, multiplied by 0.7 in ranged form. The
compiler cross-checks the cooldown, ranged factor and level endpoints
against the frozen client and retains four additional Wiki revisions.
The selection audit checks all 60,460 subsets within the six-rune limit
and accepts 5,960, including 1,798 with Font of Life. [Rune rules](docs/runes/README.md#font-of-life)

Native regressions cover accepted and blocked crowd control, shield and
immunity paths, actual Zoe drowsiness, independent world copies, healing cuts and
caps, and the precise cooldown boundary after activation at full health.
The manual duel covers the owner heal. The team-mode ally choice and
exact live event ordering remain open. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#font-of-life)

The complete refresh recomputed 14,878 pairings per matrix with zero reuse.
All 29,756 checkpoints reproduce Aftershock’s scores, scenarios, kit variants,
builds and spending in both directions. Independent assembly reproduced the
four generated files byte for byte. All 22 refresh jobs and 10,246 tests passed,
with five existing skips. Both native matrix freshness checks, the offline rune
catalog check, typechecking and the production build passed on the generated
commit. [Refresh workflow](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44791847807)

## Taste of Blood (20 November 2026)

Rune 8139 brings the inventory to twenty-one partial manual effects. The
compiler binds `728/17` base healing at level 20, 10% bonus AD, 5% AP and
the 20-second cooldown to the pinned template and versioned client. The
offline bundle retains 122 complete Wiki revisions. The selection audit
checks 82,160 subsets within the six-rune limit and accepts 6,333,
including 373 with Taste of Blood. [Rune rules](docs/runes/README.md#taste-of-blood)

Native tests cover full-health hits, life steal from the initiating hit,
shields and packet defenses, Grievous Wounds, the healing cap, independent
world copies and form changes. A two-sided CLI duel records both sides'
activations. The live packet order and attribution questions are recorded
with the model's scope. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#taste-of-blood)

The genuine refresh recomputed 14,878 pairings per matrix with zero reuse.
All 29,756 verified checkpoints reproduce Font of Life's scores, scenarios,
variants, builds and spending in both directions. Independent assembly
reproduced all four generated files byte for byte. The 22 refresh jobs
and 10,266 tests passed, with five skips. Both native freshness checks,
typechecking, the offline rune catalog check and the production build
passed on the generated commit. [Refresh workflow](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44950261943)

## Scorch (20 November 2026)

Rune 8237 brings the inventory to twenty-two partial manual effects. The
offline compiler checks 126 complete Wiki revisions and four named client
fields for Scorch. The source curve yields `720/17` raw magic damage at
level 20. The selection audit accepts 6,707 of 110,056 subsets within
the six-rune limit, including 374 containing Scorch. [Rune rules](docs/runes/README.md#scorch)

Native tests exercise the one-second burn, ten-second lockout, packet
classification, protections and periodic damage. Actual Azir soldier
attacks and Bel'Veth slashes pass their source-backed effectiveness
to the scheduled burn. Reviewed dual-tagged damage, including Warwick's
bite and both kinds of ultimate pulse, qualifies at full effectiveness
while preserving each packet's basic-rune rules. The simulator samples
effectiveness at ignition. Its live eligibility and timing
limits are recorded in the mechanics audit. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#scorch)

## Cheap Shot (20 November 2026)

Rune 8126 brings the inventory to twenty-three partial manual effects.
The compiler retains 128 complete Wiki revisions and checks the
versioned client's damage curve and cooldown fields. The curve yields
`835/17` raw true damage at model level 20. The selection audit accepts
7,081 of the 145,499 subsets within the six-rune limit, including 374
with Cheap Shot. [Rune rules and sources](docs/runes/README.md#cheap-shot)

Native fixtures exercise earlier and same-tick control, grouped basic
damage, delayed and periodic spells, cooldown, protected packets, and
Ashe's widely spaced Frost Shots. The model captures control before
damage callbacks and delivers its proc after the accepted hit. Smolder's
burn carries its source-backed proc tag and Bel'Veth's slashes can use
the full rune value. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#cheap-shot)

## Revitalize (20 November 2026)

Rune 8453 is the twenty-fourth partial manual combat effect. The compiler
retains 132 complete Wiki revisions and checks three normal-mode client values.
The selection audit accepts 9,576 of the 190,051 subsets of up to six combat
runes, including 2,495 containing Revitalize. It shares Resolve's final row
with Overgrowth. [Rune rules and sources](docs/runes/README.md#revitalize)

Native fixtures exercise the strict 40% boundary, ordinary healing, vamp,
typed shields, the self and incoming composition rules, and Shield Bash's
adjusted shield peak. They exercise actual champion abilities and their
exceptions, including Rakan's Fey Feathers, Hwei's continuing pool, Kled's
charge increments, Tahm Kench's Thick Skin and Kindred's shared heal.
Shield growth and overflow timing still require live measurements. [Open mechanics questions](docs/runes/MECHANICS_GAPS.md#revitalize)

## Unflinching (20 November 2026)

Rune 8242 is the twenty-fifth partial manual effect. The compiler retains
134 complete Wiki revisions and checks the frozen client resistance values
and two-second linger. The exhaustive selection check accepts 12,071 of
245,506 subsets of up to six runes, including 2,495 with Unflinching.
[Rune rules and example](docs/runes/README.md#unflinching)

Native verification covers both orders of damage and control within a
contact, an independent impact in the same tick, immunity, tenacity,
overlap, early removal, owned-summon control and Aftershock's bonus-resistance
snapshot. Nocturne's nearsight and Zyra's composite plant slow are verified
as actual kit effects. Exact live timing, neutral and clone attribution
and item interactions still need measurements.
[Open mechanics questions](docs/runes/MECHANICS_GAPS.md#unflinching-damage-and-crowd-control-phases)

## Conditioning (20 November 2026)

Rune 8429 is the twenty-sixth partial manual effect. The compiler retains
140 complete Wiki revisions and checks the normal-mode 12-minute unlock,
8 armor, 8 magic resistance and 3% total increase. The selection audit accepts
15,209 of 313,912 subsets of up to six runes, including 3,138 with Conditioning.
[Rune rules and example](docs/runes/README.md#conditioning)

Explicit elapsed match time determines activation. Tests exercise native
damage on the unlock tick, the non-bonus classification of base-origin gains,
Aftershock and Unflinching, and the actual Poppy, Malphite, Rammus and Ornn
mechanics. The model applies a reciprocal formula to Poppy and Malphite.
The retained Armor example gives a different result for shielded Malphite.
The source disagreement and exact live classification remain open.
[Mechanics audit](docs/runes/MECHANICS_GAPS.md#conditioning-classification-timing-and-recursion)

## Gathering Storm (20 November 2026)

Rune 8236 brings the manual inventory to twenty-seven effects. The compiler
retains 142 complete Wiki revisions and cross-checks the award interval,
the adaptive conversion and both localized progressions. The selection audit
accepts 15,674 of the 397,594 subsets of up to six runes, including 465
with Gathering Storm. [Rune rules and example](docs/runes/README.md#gathering-storm)

Native regressions cover pre-start awards, a two-sided scheduled damage
boundary, in-place stat updates, resurrection, form transitions, build
stat origins, stat shard equipment order and Kai’Sa’s item-only AP
evolution. The model uses the documented adaptive formula for late awards
and the champion preference on ties. Exact live conversion timing remains
open. [Mechanics audit](docs/runes/MECHANICS_GAPS.md#gathering-storm-adaptive-eligibility-and-timing)

## Absolute Focus (21 November 2026)

Rune 8233 is the twenty-eighth partial manual effect. The compiler retains
144 complete Wiki revisions and checks the strict health threshold,
normal client interpolation and both localized tooltips. The selection
audit accepts 17,069 of 499,178 subsets within six runes, including 1,395
with Absolute Focus. [Rune rules](docs/runes/README.md#absolute-focus)

Native regressions cover starting health, damage and healing within a
tick, health costs, maximum-health changes, ongoing attacks, form swaps,
and adaptive stat origins. Vladimir's prospective maximum prevents AP
feedback from repeatedly toggling eligibility. Tests check the grant
with Gathering Storm and Kai’Sa's item-only evolution budget. Exact live
feedback and event order still need measurement. [Mechanics audit](docs/runes/MECHANICS_GAPS.md#absolute-focus-health-threshold-and-timing)

## Transcendence (21 November 2026)

Rune 8210 is the twenty-ninth partial manual effect. The offline source
bundle contains 146 complete Wiki revisions. The compiler checks both
haste milestones and the 20% current basic cooldown rule. The selection
audit accepts 18,464 of 621,616 subsets within six runes, including 1,395
with Transcendence. [Rune rules](docs/runes/README.md#transcendence)

Native tests cover global and specialized haste, the remaining-tick
cut, shared aliases across forms, Udyr’s R, Master Yi’s Highlander
ordering, owned summon kills and protected resurrection. Finite static
basic timers qualify for the direct cut in the model. The live scope
of recharge and held clocks remains open. [Mechanics audit](docs/runes/MECHANICS_GAPS.md#transcendence-timer-scope-and-kill-credit)

## Manaflow Band (22 November 2026)

Rune 8226 is the thirtieth partial manual effect. The compiler retains
148 complete Wiki revisions and checks the mana grant, cap, stack
cooldown and recovery against the client. The selection audit accepts
21,061 of 768,212 subsets within six runes, including 2,597 with Manaflow
Band. [Rune rules](docs/runes/README.md#manaflow-band)

Native tests cover distinct starting histories, the current-mana
floor, stack and pulse timings, Ryze's maximum-mana conversion,
protective effects, spell and pet provenance, accepted debuffs and
independent world branches. The normal duel reports the Axiom Arcanist
replacement for manaless champions. The exact live expenditure and
additional debuff tags remain open. [Mechanics audit](docs/runes/MECHANICS_GAPS.md#manaflow-band-mana-and-debuff-timing)

## Axiom Arcanist (22 November 2026)

The thirty-first partial manual rune effect applies 12% to eligible
ultimate output and 8% to area damage. It uses a 7% remaining-time
refund on native champion kills. The compiler verifies 151 complete
Wiki revisions and cross-checks the patch client. The selection audit
accepts 23,658 of 942,649 sets of up to six runes, including 2,597 sets
with Axiom Arcanist. [Rune rules](docs/runes/README.md#axiom-arcanist)

Native tests cover mixed damage classifications, pet contact, damage
forecasts, ordinary self-heals, Maximum Dosage, Twitch's piercing bolts,
and Karma's delayed rupture. The manual duel resolves Manaflow Band's
substitution for manaless champions. The standard matrices use a shared
engine input that requires a genuine refresh for this change.
[Mechanics audit](docs/runes/MECHANICS_GAPS.md#axiom-arcanist-ultimate-output-and-timers)

## Summoner spells (23 November 2026)

The nine spells Summoner's Rift offers come from Data Dragon 16.21.1's classic
list, [Module:SpellData/data revision 4089805](https://wiki.leagueoflegends.com/en-us/Module:SpellData/data?oldid=4089805)
and each spell's article, at level 20 ([spell catalog](data/16.21/reports/summoners.md)).
Fourteen cooldowns and ranges were compared with Data Dragon. Two differ, Flash's
range (400 on the wiki, 425 in Data Dragon) and Heal's (900 and 875), and the
wiki's value is used. Seven spells act in a duel. Ignite burns 525 true damage
over five seconds with Grievous Wounds, and damage amplifiers don't raise it. Exhaust
slows by 40% and cuts damage dealt by 35% for three seconds. Barrier shields 502 and
Heal restores 346. Ghost grants 50.8% movement speed. Cleanse removes the disables
its notes list (not knock-ups, nearsight or suppression), and the behavior spends it
only on crowd control it removes. Flash blinks 400 units. Smite and Teleport
do nothing in a duel. Stasis and suppression stop every spell. Other cast-inhibiting
crowd control stops only Flash, and spell shields don't block spells. Spells without
a cast time are used during the caster's own casts, channels, dashes and windups
without interrupting them. 39 tests cover the catalog and the effects.

The build matrix gives each side Flash, then fights for its second spell among the
six others that act in a duel. Each candidate plays the three all-in scenarios with
one branch each, and a health margin breaks the many ties a score alone leaves. The
sides answer each other's spell over two rounds: all six, then each side's best two.
The screen was checked on keystone choices before the rune pages were parked, where
its pick scored 0.07 below the best over every scenario. Brawl-only screens scored
0.11 to 0.15 below. Those samples were small and spread widely. On four pairings the
spell search added 11% to 16% to a build pairing's time.

The refresh ([run 45202719427](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/45202719427))
computed all 14,878 pairings in each matrix on 20 shards, from 15:13 to about 17:45 UTC.
Build pairings averaged 21.1 processor-seconds, against the planner's estimate of 21.8.
Across the 29,756 loadouts, the second spells were Barrier 28%, Ignite 20%, Exhaust 16%,
Ghost 15%, Cleanse 12% and Heal 9%. Most champions spread their choice across several
spells by matchup, with no single spell above about a third. In the plain-stats matrix,
only Garen's results changed, in 8 pairings (16 entries with both directions). Decisive
Strike removes only slows, and Garen had cast it as a cleanse while stunned or rooted.
Now he holds it for attacks, and against Jinx (+0.22 to +0.42) and Lux (−0.29 to −0.18)
that helps him. The full suite passed on the refreshed commit (10,309 tests, five skips).

Rune pages are not in this search. Main's rune effects are manual plain-stat
selections, and the earlier full rune-page model was set aside so that runes have
one implementation. It remains in this branch's history at `d1ea0ef`.

## Finishers held to the end, and mages' builds (23 November 2026)

Across the build matrix, Guardian Angel is in 90% of builds, and mages carry Terminus,
Yun Tal Wildarrows and Infinity Edge in a third to two-thirds of their matchups. To see
whether the build search misses better AP builds, 18 pairings were played over every
scenario: Ahri, Lux, Syndra, Annie, Orianna and Veigar against Zed, Darius and Malphite.
Each mage played its searched build, then a standard AP build (Rabadon's Deathcap,
Zhonya's Hourglass, Shadowflame, Void Staff, Luden's Echo, Banshee's Veil), then the same
with Guardian Angel for Banshee's Veil, all against the enemy's searched build. The
searched builds averaged +0.22, the AP build −0.28, and AP with Guardian Angel −0.13.
The AP build beat the searched build in 3 of 18 pairings. So the search finds what the
model rewards. The model favors sustained basic-attack damage and a second life in
fights to the death at level 20. In the real game, mages are built around their
abilities, so this is a modeling limit to keep in mind when reading mages' builds, not
a search failure.

One cause was a behavior bug. Damage by source in a brawl against Darius showed Veigar's
AP build never casting Primordial Burst. His policy fired it only once Darius was missing
a third of his health, or when it would kill. Neither happened before Veigar died. The
default behavior has the same gap for every finisher: one was cast only when its damage
would kill, so a losing holder died with it unused. Eleven kits have one: Caitlyn,
Cho'Gath, Darius, Garen, Graves, Pyke, Riven, Syndra, Urgot, Veigar and Viego. Holding a
finisher for the kill pays only if the holder outlasts the enemy. A ready finisher is now
also cast once its holder is below half its health (`LAST_STAND`) and has a smaller share
of its health left than the enemy. A fixed quarter of health was tried first and was too
late: Darius's burst takes Veigar from 43% to dead in under half a second. Execute
thresholds are unchanged. A new test covers a losing holder, and the existing finisher
tests still pass. Main's Triumph sweep test now uses Garen against Sion: with the rule,
Darius spends his ultimate before Sion's takedown, and Triumph's heal no longer changes
that duel at any swept budget.

## Instant casts keep attack windups (23 November 2026)

The wiki's Basic attack article records V25.24's December 4th hotfix: "Casting abilities
or using item actives with no cast time no longer interrupts attacks." It is the article's
latest change, so it holds for patch 26.21. The simulator cancelled a windup on any cast
unless the ability opted in with `preserveAttackWindup`, which 45 kits had done one ability
at a time. A cast whose own cast time is 0 now keeps the windup at its launch tick, unless
it moves the caster (dashes, blinks) or starts a channel. Kalista's Rend delivers at once
but locks her for its 0.25-second cast time, and her attacks' text says Rend can cancel
them, so it keeps its cancel. Tests: an instant self-buff keeps the windup; the same cast
with a 0.25-second cast time cancels it.

## Abilities never cast (23 November 2026)

To find behavior bugs like Veigar's held ultimate, every champion played the fight scenarios
with plain stats against Darius, Malphite, Zed, Jinx, Lux and Teemo, and each kit ability it
never cast was listed: 45 champions had at least one. Most need an ally (Nami's and
Orianna's ally casts, Soraka's W, Galio's R, Kalista's R, Rakan's E), give vision or nothing
in a duel (Ashe's E, Kalista's W, Senna's E, Zoe's stolen Flash), are toggles kept on
all fight (Singed's Q, Amumu's W), are cast automatically or as another version (Mordekaiser's
recast, Qiyana's elemental Q), or are sub-entries of another cast (Hwei's combinations,
Heimerdinger's turret beams, Brand's bounces). Two were behavior gaps:

- Kai'Sa's Killer Instinct, a shield with the "defense" role. Such abilities are kept out of
  the offense for reactions, but no reaction answered steady damage with a shield or heal.
  A defensive shield or heal now goes up in combat once its holder is below half its health
  (`DEFENSIVE_SUSTAIN`), and Kai'Sa casts it. Test: a defense-role shield waits until its
  holder is below half health, then goes up.
- Kindred's Lamb's Respite puts a 10%-health floor on everyone in its zone, the enemy
  included, so whether it helps in a duel needs a policy of its own. It stays unused, a
  remaining limit.

Caitlyn's Ace in the Hole, a 1.4-second interruptible channel, is kept for a kill: at low
health her attacks are worth more. Pyke's Death from Below is an execute, which the
finisher rule leaves to its threshold.

## Long casts thrown at a likely miss (23 November 2026)

A second scan listed damaging abilities cast at least four times in a champion's fights
that never dealt damage. Most log their damage under another name: a base name
(Gwen's Needlework, Hecarim's charge, Locke's nails), an effect (Nautilus's Pain of Wrath,
Illaoi's tentacles), or an internal key (Soraka's Starcall as `soraka:star:1`, Nami, Lulu,
Varus, Hwei). Those keys show in the app's fight logs, a remaining cosmetic limit. One was a
real miss. Ezreal cast Trueshot Barrage 27 times, and it never landed: its one-second cast
lets an alert enemy sidestep it 97% of the time, so each cast cost a second of attacks for
nothing. A damage skillshot with a cast of half a second or more (`LONG_CAST`) now waits,
as crowd control does, until it is likely to land (35%). Ezreal holds the ultimate against
Darius and fires it at a held target. A gate on the behavior's own 2% estimate was tried
first and dropped: that estimate differs from the engine's, and it held Ziggs's and Vel'Koz's
spells that do land. Tests: Ezreal fires Trueshot Barrage at a stunned enemy and holds it
while the enemy can sidestep. The four-ability test now expects Q, W and E against Darius.

## Kled remounting while dying (24 November 2026)

The first refresh with the five-items-and-boots matrix failed on one pairing, Aurora against
Kled: "Kled kit: onLethal kept the unit alive without giving it health". A tick's damage had
taken the dismounted Kled below 0 health before his death was processed, and his Courage
remount ran in that tick. It stored his negative health as his own and mounted him with
Skaarl's health on top, so the next lethal hit dismounted him into negative health. Skaarl
now comes back only for a Kled with health left. Aurora against Kled then completes (+0.74).
Test: a dying Kled with his remount due stays dismounted, and one with health remounts.

## Refresh with the behavior batch (24 November 2026)

One refresh (run 41) recomputed all three matrices after the batch above (finishers held
to the end, defensive shields, instant casts keeping windups, Kai'Sa's and Ezreal's
ultimates, long casts held for a likely hit, Kled's remount). Against the previous
matrices, 5,266 of 29,756 plain-stats entries moved (mean 0.024, 954 by more than 0.25)
and 10,324 six-item entries (mean 0.065, 2,674 by more than 0.25); a build that moves
also moves the searched builds behind it. Kai'Sa moved most, +0.31 on average in plain
stats and +0.21 with items, now that Killer Instinct is cast. Then Garen (−0.15 plain),
Pantheon (+0.09 both) and Ezreal (+0.06 both). The five-items-and-boots matrix completed
its 14,878 pairings in 84.4 processor-hours: Plated Steelcaps are in 61% of its builds and
Berserker's Greaves in 37%. Its second spells (Barrier 28%, Ignite 20%, Ghost 15%, Exhaust
15%, Cleanse 12%, Heal 10%) are within a point of six items'. The full suite passes
(10,316 tests, 5 skipped).

## Five items and boots in the browser (23 November 2026)

The build matrix now has a second format, five finished items and boots
(`simulated-builds-boots.json`, `reports/builds-boots.md`). The app's results toggle
offers six items, five items and boots, or plain stats. The refresh plans it as a third
matrix with its own shards. On four pairings it took about 5% longer than six items, so
the planner counts 22.9 s a pairing. A local smoke run of 172 pairings had no failures.

## Roadmap step 4: attacks the enemy walks out of (24 November 2026)

A scan of every champion's fights (each kit against four opponents, the three all-in
scenarios, plain stats) counted 2,513 basic attacks cancelled because the target left range
during the windup, 1.21 a fight. A cancelled attack deals nothing and costs its windup.
Nocturne cancelled 18 a fight, Braum 14 and Hecarim 8. There were three causes:

- **Kits' own behaviors.** 35 kits issue their own attacks, and they skipped the default's
  check for an enemy about to walk out. Braum cancelled 71 attacks in one brawl against Rakan,
  who steps back between attacks. The check now applies to every behavior's command, the
  default's and the kits' own (`disciplined`, applied in `decide`): an attack the enemy would
  outrun becomes the default's spacing (closing in, except when kiting).
- **Feared enemies.** A feared enemy can't move by choice, so the check treated it as
  standing still, but it keeps walking away. Nocturne cancelled attacks on enemies fleeing his
  Unspeakable Horror. The check now counts a fear until it ends. Counting knock-backs the same
  way (Milio cancelled attacks on enemies his kick knocked back) was tried and left out: over
  120 pairings of six champions with knock-backs it changed scores by +0.0002 on average, and it
  tipped the golden Poppy against Kled, whose all-ins end with both sides below a fifth of their
  health, from +0.32 to +0.05.
- **Kiting.** A ranged enemy out-ranging the attacker by more than 50 steps back between its
  attacks (the default spacing). Attackers started their windups just before that step, often
  while the kiter was still in its own windup. They now expect the step once the kiter's own
  attack or cast ends, and close in first.

An attacker already touching the enemy attacks anyway, as it can't get closer. The enemy's
actions are read as they stood when the tick's decisions began, so neither side's turn to
decide first changes what the other sees; the mirrored-fight tests hold to 1e-10. Cancels
fell to 681 over the same 2,076 fights (0.33 a fight), and fights ended 0.23 s sooner on
average. What remains is mostly forced: taunted champions attack by themselves (Rammus's
Frenzying Taunt), and kits that step while attacking (Aphelios). Expecting a kiter's step back
holds some ranged attackers too (Morgana against Ahri lost 0.09); expecting it for melee attackers
only was tried and dropped, at −0.018 on average over 15 ranged-against-longer-range pairings (Annie
against Lux −0.44, Zilean against Caitlyn +0.11). Tests: the check passes a
safe attack and holds one against an enemy walking away or feared; a kiter's
step after its windup; an attack at contact; an enemy action started this tick; and a kit
behavior that attacks whenever it can, which no longer cancels against a kiter.

The Presence of Mind command-line test compared Cassiopeia with and without the rune against
Sion. Sion now closes in on her kiting and wins every all-in either way, so the rune's
benefit can't show. The test uses Aatrox, against whom it adds 0.39 and two casts.

### Crowd control cast on a held enemy: tried and left out

The same scan counted crowd control cast while the enemy was already held, which wastes the
overlap: Alistar cast Headbutt during his own Pulverize knock-up in 26 of 33 casts, Tahm Kench's
Abyssal Dive and Rammus's Powerball landed with 1.4 and 1.3 s of hold left, and Nautilus's,
Maokai's and Rell's did the same. Ultimates aren't counted, since some need a held target
(Last Breath). Holding an immobilizing basic ability until the current hold is about to end
(landing within 0.1 s of its end) was tried in the default behavior. It worked as meant:
Alistar's Headbutt then lands as Pulverize ends, and the stun lasts longer. But over 60 pairings
of the four kits it changes (Alistar, Maokai, Nami and Nautilus, each against every ninth
champion), the change averaged −0.007, with single pairings moving from −0.46 to +0.34 as the
fights took other courses. The damage and tempo the wait gives up are worth as much, in these
fights, as the lockdown it adds, and holding a knock-back (Headbutt) also pushes the enemy away
before the attacks. So it was left out, and not extended to the kits' own behaviors either.

### Defenses held to the end (24 November 2026)

A scan of what each champion still had ready when it died (each kit against four opponents,
the three all-ins) found defenses kept to the end. Two were decision mistakes, now fixed:

- **Thresh's Dark Passage** was ready in 11 of his 12 deaths. The lantern thrown at his own
  feet shields him (the wiki: "He and the first allied champion to come near the lantern are
  granted a shield"; 130 at level 20, 2 more per soul). The shared reactions don't see a shield
  there, since it comes from the lantern's contact. His behavior now throws it at his feet in a
  fight or trade below half health (`DEFENSIVE_SUSTAIN`), as other defensive shields go up.
- **Olaf's Ragnarok and Poppy's Steadfast Presence** are kept for what they answer (crowd
  control, dashes), but both also buff (attack damage; resistances). Ragnarok was ready in all
  three of Olaf's deaths. Against an enemy whose kit has nothing they answer, or once their
  holder is below half health, they now go up within attack range for the buff. Olaf gains
  0.007 and Poppy nothing on average (Poppy against Senna loses 0.07, against Hwei gains 0.04).

Two changes were tried and left out. Riven's Valor and K'Sante's Footwork, dashes that
shield, were ready in 7 of Riven's 9 deaths: they count as gap closers only, cast to reach an
enemy out of range. Letting them go up within attack range once their holder is hurt (below 90%
of its health, or below half) raised Riven by 0.135 (0.051) and K'Sante by 0.178 (0.155) on
average against every ninth champion. But K'Sante, with the 101 ability haste the stat budget
buys him against Fiora and All Out's halved cooldown, then shields 240 every two seconds, and
the golden Fiora against K'Sante turns from a clear win (+0.84) to a loss (−0.36). That rests
on how his budget values haste, so the dashes stay gap closers until that is reviewed. Below
15% health, Fiora's Riposte, Vladimir's Sanguine Pool,
Fizz's Playful/Trickster and Sivir's Spell Shield were also let answer any damaging hit, not
just one that kills by itself. Vladimir lost 0.031 and Fiora 0.019 on average: spent on a small
hit, the block is on cooldown when the hit that kills arrives.

The rest of the scan's finds are not mistakes. Kindred's Lamb's Respite needs its own policy (a
known limit), and Zeri's, Yasuo's and Lucian's dashes are kept for getting away. Renata's
Loyalty Program shields only an ally. Sivir's Spell Shield blocks only spells, and these deaths
were to attacks. Tests: Thresh throws the lantern at his feet below half health and not above; a cleanse that buffs
goes up against an enemy with no crowd control, and is kept against one with crowd control
until below half health.

### Rooted champions stood idle (24 November 2026)

A scan of ticks where a champion was free, its attack ready and the enemy in range, yet started
nothing, found Heimerdinger idle through Morgana's Dark Binding. The default behavior returned no
command at all under any immobilizing crowd control, roots included. The wiki's crowd control
table (`CC_RULES`) has a rooted champion attack and cast everything but movement abilities, and the
engine already allowed both. The behavior now stands down only under crowd control that stops
both attacks and abilities (stuns, knock-ups, fears, charms, taunts, suppression, sleep). Over 100
pairings of ten champions against ten that root (Morgana, Lux, Zyra, Maokai, Neeko, Rell, Jinx,
Ryze, Taliyah and Ivern), the rooted side gains 0.067 on average, 51 pairings up and 11 down: Vayne
against Maokai +0.67, Malphite against Neeko +0.58, Jhin against Morgana +0.50. Tests: a rooted
champion casts and attacks; a stunned one does nothing.

### Kiting: standing in a melee enemy's reach (24 November 2026)

A scan of each ranged kit (range 450 or more) kiting a plain melee dummy 40 movement speed slower,
which a kite can keep out of reach, found some that stood in its reach almost the whole fight:
Caitlyn 97% of the time (12 of its attacks taken in 19 seconds), Vladimir 98%, Renata 92%. Jinx,
for comparison, 5%. There were three causes:

- **Caitlyn's trap.** The default proposes Yordle Snap Trap first, and her behavior holds it for a
  target already held in place, putting an attack in its place. With her attack on cooldown, that
  attack couldn't start, and she did nothing at all. She now plays on as if the trap weren't there.
- **Attacks that can't start.** More generally, an attack a free champion can't start yet (on
  cooldown, or out of range) left it standing still, whichever behavior asked for it (Renata's).
  Such an attack now becomes the default's spacing: stepping back when kiting, closing in otherwise.
- **Walking during casts.** During a cast or channel a champion can walk in (Vladimir charging Tides
  of Blood), the default always walked toward the enemy. When kiting, it now spaces.

Caitlyn now has the dummy in reach 22% of the time (1 attack taken), Renata 11% (1) and Vladimir 56%
(3).
Against every ninth champion, Caitlyn gains 0.524 on average (all 20 pairings moved), Renata 0.095,
Vladimir 0.018. Samira, who also improved in the scan, loses 0.008. Aurelion Sol still stands while
channeling Singularity, as the kit models it. Tests: Caitlyn kites the slower dummy out of its reach;
an attack that can't start becomes a step back when kiting and a step in when out of range; a
champion walking through a channel steps back when kiting and in when fighting.

### Karthus's Defile draining his Lay Waste mana (24 November 2026)

A scan of the share of fight time each mana user spends without mana for its cheapest basic
ability found Karthus dry 45% of the time. (Vladimir, Rengar and Renekton, at the top, pay with
health or build their resource up in a fight; Lee Sin, Akali, Zed, Shen and Ambessa use energy.)
His behavior turned Defile on with mana for it and one Lay Waste, but turned it off only out of
range, so its drain took the mana Lay Waste, his main damage, needs. It now also goes off below
one Lay Waste's cost. Karthus gains 0.019 on average against every ninth champion (12 of 20
pairings moved: Talon +0.25, Aphelios +0.10, Senna −0.05). The same scan of pure self-buffs
(attack damage, ability power, attack speed) found them rarely wasted: at most 3 of 41 casts
(Sett's Knuckle Down) ran out without their caster dealing damage. Test: Karthus turns Defile off
in a fight below one Lay Waste's cost, and keeps it on above.

### Refresh with step 4's first two batches (24 November 2026)

One refresh (run 44) recomputed all three matrices for both batches above. Against run 41's:

- **Plain stats:** 13,994 of 29,756 entries moved (mean 0.077; 2,994 by more than 0.25).
- **Six items:** 19,660 moved (mean 0.134; 5,406 by more than 0.25).
- **Five items and boots:** 20,526 moved (mean 0.143; 5,836 by more than 0.25).

Caitlyn rose most, by 0.55 to 0.60 on average, now that she kites. Then Nilah (0.11 to 0.16),
Hecarim, Olaf, Braum, Nocturne, Renata and Twitch, who no longer start attacks the enemy walks
out of, or kite. The kits that fell most are the ones that root, now that a root no longer stops
its target from attacking and casting: Maokai (0.14 to 0.32), Lissandra, Lux, Morgana, Zyra,
Neeko, Ryze, Karma, Senna and Nautilus. The full suite passes (10,332 tests, 5 skipped).

### Spell shields and escapes (24 November 2026)

- **Casts into a raised spell shield.** The behavior doesn't check for one before casting. Against
  Sivir and Nocturne (each against every sixth champion, two all-ins), their opponents cast 0.26
  and 0.12 abilities a fight into a shield already up, of 12.5 and 11.4 casts, so a check isn't
  worth its code.
- **Escapes.** Every one of the 173 kits, fleeing from every twelfth champion, got away every
  time: the escape scenario asks the fleeing side to survive eight seconds (`ESCAPE_SECONDS`), and
  no chaser kills a fleeing champion that fast. So that scenario scores 0 in every matchup, adds
  nothing to any result whatever a kit's escapes are, and can't show whether they are used well. It
  holds 5% of the scenario weight. It now scores the share of its health each side keeps getting
  away (`escapeHealth`: its expected health left, 0 where it dies), one side's less the other's.
  Over 88 sampled pairings, 1 scores 0; the score is 0.20 in size on average, from −0.31 to +0.32
  between the 10th and 90th percentiles, so at its weight it moves a matchup by about 0.01. Test: a
  runner a ranged chaser chips at survives (escape chance 1) but keeps less than all its health.
- **A mirror break it showed.** Naafiri against Darius no longer reflected to 1e-12 (the kit's
  reflection test): Darius fleeing kept 65.8% of his health as side 1 and 64.6% as side 0. Survival
  had hidden it (1 either way). Naafiri's Packmates, having stepped to exactly their reach, compared
  their distance to it with no allowance for rounding, and the two fights' positions round
  differently. Pets now attack within their reach up to 1e-6 (the engine's `EPSILON`), and the
  fights reflect again. Test: a pet attacks an enemy 1e-9 past its reach.
- **Results (run 45 against run 44).** Nearly every entry moved a little, as the escape scenario now
  counts: plain stats 29,426 of 29,756 (mean 0.013, 20 by more than 0.1), six items 27,426 (mean
  0.021, 100 by more than 0.1), five items and boots 26,730 (mean 0.020, 90). Champions that catch
  or chip at a fleeing enemy rose (Jarvan IV, Kha'Zix, Zed, Nocturne, Malphite, by about 0.02 to
  0.03); several ranged champions fell (Quinn, Swain, Soraka, Nami, Caitlyn, by about
  0.015 to 0.03). The full suite passes (10,334 tests, 5 skipped).

## Roadmap step 5: Ionian Insight (25 November 2026)

Ionian Boots of Lucidity's passive, Ionian Insight ("Gain 10 summoner spell haste"), was left out as
"the simulator has no summoner spells". Summoner spells have been in since step 3. It is now a stat
of its own, summoner spell haste, which only summoner spells' cooldowns take
(`cooldownHasteFor`, engine/sim/cooldowns.ts). Their cooldowns stay unaffected by ability haste, and
the kit's abilities take the boots' 10 ability haste but not this. With the boots, Ignite's 180-second
cooldown is 180 / 1.1 = 163.6 seconds. The item effects report counts 84 items with every effect
modeled (83 before). The item implementation pin of the adaptive-shard review
(pipeline/runes/itemEligibility.ts) is updated: the change adds no attack damage or ability power. Test:
with the boots, Ignite's cooldown is 180 / 1.1 and the kit's Q takes only the ability haste.

### Randuin's Omen's Resilience

Resilience ("Reduces incoming damage from critical strikes by 30%") was left out because "the
simulator's damage hooks can't tell a critical outcome from an ordinary one". They needn't: the
simulator deals critical strikes as expected values, an attack with crit chance c and crit damage m
dealing 1 + c(m − 1) of an ordinary hit. The cut falls on the critical share alone, so the attack
deals (1 − c) + c·m·0.7, the attack's bonus physical damage taking the cut on critical hits too. It is
a stat on the holder (`critDamageTaken`), read where damage resolves (engine/sim/combat.ts). A sure
critical strike deals 140% of an ordinary hit to the holder rather than 200%; one with a 50% chance
deals 120% rather than 150%. The behavior's damage estimates and the build search's quick estimate
don't count it, so they slightly undervalue Randuin's Omen against critical strikers; the fights the
search plays do count it. 85 items now have every effect modeled. Tests: those two ratios.

A correction (25 November): the cut was missed whenever a critical hit took the split path that
resolves its ordinary and critical outcomes apart (engine/sim/combat.ts: when the holder has its own
raw-damage hooks, a flat damage reduction, or the attacker ignores armor on critical strikes). That
path recomputed the critical outcome from the damage before the crit and skipped Resilience. It now
cuts it there too. Test: with a pass-through raw-damage hook on the holder, a sure critical strike
still deals 140%. The results of run 47 below are from before this correction.

The refresh (run 47) moved few results, as both items are rare in searched builds (under 2% of
builds each, below the reports' item lists): plain stats not at all (no items), six items 42 of
29,756 entries (22 by more than 0.1), five items and boots 98 (36 by more than 0.1). The full suite
passes (10,338 tests, 5 skipped).

### Actualizer's Mana Made Real (25 November 2026)

Mana Made Real was left out ("its doubled mana costs and faster cooldowns aren't modeled yet, so it
isn't cast"). For 8 seconds the holder's mana is Empowered: "your abilities cost 100% more mana; you
gain 15% (+ 0.5% per 100 bonus mana) increased ability and pet damage, healing, and shielding; and your
basic abilities' cooldowns progress 30% faster". Now:

- **Mana costs** take a new stat, `manaCostIncrease`, which `costOf` (engine/sim/actions.ts) reads for
  mana champions' mana costs only, not health costs. The active's status sets it to 1 for 8 seconds.
- **Damage:** the kit's ability damage (as Liandry's Torment and Spear of Shojin count it) is raised by
  15% plus 0.5% per 100 bonus mana. Actualizer's own 300 mana makes 16.5%.
- **Cooldowns:** each tick takes 1.3 ticks off a running Q, W or E cooldown; charges' recharge isn't
  sped up.
- **Left out:** the increased healing and shielding, as heal and shield power is.

The active goes up as other self-buffs do; Lux with Actualizer and Rabadon's Deathcap against Garen
casts it six times over the scenarios. A champion without mana gets no active. 85 items have every
effect modeled and 10 none that can act in a duel (11 before). Tests: costs double and come back after
8 seconds, ability damage rises by 16.5%, cooldowns run 1.3 times as fast, and no active for a champion
without mana.

The refresh (run 50, on main), with the Resilience correction above, moved almost nothing: no plain-stats
or six-item entry, and 2 of 29,756 five-items-and-boots entries (both by more than 0.1). The build search
seldom picks Actualizer or Randuin's Omen. The full suite passes (10,342 tests, 5 skipped).

### Heal and shield power (25 November 2026)

The item rules now pin two more wiki pages at their current revisions (data/16.21/items.json
`rulePages`, manifest.json, wiki-revisions.json): "Heal and shield power" (revision 4021804) and
"Template:Healing modifiers" (revision 4021803). The other five rule pages keep their revisions. The
template's heal and shield power column, which it shares with Actualizer: health regeneration, life
steal, omnivamp, physical vamp and spell vamp **no**; drain effects, self heals, self shields and
outgoing heals and shields **yes**; incoming heals **no**. The page: "It stacks additively", and "Heal
Power stacks additively with itself, but multiplicatively with other heal modifiers".

- **The stat:** a new `healShieldPower` (engine/sim/spec.ts, derived.ts), summed over the unit's statuses.
- **Heals:** `heal()` (engine/sim/combat.ts) multiplies by 1 + the healer's heal and shield power, then by
  the healed unit's own healing modifiers (Spirit Visage). Regeneration and life steal or omnivamp heals
  don't get it. The healer is the caster for `heal` effects (kits, items, pets) and for Kindred's Lamb's
  Respite, which can heal the enemy too; for other direct heals it is the healed unit.
- **Shields:** a `shield` effect is multiplied by its caster's power, and item shields (Sterak's Gage,
  Eclipse, Maw of Malmortius, Seraph's Embrace and others, items/modules/shared.ts `itemShield`) by the
  holder's.
- **Items:** the shop stat (Ardent Censer 10%, Dawncore 16%, Mikael's Blessing 12%, Redemption 10%, Staff
  of Flowing Water 10%) is a permanent status, as life steal is. Dawncore's First Light adds 2% per 100%
  of the build's base mana regeneration under its own key, so it adds to the shop's 16% (18% for Dawncore
  alone). Actualizer's Mana Made Real gives its 15% (+ 0.5% per 100 bonus mana) as heal and shield power
  while Empowered, as the template's shared column and the page's sum for the highest power count it.
- **Left out:** ability drains the kits give as a damage effect's `lifesteal` share (Aatrox's Deathbringer
  Stance, Camille's Tactical Sweep) take the life steal path, so they don't get heal and shield power,
  though drain effects should. Heals a kit gives allied pets directly count the pet's power (none), not
  the caster's. Runes that give heal and shield power (Revitalize) wait for the rune pages.

89 items have every effect modeled (85 before). Tests (tests/items/effects.test.ts): the shop stat sums
across items; heals rise by the power and then by Spirit Visage's kind of increase, regeneration and
life steal don't; the healer's power counts, not the healed unit's; ability and item shields rise; Dawncore
makes 18%; Actualizer gives 16.5% for 8 seconds. The full suite passes apart from the three tests of the
committed matrices, which wait for the refresh (10,345 tests pass, 5 skipped).

The refresh (run 52, on main) moved no plain-stats entry, 110 of 29,756 six-item entries (20 by more
than 0.1) and 92 five-items-and-boots entries (22 by more than 0.1): the five items and Actualizer are
seldom in searched builds.

### The build search's estimate: Resilience and heal and shield power (26 November 2026)

The build search ranks builds by a quick estimate (items/estimate.ts, engine/budget.ts) before real
fights decide between the best ones. Two item mechanics fights now play were missing from it:

- **Randuin's Omen's Resilience:** the estimate's expected critical strike multiplier ignored the
  target's cut. A new `critFactorAgainst` (engine/budget.ts) cuts the critical share only, as combat
  does: a sure critical strike for 175% counts 122.5% against Resilience's 30%. It applies to basic
  attacks, critical on-hit and ability damage, and to the life steal the estimate counts from attacks.
- **Heal and shield power:** the abilities' heals and shields (the budget's `sustain`), the kit's
  healing and shielding hints and the items' (their actives' included) now grow by the holder's heal
  and shield power, the heals also by healing increases (Spirit Visage). Life steal and omnivamp
  don't. Dawncore's First Light gives a hint of its share (2% for Dawncore alone).
- **Still left out of the estimate:** Actualizer's Empowered damage and heal and shield power, Horizon
  Focus's Hypershot and Serpent's Fang's cut to the enemy's shields (added in the next section).
  Mejai's Soulstealer and Hubris already agree with fights: Glory's stacks are
  a fixed option before the fight (none by default), counted as shop AP in both, and Eminence needs
  takedowns, which no duel has.

Tests (tests/items/hints.test.ts): 20% heal and shield power and Spirit Visage give 1.2 × 1.25 of a
kit's heals and 1.2 of its shields; an ability shield grows by 10% with Ardent Censer; life steal
doesn't; Dawncore gives 18%; Resilience leaves 70% of a sure critical attacker's physical damage.

The refresh (run 53) moved the item builds a lot, nearly all through Randuin's Omen. The estimate had
counted none of Resilience, so it seldom shortlisted Randuin's Omen for the fights that pick between
builds, though those fights counted the cut. Most builds hold critical strike (Yun Tal Wildarrows,
Infinity Edge), so the item is now in 30% of six-item builds (under 2% before) and 18% of five items and
boots, with fewer critical strike items: Yun Tal Wildarrows 72% to 60%, Infinity Edge 40% to 26% of
six-item builds.

- **Plain stats:** no entry moved (no items).
- **Six items:** 23,542 of 29,756 entries moved, 11,638 by more than 0.1 (mean change 0.232).
- **Five items and boots:** 17,614 moved, 8,730 by more than 0.1 (mean change 0.164).

The search took 124.5 processor-hours for six items (98.2 before) and 103.9 for five items and boots
(98.2), as Randuin's Omen builds reach fights more often. The full suite passes (10,351 tests, 5 skipped).

### The build search's estimate: Actualizer, Horizon Focus and Serpent's Fang (27 November 2026)

The three items with duel effects the estimate still left out now have hints (items/modules):

- **Actualizer's Mana Made Real:** used from the start of the ten-second reference fight, Empowered for
  8 of its seconds (its cooldown is 60). Its 15% (+ 0.5% per 100 bonus mana) is on the kit's ability
  damage (`budgetAbilityDamage`, as Spear of Shojin's hint reads it) and is heal and shield power, both
  times 0.8. Left out: the doubled mana costs and the 30% faster basic cooldowns.
- **Horizon Focus's Hypershot:** 10% more damage dealt for the share of the fight within 6 seconds of a
  cast of a damaging ability that reaches 600 units or more (a target, line or circle ability's cast
  range), as if cast from its full range. Abilities with less reach, self-cast and area abilities
  don't mark.
- **Serpent's Fang's Shield Reaver:** the enemy is venomed throughout, so its shields count 50% less
  against a melee holder, 35% against a ranged one. A new stat the estimate gives the enemy,
  `shieldsReceivedCut` (engine/sim/spec.ts), cuts the abilities' shields and the shield hints in the
  budget's health pool; heals are untouched. Fights play the item's own hooks.

- **Gluttonous Greaves' Slay** was left out ("a takedown ends the duel"). Its 0.6% omnivamp per takedown,
  up to 10 stacks (6%), now comes from takedowns before the fight: an option, full by default, as Tear
  items are stacked (Mejai's Soulstealer, whose stacks the item exists to gather, defaults to none). With
  the shop's 4%, the boots give 10% omnivamp. 90 items have every effect modeled, 9 none that can act in
  a duel.
- **Omnivamp hints and heal and shield power:** the estimate's heal and shield power (previous section)
  also raised the omnivamp healing of Riftmaker's and Maw of Malmortius's hints, which omnivamp
  doesn't get. Their healing, and Gluttonous Greaves', is now a hint of its own (`vampHealing`,
  items/equip.ts) that heal and shield power leaves alone.

Tests (tests/items/hints.test.ts, tests/items/effects.test.ts): Gluttonous Greaves gives 6% omnivamp at
10 stacks, 2.4% at 4 and none at 0, and its 10% isn't raised by Ardent Censer in the estimate. Actualizer adds 0.8 × 16.5% of a mage's ability damage and as much
heal and shield power; Horizon Focus gives 10% on a caster whose 700-range bolt marks the whole fight, none
for a 300-range one; Serpent's Fang leaves half of an enemy's 50 shielding a second. The full suite passes
apart from the three tests of the committed matrices, which wait for the refresh (10,354 tests pass, 5
skipped).

The refresh (run 56) moved no plain-stats entry, 6,298 of 29,756 six-item entries (2,808 by more than
0.1) and 26,536 five-items-and-boots entries (12,010 by more than 0.1).

- **Gluttonous Greaves** at full stacks (10% omnivamp) is now the most held boots, in 39% of five-items-
  and-boots builds, ahead of Plated Steelcaps (55% to 38%) and Berserker's Greaves (43% to 22%). Most of
  that matrix's movement comes from it. Its stacks are an option: with fewer, the boots are weaker.
- **Actualizer** enters the builds of champions that buy mana and lean on ability damage: Kassadin
  63% of six-item matchups (45% with boots), Udyr 61% (62%), Fiddlesticks 54%, Vel'Koz 38% and Karthus
  37%. It is not among Ryze's eight most frequent items (Archangel's Staff, Frozen Heart and
  Rabadon's Deathcap keep their places), nor Cassiopeia's or Ezreal's.
- **Horizon Focus** and **Serpent's Fang** stay outside the 25 most held items.

The search took 117.3 processor-hours for six items (124.5 before) and 93.2 for five items and boots
(103.9). The full suite passes (10,357 tests, 5 skipped).

### The Hydras' Cleave on pets (27 November 2026)

Cleave, on Ravenous Hydra, Profane Hydra and Stridebreaker, was left out ("its damage to other
enemies isn't modeled: in a duel they can only be pets"): "Basic attacks on-hit deal 40% AD (melee) /
20% AD (ranged) physical damage to other enemies in a 350 radius centered around the target." In a duel
those enemies are the enemy's pets, and, when the holder attacks a pet, the enemy champion. Now
(items/modules/hydras.ts `cleave`):

- An attack on the champion cleaves the enemy's pets whose edge is within 350 of it, as area damage.
- An attack on a pet cleaves the enemy champion within 350 of the pet, and the enemy's other pets
  there; the attacked pet takes the attack, not Cleave too.
- Ravenous Hydra's Cleave heals through life steal ("benefits from life steal at 100% effectiveness");
  the others' doesn't.

The Hydras' actives already hit pets in their 450 radius. 93 items have every effect modeled (90
before). Tests (tests/items/effects.test.ts): each of the three cleaves a pet 300 units past the
champion for 40% AD and not one 700 past; an attack on a pet cleaves the champion beside it and
another pet, and not the champion 1,000 units away; a ranged holder cleaves for 20% AD.

The refresh (run 59) moved no entry in any matrix: plain stats weren't recomputed (no items), and
the 29,756 six-item and five-items-and-boots entries came out as before. The Hydras are not among
any champion's eight most frequent items, and no searched build holding one meets a pet champion, so
Cleave's new damage never reaches a scored fight. The search's quick estimate has no pets, so it
gives Cleave no value of its own either. The search took 106.7 processor-hours for six items (117.3
before) and 105.6 for five items and boots (93.2).

Still left out:

- **Titanic Hydra's Cleave on other enemies:** "in a cone in the direction of the primary target", whose
  length the item's text doesn't give.
- **Runaan's Hurricane's bolts:** "at up to 2 enemies in front of you", whose reach the text doesn't
  give either.
- **Heartsteel's Goliath** (0% to 30% increased size): the wiki's "Unit size" (revision 4046606) says
  size modifiers change the gameplay radius, "the most relevant to gameplay, as it determines the
  registering of most direction-targeted projectiles (skillshots) and the reach of the various
  edge-to-edge spells". The simulator keeps every champion's radius fixed, read in some 450 places, so
  kits' own size changes (Cho'Gath's Feast, Nasus's Fury of the Sands and others) are left out as well,
  apart from the attack range some of them grant explicitly.
## Celerity (27 November 2026)

The rune compiler checks 153 complete revisions and confirms the
client's 7% effectiveness and 1% additive movement bonus. The manual
selection audit checks 1,149,017 subsets up to six runes and accepts
26,255, including 2,597 with Celerity. Native cases cover the strict
5% threshold, signed flat changes, form switches, slow and cap order
and Cassiopeia's movement conversion.
[Rules](docs/runes/README.md#celerity) · [Timing evidence](docs/runes/MECHANICS_GAPS.md#celerity-movement-pools)

## Hail of Blades (27 November 2026)

The manual duel model uses native attack declarations, cancellations
and releases. The extra true damage is a separate proc on contact.
The source rules verify 90% melee and 60% ranged attack speed, three
initial attacks, two possible extensions, a three-second refresh
window and a ten-second cooldown after the effect ends. The pinned
damage curve continues to `376 / 17` at this simulator's level 20.
Each attack's damage also includes 12% bonus AD and 10% AP at release.

The tagged Garen reset grants a fourth attack in an ordinary duel.
Jhin retains fixed firing speed and preserves pre-rune AD for his
first projectile. The remaining kit-specific gaps are listed with
the modeled timing policies.
[Rules and example](docs/runes/README.md#hail-of-blades) · [Mechanics audit](docs/runes/MECHANICS_GAPS.md#hail-of-blades-windup-and-reset-eligibility)

## Nimbus Cloak (27 November 2026)

The compiler verifies 155 complete Wiki revisions and confirms the
three client movement rates, two cooldown cutoffs and the two-second
duration. The selection audit checks 1,391,842 subsets through six
runes and accepts 29,453, including 3,198 with Nimbus Cloak. Explicit
spell-only duels accept Nimbus Cloak and Celerity. Four champion
substitutions resolve to Nimbus Cloak. Native ghosted walking passes
champion bodies and respects terrain. This shared movement change
requires a fresh default matrix calculation.
[Rules](docs/runes/README.md#nimbus-cloak)

## Patch 26.23 (1 December 2026)

Dataset 16.23 is built from the 26.23 downloads (Data Dragon 16.23.1,
CommunityDragon 16.23). Every curated passage pinned at a wiki revision 26.23
changed was read again against the wiki's diff and re-pinned: 46 ability and
rule pages, 18 of the 193 rune source pages and the game-file excerpts whose
values moved (Galio's Shield of Durand, Naafiri's Darkin Daggers and Call of
the Pack). The rule pages (Assist, Kill, Combat status, Damage, Mana
regeneration and others) gained notes that no duel reads.

Seventeen kits quoted changed text; ten of them changed what the duel does:

- Mel's rework: Radiant Barrage's first bolt is 60 (+ 25% AP) and a hit on a
  champion takes up to a second off its cooldown; Rebuttal is a 400-radius
  nova that destroys enemy projectiles, shields and speeds her for 2 seconds,
  and sends a bolt back for each projectile it caught (up to 7) once it ends,
  rather than reflecting them; Solar Snare roots for 1 to 2.2 seconds by how
  far the orb flew. The nova is taken at its full radius from the start (the
  wiki gives no sizes for its expansion), and the root grows linearly with
  the orb's travel (the wiki gives its two ends).
- Akshan's Heroic Swing shots apply on-attack effects too, at 25%.
- Azir's soldiers apply on-hit and on-attack effects at 67%, not 50%.
- Annie's Tibbers hits for 30 / 50 / 70 (+ 10% AP), burns for 2.5 / 3.75 / 5
  (+ 1% AP), and has 150% of Annie's bonus health added to his own.
- Evelynn: a spell shield blocks Hate Spike's spikes and Last Caress but not
  their consumption of Hate Spike's marks; an Allure mark triggered by a basic
  attack on a shielded target is spent, its effects blocked; and Last Caress's
  shorter Demon Shade cooldown starts once its cast time ends. The engine has
  a new hook for the caster of a spell-shielded ability (onOwnAbilitySpellShielded).
- Tristana's Buster Shot stuns a displacement-immune target; only the
  knockback is stopped.
- Vel'Koz's Life Form Disintegration Ray starts after 0.25 seconds, ticks
  every 0.25 seconds with its first tick at once and the rest from 0.35
  seconds, ten ticks in all, as its maximum damage (950) holds.
- Maokai's Sapling Toss has no damage cap against non-champions.
- Rengar's camouflage lasts all of Thrill of the Hunt (the 14-second cap was a
  bug, fixed).
- Locke's Soul Ignition lasts 5 seconds, not 6.

The others moved numbers the kits read (Naafiri's 22% AD, Shaco's 20 – 35
backstab, Sett's Knuckle Down, which now states the attack's own 100% AD in its
value) or wording only (Aphelios, Aurelion Sol, Rengar's Ferocity, Seraphine,
Yasuo's pinned revision). Items: Voltaic Cyclosword's Firmament deals 8% /
6% of current health (was 9% / 7%), and Overlord's Bloodmail's 40 AD and 0 –
10% Retribution come from the data. The adaptive-shard item review was renewed
for the 16.23 catalog; neither change touches it.

Cho'Gath's Rupture is back to a 250 radius: a wiki edit in August halved it
to 125 as a guess, and November's revision reverted it. 16.20 and 16.21 played
the halved radius. The golden matchup "Gwen beats Cho'Gath (clear)" was
reviewed on 16.20 with it; with the full radius Cho'Gath won (-0.20 for
Gwen). The engine already kept out an ability cast from beyond Hallowed Mist,
but Gwen raised the mist only on cooldown, after the opening Rupture. She now
raises it against an immobilizing or heavy ability (a tenth of her health)
cast from beyond its 480 radius, as the game lets her block Rupture: Gwen
beats Cho'Gath by +0.41 again (confirmed by the project owner, who notes the
mist blocks Rupture from outside).

Each champion's rune page is searched again for 16.23 on GitHub's runners
(`.github/workflows/rune-pages.yml`, 20 parts) with 16.21's build matrix,
since 16.23's own is computed with those pages; then the three matrices are
refreshed.

## The 16.23 refresh with the new pages and archetype routes (5 December 2026)

The rune pages are searched again ([run 47442128469](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/47442128469)) with the fixes of 4 December: every keystone first screened with runes that work and its best secondary path, and Jack of All Trades read from stored pages. Against the builds of the 3 December refresh, 160 of 173 pages changed and 62 keystones, most between Lethal Tempo, Press the Attack and Conqueror. Precision keystones lead still, on 149 pages (145 before): Lethal Tempo 68, Conqueror 42, Press the Attack 34. No page takes Electrocute, Dark Harvest or Summon Aery, and the four with Grasp of the Undying changed keystone. Ten pages take Jack of All Trades: Akali, Braum, Cassiopeia, Fiora, Hwei, Qiyana, Samira, Viktor, Yasuo and Yuumi.

Dataset 16.23 is then refreshed in full ([run 47465003431](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/47465003431)), 10 hours 29 minutes from start to end (7 hours 16 minutes on 3 December), with these pages, and the two build matrices with the build search's crit and ability-power routes. Against the 3 December results, the mean change of a pairing's score is 0.14 (plain stats, where only the pages changed), 0.25 (six items) and 0.24 (five items and boots), and the winner changed in 9.2%, 15.5% and 14.5% of pairings.

The routes changed the builds:

| Sides whose build holds | Six items | Five items and boots |
|---|---|---|
| Three critical-strike items or more, of physical champions' sides | 38% (26% before) | 36% (22%) |
| Three ability-power items or more and none with attack speed, of magic champions' sides | 27% (7%) | 25% (5%) |
| Guardian Angel | 78% (80%) | 81% (83%) |
| Terminus | 58% (69%) | 60% (72%) |
| Infinity Edge | 27% (21%) | 24% (18%) |
| Lord Dominik's Regards | 15% (9%) | 10% (5%) |
| Guinsoo's Rageblade | 24% (30%) | 23% (29%) |
| Nashor's Tooth | 18% (26%) | 13% (20%) |

The crit builds are players' kind: Yun Tal Wildarrows and Infinity Edge in nine of ten, with Lord Dominik's Regards or Mortal Reminder in most, and Guardian Angel. The ability-power builds aren't players' burst builds: Zhonya's Hourglass in three of four, with Frozen Heart, Riftmaker, Archangel's Staff and Guardian Angel, while Luden's Echo is in no side's build, Shadowflame in 1% and Rabadon's Deathcap in 5%. Veigar takes one in 15 of his 171 pairings (14 with boots), and his average score falls, from 0.05 to 0.02 (0.11 to 0.04 with boots): his page, Lethal Tempo with Absorb Life and Legend: Bloodline, was searched against his on-hit builds, and his builds then against that page.

Agreement with players moved little. A champion's keystone is that of players' highest-win page for 18 champions (25 before; the ten lost are swaps between Precision keystones), and its primary path for 60 (60). For 89 champions none of the six items the model gives most often is in players' highest-win build (86 before), and 90 with boots (97); the two share 0.74 items on average (0.73), and 0.75 with boots (0.68). Against lolalytics' lane win rates, over the 6,054 lane matchups with 1,000 games or more, the rank correlation stays about 0.07 in each matrix (0.072, 0.071 and 0.077; 0.077, 0.067 and 0.075 before), and by champion 0.10 to 0.12 (0.09 to 0.13). The routes changed the builds the fights choose, not the fight they are chosen for: a level-20 fight to the death between full builds still rewards Guardian Angel and sustained damage ([4 December](#real-builds-and-pages-in-our-own-fights-4-december-2026)).

The refresh's pairings took 6.1 processor-seconds (plain stats), 89.3 (six items) and 89.5 (five items and boots), against 5.3, 59.0 and 60.3 on 3 December (each run's mean over its shards). The build matrices' pairings took half as long again. Plain stats, without a build search, took 15% longer too, so the runners or the pages account for part of it; in local timings the routes added about two fifths. The planner's pairing costs are this refresh's now (pipeline/sim/ciPlan.ts), so a full refresh of all three matrices makes the most shards the planner allows, 200, of about 57 minutes each.

## Real builds and pages in our own fights (4 December 2026)

Against lolalytics' 16.23 statistics, the model's page has the same keystone as players' highest-win page for 25 of 173 champions, and for 97 champions none of the six items the model gives most often (five items and boots) is in players' highest-win build (the three core items and the highest-win fourth, fifth and sixth). To see why, 120 same-lane pairings (lolalytics' matchups with 837 to 13,014 games, 2,867 at the median) were played in our own fights with each side's model build and page swapped for players' highest-win build and page from lolalytics' public build pages (4 December 2026): the three core items, then the most played fourth, fifth and sixth that the build rules allow. Summoner spells stayed the model's. The model's own fights reproduced the stored scores within 0.01 in 116 of 120 pairings.

| Swapped in (240 sides) | Worse in our fights | Better | Won fights lost / lost fights won |
|---|---|---|---|
| Players' items and page | 126 | 58 | 72 / 20 |
| Players' items only | 119 | 63 | 64 / 20 |
| Players' page only | 105 | 25 | 31 / 4 |

(Worse or better by more than 0.02; a fight changes hands when its score moves by more than 0.5.) Players' builds lose 0.3 to 0.4 in every all-in scenario and break even in short trades and escapes, and their all-ins are shorter: 11 seconds on average, against 16 with the model's builds. With players' builds and pages on both sides, the scores agree a little better with lolalytics' win rates (Spearman +0.15, against -0.03 for the model's own; the favoured side agrees in 59% of pairings, against 52%).

What it shows, largest first:

1. **The fight we score rewards what the model builds.** About 80% of all-ins end in a kill, and a fight to the death between level-20 full builds rewards damage times staying power over some 16 seconds. Guardian Angel, a second life worth about 1,300 to 1,500 health at level 20, is in 83% of five-items-and-boots builds. Basic attacks can't be dodged and land more than twice a second, so Terminus, Yun Tal Wildarrows, Guinsoo's Rageblade and Blade of the Ruined King out-damage ability rotations: 63% of magic champions' builds hold three attack-speed items or more, and 23% three ability-power items. What players pay for (first-item power, lane poke, two-second burst, teamfights) isn't in this fight. The items themselves check out: Guardian Angel and Terminus match their wiki text. Weighting the scenarios differently doesn't help: across the 6,054 lane matchups with 1,000 games or more, every scenario's score correlates 0 to +0.08 with lolalytics' win rates, and the matrix without items (+0.077) as well as the full builds (+0.075).
2. **The page search ranked the keystones unfairly.** Every keystone was first screened with its path's first rune in each row and its path's first allowed secondary with that path's first pair, and only the two best were searched further. Domination started with four runes without a duel effect (Sixth Sense, Treasure Hunter, and Inspiration's Hextech Flashtraption and Time Warp Tonic), Precision with five that work (Absorb Life, Legend: Alacrity, Coup de Grace, and Sorcery's Axiom Arcanist and Transcendence), which cost Electrocute 0.09 to 0.20 in its first screen. With runes that work, Kayn's Hail of Blades page screens 0.384 against 0.389 for his stored Press the Attack page.
3. **Pages one step behind their builds.** A dataset's pages are searched with the build matrix that existed before them, then the matrices are refreshed with the pages. After pull request #62's merge (2 December), the page workflow also ran on main, against the merged builds, and committed pages the merged results weren't computed with; this branch kept its own pages, with which its matrices were computed. Against the current builds, Diana's stored page screens 0.12 and her best Hail of Blades page 0.19. The lag is in the method: the pages are searched against the builds before them, and the builds then move with the pages. Searching the two in turns until both settle would take a full refresh a turn (about seven hours); this batch searches the pages once against the current builds, then refreshes the matrices with them.
4. **Runes our fights can't value.** 89 of the 173 players' pages hold one: runes without a duel effect (Cash Back on 38 pages, Treasure Hunter on 17, Sixth Sense on 16), Triple Tonic (25 pages), which does nothing at level 20 with a full build but for Udyr, and Jack of All Trades (14 pages), which threw whenever a stored page held it: its adaptive force needed the champion's adaptive type, which the stored pages' state didn't give, so the page search scored every page with it as unusable.
5. **Builds the search never tries.** For 37 of 240 sides (15%), players' build and page beat the model's by more than 0.1 in our own fights, mostly marksmen's and Tryndamere's crit builds (Tryndamere against Malphite +1.60, Zeri against Sivir +1.56, Draven against Kai'Sa +1.17) and mages' ability-power builds (Ekko against Diana +1.11, Xerath against Vex +1.09, Karthus against Hecarim +0.74). The quick estimate proposes neither, and the build search's profiles, by the gold value of each profile's stats, never make a crit route of them: Infinity Edge's attack damage outweighs its critical strike chance. This is an upper bound, since the other side would answer those builds: Malphite's answer with Frozen Heart holds Tryndamere's crit build to -0.83.
6. **Skillshot dodging matters little.** Twice or three times the reaction time moves mages' gap with players' builds only from -0.34 to about -0.25.

Fixed in this batch:

- **The keystones' first screen** (pipeline/runes/pageSearch.ts) starts every path with its first runes that have a duel effect in each row (a row with none keeps its first, as Domination's second row does), and with the secondary path that does best with the path's first keystone, each secondary with its first pair of runes with duel effects. The refinement's secondary step uses those pairs too. The first keystone of each path is screened with each of its four secondary paths, three screens more a path: about 155 pages a champion instead of 140 (151 to 157 for Darius, Ahri, Veigar and Kayn, against 138 to 142).
- **Jack of All Trades** takes the champion's own adaptive type (the champion record's, on the fighter) when the stored state doesn't give one, so pages may hold it.
- **Crit and ability-power routes** (pipeline/items/search.ts): each side of a build search adds the estimate's best build of the kind its champion's damage calls for, for the fights between routes to compare: three critical-strike items or more for a physical champion (Yun Tal Wildarrows' passive counts), three ability-power items or more and nothing with attack speed for a magic one. The other side's routes answer the estimate's best builds, not this one, and unanswered it looks better than it is: Tryndamere's crit route beat Malphite's routes by +0.72 (-0.84 without it), and Twitch's lifted him against Jayce from -0.76 to -0.16. So a side that takes it, in either choice of routes, is answered: the other side adds its best answer to it by the estimate, and the sides choose again (Tryndamere -0.83, Twitch -0.76). In 36 five-items-and-boots pairings, 24 drawn at random and 12 among those players' builds won, the route was new for 53 of 72 sides (one of the three routes already for the rest), a side took it and was answered in 17 pairings, and 10 sides ended on it: crit for Sett against Akali, Lucian against Kog'Maw, Tryndamere against Sona, Talon against Lillia, Udyr against Aatrox, Miss Fortune against Kalista, and Yunara and Vayne against each other; ability power for Gwen against Yorick and Nunu against Vex. Lucian, Vayne and Yunara trade Zhonya's Hourglass (Vayne and Yunara Nashor's Tooth too) for Infinity Edge with Lord Dominik's Regards, Mortal Reminder or Phantom Dancer, and Gwen Nashor's Tooth, Terminus and Guinsoo's Rageblade for Rabadon's Deathcap, Shadowflame and Void Staff, closer to what players build. The score moved by more than 0.02 in 7 of the 36 pairings: Sett +0.48 against Akali, Yunara -0.47 against Vayne, Lucian +0.22 against Kog'Maw. Choices between the other routes move too: a side may hold a build against a route the other side doesn't take in the end (Nocturne against Yasuo, -0.16 to -0.32), and the summoner spells are chosen for the first choice's builds (the score moved by more than 0.02 in 4 of 12 more pairings drawn at random: Katarina ends on another of her routes against Evelynn, +0.26 to +0.80, and Xayah on her answer to Sion's crit route, -0.13 to +0.61). The search took 41% longer over 28 of the 36 pairings, timed in other runs than their searches without the routes (26% for the median pairing; each process's first is left out, as it warms up), and 45% longer over 10 of the 12 more, timed in the same process as their searches without (38% for the median; Karma against Singed, 79 to 203 seconds). Answering every archetype route, taken or not, took 72% longer over the 28 for the same corrections, and leaving them unanswered 18%.
- **The page and refresh workflows** no longer start on main: a merge brings their request there with the results it asked for.

With these, the 16.23 pages were searched again against the current builds, and the three matrices refreshed with the new pages and routes ([5 December](#the-1623-refresh-with-the-new-pages-and-archetype-routes-5-december-2026)).

Triple Tonic stays out of the page search: it does nothing in a level-20 duel but give Udyr a 21st point, which his kit holds apart (docs/runes/README.md). The bigger lever is the fight scored. Players' win rates come from whole games, and this duel is a level-20 fight to the death between full builds; a duel earlier in a game (a lower level, one or two items) beside it would come closer to what players pay for, but real earlier levels were set aside by the project owner on 2 December (roadmap step 9), so the late duel stays the frame.

## The 16.23 refresh with level-20 stacks (3 December 2026)

Dataset 16.23 is refreshed again in full on GitHub Actions ([run 47070695145](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/47070695145)), 7 hours 16 minutes from start to end, with the level-20 stacks, Sion's 1,800 Soul Furnace health, Veigar's cage-then-meteor fix and the pages searched again with the 0.02 margin (only 10 pages changed from the morning's 16.23 pages: Thresh Aftershock, Nasus Fleet Footwork, Smolder Stormraider's Surge, Veigar Lethal Tempo, Kindred Conqueror, Aurelion Sol Deathfire Touch, and four without a keystone change).

Against the previous 16.23 results, the mean change of a pairing's score is 0.19 (plain stats), 0.27 (six items) and 0.26 (five items and boots), and the winner changed in 12.4%, 16.6% and 16.7% of pairings. The champions whose starting stacks rose move most: Senna's average score +0.83 (plain stats) and +0.77 (five items and boots), Thresh +0.70 and +0.61, Kindred +0.30 and +0.28, Swain +0.29, Veigar +0.26 and +0.34 (-0.23 to +0.11 with five items and boots). The rest move as their opponents do, by at most about 0.3 on average.

The builds stay where the fights put them: Guardian Angel in 80% of six-item and 83% of five-items-and-boots sides, Terminus 69% and 72%. Veigar's routes, chosen by the quick estimate, still hold Terminus, Guardian Angel and Nashor's Tooth in most of his pairings; a mage build that fights better against some opponents (Luden's Echo, Rabadon's Deathcap, Void Staff) isn't among the routes the fights compare.

## Why Precision keystones and Guardian Angel lead (3 December 2026)

With the level-20 stacks, the 16.23 page search still gave 136 of 173 champions a Precision keystone (Lethal Tempo 64, Conqueror 38, Press the Attack 34) and none Electrocute, Dark Harvest or Summon Aery, and the build matrix gives Guardian Angel to 83% of sides, Terminus to 73% and Yun Tal Wildarrows to 57% (16.21 the same). Investigated before the refresh:

- **Veigar's Dark Matter fell before his cage's stun.** The cage rises 0.5 seconds after its cast; Veigar cast Dark Matter in between, as the default policy casts any ready ability, and its hit chance, settled at the cast, saw a rival free to walk out (95% to miss). From melee range, his spacing between attacks also walked him back toward the cage's center, drawing the rival into its safe interior before it rose. Veigar now holds Dark Matter while a cast cage stands and hasn't caught the rival, and stands still until it rises. With 16.23's stored builds and pages against Garen, his score goes from -0.51 to +0.35, and his calibration fight's damage share from 0.60 to 0.76 of the reference's. The other champions that chain crowd control into damage (Lux, Morgana, Zyra, Syndra, Ahri) land it first or in time.
- **Guardian Angel and Terminus are the fights' choice, not only the estimate's.** In 40 sampled pairings whose stored build holds Guardian Angel, putting the quick estimate's next item in its place lost 0.25 on average in every scenario played (better by more than 0.02 in 8); for Terminus, 0.09 (7 of 40). A fight to the death between level-20 full builds, about 20-25 seconds with Guardian Angel's 4-second resurrection and Zhonya's stasis in it, rewards a second life and sustained damage over burst: Electrocute fires once every 25 seconds, Lethal Tempo and Conqueror on every attack. That is the duel this project models; it isn't a trade or a teamfight.
- **Electrocute works** (once per 25 seconds, on three distinct hits). With a mage build (Luden's Echo, Rabadon's Deathcap, Zhonya's Hourglass, Void Staff, Shadowflame), Veigar does better with Electrocute (-0.39) than with Press the Attack (-0.54) against Garen's build, but the build search's routes, all holding Guardian Angel and Terminus by the estimate, never fought that build: with Veigar's combo fixed, his routes are searched again.

## Stacks collected by level 20 (3 December 2026)

Kits that grow over a game now start a duel with what a level-20 full build (about 25-30 minutes) has collected, as the project owner gave them: Veigar 350 Phenomenal Evil (about 100 every 10 minutes; was 0), Senna 120 Mist (0), Swain 60 Soul Fragments (0), Kindred 10 Marks (0), Sona 120 Accelerando, its cap (0), Thresh 150 souls (0; a new option), Nasus 600 Siphoning Strike stacks (300), Smolder 315 Dragon Practice (225), Aurelion Sol 300 Stardust (200) and Sion 1,800 Soul Furnace health (1,000). Each stays an option.

Sion was first given 2,000, and Trundle then lost to him by 0.006, where the project owner has Trundle winning by 0.91%. The model turns between 1,850 (Trundle +0.22) and 1,900 (-0.006), so Sion's default is 1,800, below that turn (Trundle +0.25), at the project owner's choice. Subjugate was checked against the wiki on the way: 30% of Sion's maximum health over its cast and 4 seconds, and 40% of his armor and magic resistance stolen.

The re-searched rune pages had kept unlikely keystones (Lethal Tempo on Veigar), and the search wasn't to blame: with every keystone's page refined, Veigar did better hitting than casting, at 0 stacks and so with little ability power. At 350, his scores in the same screens rose by about 0.4 to 0.9 and mage keystones came within reach. The pages are searched again with these starting stacks.

## Stable rune pages, and checkpoints that survive a kit fix (2 December 2026)

The page search keeps a champion's previous page unless another beats it by more than 0.02 in average screen score (-1 to 1, `PAGE_MARGIN`, pipeline/runes/pageSearch.ts). The previous page is screened in the same fights and searched from like the best keystones, so a page changes only when another is clearly better. Moving from 16.21 to 16.23 without it, all 173 pages changed and 120 keystones, several to unlikely choices, and most of the 11-16% of pairings whose winner changed followed the pages rather than the patch. The 16.23 pages are searched again with 16.21's as the previous ones (`previousFrom`), with 16.23's own builds.

Refresh checkpoints are keyed by each pairing's inputs (pipeline/sim/pairKeys.ts), as finished results already were for reuse: the directory by the shared key (code, prices, runes, catalogs), and each checkpoint holds both kits' keys and counts only while they are unchanged. A kit fixed during a refresh then recomputes that kit's pairings and resumes the rest; the 16.23 refresh's Mordekaiser fix, keyed by a fingerprint of every input, had cost a full second run.

## Patch 26.23: the 16.23 refresh (2 December 2026)

Dataset 16.23 (patch 26.23) is refreshed in full on GitHub Actions ([run 46865356174](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/46865356174)): 14,878 pairings in each of the plain-stats, six-item and five-items-and-boots matrices, 190 shards on the free plan's 20 runners, 7 hours 4 minutes from start to end. It is the first refresh with the bundles, the shared thread queue and the queued forty-minute shards, and with every champion's 26.23 rune page. An earlier run (46794255733) stopped on Jhin vs Mordekaiser: Realm of Death divided Jhin's stolen attack speed by his attack speed ratio of 0, fixed in the kit; its checkpoints couldn't be resumed, being keyed by every input (kits included), so the refresh ran again in full.

Against 16.21, the mean change of a pairing's score is 0.18 (plain stats), 0.26 (six items) and 0.24 (five items and boots), and the winner changed in 11.1%, 15.9% and 14.7% of pairings. Most of it follows the rune pages rather than the patch: all 173 stored pages changed and 120 changed keystone, among them champions with no change of their own in 26.23 (Diana Stormraider's Surge to Lethal Tempo, Alistar Hail of Blades to Lethal Tempo, Xayah Grasp of the Undying to Conqueror, Tryndamere Lethal Tempo to Grasp, Nocturne Lethal Tempo to Stormraider's Surge), and several of the new keystones are unlikely choices (Veigar and Katarina Conqueror, Rakan Stormraider's Surge). The page search's choice between pages that score about the same is unstable from one dataset to the next; keeping the previous page unless another beats it by a margin is the planned remedy. The champions whose own data or kit changed in 26.23 move with them: Locke (-0.47 to -0.69, six items), Mel (-0.21 to +0.03), Gwen (-0.13 to +0.07, her Hallowed Mist against abilities cast from beyond it) and Maokai.

The planner's pairing costs are measured on this refresh: 5.3 processor-seconds a plain-stats pairing (6.7 on 26.20, before today's speed work), 55.3 a six-item one and 61.8 a five-items-and-boots one (21.8 and 22.9 on 26.20, before the build search chose rune pages and summoner spells).

## Hubris's Eminence (2 December 2026)

Hubris's Eminence is modeled: a takedown grants "15 (melee) / 10 (ranged) (+ 3 (melee) / 2 (ranged) per stack) bonus attack damage for 90 seconds", and each takedown a permanent stack. A duel is taken as fought soon after a takedown, by a level-20 full build: the bonus active for the whole fight, from 10 stacks by default (45 bonus AD melee, 30 ranged), chosen with the project owner. Both are options (`stacks`, and `active` 0 for no recent takedown). The bonus counts as bought AD, so the adaptive shard sees it, as Mejai's Soulstealer's pre-fight Glory. Counted for a 1v1, 114 of 116 items now have everything that can act in one modeled: only Runaan's Hurricane's bolts and Titanic Hydra's cone, on pets, are left out. Against most champions they are exact: their damage to other enemies has nothing to hit. Played in fights, untargetable units (Azir's Sand Soldiers, Illaoi's Tentacles, Jhin's Lotus Traps, Maokai's Saplings, Syndra's Dark Spheres, Zed's Shadows) and units that die to a number of hits (Gangplank's Powder Kegs) are never hit by area damage, and Kalista, Kled, Nidalee, Orianna, Quinn, Senna and Teemo have no pets in fights; Wukong's Decoy and LeBlanc's Mirror Image can be hit, but damage to them is inconsequential (the project owner, from the game; the Hydras' Cleave, modeled, hits them as it does). The gap is against the 9 champions with units the two items can hit: Annie, Elise, Heimerdinger, Ivern, Malzahar, Naafiri, Shaco, Yorick and Zyra. The item report lists effects that can't act in a 1v1 apart, as having no effect, not as gaps (`noDuelEffect`).

Reviewed with the project owner and left out as useless in a 1v1: Bastionbreaker's Sabotage, Death's Dance's Defy, Endless Hunger's Feast and Hexoptics C44's Arcane Aim (a kill or takedown ends the duel), Horizon Focus's Focus (it marks only champions near the one Hypershot already marked), Hullbreaker's Boarding Party (minions), The Collector's Taxes (gold) and Umbral Glaive's Blackout (wards).

## Heartsteel's Goliath (2 December 2026)

Heartsteel's Goliath is modeled: "Gain 0% – 30% (based on maximum health) increased size", which the wiki's Unit size page (revision 4046606) gives as "+3% per 1000 maximum health, maximum 30%", and size scales the gameplay radius: the hitbox, and the reach of basic attacks and edge-to-edge spells ("The latter in particular add both the caster's and the target's gameplay radius to their effective reach"). Size modifiers add (`ItemDefinition.size`); the holder's gameplay radius is set once, from maximum health at the fight's start (base and bought health, and Colossal Consumption's stacks from before the fight). Health gained during the fight doesn't grow it, and kits' fixed reach numbers don't follow it. A level-20 holder with about 3,300 maximum health is 10% bigger (65 radius to 71.4); at 10,000, 30%. 94 of 116 items then had every effect modeled, counting effects that can't act in a 1v1 as left out (see Hubris's Eminence, above, for the count by what a 1v1 can contain).

Left as they were, for want of a current source: Runaan's Hurricane's bolts and Titanic Hydra's cone to other enemies (in a duel only pets). Wind's Fury's tooltip gives the bolts "in front of you" (180°) and no range; the item pages' ranges (375, 700) are old versions'.

## Faster refreshes, the same results (1 December 2026)

The fight engine and the refresh got faster without changing a result. A benchmark of 60 plain-stats matchups and two full build searches (Jax against Darius, Lux against Garen) writes every score, scenario and build; after each change its output was compared byte for byte with the output before any of them, and was the same.

| Change | Plain stats | Build searches |
|---|---|---|
| Before | 69.6 s | 39.2 s |
| Stats derived once per decision (`withSettledStats` around perceiving and choosing) | 64.6 s | 32.5 s |
| Each unit's stat cache on the unit; crowd control read in one pass; the stat allocation valued in one scope | 61.1 s | 32.8 s |
| Run as a plain JavaScript bundle with a larger young generation (the workflows) | 52.2 s | 28.6 s |

Timings on one shared machine vary by about 5%. The bundles were also checked on real work: a plain-stats shard (10 pairings), a build shard (4 pairings) and Annie's rune page search wrote the same checkpoints and page as tsx, apart from the build checkpoints' recorded seconds. Pairings are now keyed by code as it runs (compiled, without comments or types), so an edit that only touches comments or types reuses every stored pairing.

Then, also without changing a result:

- Threads take pairings from a shared queue instead of fixed shares; a plain-stats shard computed on four threads this way wrote the same results as on two threads before.
- Shards are about forty minutes of computing (`TARGET_SECONDS`), more of them than the 20 jobs that run at once: the rest queue, each taken by the first free runner. The resumed 26.23 refresh's five-items shards, 1,488 pairings each, took 154 to 320 minutes on different runners; with long shards the slowest runner set the refresh's length, or stopped it at the time budget.
- `computeDerived` totals every stat status in one pass instead of one pass per stat, adding in the same order from zero.
- The rune page search keeps a stored page whose search inputs are unchanged (`pageKey`). Annie's page, searched and stored, was kept by the next search, entry for entry.

Tried and left out: keying a kit by the record fields it reads while compiling, to skip wiki edits it ignores. Kits read the wording too, in their evidence checks, so the key kept 59 of 173 kits across 26.21 → 26.23, against 60 for the whole records.

Left out, because each could change results unnoticed: a change counter in place of checking each unit's stat inputs (every in-place change to a status or stat, across the engine and the kits, would have to bump it), and reusing hook contexts or making them a class (kits spread contexts with another enemy and keep them across ticks). The shard limit stays at 20: the repository's plan runs 20 jobs at once, and the 4-core runners are already used on 4 threads.

## The adaptive shard with Rabadon's Deathcap and four other items (1 December 2026)

The adaptive shard picks AD or AP once, at the start of a fight, by comparing purchased bonus AD
with AP, so it rejected the five items whose passive AD or AP the purchases miss, and a page with
it (125 of 173 stored pages) searched builds without them. Each item module can now say what its
passive adds to that comparison at the fight's start (`ItemDefinition.adaptive`, gathered as
`FighterSpec.adaptiveStart`): Rabadon's Deathcap's Magical Opus as 30% more AP, Overlord's
Bloodmail's Tyranny as 2.5% of the purchased bonus health in AD (Retribution gives none at full
health). Mejai's Soulstealer's pre-fight Glory was already a purchased-style bonus; Blackfire
Torch's 4% more AP while its burn runs gives none at the start; Hubris's Eminence isn't modeled.
With the comparison complete as the model plays it, the adaptive review accepts all five, and
the build matrices' searches for those pages may take them. The choice isn't made again during
the fight, as the game does when the two stats cross; a cross needs nearly equal AD and AP.

## Jack of All Trades and Magical Footwear in the stored pages (1 December 2026)

The page search left out Jack of All Trades and Magical Footwear, which read the held items, as a
stored page is equipped before the build it is searched or played with. The item equip now records
the held items on the fighter (`FighterSpec.heldItems`), and a stored page's options ask both runes
to read them when the fight starts (`heldItems: "build"`), so the page search may choose them and
each build the build search tries plays them with its own items. Without items (the plain-stats
matrix, the browser) both do nothing. Jack's adaptive force relies on the adaptive review the page
already needs. (Until 4 December a stored page holding Jack threw: its adaptive force needed the
champion's adaptive type, which the stored page's options didn't give, so the page search never
chose it; see "Real builds and pages in our own fights".)

## First in-game measurements (1 December 2026)

Six damage cases recorded in the Practice Tool (docs/MEASUREMENTS.md), at
level 20 with every ability at its maximum rank, no items and the protocol's
rune page, against a dummy at 10,000 health, 0 armor and 0 magic resistance,
all agree with the model within the game's whole-number display: Garen's
basic attack 157 (model 157.5), Jinx's minigun attack 118 (118.0), Annie's
Disintegrate 260 (260.0), Darius's Decimate by the handle 139 (139.0, and no
Hemorrhage, as the wiki says of the inner radius), Ezreal's Mystic Shot 294
(293.9) and Brand's Sear 190 then 200 of Ablaze over four seconds (390.0).
Together they check level-20 base stats and attack damage, physical and magic
ability damage with their ratios, an ability that applies on-hit effects, and
a percentage-of-maximum-health burn. They were recorded on game version
26.23, two patches past this dataset's 26.21; the parsed 26.23 data (the
patch rehearsal of 30 November) changes none of the six measured abilities or
base stats (Garen's Judgment has new text only; Annie's Tibbers and Ezreal's
Essence Flux and Trueshot Barrage change, but none of the measured abilities
do), so the comparison holds. The timings and five of the other damage cases are still to
record.

## Annie measurements: resistances, penetration and items (1 December 2026)

Seven more Practice Tool cases on game version 26.23, each changing one thing
from the basic ones, with Annie at level 20 against a 10,000-health dummy:

| Case | Game | Model |
|---|---|---|
| Basic attack | 102 | 102.1 |
| Basic attack, dummy at 100 armor | 51 | 51.1 |
| Disintegrate, dummy at 100 magic resist | 144 | 144.4 |
| Disintegrate with Void Staff, 100 magic resist | 227 | 227.0 |
| Disintegrate with Liandry's Torment, burn included | 928 | 920.0 |
| Basic attack with Blade of the Ruined King | 742 | 742.1 (was 733.6) |
| Disintegrate, then an attack with Lich Bane | 564 | 563.7 |

They check the damage formula against armor and magic resist, flat
percentage penetration (Tibbers' 20% passive, and Void Staff's 40% on top of
it, multiplied), an item's AP in an ability's ratio, a percentage-of-maximum-
health burn, a percentage-of-current-health on-hit, and an empowered attack.

One disagreed, and it is fixed. The model applied a basic attack's on-hit
effects after its damage, so Blade of the Ruined King's Mist's Edge took 6% of
the dummy's health after the attack (591.5). The game computes them together:
the owner's reading split the 742 as 142 from the attack and 600 from the
item, 6% of the full 10,000. A basic attack's on-hit effects now read the
target's health at contact (`Unit.hpAtContact`). This moves every fight with
an on-hit share of current health a little in that item's favor.

Liandry's Torment agrees within tolerance (928 against 920, allowed 9.3), but
its split does not quite: the owner read 620 from the item, the model has
612, 600 of burn and 12 from Suffering's 2% per second in combat. The game's
extra 8 may come from when Suffering's seconds start counting (the model
counts whole seconds since the fight's combat began); one case isn't enough to
change it on.

## Rune pages in the plain-stats matrix and the browser (1 December 2026)

The plain-stats matrix now plays each champion's stored page too, with the
same code the browser replays it with (`runes/pageData.ts`), so a live fight
matches the stored one: Fiora against Darius gives -0.745 in both, Udyr
against Heimerdinger +0.815, Ahri against Garen -0.547. Refresh run 80
recomputed all 14,878 pairings: scores moved by 0.160 on average (median
0.011), and 1,197 pairings (8%) changed winner past ±0.05 either way. By
champion, Rengar gained most (+0.31 on average over his pairings), then Bard,
Brand, Braum and Shen; Diana lost most (-0.26), then Kennen, Kassadin,
Vel'Koz and Teemo. The browser's settings can turn the pages off (its duels
then run again without runes), and stat shards chosen there replace a page's
shards.

## Ranking stability under scenario weights (30 November 2026)

The six scenario weights are a reading of what matters in a lane, not a
measurement, so the picker now shows how far each ranking depends on them.
Every pick's scenario scores are reweighed under 400 seeded weightings, each
weight between half and double the one set, and the pick's rank range (the
middle 90%) is shown under its name, with how often it stays ahead of the
pick below. On the five-items-and-boots matrix, before the plain-stats pages
and the build search's second choice, only 5% of the top-ten picks across all
173 enemies keep their exact place over that range, and a top-ten pick's
range spans 7 ranks on average: against Darius, Kayle stays first, while
Corki ranks anywhere from 4th to 7th. Small score differences between
neighbours are mostly a matter of weighting. The reweighing keeps each kit
variant the weights set chose (Udyr's rank split may pick another under
others).

## The build search's second choice (30 November 2026)

The rune-page refresh showed that the build search often took a build that
another of its own routes beat. Rerunning the search on 24 sampled pairings
(48 sides) and fighting each side's routes against the other side's final
build and spells, every scenario played: a route beat the chosen build by
more than 0.05 for 13 sides, by 0.116 on average over all 48. The choice was
the problem, not the routes: the previous matrix's build beat every route
for only 2 of 46 sides. Three things made the choice miss:

- The route screen plays only the all-in scenarios, with one branch each.
  One branch counts an uncertain decisive skillshot by its expected value
  instead of playing both outcomes; for Poppy's previous build against
  Volibear it turned three won all-ins into three lost ones. On 60 final
  pairings the one-branch all-ins were 0.056 from the full ones on average.
- The routes were chosen before the summoner spells, which then change the
  fights (Cleanse, Exhaust, Barrier).
- Every step gives the enemy side the last answer, so the side choosing
  first (the champion earlier in the alphabet) took most of the misses.

Tried on the same pairings: playing every scenario in the route fights
(0.100, at almost twice the time); choosing again with the spells, every
scenario played (0.074); taking best answers in turn until they settle
(0.065, but 7 of 7 misses on the first side, as the enemy moved last in
cycles); and repeating the spells and the second choice until both hold
(0.077, slower). Kept: after the spells, the routes fight again with them,
every scenario played; each side in turn takes its best answer while that
settles, and when the answers go round a cycle both sides take their best
worst cases instead, so neither has the last word; builds that change take
their spells again (`settleRoutes`, pipeline/items/search.ts). A route beats
the choice by more than 0.05 for 8 of 48 sides (0.074 on average), the
previous matrix's build for 5 of 46 (9 before), for 31.0 seconds a pairing
instead of 27.5. Most of the misses left are cycles, where any one pair of
builds leaves one side an answer.

Its refresh (runs 77 to 79, which also made refreshes resumable: shards now
stop at a time budget and upload, and a run can start from another's
checkpoints) moved both build matrices' scores by 0.155 on average (median
0.024), changed the winner of 8% of pairings (1,142 with six items, 1,159
with boots, past ±0.05 either way) and gave about 55% of the sides other
builds. The champion earlier in the alphabet, the side that chooses first,
still averages slightly below zero (-0.044 with six items, -0.025 with boots,
from -0.047 and -0.029), so a small first-mover disadvantage remains.

## Rune pages in the build matrices (30 November 2026)

Both build matrices now play each champion's stored page: the build search
finds each side's items and summoner spells around it, and each side's page
acts on the other. A side whose page compares purchased AD with AP (137 of
173 pages) searches without the five items the adaptive review rejects
(Rabadon's Deathcap, Overlord's Bloodmail, Blackfire Torch, Mejai's
Soulstealer, Hubris), and without Sterak's Gage when its forms differ in
base AD. Refresh run 75 computed all 14,878 pairings of each matrix again.

| | six items | five items and boots |
|---|---|---|
| Mean score change | 0.280 | 0.263 |
| Median score change | 0.074 | 0.066 |
| Pairings that changed winner | 2,574 (17%) | 2,435 (16%) |

Most of the change is the build search, not the pages. On 79 sampled
pairings with the previous builds and spells held fixed, the pages alone
moved scores by 0.137 on average (median 0.020) and changed the winner of 6.
The rest comes from the search settling on other builds. That search is not
exact: against the other side's final build, a side's previous build did
better by more than 0.05 for 20 of 77 sampled sides (by 0.59 on average).
The reverse check, without pages, with the previous matrix as the choice and
the new builds as the alternatives, found the same for 19 of 80 sides (by
0.51), so the pages didn't make the search worse; two runs of a search this
inexact can settle far apart. Poppy against Volibear went from +0.89 to
-0.79 this way: Poppy's previous build still scores +0.53 against Volibear's
new one. The pairings whose previous build held one of the five excluded
items moved about as much as the rest (0.30 against 0.28 on average). Twitch
against Urgot went from -0.79 to +0.92 when Twitch's page took Rabadon's
Deathcap out of reach and the search found an attack-damage build instead.
A search that can't settle on a build within a few hundredths of the best
answer is the next limit on the build matrices' accuracy.
[Stored pages](docs/runes/README.md#stored-rune-pages)

## Stored rune pages, one per champion (29 November 2026)

`npm run build:pages` chose a page for all 173 champions (about 95 pages
each, screened in all six ranking scenarios against 12 fixed opponents with
the build matrix's items and spells, under the declared mid-to-late game
state). The keystones: Lethal Tempo 56, Conqueror 37, Press the Attack 30,
Stormraider's Surge 15, Fleet Footwork 10, Grasp of the Undying 9, Hail of
Blades 7, Aftershock 5, Arcane Comet 2, Deathfire Touch 2. A first run
screened only the all-in scenarios; scoring all six kept 104 of its
keystones and changed 149 pages. Its runes without a duel effect stand
only where nothing in the row screens strictly better, and on a tie the
page with fewer of them wins, which halved such pages from 24 to 12 (Darius
keeps Sixth Sense: nothing else in that row acts in a duel). Limits remain.
The screens still favour sustained attacking, so some mages and tanks take
attack keystones (Ahri Fleet Footwork, Malphite and Leona Lethal Tempo).
Absorb Life sits on 111 pages: in a duel a kill ends the fight, so it,
Triumph and Presence of Mind often tie. Champions whose sampled builds hold
Rabadon's Deathcap or Overlord's Bloodmail start without the adaptive shard,
which those builds' adaptive review rejects. The search read the build
matrix as it stood before the refresh of the same day, which changed the
build or spells of 6% of pairings (1,745 of 29,756). The pages are not yet
in the precomputed results.
[Stored pages](docs/runes/README.md#stored-rune-pages)

## Combat runes with items, summoner spells and the build search (28 November 2026)

Manual duels now accept combat runes with fixed builds, summoner spells and
`--search`. Every implemented rune ran with items and spells for melee,
mage and marksman matchups. Rune amplifiers share the additive outgoing
bucket with item damage statuses, and item raw hooks chain by multiplication.
Conqueror, Waterwalking, Absolute Focus, Gathering Storm and Jack of All
Trades compare purchased AD with AP, so with items they take the adaptive
shard's reviewed build; the other adaptive runes read live stats. Jack of All
Trades and Magical Footwear read the fixed build. The search rejects those
six runes, and its estimate does not value rune effects.
Checking sources against the pinned descriptions found one error: Ignite (and
item actives) ignited Scorch, and item-active and summoner damage could earn
Manaflow Band stacks. The Damage article classes that damage as Item, not
ability damage, so neither does now. Summon Aery's first-tick Ignite trigger
and Electrocute's summoner-spell stacks match their pages and stay.
Combat runes are manual-only, so no precomputed result changes.
[Rules](docs/runes/README.md#combat-runes-with-items-summoner-spells-and-the-build-search)

### Movement, slows and cleanse in the build search's estimate: measured, left out (27 November 2026)

The estimate (engine/budget.ts) has no movement: speed, slows and cleanse count nothing in it, though
fights play them. Before giving them a value, an experiment measured what they are worth in fights.
Sixty seeded random pairings were played, each side holding its champion's most frequent items from
the six-item builds report (the holder's first five, then the item; the enemy's first six). Every
scenario was played twice, with the item's module and with its shop stats only.

| Item (effect) | Mean score gain | Mean absolute | Pairings moved by more than 0.1 |
| --- | ---: | ---: | ---: |
| Mercurial Scimitar (Quicksilver: cleanse, speed, ghosting) | +0.111 | 0.120 | 15 |
| Rylai's Crystal Scepter (Rimefrost slow) | +0.047 | 0.074 | 6 |
| Cosmic Drive (Spelldance speed) | +0.016 | 0.037 | 8 |
| Youmuu's Ghostblade (Haunt, Wraith Step speed) | +0.010 | 0.043 | 7 |
| Serylda's Grudge (Bitter Cold slow) | +0.007 | 0.045 | 9 |
| Boots of Swiftness (slow resist) | −0.009 | 0.024 | 4 |
| Shurelya's Battlesong (Inspiring Speech speed) | −0.026 | 0.062 | 8 |
| Phantom Dancer (ghosting) | 0 | 0 | 0 |
| *Randuin's Omen, every effect (for scale)* | *+0.167* | *0.176* | *22* |
| *Blade of the Ruined King, every effect (for scale)* | *+0.112* | *0.123* | *18* |

Speed and slows average near zero and move scores both ways: they change how a fight goes more than
how often it's won, so a fixed value in the estimate would mislead it. Phantom Dancer's ghosting does
nothing, as a duel has no unit collision. Mercurial Scimitar is the exception, worth about as much as
Blade of the Ruined King's passive. A hint was tried and dropped: the holder's damage for the enemy's
longest cleansable immobilizing crowd control, over the ten-second reference fight. Its estimate gain
correlated 0.11 with the fight gain; half of the largest gains come against enemies it scores at zero
(Malphite against Azir +0.70, Vel'Koz against Tryndamere +0.62, Aatrox against Lillia +0.59), where
Quicksilver removes slows, sleep or knock-backs and its speed and ghosting chase or escape.

So fights check it instead (pipeline/items/search.ts `fightCheckedSwap`, `FIGHT_CHECKED`). Once each
side's route is chosen, it tries Mercurial Scimitar in place of the item whose loss the estimate feels
least (never its boots), and keeps it when the screen fight against the other side's build (the all-in
scenarios, as routes are chosen) scores better. You try first, then the enemy against your build as it
stands. On 24 seeded random pairings in both formats the swap was taken in 9 of 48, where the full
matchup score moved by 0.435 on average (Urgot against K'Sante with boots: −0.763 to +0.592, as Urgot
takes it; Ivern against Aphelios: 0.077 to −0.575, as Aphelios does), for about 12% more search time.
Tests (tests/items/search.test.ts): the item goes in place of the one the estimate misses least when
the fight scores the swap higher, the build stays when it scores no higher or holds the item already,
and boots are never swapped out.

The refresh (run 62) moved no plain-stats entry, 8,562 of 29,756 six-item entries (5,490 by more than
0.1) and 7,570 five-items-and-boots entries (4,862 by more than 0.1). Mercurial Scimitar, absent from
the 25 most held items before, is now in 18% of six-item builds and 16% of five-items-and-boots ones,
mostly marksmen, whom crowd control holds still: Caitlyn 35% of six-item matchups, Jinx 32%,
Aphelios, Tristana and Twitch 31%, Miss Fortune 30%; Anivia (40%) and Zilean (32%) take it too, for its
magic resistance and the cleanse. The search took 106.2 processor-hours for six items (113.8 before)
and 111.4 for five items and boots (100.4).

## Remaining limits

- Every one of the 173 champions has a kit, so every pairing is a simulated duel; the
  interaction ledger's heuristic estimates sit beside the duels, not in their place.
- Item builds come from a search, not an exhaustive one. In a lopsided matchup the losing
  side's listed build is close to arbitrary, since its build barely moves the result; and
  the builds hold at the default fight settings only, since the browser can't search them.
  A change to either kit, or to any item the search weighs, can make it settle on other
  builds, so the build matrix moves more than plain stats from one patch to the next.
- Duels have no rune pages yet (runes come one by one on main), and the six-item format
  has no boots, so there a melee kit without a gap-closer as long as the enemy's range can
  be kept out of reach by a ranged champion's basic attacks; the five-items-and-boots
  format and Flash and Ghost narrow that gap.
- Movement is one-dimensional. Facing, side-stepping, vitals, terrain placement,
  pet placement, and some multi-hit geometry still use explicit approximations.
- Skillshot branching has a finite limit; minor hits and further branches use expected
  effects. Those approximations are most consequential around death, shields, and CC.
- Behaviors are programmed policies with a reaction-time model, rather than an
  exhaustive search over every possible action sequence.
- The stat budget values stats at the start of a fight. Buffs a kit gains during the
  fight, such as Last Breath's armor ignorance, are invisible to it unless the kit
  hints them, so the other side can buy stats the buff later ignores.
- The matchup's numbers table shows base and purchased stats before kit buffs,
  the selected equipped kit, and the fight setup before the first passive tick. It does
  not summarize every subsequent buff or transformation. Poppy's first-tick resistance
  and buckler changes are explicitly excluded from that setup snapshot.
- Stat allocation remains a reference-DPS/survival heuristic with iterative opponent
  responses. It does not prove a globally optimal allocation, and does not model item
  passives or actives. Hook-driven effects require accurate budget hints.
- Simultaneous conservative pure kit variants preserve player symmetry. Where no pure
  saddle point exists, that policy is an assumption, not a mixed-strategy equilibrium.
- Generic Tenacity revision 4021927 lists a different Courage/Brittle grouping than the
  newer, specific Courage revision 4064595. The ability-specific additive exception is
  used and both sources are recorded; it is not generalized to other tenacity sources.
- The ordering of the attack-speed cap and cripples is not explicit in the checked
  source notes. The existing order remains unchanged; the current 3.003 cap is verified.
- Vault's exceptional interruption of an uncancellable windup is modeled, but the
  checked notes do not establish whether Garen's empowerment is refunded afterward.
- Perseverance's shield-damage exception is modeled; its lockout from non-damaging
  enemy ability hits still needs a received-ability event that distinguishes applied
  effects, shield absorption, immunity, and damage reduced to zero.
- Some level-19–20 values and wiki/game-file disagreements remain identified in
  `data/16.20/reports/abilities.md`. New kits need their own source audits.
- Urgot's lethal initial-drill interception, resurrection retry, unquantified preliminary
  push, and true-sight visibility remain unsupported. His initial leash slow is a snapshot.
- Yasuo's circular E/Q combinations and R during E remain unsupported. Partial E Flow
  uses a proportional assumption, and minion dashes use the existing proxy. The source
  does not quantify R's early-release distance. Malphite's size/cone geometry, Q forward
  missile spawn, and exact armor-recursion behavior remain unmodeled.
- Renekton's built-in W strikes are modeled individually; additional external on-hit
  effects still apply once.
- Teemo's Guerrilla Warfare stealth is not modeled. Tryndamere's critical Fury/refunds
  use expected outcomes, facing uses movement/attack direction, and slash speed remains
  an explicit assumption. Tahm Kench's source does not quantify Regurgitate's spit distance.
- Apprehend's pull/rebound geometry remains collapsed into a half-second pull. Its slow
  currently begins immediately; the pinned note ties it to the rebound without giving
  a numerical onset time for this approximation.
- Warwick's Jaws of the Beast is always the tapped bite, never the held leap behind
  the target. Infinite Duress's leap speed is in neither source and is taken to cover
  its range in 0.5 s, and its three on-attack effects are left out. Gragas's Body
  Slam stuns without moving the enemy, since its knock back distance is in neither
  source, and Explosive Cask's knock back is taken to last 0.5 s. Wukong's clone is
  static, with his resistances as it appears, and its crits are expected values.
  Nimbus Strike's dash doesn't follow an enemy who dashes away during it.
  Against a feared enemy walking away, Hecarim's attacks often start at the edge of
  range and are cancelled when it walks out: the shared chase policy doesn't close in
  first. Rampage's 60% against minions follows each summon's wiki targeting class, so an
  unclassified summon takes its full damage.
