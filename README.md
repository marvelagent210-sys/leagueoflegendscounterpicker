# leagueoflegendscounterpicker

A kit-based 1v1 counter picker for top lane: pick the enemy champion, get every champion ranked by how well its kit beats theirs at level 20, with the reasoning behind each result. No win rates or statistics.

Status: milestones 1 to 4 of 8 are done, milestone 5 is built and waiting for review, milestones 6 and 7 are built, and milestone 8 (items and runes) is in progress:

- the data pipeline and level-20 stats;
- every champion's abilities;
- the interaction ledger, with a first counter ranking;
- the duel simulator's core, which applies the game's rules and is tested on synthetic kits;
- waves 1 and 2: 49 top laners, plus all 124 other champions in nineteen expansion batches, with source-backed mechanics tests;
- the web app: picker, matchup, kit and settings pages, with a private Codespaces preview;
- items: the item catalog, every item's effects, duels with fixed or searched builds, and the build matrix, which plays the build search for every pairing and which the app shows once built.
- runes with a source-backed catalog, structural page validation and all seven stat shards in manual duels and browser plain-stat duels. Fifty-one partial combat effects are available in manual duels, with the stat budget, fixed item builds, summoner spells or the build search, including Arcane Comet, Summon Aery, Deathfire Touch, First Strike, Dark Harvest, Sudden Impact, Electrocute, Hail of Blades, Nimbus Cloak, Celerity, Axiom Arcanist, Manaflow Band, Transcendence, Absolute Focus, Gathering Storm, Conditioning, Unflinching, Revitalize, Cheap Shot, Scorch, Taste of Blood, Font of Life, Aftershock, Grasp of the Undying and all four Precision keystones. Every champion has a stored rune page, searched with the build matrices' items and played in both build matrices and the browser; every rune is modeled or reviewed as having no effect in a 1v1 (Triple Tonic only for Udyr), and some mechanics questions remain open. [Rune rules and examples](docs/runes/README.md)

Every champion has a kit, so between any two the ranking comes from simulated duels under the displayed settings and kit assumptions. Beside it, the ledger estimates how the abilities interact without playing the fight out. The app labels these bases **Simulated** and **Interaction estimate**; neither certifies every mechanic or decision. See [PLAN.md](PLAN.md) for the plan and progress.

The [ordered improvement roadmap](docs/IMPROVEMENT_ROADMAP.md) starts with full
rune combat, then in-game validation, summoner spells and the remaining accuracy
and usability improvements. Step 1 is in progress.

## Setup

Requires Node.js 22.19 or later.

```sh
npm ci
npm run typecheck
npm run build:sim -- --threads 4   # refresh duels, counter pages, ledger rankings and reports after engine changes
npm run build:sim -- --check       # check whether committed duel results match current inputs
npm run build:builds -- --threads 4   # the duels with item builds: the build and spell searches for every pairing (about 23 hours on four threads)
npm run build:builds -- --format fiveItemsWithBoots --threads 4   # the same with five items and boots (simulated-builds-boots.json)
npm run build:builds -- --check       # check whether the committed build matrix matches current inputs
npm run build:sim -- --plan        # how many pairings a refresh would compute; unchanged ones are reused
npm test
```

## Web app

```sh
npm run dev          # the app at http://localhost:5173, reading the newest dataset
npm run build:web    # a static build in web/dist/
npm run preview      # serve that build
```

The app has four pages:

- the picker (`#/vs/<champion>`): every champion ranked against the enemy you choose;
- a matchup (`#/matchup/<you>/<enemy>`): the scenarios, each fight's timeline, both champions' numbers, the assumptions and every interaction;
- a kit (`#/kit/<champion>`): everything the engine knows about one champion, with links to the wiki revisions it read;
- the settings (`#/settings`).

Results at the default settings are precomputed by `npm run build:data`, or refreshed from committed parsed data with `npm run build:sim` without fetching raw sources. Each matrix records a fingerprint of its simulator, kits and input data. The browser reruns outdated results instead of presenting them as current. Changed settings, including weights that affect kit variant choices, run again in Web Workers. Settings stay in the browser.

Where the dataset has a current build matrix (`simulated-builds.json`, from `npm run build:builds`), the picker ranks the duels with item builds by default, and each row opens on both sides' builds; the matchup page shows the result with builds above the plain-stats fights, which stay the ones to watch tick by tick. A dataset with the five-items-and-boots matrix too (`simulated-builds-boots.json`) adds it to the toggle: six items, five items and boots, or plain stats, on both pages and in the settings. The build search is too slow for the browser, so the builds hold at the default fight settings: scenario weights reweigh their scenarios, the plain stats' gold doesn't enter them, and any other changed setting shows plain stats instead. A build matrix that doesn't match the current inputs is left out.

