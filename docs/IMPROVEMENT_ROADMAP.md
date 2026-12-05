# Accuracy and usability roadmap

These improvements are being taken in the agreed order. The existing champion,
item and stat-shard coverage remains available while each step is implemented
and checked. This list records goals, not a claim that the work is complete.

| Order | Improvement | Status and scope |
|--:|---|---|
| 1 | Full rune combat effects | **In progress.** The source catalog, page-layout validator and seven stat shards are available. Fifty-one partial manual effects, with the stat budget, fixed item builds, summoner spells or the build search, cover Arcane Comet, Summon Aery, Deathfire Touch, First Strike, Dark Harvest, Sudden Impact, Electrocute, Hail of Blades, Nimbus Cloak, Celerity, Axiom Arcanist, Manaflow Band, Transcendence, Absolute Focus, Gathering Storm, Conditioning, Unflinching, Revitalize, Cheap Shot, Scorch, Taste of Blood, Font of Life, Aftershock, Overgrowth, Shield Bash, Bone Plating, Grasp of the Undying, Coup de Grace, Cut Down, Last Stand, Second Wind, Absorb Life, the three Legend runes, Triumph, Presence of Mind, and all four Precision keystones, Press the Attack, Fleet Footwork, Lethal Tempo and Conqueror. Press the Attack is the first Precision keystone. Its 17 November refresh reproduced all default results across 173 champions. Presence implementation began on 13 November; its local provenance refresh reused all 14,878 pairings per matrix with zero new computation. Complete default result payloads are unchanged; local validation passed 9,510 tests with five existing skips. Pull-request checks run separately against the delivery head. Triumph's genuine full refresh and checkpoint audit completed on 11 November, with default result payloads unchanged. Each selected Legend requires declared starting points and currently progresses only from real champion-body kills. Haste's genuine full matrix refresh and release checks completed on 8 November, including the observed default-result changes. Bloodline's genuine full refresh and checkpoint audit completed on 10 November: plain-stat payloads are unchanged and 22 build pairings changed. Since 29 November every champion has a stored, searched page, played in both build matrices and the browser, and every rune is modeled or reviewed as having no effect in a 1v1 (Triple Tonic only for Udyr). Champion-specific substitutions, browser effect controls, rune-aware allocation and the open mechanics questions (docs/runes/MECHANICS_GAPS.md) remain. |
| 2 | Controlled in-game measurements | **In progress.** Compare recorded damage, timing and interactions with reproducible in-game setups, retain the setup and patch, and turn discrepancies into mechanics regressions. The tooling is in place (1 December): a Practice Tool protocol ([MEASUREMENTS.md](MEASUREMENTS.md)) at the model's level 20 and maximum ranks with a rune page that changes nothing measured, a cases file (`data/16.21/measurements.json`), and a checker (`npm run check:measurements`, and the tests) that plays each case in the engine and fails on a recorded value outside its tolerance. Seventeen cases (eleven damage, six timing); the first six damage cases, recorded on 1 December, all agree with the model ([accuracy log](../ACCURACY.md#first-in-game-measurements-1-december-2026)). The timings and five damage cases remain. |
| 3 | Summoner spells and browser boots format | **Implemented** (merged 24 November 2026). The seven spells that act in a duel (Flash, Ignite, Exhaust, Barrier, Heal, Ghost, Cleanse) are modeled from the wiki's spell data with their casting rules; manual duels take `--spells`, and the build matrix gives each side Flash and the second spell that does best in screen fights against the other side's. Smite and Teleport do nothing in a duel. The browser shows each matrix build's spells, and a second build matrix with five items and boots, chosen beside six items and plain stats. |
| 4 | Better combat decisions | **In progress.** Scans of every champion's fights find decisions that cost the fight, and each change is kept only if it helps on average and the golden matchups still hold. First batch (24 November): no basic attacks the enemy walks out of, for kits' own behaviors too (cancels 1.21 → 0.33 a fight); rooted champions keep attacking and casting; Thresh's lantern self-shield; buffs kept for crowd control or dashes go up when the enemy has none. Second batch: kiting champions no longer stand in a melee enemy's reach (Caitlyn +0.52 on average), and Karthus keeps mana for Lay Waste. Tried and left out, with their measurements: chaining crowd control onto a held enemy, counting knock-backs in the attack check, shielding dashes in range, and low-health blocks. Spacing, chase, disengage and ability sequencing remain. See the [accuracy log](../ACCURACY.md#roadmap-step-4-attacks-the-enemy-walks-out-of-24-november-2026). |
| 5 | Dynamic item mechanics and adaptive selection | **In progress.** First items (25 November): Ionian Boots' Ionian Insight (summoner spell haste, now that duels have summoner spells) and Randuin's Omen's Resilience (critical strikes' damage cut, applied to the critical share of expected damage); 85 of 116 items have every effect modeled. Then Actualizer's Mana Made Real (doubled mana costs, ability damage, faster basic cooldowns). Then heal and shield power (its wiki pages pinned; 5 items, Dawncore's First Light and Actualizer's healing and shielding; 89 items have every effect modeled). Then the build search's estimate counts Randuin's Omen's Resilience and heal and shield power as fights do (26 November). Then Actualizer's damage and heal and shield power, Horizon Focus's Hypershot and Serpent's Fang's shield cut in the estimate, and Gluttonous Greaves' Slay at full stacks by default (27 November; 90 items have every effect modeled). Then the Hydras' Cleave on pets, and on the champion from a pet (93 items have every effect modeled). Then movement, slows and cleanse measured in fights: speed and slows left out of the estimate (near zero on average), Mercurial Scimitar checked by a fight in each side's build. Then Heartsteel's Goliath (2 December): up to 30% bigger with maximum health at the fight's start, scaling the holder's gameplay radius, so its attacks and edge-to-edge spells reach further and the enemy's reach it from further (94 items have every effect modeled). Then Hubris's Eminence, from a takedown before the fight with 10 stacks by default. Counted for a 1v1, 114 of 116 items have everything that can act in one modeled; every other effect can't act in a 1v1 (allies, takedowns, gold, minions, wards; reviewed with the project owner), and the item report lists those as having no effect, not as gaps. Still to do: Titanic Hydra's and Runaan's Hurricane's damage to other enemies (their reach isn't in the item text, and the wiki gives only old versions' numbers); kits' size changes (Cho'Gath's Feast keeps its hitbox); adaptive shards' choice made again during a fight (it would need each tick's eligible AD and AP by source, and changes only hybrid builds near the tie). Since 1 December the adaptive shard accepts the five items it rejected (Rabadon's Deathcap, Overlord's Bloodmail, Blackfire Torch, Hubris, Mejai's Soulstealer): their passive AD and AP count as they stand at the fight's start. |
| 6 | Joint item, rune and shard optimization | **In progress.** Each champion's rune page is chosen once, by screen fights against a fixed sample of 12 opponents with the build matrix's items and summoner spells, under a declared mid-to-late game state (`npm run build:pages`, `data/16.21/rune-pages.json`, `duel --page`). Both build matrices (six items, and five items with boots) play the stored pages (30 November): the build search finds each side's items and summoner spells around its page, leaving out the five items the adaptive review doesn't accept yet for a side whose page compares purchased AD with AP. Their refresh moved build-matrix scores by 0.27 on average, about half of it the pages and the rest the build search settling on other builds. The build search now chooses again with the spells, every scenario played, which more than halves how often it takes a route its own fights beat ([accuracy log](../ACCURACY.md#the-build-searchs-second-choice-30-november-2026)). The plain-stats matrix plays the pages too, and the browser replays them with the same code, shows each side's page, and can turn them off (30 November). The build-reading runes (Jack of All Trades, Magical Footwear) take part since 1 December: a stored page reads the build equipped after it when the fight starts, so the page search may choose them and the build search plays them with each build it tries (Jack of All Trades only since 4 December: until then a page holding it threw for want of the champion's adaptive type). Players' builds and pages from lolalytics, replayed in our own fights (4 December), showed the fight we score as the main reason the model's choices differ from players', and three defects, now fixed: the keystones' first screen started some paths with runes that do nothing, so it starts every path with runes that work; the estimate never proposes crit or ability-power builds, so each build search adds one for the fights to compare, crit for a physical champion and ability power without attack speed for a magic one, and a side that takes it is answered by the other side's best answer to it; and the page workflow ran again on main after a merge, which it no longer does ([accuracy log](../ACCURACY.md#real-builds-and-pages-in-our-own-fights-4-december-2026)). With them, the 16.23 refresh (5 December) gives crit builds to 38% of physical champions' six-item sides (26% before) and ability-power builds without attack speed to 27% of magic champions' (7%), the latter mostly Zhonya's Hourglass and Frozen Heart rather than players' burst builds, and agreement with players' keystones, items and win rates moves little ([accuracy log](../ACCURACY.md#the-1623-refresh-with-the-new-pages-and-archetype-routes-5-december-2026)). Still open: a page chosen against each opponent rather than the whole field. [Stored pages](runes/README.md#stored-rune-pages) |
| 7 | Ranking stability | **In progress.** Show how sensitive close rankings are to scenario weights, uncertain assumptions and search choices, rather than treating small score differences as decisive. First part (30 November): the picker gives each pick the ranks it takes when every scenario weight moves between half and double the one set (400 seeded weightings, reweighed from the stored scenario scores in the browser), how often it stays ahead of the pick below, and how many of the first ten keep their place. Second part: a matchup page reruns the plain-stat duel, on request, with each declared game-state assumption of either kit (stacks, souls, turrets, graves and the like: 20 champions, `web/src/sensitivity.ts`) at a lower and a higher illustrative value, and shows how far the score moves. Still to do: the build search's choices. [Accuracy log](../ACCURACY.md#ranking-stability-under-scenario-weights-30-november-2026) |
| 8 | Automated patch monitoring | **In progress.** Detect source changes, produce reviewable diffs and refresh affected results. Incremental reuse and distributed refreshes already provide the computing foundation. First part (30 November): `npm run watch:sources` checks every wiki page the dataset pins (2,698 for 16.21) against its latest revision, and Data Dragon's and Community Dragon's versions against the manifest's, and reports each changed page with a link to the wiki's diff, grouped by what it feeds (champion data, items, spells, runes, a champion's kit, rules) and what a refetch would recompute. A weekly workflow (`.github/workflows/watch.yml`) puts the report in one open issue per dataset. It also lists the curated passages in the code (560 pinned revisions) whose quoted page has changed, which a refetch's build stops on until reviewed. Its first run found patch 16.23 out and 126 of 16.21's pages revised. `npm run diff:datasets` then compares two datasets' parsed values (base stats, ability values and flags, items, summoner spells). A rehearsal of 16.23 in a throwaway worktree found 31 of 173 kits quoting changed text (Mel reworked, Annie's Tibbers, Azir's range among them), 54 curated passages to review and one item (Voltaic Cyclosword). Moved to patch 26.23 on 1 December (ACCURACY.md, "Patch 26.23"): 17 kits, 64 re-pinned pages and two items updated, and the rune pages searched on GitHub's runners (`.github/workflows/rune-pages.yml`) before the refresh. Patch preparation (1 December, `.github/workflows/patch.yml`): when Data Dragon has a newer patch, a weekly workflow fetches and builds it, lists everything that no longer checks out (curated evidence, kits, items, rune sources) and opens a pull request with that review list; the review, the rune pages and the refresh follow. |
| 9 | Game-stage presets | **Done as far as planned** (2 December 2026: real earlier levels and ranks dropped by the project owner). Extend the controlled level-20 setup with declared levels, budgets, ranks and stack assumptions for other stages of a game. First part (30 November), at level 20 throughout: the browser's settings offer late, mid and early game presets that change what the level-20 duel already models: the plain-stat gold (15,000, 8,000, 3,500), the farmed stacks kits declare (scaled to a half or a fifth) and the rune pages' history (25, 15 or 8 minutes in, stacking runes at full, half or a fifth of their stacks), labeled as approximations. Real earlier levels and ranks need the 114 kits that read level-based values revisited one by one; not started. |
| 10 | Better two-dimensional geometry | **Dropped** (2 December 2026, by the project owner). The duel stays one-dimensional: side-stepping, facing, areas, terrain and pets keep their one-dimensional approximations and the kits' declared geometry assumptions. Where a measurement (step 2) shows a geometry error, it is fixed in one dimension (an effective width or hit chance), not by a two-dimensional engine. |
| 11 | Phone and offline app features | **Implemented** (30 November 2026, with the batch after step 9). Add persistent offline access, champion pools and saved comparisons with clear model-version and update behavior. A service worker keeps what the app loads (network first, so an online visit always gets the current model), Settings saves every champion and matchup for offline use (188 files, about 20 MB), and offline a banner names the copy and model the results come from; a web app manifest and icons let phones install it. The picker keeps a champion pool (a star on each pick, and a filter that shows the pool at its ranks among all picks). A matchup can be saved with its score and model; the Saved page shows each score then and now, and whether the patch, the model, the results shown or the fight settings have changed since. |

Step 1's thirty manual effects use the retained patch 26.21 sources. The health
amplifiers and Press the Attack use the simulator's aggregate outgoing-damage model; the source's
separate amplifier damage instances are not represented. Second Wind's missing
health sampling and first regeneration pulse are explicit timing assumptions.
Combat-rune flags work with fixed item builds, summoner spells and the build search;
the runes that read the build itself take fixed builds only, and the search's estimate
does not value rune effects ([details](runes/README.md#combat-runes-with-items-summoner-spells-and-the-build-search)). See the [rune audit](runes/README.md) for commands,
numeric rules, provenance and compatibility limits.

Axiom Arcanist classifies ultimate damage by source, modifies attributed
shields and healing, and cuts 7% of eligible running ultimate clocks.
Manaflow Band now substitutes into it for manaless champions.
[Axiom Arcanist rules](runes/README.md#axiom-arcanist) · [Accuracy log](../ACCURACY.md#axiom-arcanist-22-november-2026)

Manaflow Band models the 25-mana stack, the 250-mana cap, the low-mana
floor and recurring missing-mana recovery. Each side declares its own
starting stacks and timer phase. [Manaflow Band rules](runes/README.md#manaflow-band) · [Accuracy log](../ACCURACY.md#manaflow-band-22-november-2026)

Transcendence supplies 10 global ability haste at level 20. On native
champion kill credit it cuts eligible running basic ability cooldowns,
including shared aliases and reviewed basic ability classes. [Transcendence rules](runes/README.md#transcendence) · [Accuracy log](../ACCURACY.md#transcendence-21-november-2026)

Absolute Focus updates its adaptive grant at a strict 70% health threshold.
The model handles health changes within the same tick and uses a prospective
maximum for Vladimir's AP conversion. [Absolute Focus rules](runes/README.md#absolute-focus) · [Accuracy log](../ACCURACY.md#absolute-focus-21-november-2026)

Gathering Storm uses the shared match clock to award permanent adaptive force
every ten minutes. The model checks eligible purchases for bonus AD or AP
and uses the current champion preference on equal values. [Gathering Storm rules](runes/README.md#gathering-storm) · [Accuracy log](../ACCURACY.md#gathering-storm-20-november-2026)

Conditioning adds its flat and percentage resistance at the declared
12-minute match deadline. The model accounts for Poppy's health threshold
and Malphite's shield state, with live stacking still open. [Conditioning rules](runes/README.md#conditioning) · [Accuracy log](../ACCURACY.md#conditioning-20-november-2026)

Unflinching follows accepted enemy champion control, its triggering damage
and its actual release. Tenacity and early cleanse determine when the
two-second resistance linger begins. [Unflinching rules](runes/README.md#unflinching) · [Accuracy log](../ACCURACY.md#unflinching-20-november-2026)

Revitalize applies distinct low-health rules for ordinary healing, shielding
and life steal. The native shield values feed into Shield Bash. [Revitalize rules](runes/README.md#revitalize) · [Accuracy log](../ACCURACY.md#revitalize-20-november-2026)

Cheap Shot adds a separate true-damage proc after qualifying damage to an
impaired champion. Its current model covers early and same-tick control,
shared basic damage grouping and Ashe’s Frost Shot sequence. [Cheap Shot rules](runes/README.md#cheap-shot) · [Accuracy log](../ACCURACY.md#cheap-shot-20-november-2026)

Scorch delivers one delayed magic proc after qualifying spell damage.
Azir's soldier attacks and Bel'Veth's Royal Maelstrom pass their own
effectiveness values to the burn. [Scorch rules](runes/README.md#scorch) · [Accuracy log](../ACCURACY.md#scorch-20-november-2026)

Taste of Blood heals the injured owner after qualifying champion damage.
Its current bonus-AD and AP scaling, full-health gate and cooldown follow
the pinned rules. [Taste of Blood rules](runes/README.md#taste-of-blood) · [Accuracy log](../ACCURACY.md#taste-of-blood-20-november-2026)

Font of Life heals the owner when qualifying crowd control applies. The
manual model uses the native heal and the current form's ranged modifier. [Font of Life rules](runes/README.md#font-of-life) · [Accuracy log](../ACCURACY.md#font-of-life-20-november-2026)

Aftershock grants capped resistances from accepted immobilization and detonates
a 350-unit magic shockwave at expiry. [Aftershock rules](runes/README.md#aftershock) · [Accuracy log](../ACCURACY.md#aftershock-20-november-2026)

Overgrowth uses each side's declared qualifying deaths for flat gains and
the separate base and bonus health increase. The simulator applies their
champion-specific health handling before combat. [Overgrowth rules](runes/README.md#overgrowth) · [Accuracy log](../ACCURACY.md#overgrowth-19-november-2026)

Shield Bash adds a separate adaptive proc based on the strongest eligible
shield peak. The model follows health shields through growth, absorption,
and their two-second grace period. [Shield Bash rules](runes/README.md#shield-bash) · [Accuracy log](../ACCURACY.md#shield-bash-19-november-2026)

Bone Plating adds three post-mitigation reductions within a 1.5-second
window after the first qualifying hit. The simulator tracks individual casts
and preserves the cooldown through revival. [Bone Plating rules](runes/README.md#bone-plating) · [Accuracy log](../ACCURACY.md#bone-plating-19-november-2026)

Grasp of the Undying adds the first Resolve keystone for manual duels. Its
damage clock qualifies the next champion on-hit for a separate magic proc,
an ordinary heal and direct permanent bonus health. The 19 November refresh
verified all 14,878 pairings per matrix and reproduced both previous default
results. [Grasp rules](runes/README.md#grasp-of-the-undying) · [Accuracy log](../ACCURACY.md#grasp-of-the-undying-19-november-2026)

Conqueror gives manual duels all four Precision keystones. It adds
adaptive force, full-stack healing and cast identity for repeated damage
and reviewed summon attacks. The 19 November refresh recalculated and
verified all 14,878 pairings in each matrix, reproducing both previous
default results. [Conqueror rules](runes/README.md#conqueror) · [Accuracy log](../ACCURACY.md#conqueror-19-november-2026)

Lethal Tempo adds timed attack speed stacks, immediate form-dependent scaling
and separate adaptive projectile damage. Its manual duel model fires the first
bolt from an attack made with six stacks already held. The 19 November
refresh verified all 14,878 pairings in each matrix, matching both published
default results. [Lethal Tempo rules](runes/README.md#lethal-tempo) · [Accuracy log](../ACCURACY.md#lethal-tempo-18-november-2026)

Fleet Footwork adds declared starting charges, charge gain from movement and completed attacks, and healing on champion contact. The 18 November recovery verified all 29,756 default pair results and reproduced both published matrices. [Fleet rules](runes/README.md#fleet-footwork) · [Refresh audit](../ACCURACY.md#matchup-refresh-and-recovery)

Press the Attack adds accepted on-hit application events and a bounded champion-combat activity surface. Its level-20 formula, per-ability eligibility, same-tick activation exclusion, one five-second activity clock and pet/clone limits are recorded in the [rune audit](runes/README.md#press-the-attack-first-keystone-and-declared-event-policies). The 17 November refresh computed 14,878 pairings per matrix with zero reuse and the audit verified all 29,756 new checkpoints.

Absorb Life uses actual hostile combat kill events and heals 27 health at level
20; it does not add assumed farm. The [mechanics gap audit](runes/MECHANICS_GAPS.md)
records unresolved packet semantics, Conditioning's resistance classes and
recursion, Unflinching's CC phases, and the remaining Legend progression and
stat-origin requirements.
The Garen follow-up corrects the known attack-speed shard contribution to
Judgment spins while preserving its effect on basic attacks. Broader
attack-speed eligibility and cast-snapshot timing remain qualified assumptions;
Legend: Alacrity adds declared starting points and a champion-kill progression
subset. Haste and Bloodline use the same declared-history and champion-kill
subset; farm/assist/monster progression remains unfinished.
The earlier shared-runtime Garen change required a full recomputation of both
default matrices and produced identical default result payloads. The
[accuracy log](../ACCURACY.md) records the completed refresh and release validation.
The Alacrity follow-up's [incremental refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42382830823)
computed all 172 affected pairings per matrix, with all 344 new checkpoints
verified and default result payloads unchanged. Its completed release checks are
also recorded in the accuracy log. Step 1 remains in progress.

The Haste batch separates basic and ultimate haste, combines eligible
ability-specific bonuses and applies the source's 500-haste cap. It also corrects
Udyr's stance and Awakened Spirit cooldown classifications and carries qualified
item haste through native and champion-owned clocks. The
[8 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42468696945)
genuinely recomputed all 14,878 pairings per matrix, with zero reuse; all 29,756
genuine checkpoints match the final outputs. Default payloads changed in 172
plain-stat pairings, all involving Udyr, and 186 build pairings (182 aggregate
scores). All 22 workflow jobs, the full suite, both matrix freshness checks and
the final production build passed. See the accuracy log for the complete result
comparison and the rune audit for the retained Udyr classification distinction
and empowered-lock timing limitation. Step 1 remains in progress.

Bloodline implementation began on 8 November; its genuine full refresh and
checkpoint audit completed on 10 November. It adds zero base life steal and
0.45% per completed 100-point stack, capped at fifteen
stacks and 6.75%, plus a one-time direct 85 bonus-health award only at 1,500
points. Each side must declare its own starting points, including zero, and can
select only one of the three Legend runes. Its 42-page combat bundle retains
the previous thirty complete pages and frozen client source. The health award
uses champion-specific conversions, Kled's fixed own-health cap and K'Sante's
original absolute 65% All Out healing ceiling, which direct health can exceed; seeded
health precedes shield setup, while existing shields and reductions are not
immediately resized. Dead or retained-death owners keep progress and permanent
stats without current-health restoration under a conservative, unmeasured
policy. Kled W's fourth-hit and K'Sante All Out's attack-bonus packets gain
explicit source-qualified life-steal eligibility with attack blocking and scaling.
K'Sante's mark and ordinary spells stay excluded, and his 20% omnivamp remains
separate. Broader pet-vamp inheritance
and lethal-packet stack ordering remain qualified. The
[10 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42769645596)
computed all 14,878 pairings per matrix with zero reuse, and all 29,756 genuine
checkpoints match the final forward/reverse outputs. Plain-stat payloads are
unchanged; 22 build pairings changed, all involving Kled or K'Sante. Aggregate
scores changed in 22, scenarios in 19 and decoded build lists/item sets in nine;
variants and spending are unchanged. All 22 workflow jobs and 9,151 tests across
262 files passed, with five existing skips. The accuracy log records validation
receipts and the complete comparison. These results do not establish a globally
optimal build search or measured live-game accuracy. Step 1 remains in progress.

Triumph is an explicit manual selection with no inferred pre-fight entitlement. It stores 2.5% maximum HP plus 5% missing HP at the immutable native credit frame before all `onKill` callbacks, then uses ordinary healing on the first upkeep at its one-second deadline. This native phase, maximum-HP timing, delivery-time modifiers and recipient lifecycle are declared policies with unmeasured live behavior. The heal never prolongs a completed duel. Its +20 gold is economic reference only; assists, farm, pet victims, the repeat-takedown update bug and friendly missile-destruction exceptions remain unsupported. Triumph and Absorb Life share a row; one Legend can accompany Triumph with explicit starting points.

The 47-page combat bundle preserves the prior 42 complete objects and frozen full client source. The genuine [11 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/43056538392) computed all 14,878 pairings per matrix with zero reuse; all 29,756 new checkpoints match final forward/reverse outputs. Complete default result payloads are unchanged. All 22 jobs and 9,280 tests across 266 files passed, with five existing skips; both matrix freshness checks, the 24 formerly stale-file tests and production build passed. The offline catalog freshness check passed on 12 November; final PR validation is tracked in the accuracy log. These results do not establish live-game accuracy or repair the earlier documented build-selection regressions. Full pages, browser effect controls, item/rune composition and rune-aware allocation/search remain unfinished. Step 1 stays in progress.

Presence of Mind implementation began on 13 November as the tenth partial manual effect for explicit Mana/Energy users. The detailed level-20 source curve supplies 56 mana (44.8 for the current owner's ranged form) or 6 energy per accepted damage event, with one eight-second cooldown consumed even at full resource. Native actual champion-body kill credit schedules 15% of the current derived maximum resource one second later. Current-cap sampling, shield/zero packet criteria and recipient lifecycle are explicit policies; delayed resource restoration is separate from Triumph healing and never extends an ended duel. Normal dead/zero-HP damage observation, execute-only damage events, clone targets and general clone-origin attribution remain bounded limits. The local refresh reused all 14,878 pairings per matrix with zero new computation. Both TypeScript projects, ordinary matrix freshness, catalog freshness and the browser build passed; the complete default comparison found unchanged result payloads. The full local suite passed 9,510 tests across 269 files with five existing skips; pull-request checks run separately against the delivery head. No new checkpoints or full recomputation are claimed. Full pages, browser combat-rune controls, item/rune composition and rune-aware search remain unfinished. See the [rune audit](runes/README.md) and [accuracy log](../ACCURACY.md).

The remaining steps will need their own source review, implementation and
validation. Their calculation costs will be measured as they are built; this
roadmap does not assign an unmeasured runtime multiplier or completion date.