The [private mobile preview](https://codespaces.new/marvelagent210-sys/leagueoflegendscounterpicker/tree/counter-picker-download-244198f8?quickstart=1) uses a packaged build in a GitHub Codespace. Preview updates follow validation of each batch. Its `README-MOBILE.md` explains startup, phone access and resuming it. Keep port 8000's visibility **Private**. The downloadable package also includes the exact working source and parsed inputs in `SOURCE`, with computer setup instructions in `README-PRIVATE.md`.

Completed release checks are recorded in [ACCURACY.md](ACCURACY.md). The Haste follow-up completed its genuine full matrix refresh and release checks on 8 November; default results changed in 172 plain-stat pairings and 186 build-matrix pairings. Five draft winner expectations stay marked disputed, each with what the simulator shows instead, and the tests skip them.

Bloodline implementation began on 8 November; its genuine [full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42769645596) completed on 10 November. It adds declared Legend history, life steal and a one-time cap-health award. All 14,878 pairings in each matrix were computed with zero reuse, and all 29,756 new checkpoints match the final outputs. Plain-stat payloads are unchanged; 22 build-matrix pairings changed, all involving Kled or K'Sante. The workflow passed 9,151 tests across 262 files, with five existing skips. See [ACCURACY.md](ACCURACY.md) for the complete comparison and validation receipts.

Triumph (`9111`) is the ninth partial manual effect: after an actual hostile champion-body kill, it stores 2.5% maximum HP plus 5% missing HP and attempts ordinary healing one second later if the duel is still active. Both terms use the immutable native credit frame before all `onKill` callbacks under an explicit local timing policy. The sourced 20 gold remains economic reference only and is neither awarded nor spent. The genuine [11 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/43056538392) computed all 14,878 pairings per matrix with zero reuse; all 29,756 new checkpoints match the final outputs and default result payloads are unchanged. All 22 workflow jobs and 9,280 tests passed, with five existing skips. See the [rune audit](docs/runes/README.md) for lifecycle, timing and missile limits.

Presence of Mind (`8009`) is the tenth partial manual effect for Mana or Energy users. At the fixed model level 20, eligible damage restores 56 mana (44.8 when the current owner form is ranged) or 6 energy, with one eight-second cooldown consumed even at full resource. An actual hostile champion-body kill schedules 15% of the current derived maximum resource one second later while the duel remains active. Packet eligibility, cap sampling and recipient lifecycle are explicit local policies; source details and unsupported events are recorded in the [rune audit](docs/runes/README.md). The local refresh reused all 14,878 pairings per matrix with zero new computation; type checks, matrix/catalog freshness checks and the browser build passed. The complete default comparison found unchanged result payloads. Local validation passed 9,510 tests with five existing skips; pull-request checks run separately against the delivery head.

Press the Attack (`8005`) is the eleventh partial manual effect and the first Precision keystone. Three qualified on-hit applications within a refreshed four-second window deal adaptive proc damage and grant 8% increased damage against the opposing champion body, with a six-second proc cooldown. The explicit source formula gives `2960/17` damage at the model's level 20. New amplification starts after the activation simulation tick; a single five-second clock since qualified champion activity controls expiry. Ability eligibility, repeated-hit coverage, pet/clone exclusions and aggregate damage timing are bounded model policies described in the [rune audit](docs/runes/README.md#press-the-attack-first-keystone-and-declared-event-policies). On 17 November both default matrices were recomputed. All 29,756 new checkpoints agree with the published results, including each scenario, selected variant, recommended build and stat allocation. The refresh passed 9,755 tests with five skips. [Workflow run](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/44141258128)

Fleet Footwork (`8021`) is the twelfth partial manual effect. Each fighter declares its starting Energized charges. At 100 charges, a qualifying hit heals and grants one second of bonus movement speed. On 18 November the refresh verified all 29,756 pair results. Both default matrices match the previous published calculations. [Fleet rules and example](docs/runes/README.md#fleet-footwork) · [Refresh audit](ACCURACY.md#matchup-refresh-and-recovery)

Lethal Tempo (`8008`) adds up to six attack speed stacks. Qualifying attacks refresh the six-second timer, and attacks made with six stacks already held launch an adaptive damage bolt. Each side starts with zero stacks. The 19 November refresh verified all 29,756 pair results and reproduced both published default matrices. [Lethal Tempo rules and example](docs/runes/README.md#lethal-tempo) · [Refresh audit](ACCURACY.md#lethal-tempo-18-november-2026)

Conqueror (`8010`) grants adaptive force up to twelve stacks and heals from qualifying champion damage at full stacks. The duel distinguishes separate casts, repeated damage from one cast, and reviewed attack and summon exceptions. The 19 November refresh verified all 29,756 pair results and reproduced both default matrices. [Conqueror rules and example](docs/runes/README.md#conqueror) · [Refresh audit](ACCURACY.md#conqueror-19-november-2026)

Grasp of the Undying (`8437`) adds a Resolve keystone for manual duels. Damage charges the rune over four stacks. A qualifying champion hit spends the charge for magic damage, a delayed heal and permanent bonus health. Its ranged application, including Parrrley, uses 40% effectiveness. The 19 November refresh verified all 29,756 pair results and reproduced both default matrices. [Grasp rules and example](docs/runes/README.md#grasp-of-the-undying) · [Refresh audit](ACCURACY.md#grasp-of-the-undying-19-november-2026)

Bone Plating (`8473`) arms after the opposing champion deals health damage. In the next 1.5 seconds, up to three casts can each lose about 63.53 damage at level 20, including true damage. A later packet from the initiating cast can spend a plate. [Bone Plating rules and example](docs/runes/README.md#bone-plating)

Shield Bash (`8401`) adds adaptive damage to the next qualifying champion on-hit after a health shield is gained. It uses the highest eligible shield peak and keeps each shield eligible for two seconds after it ends. [Shield Bash rules and example](docs/runes/README.md#shield-bash)

Overgrowth (`8451`) uses a starting count of qualifying deaths for each side. Every eight grants 3 bonus health. At 120 deaths it also increases the base and bonus health pools by 3.5% each. [Overgrowth rules and example](docs/runes/README.md#overgrowth)

Aftershock (`8439`) grants armor and magic resistance for 2.5 seconds after a qualifying immobilization. A 350-unit magic shockwave follows. Both resistance grants use their own capped formula. [Aftershock rules and example](docs/runes/README.md#aftershock)

Font of Life (`8463`) heals the owner on a qualifying slow or immobilization. The 20-second cooldown starts even if the owner is at full health. [Font of Life rules and example](docs/runes/README.md#font-of-life)

Taste of Blood (`8139`) heals an injured owner after qualifying champion damage. Its level-20 heal includes 10% of bonus attack damage and 5% of ability power. [Taste of Blood rules and example](docs/runes/README.md#taste-of-blood)

Scorch (`8237`) schedules one magic burn one second after qualifying ability damage. Azir's soldier attacks and Bel'Veth's Royal Maelstrom use their specific on-attack damage modifiers. [Scorch rules and example](docs/runes/README.md#scorch)

Cheap Shot (`8126`) adds a separate true-damage proc when a qualifying hit lands on an impaired champion. The model checks the control's timing and cast identity, including Ashe's Frost Shot sequence. [Cheap Shot rules and example](docs/runes/README.md#cheap-shot)

Revitalize (`8453`) increases eligible healing and shielding, with a separate bonus for recipients below 40% health. Life steal uses only the low-health bonus. [Revitalize rules and example](docs/runes/README.md#revitalize)

Unflinching (`8242`) grants 10 bonus armor and magic resistance after a hostile champion control hit and keeps the grant for two seconds after the control ends. [Unflinching rules and example](docs/runes/README.md#unflinching)

Conditioning (`8429`) uses `--match-seconds` to unlock at 12 minutes. It grants 8 armor and magic resistance and increases total resistances by 3%. [Conditioning rules and example](docs/runes/README.md#conditioning)

Gathering Storm (`8236`) uses the same match clock. At 10, 20 and 30 minutes it grants 4.8, 14.4 and 28.8 bonus AD or 8, 24 and 48 AP. [Gathering Storm rules and example](docs/runes/README.md#gathering-storm)

Absolute Focus (`8233`) grants about 19.91 bonus AD or 33.18 AP at level 20 while health is strictly above 70%. [Absolute Focus rules and example](docs/runes/README.md#absolute-focus)

Transcendence (`8210`) grants 10 ability haste and cuts eligible running basic ability cooldowns by 20% on a credited champion kill. [Transcendence rules and example](docs/runes/README.md#transcendence)

Manaflow Band (`8226`) uses a declared starting stack count and timer. It grants 25 maximum mana per eligible stack and begins recovering 1% of missing mana every five seconds at ten stacks. [Manaflow Band rules and example](docs/runes/README.md#manaflow-band)

Axiom Arcanist (`8224`) amplifies eligible ultimate output and reduces running ultimate cooldowns on credited champion kills. Manaless champions receive it when selecting Manaflow Band. [Axiom Arcanist rules and example](docs/runes/README.md#axiom-arcanist)

`.github/workflows/pages.yml` runs the type checks, tests and build on every pull request. On each push to main it also publishes the app to GitHub Pages. Pages must be turned on once, with "GitHub Actions" as the source (Settings → Pages).

## Matchups and counters

```sh
npm run matchup -- Fiora Darius     # every interaction between two kits, with timing, conditions and sources
npm run counters -- Tryndamere      # champions ranked against an enemy: by simulated duels (champions with kits), then by the ledger (partial)
```

Names are matched loosely (`"dr mundo"`, `wukong`). For example, parrying Darius's Apprehend empowers Riposte's shock to stun if it hits, and Teemo's blind makes Tryndamere's basic attacks miss.

## Duel simulator

```sh
npm run duel -- Garen Darius                 # the six scenarios at level 20 with the default 15,000-gold stat budget
npm run duel -- Garen Darius --log brawl     # plus the timeline of one fight
npm run duel -- Garen Darius --sweep         # plus the score at budgets from 0 to 20,000 gold
npm run duel -- Darius Garen --shards 5005,5001,5001 --enemy-shards 5008,5008,5011
                                             # explicit stat shards; see docs/runes for supported modes and allocation assumptions
npm run duel -- Darius Garen --combat-runes 8299,8444 --enemy-combat-runes 8014
                                             # partial rune effects in plain-stat duels; no inferred full page
npm run duel -- Darius Garen --items "Black Cleaver, Sterak's Gage, Plated Steelcaps" --spells Flash,Ignite --combat-runes 8010,9111
                                             # the same effects with fixed builds and summoner spells (or --search)
npm run duel -- Darius Garen --page --enemy-page
                                             # each champion's stored rune page (npm run build:pages), with the stored game state
npm run duel -- Darius Yorick --combat-runes 9101,8299
                                             # Absorb Life heals on actual hostile combat kills; no farm is assumed
npm run duel -- Garen Darius --combat-runes 9104,8299 --legend-points 950 --enemy-combat-runes 8014,9104 --enemy-legend-points 0
                                             # Alacrity requires declared starting Legend points for each selected side
npm run duel -- Darius Garen --combat-runes 9105,8299 --legend-points 1000 --enemy-combat-runes 9104 --enemy-legend-points 0
                                             # Haste adds basic-ability haste; select only one of the three Legend runes per side
npm run duel -- Darius Garen --combat-runes 9103,8299 --legend-points 1499 --enemy-combat-runes 9105 --enemy-legend-points 0
                                             # Bloodline grants 6.3% life steal at 1,499 points; one qualifying champion-body kill reaches the cap
npm run duel -- Darius Sion --gold 0 --combat-runes 9111 --log brawl
                                             # Triumph needs no starting-history flag; Sion's post-death combat can keep the duel active for its heal
npm run duel -- Darius Sion --gold 0 --combat-runes 9111,9103 --legend-points 1499 --log brawl
                                             # legal Triumph plus Bloodline: declared points belong to Bloodline, and both heal terms precede its cap award
npm run duel -- Lucian Sion --dataset 16.23 --gold 0 --combat-runes 8005 --log brawl
                                             # Press the Attack is an explicit partial keystone selection
npm run duel -- Lucian Sion --dataset 16.23 --gold 0 --combat-runes 8005,9111,9104,8014 --legend-points 0
                                             # one Precision choice per row; only the named effects are equipped
npm run duel -- Lucian Sion --dataset 16.23 --gold 0 --combat-runes 8021 --energized-charges 100 --enemy-combat-runes 8021 --enemy-energized-charges 0 --log brawl
npm run duel -- Lucian Sion --dataset 16.23 --gold 0 --combat-runes 8008 --enemy-combat-runes 8008 --log brawl
npm run duel -- Garen Mordekaiser --dataset 16.23 --gold 0 --combat-runes 8010 --enemy-combat-runes 8010 --log brawl
npm run duel -- Kled Braum --dataset 16.23 --gold 0 --combat-runes 8437,8473 --enemy-combat-runes 8473 --log brawl
npm run duel -- Camille Malphite --dataset 16.23 --gold 0 --combat-runes 8401,8437,8473 --enemy-combat-runes 8401 --log brawl
npm run duel -- KogMaw Garen --items "Nashor's Tooth, Guinsoo's Rageblade, Rabadon's Deathcap, Sorcerer's Shoes, Lich Bane, Zhonya's Hourglass" --enemy-items "Stridebreaker, Black Cleaver, Plated Steelcaps, Sterak's Gage, Dead Man's Plate, Spirit Visage"
                                             # item builds instead of the stat budget
npm run duel -- Ahri Malphite --search       # the build search picks both builds and second spells (--format fiveItemsWithBoots for boots)
npm run duel -- Garen Morgana --spells "Flash, Cleanse" --enemy-spells "Barrier, Ignite" --log youEngage
                                             # summoner spells, with item builds or without items
```

Garen's Judgment excludes the attack-speed shard and the attack speed gained
from Alacrity and Lethal Tempo. All three apply to basic attacks. Temporary
item-passive eligibility for Judgment remains unresolved. [Rune audit](docs/runes/README.md)

Bloodline (`9103`) has zero base life steal and grants 0.45% per completed 100-point stack, up to
15 stacks and 6.75%; its direct 85 bonus health is awarded only at 1,500 points.
Each selected side must declare its own points, including explicit zero. Runtime
progress covers actual champion-body kills with native owner credit; farm,
assists and monster rewards remain outside this manual subset.

Triumph and Absorb Life (`9101`) share Precision's first lesser row and cannot be combined. Triumph may accompany one Legend, whose side must still declare starting points. No pre-duel Triumph heal, assist or farm entitlement is inferred. An ordinary victory can end before the one-second heal; pending healing never extends the duel.

Presence of Mind shares that first lesser row, so select only one of `8009`, `9101` and `9111`. It requires an explicit Mana or Energy resource type; other types are rejected without automatic Triumph substitution. Presence needs no history flag. One Legend can accompany it with that side's declared points, and explicit stat shards remain available; combat-rune flags still reject fixed items and build search.

Choose one of Press the Attack, Lethal Tempo, Fleet Footwork, Conqueror and Grasp of the Undying per fighter. Declare a starting pool from 0 through 100 for each side selecting Fleet. Movement and attacks charge it. At 100, an eligible champion hit spends the pool for healing and one second of bonus movement speed. [Fleet rules](docs/runes/README.md#fleet-footwork)

A Precision keystone can accompany a compatible first-row choice, one declared Legend and one health-damage rune. Its Resolve choices can include Shield Bash and either Second Wind or Bone Plating. Grasp uses Resolve primary, so its page can include those Resolve lesser choices and up to two Precision lesser runes from distinct rows. Press the Attack, Lethal Tempo and Conqueror use the champion's recorded adaptive tie type and start at zero stacks. Item/rune composition, full pages, browser combat-rune controls and rune-aware search remain unfinished.

Verified manual examples for the retained dataset:

```sh
npm run duel -- Cassiopeia Sion --dataset 16.23 --gold 0 --combat-runes 8009 --log brawl
npm run duel -- Sion Cassiopeia --dataset 16.23 --gold 0 --enemy-combat-runes 8009 --log brawl
npm run duel -- Cassiopeia Akali --dataset 16.23 --gold 0 --combat-runes 8009 --enemy-combat-runes 8009 --shards 5005,5001,5011 --enemy-shards 5008,5008,5001 --log brawl
```

With `--items` and `--enemy-items`, each side holds a build of up to six items instead of the stat budget, checked against the build rules (`pipeline/items/rules.ts`): one pair of boots, no item twice, one item of each one-per-build group. A full build is six items, or five items and boots: the two formats the build search will toggle between. Tear items are fully stacked (Manamune is Muramana) unless `--unstacked`, and `--item-option "Heartsteel.stacked=600"` changes an item's option. The output lists what each build's items leave out and assumes. Every item's effects are modeled from its wiki text, or left out with a reason ([item effects](data/16.21/reports/item-effects.md)).

With `--spells` and `--enemy-spells`, each side holds up to two summoner spells (`summoners/`), with an item build or without items, not with the stat budget. Each spell's effect comes from the wiki's spell data at level 20, and its rules from the wiki: stasis and suppression stop every summoner spell, the other crowd control that stops casting stops only Flash, and spell shields don't block them. Ignite burns for 525 true damage over five seconds with Grievous Wounds; Exhaust slows by 40% and cuts damage dealt by 35% (not true damage) for three seconds; Barrier shields 502; Heal restores 346; Ghost gives 50.8% movement speed for ten seconds; Cleanse removes crowd control but knock-ups, nearsight and suppression, and Ignite's burn and Exhaust; Flash blinks 400 units. The default behavior casts them like the kit's abilities of the same kind: Ignite and Exhaust as soon as the enemy is in range, Barrier and Heal in combat below 90% health, Ghost to close the gap, Cleanse under half a second or more of crowd control, and Flash to dodge a decisive skillshot or to get away. Smite and Teleport do nothing in a duel. The output lists each spell's simplifications ([summoner spells](data/16.21/reports/summoners.md)).

With `--search`, the build search (`pipeline/items/search.ts`, PLAN.md M8) picks both builds: it fills each side's build slot by slot by a quick estimate, keeping the best build of each profile (AD, crit, attack speed, AP, tank) as a route; the sides answer each other's best build until a pair of best builds comes back; then each side's routes fight the other's in a screen of the all-in scenarios, each side takes the route whose worst result is best. Then the loadout search (`pipeline/loadouts/search.ts`) gives each side Flash and fights for its second summoner spell among the six that do something in a duel: each candidate plays the three all-in scenarios with one branch, its health margin breaking ties, the sides answering each other's spell for two rounds (all six, then each side's best two). The builds and spells then play every scenario. Rune pages aren't searched: the rune effects on main's manual duels aren't in the matrices yet. The quick estimate counts items' stats, stat statuses, critical strike damage and on-hit effects, and what their passives and actives give on average over a ten-second fight (`items/hints.ts`), with each kit's damage, attacks and casts calibrated first to a fight of its own (`pipeline/items/calibrate.ts`); the fights between routes settle the rest.

```sh
npm run build:builds -- --smoke --threads 4   # each kit against the next (172 pairings): a check before a full run
npm run build:builds -- --threads 4           # all 14,878 pairings, resuming from checkpoints
```

`npm run build:builds` plays the build search for every pairing, six items each (`--format fiveItemsWithBoots` for five and boots), and writes `simulated-builds.json` and [the build report](data/16.21/reports/builds.md) (with `--format fiveItemsWithBoots`, `simulated-builds-boots.json` and `reports/builds-boots.md`, the format taking about 5% longer): each champion's most-built items and second summoner spells across its matchups. A pairing takes about 22 s on one of four threads (the spell search adds about 16%), so a full run takes about 23 hours on four. Each pairing is checkpointed as it finishes (`.cache/builds/`, not committed), so a run that stops resumes where it left off, as long as the inputs are the same: the simulator's, the item and summoner spell code, the build and loadout searches, and the item and spell catalogs. A pairing that fails is reported and the rest go on; nothing is written until every pairing has played.

The simulator plays a duel out at 30 ticks per second, in one dimension. Both champions spend the same gold on plain stats, with penetration capped near what items give. Each prints a score from -1 to +1 for these scenarios:

- you engage;
- the enemy engages;
- brawl;
- short trade;
- spacing;
- escape.

Uncertain skillshots that decide a fight split it into weighted branches, using the model's estimated hit chances. Smaller hits and hits beyond the branch limit use expected effects. These are model probabilities, not observed player win rates.

All 173 champions fight with their abilities (`kits/champions/`):

- wave 1: Aatrox, Camille, Darius, Dr. Mundo, Fiora, Garen, Gwen, Irelia, Jax, Malphite, Mordekaiser, Nasus, Olaf, Ornn, Poppy, Renekton, Riven, Sett, Shen, Teemo, Tryndamere, Urgot, Volibear, Yasuo and Yone;
- wave 2: Akali, Ambessa, Aurora, Cho'Gath, Gangplank, Gnar, Heimerdinger, Illaoi, Jayce, Kayle, K'Sante, Kennen, Kled, Pantheon, Quinn, Rumble, Singed, Sion, Skarner, Tahm Kench, Trundle, Udyr, Yorick and Zaahen.
- expansion batch 1: Amumu, Annie, Ashe, Brand, Leona, Lux, Master Yi, Morgana, Nautilus, Rammus, Vayne and Xin Zhao.
- expansion batch 2: Ahri, Cassiopeia, Kassadin, Lissandra, Veigar and Vladimir.
- expansion batch 3: Anivia, Karthus, Malzahar, Vel'Koz, Ziggs and Zyra.
- expansion batch 4: Caitlyn, Ezreal, Jhin, Jinx, Lucian and Miss Fortune.
- expansion batch 5: Corki, Draven, Kog'Maw, Sivir, Tristana and Twitch.
- expansion batch 6: Kai'Sa, Kalista, Samira, Smolder, Varus and Xayah.
- expansion batch 7: Akshan, Aphelios, Graves, Kindred, Senna and Zeri.
- expansion batch 8: Diana, Ekko, Evelynn, Fizz, Katarina and LeBlanc.
- expansion batch 9: Kha'Zix, Naafiri, Nocturne, Rengar, Talon and Zed.
- expansion batch 10: Hecarim, Jarvan IV, Lee Sin, Wukong, Vi and Warwick.
- expansion batch 11: Alistar, Blitzcrank, Braum, Galio, Gragas and Maokai.
- expansion batch 12: Nunu & Willump, Rakan, Rell, Sejuani, Taric and Thresh.
- expansion batch 13: Janna, Karma, Lulu, Nami, Sona and Soraka.
- expansion batch 14: Hwei, Orianna, Ryze, Syndra, Taliyah and Viktor.
- expansion batch 15: Neeko, Swain, Twisted Fate, Vex, Xerath and Zoe.
- expansion batch 16: Briar, Lillia, Nidalee, Rek'Sai, Shyvana and Zac.
- expansion batch 17: Bel'Veth, Elise, Kayn, Nilah, Pyke and Qiyana.
- expansion batch 18: Fiddlesticks, Renata Glasc, Shaco, Sylas, Viego and Zilean.
- expansion batch 19: Aurelion Sol, Azir, Bard, Ivern, Locke, Mel, Milio, Seraphine, Yunara and Yuumi.

Implemented coverage is all 173 champions, with 14,878 unordered simulated pairings. Batches 7 to 15 were written in the private workspace and merged here, except Gragas, Hecarim, Warwick and Wukong, which use this repository's own kits; batches 16 to 19 were written here. The generated [coverage report](data/16.21/reports/coverage.md) lists each kit's source values and assumptions. Coverage does not certify every mechanic; each kit retains its source evidence and assumptions. Source audits are recorded in [docs/next-wave](docs/next-wave/README.md).

Kit values come from the pinned sources; the kit page lists their revisions and the kit's assumptions. Some kits have a choice to make (Udyr's rank split, Heimerdinger's upgrade, Kayn's form): both sides choose their best conservative variant across the opponent's choices, and `simulated.json` records the actual pairing. This does not establish a mixed-strategy equilibrium. A manual duel always plays both champions' kits.

```sh
npm run golden       # every golden matchup (tests/golden/matchups.ts) with its simulated score
```

### Incremental refreshes

Both refreshes, and `npm run build:data`, compute only the pairings whose inputs changed. Each matrix records the inputs its pairings were computed from (`inputs`, `pipeline/sim/pairKeys.ts`):

- one key for what every fight shares: the code the fight runs (the worker and every module it imports, kit modules aside), the stat prices and the runes, and for item builds the item catalog and the build format;
- one key per kit: its module, and its champion, ability and pet records.

Code enters as it runs: compiled by esbuild, without comments, types or layout (`runtimeCode`), so an edit that only changes comments or types reuses every pairing.

Provenance enters neither: wiki revision ids, game-file versions, URLs and hashes, and the patch a champion last changed in. A refresh takes a pairing's result from the dataset's own matrix, or else from the previous dataset's, when the shared key and both kits' keys are unchanged, and computes the rest (`pipeline/sim/reuse.ts`). So a refetch that changes no data computes nothing, a change to one kit recomputes its 172 pairings, and a change to the engine (or, for item builds, to any item) recomputes all of them. A kit's key covers its whole records, so a wiki edit to an ability's notes counts as a change even when the kit reads nothing of it: moving to patch 26.21 changed 76 kits (their records, or their modules for the new wording), so 10,222 of the 14,878 plain-stats pairings (69%) were computed again and 4,656 reused.

```sh
npm run build:sim -- --plan       # 26.21 before its refresh: {"dataset":"16.21","pairings":14878,"reused":4656,"pending":10222}
npm run build:builds -- --plan    # the same for the build matrix
npm run build:sim -- --shard 0/4  # the first of four shares of the pending pairings, into checkpoints only
```

`--plan` computes and writes nothing. `--shard i/N` computes only the i-th of N even shares of the pending pairings (counting from 0) and writes only their checkpoints, so that separate machines can split a refresh; a run without `--shard`, given the shards' checkpoints, then writes the outputs. `--recompute Darius,Garen` computes those champions' pairings again whatever is stored, to check that a refresh reproduces its results.

### Speed

The workflows run the refresh, the build matrices and the rune page search from plain JavaScript bundles (`npm run bundle`, `pipeline/cli/bundle.ts`, into `.bundle/`) instead of through tsx, with a larger young generation (`NODE_OPTIONS=--max-semi-space-size=64`). Both give the same results byte for byte; tsx's esbuild keeps function names by wrapping every closure a fight creates in a naming call, about a tenth of the time. Locally, `npm run bundle && node .bundle/refresh.mjs ...` runs as `npm run build:sim -- ...` does.

Within a shard, the four threads take pairings from one shared queue (`pipeline/sim/queue.ts`), so none idles while another has a long share left. Checkpoints are keyed by each pairing's inputs, so a kit fixed during a refresh recomputes only that kit's pairings when the run is resumed (a resume request names its shard counts, since the plan can't see the checkpoints). The rune page search keeps a champion's stored page when what its search reads is unchanged: the search's code and the rune, item, summoner spell and rule files, the champion's kit, and each sampled opponent's kit with both sides' builds and spells (`pageKey`, `pipeline/sim/pairKeys.ts`); a kit fix searches again only that champion and those whose sample plays it.

### Sharded refreshes

The [refresh workflow](.github/workflows/refresh.yml) runs a refresh on GitHub's runners, split into shards that run side by side. Push a change to [`.github/refresh-request.json`](.github/refresh-request.json) on a branch other than main, or start the workflow from the Actions tab:

```json
{ "dataset": "16.23", "matrices": ["sim", "builds", "boots"], "recompute": [], "shards": { "builds": 20 } }
```

Every field is optional: the newest dataset, all three matrices (plain stats, six-item builds, and five items and boots), nothing forced. Without a shard count, the matrices share shards of about forty minutes of computing each on a four-core runner (at most 200), split so that every shard is about as long (`pipeline/sim/ciPlan.ts`). GitHub runs 20 jobs at once and queues the rest, each taken by the first runner free: runners differ in speed (26.23's five-items shards of 1,488 pairings each took 154 to 320 minutes), so short shards keep a slow runner from holding up the refresh. The plan job counts the pending pairings (`--plan`); each shard computes its share (`--shard i/N`) and uploads its checkpoints; the last job reads them all back, writes the outputs, checks them (`--check`), commits them to the branch and runs the tests. Runners use the same Node.js version as local refreshes, so both give the same numbers to the last bit. On a public repository the standard runners cost nothing, and twenty of them make a full refresh of the build matrix (about 78 processor-hours) take about an hour. Its first run computed Darius's pairings again on five runners and reproduced every committed result exactly, six minutes from the push to the commit ([ACCURACY.md](ACCURACY.md)). Patch 26.21's refresh, 10,222 plain-stats pairings and the whole build matrix (98 processor-hours), took two hours from the push to the commit. The runners take 20 jobs at a time, so 5 of its 25 shards waited for one. For that refresh the plan now makes 7 plain-stats and 138 build shards of about forty minutes each (pairing costs measured on the 16.23 refresh of 5 December: 6.1 processor-seconds a plain-stats pairing, 89.3 a six-item one and 89.5 a five-items-and-boots one), and for all three matrices in full the most shards it makes, 200, of about 57 minutes each.

### Rune pages on GitHub's runners

Each champion's rune page takes about ten minutes to search, so a new patch's pages are searched by the [rune pages workflow](.github/workflows/rune-pages.yml) in 20 parts side by side, then merged into `data/<dataset>/rune-pages.json` and committed to the branch. Push a change to [`.github/rune-pages-request.json`](.github/rune-pages-request.json) on a branch other than main, or start it from the Actions tab. Neither workflow starts on main: a merge brings the request there with the results it asked for, and a page search run on main would search again against the merged, newer builds and commit pages the merged results weren't computed with (it did after pull request #62's merge, 2 December 2026).

```json
{ "dataset": "16.23", "buildsFrom": "16.21" }
```

`buildsFrom` takes the builds and summoner spells from another dataset's build matrix (`npm run build:pages -- --builds-from 16.21`): a new patch's pages are searched before its own build matrix exists, since that matrix is computed with them. Run the refresh after the pages are committed.

### Patch preparation

The [patch preparation workflow](.github/workflows/patch.yml) runs every Wednesday after patch monitoring, or from the Actions tab. When Data Dragon has a newer patch than the newest dataset, it fetches the patch, builds its dataset with `npm run build:data -- --skip-duels --problems <file>` (which lists every curated passage, interaction profile and kit that no longer checks out instead of stopping at the first), builds the items, summoner spells and runes, rebuilds the rune source bundles (`npm run fetch:rune-sources -- --dataset <new> --from <previous>`), compares the parsed data with the previous patch's, and opens a pull request on a `patch-<dataset>` branch. Its description is the review list: the failing passages and kits, any failed step, the rune sources' wiki diffs, the parsed changes, and the remaining steps (rune review tables, tests, rune pages, refresh). The workflow needs permission to open pull requests (Settings → Actions → General); without it, it pushes the branch and leaves the list in its run summary. A pull request opened by the workflow doesn't start the other workflows until a commit is pushed to it.

## Data pipeline

```sh
npm run watch:sources # report which pinned sources changed since the dataset, with wiki diffs (changes nothing)
npm run check:measurements # play the in-game measurement cases in the engine (docs/MEASUREMENTS.md)
npm run fetch        # download the current patch's sources into data/raw/ (not committed)
npm run fetch -- --only glossary   # refetch just the wiki's glossary pages
npm run fetch -- --only items      # refetch just the item catalog's sources
npm run fetch -- --only item-rules # refetch just the wiki rule pages item effects quote (Energized, combat status, ...)
npm run fetch -- --only spells     # refetch just the summoner spells' sources
npm run build:data   # rebuild data/<dataset>/ from those downloads, with the pairings whose inputs changed
npm run build:data -- --skip-duels --problems review.md # a new patch: list every curated passage and kit that no longer checks out
npm run fetch:rune-sources -- --dataset 16.25 --from 16.23 # a new patch's rune source bundles, with the changed pages' diffs
npm run build:items  # rebuild the item catalog (items.json, reports/items.md, reports/item-effects.md)
npm run build:summoners # rebuild the summoner spell catalog (summoners.json, reports/summoners.md)
```

Each patch gets a folder named after its Data Dragon version, e.g. `data/16.21/` for patch 26.21; the previous patch's folder stays as it was, and a new patch's refresh reuses its results. It contains:

| File | Contents |
|---|---|
| `champions.json` | Every champion with its forms and base stats |
| `abilities/<champion>.json` | Every ability: cooldowns, costs, ranges, interaction flags, values by rank and level, crowd control with durations, and the wiki's notes |
| `kits/<champion>.md` | A readable page per champion for checking the data, with links to the exact wiki revisions; for champions with a simulator kit, the kit as the simulator plays it, its assumptions and every wiki value it read |
| `glossary.json` | The wiki's lists of abilities by mechanic (dashes, untargetability, spell shields, each crowd control type's sources, ...) and its crowd control rules |
| `rules.json` | Game values the simulator reads from the wiki: the gold value of each stat, which prices the stat budget |
| `profiles/<champion>.json` | What each ability does in a fight: how it's delivered, the crowd control it applies, how it moves, what it protects against; and basic attacks at level 20 |
| `counters/<champion>.md` | Every champion ranked against this one: by simulated duels, and by interaction estimates, with the strongest reasons |
| `rankings.json` | The ledger rankings, machine-readable |
| `simulated.json` | Every simulated matchup between champions with kits: the score and each scenario's, the options played by kits with a choice, and the inputs each matchup was computed from |
| `simulated-spent.json` | The gold each side spent on each stat in each simulated matchup, to the whole gold piece: the simulator report reads it, and a refresh reuses it with the matchups it reuses |
| `simulated-builds.json` | Every simulated matchup with item builds (`npm run build:builds`): the score and each scenario's, each side's build and summoner spells, the options played by kits with a choice, and the inputs each matchup was computed from |
| `items.json` | The item catalog (M8): the 106 finished items and 7 tier-2 boots with stats, effects (their notes and values by level) and limits, the 3 transformed Tear items, the game file's one-per-build groups, the stat cross-check, and the wiki rule pages item effects quote. Item builds use it in `npm run duel` and the build matrix |
| `summoners.json` | The summoner spell catalog: the nine spells Summoner's Rift offers, with cooldowns, ranges, effects (values by level), each article's notes, the wiki rule pages spell effects quote, and Data Dragon's cooldowns and ranges compared. Summoner spells use it in `npm run duel` |
| `oracle/level20.json` | The wiki's level-20 stat table, which the tests check the stat math against |
| `manifest.json`, `wiki-revisions.json` | The exact source versions and wiki revisions used |
| `reports/level20-stats.md` | Base stats of every form at level 20 |
| `reports/game-files.md` | Where the game files disagree with the wiki on base stats, and which value is used |
| `reports/abilities.md` | Parsing coverage, level 19-20 values, ability cooldowns and costs that differ from the game files, and the removed abilities skipped |
| `reports/ledger.md` | The glossary pages used, what the profiles found, hard counters by check, and each champion's best ledger-only counter |
| `reports/simulator.md` | The simulated standings, the golden matchups with their scores, and what the stat budget buys each champion |
| `reports/items.md` | The item catalog, readable: how it's chosen, the one-per-build groups, the cross-check against the game file, and every item's stats and effects |
| `reports/item-effects.md` | What the simulator makes of each item: the effects it models, what it leaves out and why, its simplifications and options |
| `reports/summoners.md` | The summoner spell catalog, readable: every spell's cooldown, range, effect and notes, and where Data Dragon differs from the wiki |
| `reports/builds.md` | The build matrix's run, and each champion's most-built items and second summoner spells across its matchups |
| `simulated-builds-boots.json`, `reports/builds-boots.md` | The same with five items and boots (`npm run build:builds -- --format fiveItemsWithBoots`) |

Tests run offline against the committed data.

See [ACCURACY.md](ACCURACY.md) for the validation workflow, source-backed corrections,
and the model's remaining limits. Rebuild the committed rankings with `npm run build:sim`
after changing simulator inputs: it recomputes only the matchups the change affects.
`npm run build:sim -- --check` detects stale results, and `npm run build:builds -- --check`
a stale build matrix.

## Data sources and attribution

- [League of Legends Wiki](https://wiki.leagueoflegends.com/en-us/): champion stats and ability data, licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Data derived from it is under the same license (see [data/README.md](data/README.md)).
- [CommunityDragon](https://www.communitydragon.org/): the game's data files and client data.
- [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon): champion roster, ability ranks and icons.

leagueoflegendscounterpicker isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
