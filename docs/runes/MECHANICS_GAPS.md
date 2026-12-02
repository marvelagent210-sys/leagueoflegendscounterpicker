# Rune mechanics that still need resolution

Source and runtime review, 6 November 2026. These findings explain why adding a
numeric rune bonus alone is insufficient. No in-game measurements were performed
for this audit. The sources below are pinned Wiki revisions; code observations
describe the current model, not a complete specification of live-game behavior.
The Bloodline follow-up began on 8 November; its genuine full refresh and
checkpoint audit completed on 10 November. The mechanics proof limits below
remain in force.

## Revitalize

The pinned sources distinguish self and outgoing heal and shield power from the
conditional increase on low-health recipients. The model applies the documented
shield recursion and the separate rule for vamp. It samples current health before
each fresh application. The timing of live effects that cross the threshold in
the same tick still needs measurement. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3825912) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3997189) · [Healing modifiers](https://wiki.leagueoflegends.com/en-us/?oldid=4021803)

Hwei's continuing pool uses its first grant's factor through replenishment.
Kled's distinct charge increments each use the current factor. A fresh Granite
Shield uses the current factor after the native damage cooldown. Fey Feathers
keeps its source cap. Severum and Nilah use eligible healing to calculate overflow,
then apply shield power to the newly granted portion. Live replenishment, overflow
and replacement order still need confirmation, as do summoned recipients, team
heals and item interactions. [Fey Feathers](https://wiki.leagueoflegends.com/en-us/?oldid=4016025) · [Pool of Reflection](https://wiki.leagueoflegends.com/en-us/?oldid=3992645) · [Chaaaaaaaarge!!!](https://wiki.leagueoflegends.com/en-us/?oldid=4070347) · [Severum](https://wiki.leagueoflegends.com/en-us/?oldid=4064839) · [Manual duel rules](README.md#revitalize)

## Cheap Shot

The template and client support the level curve and four-second cooldown.
The article places the eligibility check in the on-deal-pre-drain phase.
The model captures the target's active control before native damage
callbacks and emits the separate proc after accepting a positive hit.
It treats shield absorption as positive accepted damage. The exact live
order with shields, simultaneous procs, and death or resurrection still
needs verification. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3992989) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4023785)

The model uses recognized non-proc packets and native control history.
Same-tick fresh control requires identifiable independent casts. The
reviewed grouping of basic damage and Ashe's next-attack behavior have
explicit native checks. Held Lucent Singularity is outside the current
Lux duel policy, which detonates the spell on arrival. The model can
evaluate a later packet from the same cast once its control is active.
Custom packet classification, neutral and allied control, and full team
attribution remain open. [Cast instance](https://wiki.leagueoflegends.com/en-us/?oldid=4069908) · [Lucent Singularity](https://wiki.leagueoflegends.com/en-us/?oldid=4007677) · [Manual duel rules](README.md#cheap-shot)

## Scorch

The template and frozen client support the damage curve, one-second
delay and ten-second cooldown. The article describes one indirect periodic
proc and records Azir's and Bel'Veth's on-attack exceptions. The live
ability-damage tag is `ActiveSpell`. The simulator uses its own resolved
spell events, explicit packets documented as both basic and spell damage,
and two scaled on-attack cases. A complete mapping of empowered attacks,
custom ability packets, champion pets and spell-effect tags remains
open. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3985169) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4024859) · [Ability damage](https://wiki.leagueoflegends.com/en-us/?oldid=4060550)

The model starts the cooldown on a positive accepted packet, including
shield absorption, and retains the attack's effectiveness on the delayed
proc. The engine checks protection and mitigation when the burn lands.
Shield-only initiation, same-tick order, Bone Plating, untargetability,
death and resurrection interactions need live measurements. Multi-target
ordering is outside the two-champion setup. [Manual duel rules](README.md#scorch)

## Taste of Blood

The template and frozen client agree on the heal curve, bonus attack
damage and ability power ratios, and a 20-second cooldown. The template's
full-health gate is explicit. The client also contains `RegenDuration`
with value 4. The article and template describe a heal and supply the
total amount. The model uses an immediate native heal. Actual delivery
timing still needs a live check. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3997097) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3997098)

The native hook observes damage after shields, health floors and vamp.
Positive health loss or shield absorption is the model's trigger. It uses
ordinary owned-pet damage attribution and excludes actual clone actors
and victims. The exact live order with other healing, shield-only
eligibility, pet attribution and protected-resurrection interactions
remain open. [Champion summoned units](https://wiki.leagueoflegends.com/en-us/?oldid=4023248) · [Manual duel rules](README.md#taste-of-blood)

## Font of Life

The current article records cooldown consumption at full health and a
solo proc despite the 25.18 patch note. The manual model uses that
observed rule and the template's level curve. It checks Corki's explicit
Demolish substitution and uses the native duel's ordinary healing modifiers
and caps. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3996429) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4015111)

An accepted native immobilization or positive slow from the champion
body can trigger a heal. A drowsy slow with a delayed ramp first qualifies
when its positive component is seen during upkeep. Cleanse can remove
that pending component. Slow immunity can suppress the slow before a
separate sleep applies. Exact live first-frame timing, ties with other
effects, pet and clone attribution, and the team-mode ally selection
remain open. [Slow rules](https://wiki.leagueoflegends.com/en-us/?oldid=4060507) · [Drowsy rules](https://wiki.leagueoflegends.com/en-us/?oldid=3308207)

## Aftershock

Patch 26.21 gives 45 plus 75% of each bonus resistance, a 2.5-second
window and a 350-unit magic shockwave. The current template and the frozen
client agree on the 80 to 150 cap endpoints and the 25 to 120 damage
endpoints. The resistance-stat articles list a rounded level-20 cap of
158. The model uses the corresponding unrounded cap and extends the same
level curve to the damage endpoints. A controlled level-20 damage
measurement would confirm that extrapolation. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4022990) · [Armor](https://wiki.leagueoflegends.com/en-us/?oldid=4073057) · [Magic resistance](https://wiki.leagueoflegends.com/en-us/?oldid=4073058) · [Versioned client](https://raw.communitydragon.org/16.21/game/perks.cdtb.bin.json)

The model samples resistance when the control is accepted and bonus health
when the wave detonates. It floors the resistance inputs at zero, starts the
cooldown at activation, resolves the burst at the end of the resistance
window and cancels a pending burst on death, falling or attackable
resurrection. The source confirms static resistance and records a fix for
premature detonation on death. The negative-resistance case, exact transition
ordering and bonus-health sample still need live checks. [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4023199)

Manual duels cover the two champion bodies with the simulator's native
area-proc damage path. Pet and clone attribution, monster and multi-target
damage, additional spell effects and complete-page substitutions remain
open. The article specifies Grasp substitution for Yorick and champions
without immobilizations. Only the explicit Yorick restriction has been
mapped to a fighter identity for the manual selection. [Manual duel rules](README.md#aftershock)

## Overgrowth

The normal-mode template and client agree on three flat bonus health per
eight qualifying deaths, a 120-death threshold, a 3.5% multiplier and a
1,400-unit range. Only enemy minions and monsters within the owner's direct
vision qualify in the source. Terrain and nearsight can limit the range,
and qualifying deaths can count while the champion is dead. The manual
model takes the owner's already-qualified total as fixed history. The
client's opaque numeric fields need evidence before informing absorption
timing. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3825902) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4002405)

The model uses explicit base and bonus health classifications. Kled's base
increase is apportioned between his own and Skaarl's base pools, with the
bonus increase on Skaarl. Vladimir's AP-derived health is boosted with
the rest of the bonus pool. His HP-to-AP conversion reads scaled external
bonus health without feeding back its own generated value. These interactions
and the exact Pyke conversion order still need controlled measurements.
[Kled's Skaarl](https://wiki.leagueoflegends.com/en-us/?oldid=4058479) · [Vladimir's Crimson Pact](https://wiki.leagueoflegends.com/en-us/?oldid=4073468) · [Pyke's Gift of the Drowned Ones](https://wiki.leagueoflegends.com/en-us/?oldid=4007005)

## Shield Bash

The reviewed rules give the highest eligible shield peak, the two-second
grace period, and one use for a set of previously gained shields. The
article records the patch 14.19 removal of the old resistances bonus. The
versioned client's extra `BonusShieldMult` field needs independent evidence
before it can inform the effect. [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4015237) · [Versioned client](https://raw.communitydragon.org/16.21/game/perks.cdtb.bin.json)

The simulator samples shield grant eligibility at the native on-hit
snapshot and samples shield strength and adaptive stats when it applies
the proc. Exact live ordering for shield gains from the same attack,
partial on-hit applications, and loss of eligibility during resurrection
need controlled checks. The timing of shields that break or change in a
single frame follows the simulator's native damage and shield observations.
[Manual duel rules](README.md#shield-bash) · [Camille's Adaptive Defenses](https://wiki.leagueoflegends.com/en-us/?oldid=4051341)

## Bone Plating

The sources establish post-mitigation reduction, true damage, the trigger
packet exception, one spend per cast, and exclusions for zero, invulnerable
or shield-only activation. They explicitly allow Kled W's bonus packet
on the attack that arms the rune and record a fix for cooldown resets
on revival. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3985159) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4072632)

The model spends active plates before ordinary shield absorption and after
the kit's pre-damage reactions. It begins the 55-second cooldown when the
third plate is spent or the 1.5-second window ends. Shield ordering,
reactive shield creation, simultaneous expiry and contact, and the
early-exhaustion and revival phases need controlled live checks.

The current scope is actual opposing champion bodies. Pet and clone
attribution, floor-protected hits during an active window, and kit packets
without a native cast identity need individual review. [Manual duel rules](README.md#bone-plating)

## Grasp of the Undying

The Wiki describes one stack per second with a refreshed three-second combat
window, followed by a five-second primed on-hit. Its release notes also
describe renewing the primed window on damage. The model starts the first
pulse one second after damage and renews the primed window with accepted
damage. Live measurements would resolve the current first pulse, equality
boundaries and interactions with simultaneous damage and attack arrivals.
[Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4058228) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4052352)

The frozen heal missile has 0.4 seconds of fixed movement and casts on arrival.
Its separate cast fields record about 0.245 and 0.25 seconds. The model takes
one maximum-health and form sample at the accepted contact, grants permanent
health in that frame and schedules the ordinary heal after 0.4 seconds. The
actual server callback, any additional cast latency, and the relative timing of
healing and permanent health still need a live replay. [Patch 26.21 client data](https://raw.communitydragon.org/16.21/game/perks.cdtb.bin.json)

The native damage clock covers the two champion bodies and explicitly
classified pet-victim damage. It uses the ordinary non-clone owner credit and
attributes a clone's contact to that clone on the outgoing side. The rune
consumes only on a champion-body hit. Controlled cases are still needed for
clone consumption, unclassified summon contact, lethal hits entering an
invulnerable resurrection, and exact on-hit sequencing across alternative
deliveries. Positive expected on-hit contact consumes a full proc in the
simulator. [Combat status](https://wiki.leagueoflegends.com/en-us/?oldid=4058480) · [Manual duel rules](README.md#grasp-of-the-undying)

## Conqueror

Conqueror needs a cast identity distinct from the ability key and the
individual damage packet. The sim carries the identity through native cast,
missile, field, channel, delayed and periodic stages. Selected kit effects
carry the identity explicitly when they schedule their own contacts. Packets
with an unresolved origin need more source review, including some custom
passives and pet abilities. [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4091967) · [Cast instance](https://wiki.leagueoflegends.com/en-us/?oldid=4069908)

The simulator refreshes the stack timer on an eligible repeat within a
four-second lockout. It samples existing stacks for healing and uses the
native post-mitigation amount, including absorption before floors and
overkill. The live ordering of the maximum-stack hit, shield and health-floor
interactions, and refresh ordering around simultaneous events remain open.
Temporary stat origins beyond the declared plain-stat purchases and shards
need a separate review. [Manual duel rules](README.md#conqueror)

The current Kayle kit delivers a basic packet and its attached wave as one
attack application. Separate wave flight and wave-first stacking require
further modeling. The clone side of Wukong’s spin and secondary summons such
as Shaco’s mini-boxes need explicit cast and owner qualification.
[Divine Ascent](https://wiki.leagueoflegends.com/en-us/?oldid=4051190) · [Cyclone](https://wiki.leagueoflegends.com/en-us/?oldid=4021867)

## Lethal Tempo

The template gives the stacking, decay and bolt formula. The simulator processes
decay before an attack on the same tick and requires six stacks before the attack
to launch the first bolt. Measurements would resolve the sixth-attack ordering
and exact stat sampling phase. The four frozen client bolt objects give a
2,500-unit/s nontracking spline in their nested movement data. Their outer
fields give 1,800 speed and 0.25 seconds of cast time. The model uses the
nested speed and one-dimensional flight from the launch point. Exact spline
length, interception, displacement of the target and delivery after the source
dies need live validation. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4065934) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4060427)

Riot’s clone fix establishes stack gain when attacking a champion clone. Clone
bolt damage and source inheritance remain open. The duel checks living
positive-HP bodies and native target protection, including reanimated bodies
where the engine marks them alive and eligible. It treats positive
fractional contacts as full stacks and scales their bolt damage by contact
share and on-attack effectiveness. The source notes leave the timing of these
partial applications and Azir soldiers’ bolt eligibility open. In the duel,
soldier commands grant stacks and personal attacks can launch the bolt.
Bolts use standard projectile defenses and are outside the AI’s ability
forecast. [Riot 14.20 notes](https://www.leagueoflegends.com/en-us/news/game-updates/patch-14-20-notes/) · [Attack effects](https://wiki.leagueoflegends.com/en-us/?oldid=4084301) · [Manual duel rules](README.md#lethal-tempo)

## Fleet Footwork

The sources distinguish charge gain at basic windup completion from spending
on hit. They leave open the general ordering for a hit that reaches 100, the
rounding of movement charges and the handling of multiple missiles in flight.
The duel uses continuous charges and typically lets the first eligible contact
spend the current pool. Zeri’s documented follow-up rule lets a later Burst
Fire round spend the pool when its first round just filled it.
Each accepted marked ability application counts once at full strength,
including positive fractional applications in the engine’s expected-hit model.
Exact live behavior under reduced on-hit effectiveness still needs measurement.
[Attack effects](https://wiki.leagueoflegends.com/en-us/?oldid=4084301) · [Energized notes](https://wiki.leagueoflegends.com/en-us/?oldid=4064669)

Fleet samples the owner’s form, bonus AD and AP when it consumes charges and
applies ordinary healing immediately. The frozen client’s healing missile
metadata does not establish when HP changes. The simulator retains the pool
through form changes and ordinary death and requires a living owner with
positive HP to gain or spend. Protected-state ordering, other target classes,
pet and clone attribution and a shared pool with Energized items need further
validation. [Manual duel rules](README.md#fleet-footwork)

## Press the Attack: event boundaries and local policies

Implementation began on **17 November 2026** as the eleventh partial manual
effect and first Precision keystone. The Press the Attack bundle had 71 complete pages,
preserving all 63 previous objects and the frozen full client. The dated
Presence and earlier sections below retain their own release snapshots. The
17 November refresh computed all 14,878 pairings in each default matrix.
The audit matched all 29,756 new checkpoints to their published values.

The explicit [template 4015574](https://wiki.leagueoflegends.com/en-us/?oldid=4015574)
formula runs through level 20 and gives `2960/17` proc damage at that level.
Frozen client MinDamage/MaxDamage names do not establish a hidden 160 cap.
Two 14 November whole-client refetches failed HTTP 522, so there is no fresh
whole-client equality claim. Current derived bonus AD versus AP and the source
champion's carried tie type are sampled at delivery under a declared local
policy, independent of adaptive-force shard selection.

The [PTA article 4082445](https://wiki.leagueoflegends.com/en-us/?oldid=4082445)
requires counting on-hit applications, including multiple applications within
one issued attack, while excluding specified AoE/secondary contacts except its
Azir W exception. Native source-side immutable events and explicit kit metadata
provide that bounded classification. Renekton declares two or three strike
application events; other attached on-hit effects still use their existing
once-per-attack approximation. Custom kit adapters and per-ability coverage
do not prove universal pet/clone, multi-target or item-event parity.

New amplification excludes the whole activation simulation tick (30 Hz).
Later procs while already active keep the prior activation tick and can be
amplified. The proc ignores on-hit effectiveness and does not trigger ability
hit hooks. Four-second stack expiry, six-second cooldown readiness and the
existing post-on-hit callback phase use explicit local boundaries. Same-frame
wording does not independently establish this game-to-model frame mapping.

The [Combat status article 4058480](https://wiki.leagueoflegends.com/en-us/?oldid=4058480)
includes damage, zero events and CC, with pet/clone distinctions and old/modern
ambiguities. A single five-second clock since qualified accepted damage/CC
or connected eligible on-hit activity, including damage-blocked contacts, is
the chosen interpretation; it does not add two consecutive five-second timers.
Ordinary pet-to-champion activity can refresh the owner's clock, while actual
classified pet/clone sources do not stack or inherit the bounded amplifier.
Owner-emitted packets without causal clone markers can still appear as owner
activity or damage; universal clone-origin exclusion is not established. Native
invulnerability/stasis/parry guards, pet-victim paths, shield-prevented effects,
causal clone attribution and source-specific combat exceptions remain qualified.
Expiry precedes a late refresh, preventing revival of an expired buff.

The amplifier applies only to actual living champion-body source damage
against the opposing champion body. It follows current PTA true-damage history
with exact Smite exclusion, without copying the health-rune Ignite exclusion.
Clone-victim resets, post-death stacking, lethal/reflection priority and full
protected-state eligibility remain unmeasured. Dead bodies immediately stop
stacking/amplifying; the first dead-body upkeep clears stacks and buff state.
Timers do not extend ended duels. A shared pure resolver sums compatible PTA
and health-rune increases before the aggregate adapter, avoiding multiplicative
rune cross terms. Additive outgoing-bucket composition remains
an aggregate approximation: separate V26.09 amplifier instances and
pre-modifier interaction parity are not modeled. Fixed items and build search
therefore remain blocked for manual combat-rune flags.

See the [rune audit](README.md#press-the-attack-first-keystone-and-declared-event-policies)
and [accuracy log](../../ACCURACY.md#press-the-attack-eleventh-partial-manual-effect-17-november-implementation)
for source links, manual commands, remaining work and the completed checkpoint
audit. Browser effect controls and rune-aware allocation remain unfinished
(every champion's stored page and its search have existed since 29 November, with item builds, and every keystone is modeled or reviewed).

## Presence of Mind: resource phases and observer limits

Presence implementation began on **13 November 2026** as the tenth partial
manual effect. The current bundle has **63 complete objects**, preserving all
47 preceding objects and frozen full client bytes. Twenty-five direct pinned
pages were independently re-fetched on 13 November. Historical Legend and
Triumph sections below retain the bundle counts and results of their releases.
Presence's local provenance refresh completed on 13 November, reusing all
14,878 pairings per matrix with zero new computation. The complete default comparison found unchanged result payloads. Local
validation passed 9,510 tests across 269 files with five existing skips;
pull-request checks run separately against the delivery head.

The retained complete template 3985219, article 4062635 and 31-entry client table
agree through level 20: **56 mana**, **44.8 for the current owner's ranged form**,
or **6 energy**. Named6–50 fields and tooltip text disagree with that detailed
curve and remain explicit evidence conflicts. This model uses the detailed
curve without interpolation/clamping to 50. It implements flat restoration,
not the retired regeneration or maximum-resource stacking effects. Exact Mana
or Energy types are required; unsupported types fail without automatic Triumph
substitution. Presence, Triumph and Absorb Life share Precision row 1.

The damage arm uses one native post-damage observer and a single body-local
**eight-second / 240-tick** cooldown. Current owner form chooses Mana's ranged
factor; form changes do not reset the clock, and ability haste does not scale
it. Accepted damage consumes cooldown before capped resource gain even at full
resource. The full-Mana rule interprets a bug-labelled article note; full-Energy
consumption is a chosen unmeasured extension. The reported threshold is actual
HP loss plus shield absorption greater than zero. Shield-only packets qualify;
zero-effective late parries do not. Source text does not prove that threshold
or the exact callback/form sampling phase.

Only the actual opposing champion body is a damage victim in this subset. The
owner or a native ordinary owned-pet actor can supply the packet; released pet
missiles preserve source identity after removal, so a live-pet lookup or
whole-hit bridge is unnecessary. Actual reported clone actors and clone/pet
targets are excluded, but some causal clone effects report the owner instead:
Shaco's clone explosion is an owner-emitted packet and can qualify. No universal
causal-origin marker establishes broader clone parity. The observer visits
only alive, positive-HP owners, including possible fallen/death-defied or
protected bodies. Normal dead/zero-HP damage procs are unsupported. An
execute-only effect reaches native kill credit but emits no post-damage event;
it can schedule the takedown arm without granting the damage arm.

Actual hostile champion-body kill credit schedules a **one-second / 30-tick**
resource entitlement, using native owner attribution and deduplication. The
immutable native frame establishes a real kill and tick; it supplies no
resource or maximum-resource facts. The callback records current resource kind
and deadline. At delivery, the local policy samples **15% of the current derived
maximum of the same kind** and consumes state before applying capped ordinary
resource gain. Kind changes consume without transferring an old entitlement.
Ryze's AP-to-Mana conversion and Akali's temporary Energy maximum are therefore
derived at delivery. The stale Akali 280/42 example is not used: native shroud
adds 100 to base 200; active delivery attempts 45, while expiry before upkeep
returns the cap to 200 and the chosen policy attempts 30. Native model regressions check those boundaries; they do not constitute live
measurements.

Resource restoration is separate from HP healing and regeneration; heal
amplification, Grievous Wounds and `noHealing` do not modify it. The declared
resource policy permits delayed gain on dead, fallen or counted-dead bodies
only while the world is already active. It neither heals nor revives them and
never prolongs an ended duel. Primitive body memory survives forms and copies
independently with the world. This policy must not be inferred from Triumph's
HP-healing cancellation. No assists/farm, pre-fight grant, multiplayer queue,
full missile semantics or exact live recipient phase is established.

The source/implementation contract remains partial. The normal local refresh
used the actual dependency plan: all 14,878 pairings per matrix were reused,
with zero newly computed pairs. Both ordinary matrix freshness checks, both
TypeScript projects, offline catalog freshness and the browser build passed.
Independent complete comparison found unchanged result payloads across all
173 champions, including every score/scenario, variant, build/item set and
spending field. Only simulation provenance changed; all pair input keys remain
equal. The full local suite passed 9,510 tests across 269 files with five
existing skips. Pull-request checks run separately against the actual delivery
head. No new checkpoints are claimed, and reused counts alone were not treated
as numerical evidence. Earlier optimizer regressions and controlled in-game validation
remain unresolved. See the [rune audit](README.md) and
[accuracy log](../../ACCURACY.md); browser combat controls
and rune-aware allocation remain unfinished (every champion's stored page and its search have existed since 29 November).

## Triumph: bounded timer and unresolved live phase

Triumph implementation began on 11 November 2026 as the ninth partial manual
effect. Its genuine full matrix refresh, checkpoint audit and core release checks
completed that day, with complete default result payloads unchanged. Final
delivery CI is tracked in [PR #26](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/pull/26).
The current combat bundle has 47 complete pages, preserving all 42 preceding
objects and the exact frozen full client bytes. Fourteen pinned complete Wiki
sources were independently re-fetched on 11 November with matching hashes.
Historical Legend sections below retain their original bundle counts and
release results; those are not Triumph validation.

The complete [template 3825924](https://wiki.leagueoflegends.com/en-us/?oldid=3825924)
and [article 3980916](https://wiki.leagueoflegends.com/en-us/?oldid=3980916)
establish Summoner's Rift's `2.5% maximum HP + 5% missing HP`, a one-second delay,
and missing HP at takedown. They do not establish maximum-HP snapshot timing,
exact phase relative to kit kill-heals, Legend awards or life steal, every
modifier snapshot, or all recipient protected-window behavior.

The chosen native contract freezes credited-owner scalar health/lifecycle
facts after existing deduplication and owned-pet owner choice, before all
composed `onKill` callbacks. Both formula terms use that same frame as a
declared local policy. It follows the victim's lethal transition; it is neither
pre-lethal nor proof of the global live event phase. A legal Triumph/Bloodline
selection at 1,499 points captures before the +85 cap award. Dismounted Kled's
award may restore only 20 current HP at his fixed own-health ceiling, increasing
missing HP by 65 while maximum HP rises by 85. A late snapshot would change
both terms. Renata's kit kill-save provides another actual mutation that cannot
rewrite the immutable frame. The new tests establish those local consequences.

Kled's formula denominator remains combined Kled+Skaarl maximum HP; ordinary
healing clamps to his own-health ceiling when dismounted. K'Sante retains his
maximum HP while All Out keeps its old absolute 65%-of-entry-maximum healing
ceiling through later health gains. That ceiling is not maximum HP and is not
recomputed from a Bloodline award. Triumph uses ordinary healing, separate from
Bloodline's direct maximum/current-health award and its different protections.

A fixed raw amount and one-second deadline live in the actual body's primitive
memory. On the first due upkeep tick (30 ticks at 30 Hz), the pending state is
consumed before ordinary healing with current modifiers and caps. That delivery
phase and modifier timing are explicit policies. Same-body forms retain state,
world copies are independent, fresh replacement bodies start without it, and
pet views cannot redeem it. Side-only scheduling is not used. Ordinary victory
is never extended to wait for the heal; existing persistent hostile output must
keep the duel active. Future replacement/respawn memory transfer or possession
needs a separate actor-lifecycle contract.

Actual hostile champion-body kills qualify with native owner credit and
deduplication, including counted positive-HP fallen victims. Pet/clone victims,
farm, assists, friendlies and protected victim resurrection entry do not count.
No starting-history flag or pre-duel entitlement is invented. Dead, zero-HP,
fallen, death-defied or counted-dead recipients receive no new entitlement and
cancel pending healing. A sticky counted-death guard prevents banking through a
later positive-HP return. Positive-HP attackable resurrection follows ordinary
healing, and stasis alone remains eligible. These are unmeasured Triumph-specific
recipient policies, distinct from whether a victim's death counts.

Triumph and Absorb Life share Precision row 1, so a purported combined selection
cannot establish legal ordering. One Legend can accompany Triumph with explicit
points for that side. The compiled +20 gold is economic reference only; it is
neither awarded nor spent and changes no fixed budget, shop or search account.
The timer omits the visual missile and its documented unintended friendly pops,
including Fizz Trickster and Lissandra's self Frozen Tomb. Wind Wall-unblockable
behavior and stasis eligibility do not establish all missile interactions.
General assist credit, multiplayer queues and the repeat-takedown pending-heal
update bug are unfinished; one pending slot covers only the current one-enemy-body
duel.

The genuine [11 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/43056538392) computed
all 14,878 pairings per matrix with zero reuse, and all 29,756 new checkpoints
match final forward/reverse aggregate scores, scenarios, variants, decoded builds
and spending. Complete default result payloads are unchanged. All 22 jobs and
9,280 tests across 266 files passed, with five existing skips; both matrix
freshness checks, the 24 formerly stale-file tests and production build passed.
The offline catalog freshness check passed on 12 November. The
[accuracy log](../../ACCURACY.md) retains the exact evidence. These results do
not measure the unresolved live phases or establish live-game accuracy. Browser
controls and rune-aware allocation remain unfinished (every champion's stored
page and its search have existed since 29 November); roadmap step 1 remains in
progress.

## Separate amplifier packets

[Damage modifier, revision 4050138](https://wiki.leagueoflegends.com/en-us/?oldid=4050138)
and [V26.09, revision 4050133](https://wiki.leagueoflegends.com/en-us/?oldid=4050133)
state that outgoing modifiers stack additively, received modifiers still
multiply, and damage amplifiers are dealt as separate instances. The modifier
article is marked outdated and leaves post-26.09 exceptions pending testing.
It does not establish a complete global packet algorithm.

The current health-rune adapter shares the aggregate outgoing-damage bucket. It
does not emit separate amplifier instances. It also restricts recipients to the
actual champion body. These limits remain in the [manual-effect audit](README.md).
Two sources show why a future packet implementation needs more than a total
damage multiplier:

- [Zed's Death Mark, revision 4050166](https://wiki.leagueoflegends.com/en-us/?oldid=4050166)
  stores pre-mitigation physical and magic damage from Zed and his shadows,
  including item and rune damage; true damage does not contribute. Separate
  amplifier packets therefore need source, category and storage provenance.
- The complete [Illaoi Test of Spirit revision 4089280](https://wiki.leagueoflegends.com/en-us/?oldid=4089280)
  includes an unexpected-interaction block absent from the parsed notes. It
  specifies pre-mitigation Spirit damage, the echo ratio, a cap at current Spirit
  health, then Vessel modifiers. It also says Last Stand can amplify Spirit and
  Vessel independently and can amplify its own echoed bonus. This is an
  explicitly unsupported recipient interaction in the current body-only adapter.
  Preventing recursion within one parent packet must not suppress every valid
  new echo event. The same block gives different proc orders for different
  effects; it does not support a universal source-before-target rule.

The unresolved contract includes:

1. Whether amplifiers create one combined child or multiple children, and their
   order relative to the base packet and each other.
2. Whether threshold health is captured once or reevaluated when child damage
   crosses a threshold.
3. Source/owner identity and inheritance of lifesteal, omnivamp, on-hit, spell
   and damage-event properties. [Life steal 4060425](https://wiki.leagueoflegends.com/en-us/?oldid=4060425)
   itself leaves modifier eligibility as an open question; [Vamp 4089668](https://wiki.leagueoflegends.com/en-us/?oldid=4089668)
   distinguishes damage properties rather than only visible labels.
4. Reductions, nonpositive outgoing factors, critical averaging, flat reduction,
   shields, health floors and overkill across base and child instances.
5. Callback order, same-event recursion prevention, and independently eligible
   reflected, stored or transferred events.
6. Recipient eligibility beyond specifically established cases; a clone tagged
   as a champion is not proof that every rune applies to it.

The [official patch 26.9 notes](https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-9-notes/)
do not supply this algorithm. Fetching those notes and the Wiki is source
research, not an in-game measurement. Next work needs explicit packet provenance
and fixture ledgers for stable-health Zed/Last Stand and Illaoi/Last Stand,
followed by threshold, cap, shield, true-damage and echo-recursion cases.

## Sudden Impact movement and stealth eligibility

Native dashes arm when the dash is installed after cast completion.
Ordinary blinks and the reviewed Kalista, Rengar, Talon and Ekko moves
also qualify. A recognized zero-distance blink can arm. Walking,
ordinary lunges and generic forced motion are excluded. The model
reads actual invisibility and camouflage statuses, so detection
range and sight alone do not count as exits.

Distinct qualifying moves refresh the unused four-second window.
The model starts the ten-second cooldown at consumption or expiry.
It extrapolates the client's ordinary level curve from levels 1–18
to level 20. The exact live unused-window and rearm interactions and
the level-20 extrapolation still need measurement. Stealth that starts
and ends between observation phases, unclassified kit movement, pet
damage, item and summoner compatibility remain open.
[Patch template](https://wiki.leagueoflegends.com/en-us/?oldid=3825916) · [Patch article](https://wiki.leagueoflegends.com/en-us/?oldid=4091670)

## Electrocute cast identity and lightning

Positive accepted damage, qualifying control, DoT application and
native resistance reductions share the existing cast identity.
Old pulses retain that identity across windows. Blind, cripple,
drowsy, kinematics, nearsight, stasis and zero-strength slows
cannot supply a control stack. Ordinary proc damage needs a
qualifying debuff or an attributed pet packet.

The three-second window ends before a new event at its deadline.
The lightning samples AD, AP and damage type on the third stack,
then uses current mitigation and protection when it lands. It can
finish after its owner dies and hit an enemy that became untargetable.
Exact stat-sampling and same-tick boundary behavior need live checks.
Unbound pet or delayed kit effects, Zed's shadow exceptions and
Nami's ally buff still need separate attribution. Item and summoner
composition remain outside the manual selection.
[Template](https://wiki.leagueoflegends.com/en-us/?oldid=4060699) · [Article](https://wiki.leagueoflegends.com/en-us/?oldid=4015230)

## Hail of Blades windup and reset eligibility

The simulator applies speed before timing the ordinary windup and spends
a charge on its accepted launch. The true-damage proc follows that
attack through the projectile path and respects its contact defenses.
The current damage policy samples bonus AD and AP at release. The
ordinary attack speed cap is lifted while active, with Jhin, Graves and
Zeri retaining their native restrictions. Jhin's first shot keeps its
pre-rune AD. The following shots sample AD after the conversion.

Verified reset cast keys include Sett E and Sylas W. The client spell tag
by itself can give misleading results. K'Sante Q and mounted Rell W
remain excluded because the patch article records their failed procs.
Twisted Fate's card lock and Warwick's howl recast lack the tag. An
observed cancellation while active refreshes once per available stack,
with the next accepted launch keeping that refreshed deadline. The
brief live lockout after a cancelled first windup still needs a
measurement, so the current model re-arms immediately.

Custom attack replacements, pet and clone targets, Yasuo and Yone Q,
Ekko's patch 26.21 consistency and unreviewed reset tags remain open.
Sion's post-death form has a fixed attack speed in the native kit, so
the rune's documented cap exception still needs a resolved stat model.
The exact live stat-sampling phase also needs a direct measurement.
[Patch template](https://wiki.leagueoflegends.com/en-us/?oldid=4060661) · [Patch article](https://wiki.leagueoflegends.com/en-us/?oldid=4088333)

## Nimbus Cloak activation and decay

Cooldown brackets use the cast's native cooldown after summoner haste.
The duration begins with successful activation. The simulator decays
each bracket linearly on its tick clock, selects the strongest current
grant, and lets surviving lower grants take effect. A new cast in the
same bracket refreshes that bracket. The exact live curve and overlap
priority as magnitudes cross need measurement. Ghosting bypasses
native walking collision and uses normal terrain restrictions.

Zoe's collected Flash uses the low bracket. Teleport and Hexflash need
their native channels, including the source's conditions for
interruption. The article's current patch rates match the client.
The 20% example in its notes is historical.
[Article](https://wiki.leagueoflegends.com/en-us/?oldid=4023242)

## Celerity movement pools

The simulator scales the current signed flat pool, including the speed
difference from the primary form. The additive grant scales the 1%
rune bonus along with the other additive amounts once those amounts
exceed 5%. Multiplicative sources retain their original factors and
the rune adds one factor based on their sum. The rune uses the native
pool after Cassiopeia's conversion. Slow resistance, movement overrides,
floors and soft caps remain part of native speed resolution.
[Template](https://wiki.leagueoflegends.com/en-us/?oldid=3825860)

The current derivation updates immediately. The documented
quarter-second stat sampling and the historical multiplicative
oscillation need live timing measurements. The pinned article
records a multiplicative stacking fix in V14.17.
[Article](https://wiki.leagueoflegends.com/en-us/?oldid=4047756)

## Axiom Arcanist ultimate output and timers

The frozen client and template agree on 12% ultimate amplification,
8% for area damage and a 7% cut to the current ultimate cooldown. Area
damage uses the spell's source classification even in a duel against
one opponent. Known mixed spells use their packet's class, such as
Nether Grasp's single-target tether and its area effect Null Zone.
[Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3948848) · [Area effects](https://wiki.leagueoflegends.com/en-us/?oldid=4056271) · [Nether Grasp](https://wiki.leagueoflegends.com/en-us/?oldid=4015186)

The simulator keeps ordinary self-healing at its native amount and
uses the documented Maximum Dosage regeneration exception for Dr. Mundo.
Twitch's ultimate multiplier enters the bolt's native piercing falloff.
The damage estimate and delivered packet share the same source check.
Reviewed cases include Karma's empowered impact and rupture, Blitzcrank's
passive lightning and Udyr's awakened shield and storm.
[Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4050881)

Cooldown cuts use native champion-body kill credit and a finite current
timer. A charged ultimate cuts the next recharge rather than its
intercast lockout. Recast windows keep their existing schedule. Sion's
Glory in Death left no refund in the pinned source. Further checks cover
held and multi-stage timers, assists, summoning-spell attribution for
standalone pet attacks, exact lifesteal ordering, and special or
untagged ultimate damage. The current implementation leaves those
unclassified output packets at their native amount.
[Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4050881)

## Manaflow Band mana and debuff timing

The template and frozen client agree on 25 maximum mana every 15
seconds to a cap of 250. The retained article documents a zero-floor
deduction before the grant. A pool of at least 25 mana is preserved,
and a smaller pool can rise to 25. The duel sends the flat stack
through the native maximum-mana stat, including Ryze's AP conversion.
The live interaction with that conversion and the deduction's mana
expenditure classification remain open. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4058510) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4058511)

The known debuffs are immobilization, slows, damage over time, poison
and shred. The model observes accepted native applications and gives
qualifying poison covered by the native DoT delivery the same treatment
as other damaging DoTs. The article leaves the debuff list open. Kit-owned
marks and indirect application paths, projectile or deferred damage
without cast metadata, drowsy ramps, and exact live event order need
separate source or measurement. The first recovery pulse after the tenth
stack uses a five-second delay. [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=4058511) · [Manual duel rules](README.md#manaflow-band)

## Transcendence timer scope and kill credit

The frozen sources agree on 5 global ability haste at each of levels
5 and 8, then a 20% reduction to current basic ability cooldowns on
enemy champion takedowns from level 11. The client stores the haste
fields as 0.05 each. The localized schedules and the Wiki's haste example
confirm the 10 ability haste total used for level 20. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3825921) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3813921) · [Haste](https://wiki.leagueoflegends.com/en-us/?oldid=4070414)

The cooldown article distinguishes direct changes from the ability haste
rules for static timers and calls recharge a separate clock. The duel
applies the explicit cut to finite, running basic timers including static
ones. Engine charge recovery, held cooldowns and unrelated kit clocks
keep their native behavior. The exact live eligibility of these clocks
and tick rounding remain open. [Cooldown rules](https://wiki.leagueoflegends.com/en-us/?oldid=4050188)

Native kill credit captures the victim before callbacks. The rune uses
that credit and applies its cut after the kit's `onKill` handler. Later
hit effects read the reduced timer. Master Yi's
Highlander adjustment is delivered through a later hit callback, so
each cut rounds independently in native order. Protected resurrection
entry, clone kills and the associated duplicate notifications leave the
refund inactive. The live ordering and team-assist paths still need
measurement. [Takedown](https://wiki.leagueoflegends.com/en-us/?oldid=4081718) · [Manual duel rules](README.md#transcendence)

## Absolute Focus: health threshold and timing

The template's level-20 curve yields `564/17` adaptive force. The two
client tooltips advertise 18 bonus AD or 30 AP at the 18-level endpoint.
The reviewed template extends its interpolation for the level-20
duel. The compiler checks the client's float32 threshold and normalizes
it to the template's strict 70% boundary. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=3986945) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3813854)

The article records a fix for attacks canceled or reset when the
owner crosses below 70% during their windup. The native model leaves
an ongoing attack intact and uses the engine's ordinary stat sampling
for its damage. An effect earlier on the same tick can change stats read
by a later effect. The exact live sample at launch or impact still
needs measurement. [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3813854)

Crimson Pact turns the AP into maximum health without raising current
health in combat. For Vladimir the duel requires current health to
exceed 70% of the maximum he would have with the prospective grant. This
keeps eligibility stable when the rune increases that maximum. Live
behavior in the interval between the two thresholds remains open.
Kai’Sa receives the combat bonus through derived stats and calculates
Living Weapon eligibility from its separate item and growth inputs.
[Crimson Pact](https://wiki.leagueoflegends.com/en-us/?oldid=4073468) · [Manual duel rules](README.md#absolute-focus)

## Gathering Storm: adaptive eligibility and timing

The template specifies the unrounded ten-minute progression. Both retained
patch 26.21 tooltips display rounded AD totals of 5, 14, 29, 48, 72 and 101
through 60 minutes. The raw normal-mode client field `AdaptiveAD=6` disagrees
with the 4.8 AD first award given by the formula. The article's 90- and
100-minute AD cells display 240 and 288. The formulas on those same rows
give 216 and 264. The duel uses the formula and retains all discrepancies
in its source checks. [Rune template](https://wiki.leagueoflegends.com/en-us/?oldid=4011483) · [Rune article](https://wiki.leagueoflegends.com/en-us/?oldid=3980933)

The rune template displays AD first and says to default to the first
listed stat. The Adaptive force article prescribes the champion's recorded
preference in a tie, which the duel uses. Type is checked against the raw
eligible purchase pool at awards and form changes. The grant stays in a
separate combat stat, so it cannot qualify for Kai’Sa’s Living Weapon.
Live conversion timing around purchases and transforms, exact same-tick
ordering, and alternative map timers require measurement. [Adaptive force](https://wiki.leagueoflegends.com/en-us/?oldid=4063874) · [Manual duel rules](README.md#gathering-storm)

## Conditioning: classification, timing and recursion

[Conditioning template 3825864](https://wiki.leagueoflegends.com/en-us/?oldid=3825864)
and the 16.21 client agree on 8 armor and 8 magic resistance after 12 minutes,
then a 3% increase to total resistances. The manual duel takes elapsed match time
from the shared clock, including when the fight starts at level 20.

The [full article 3980942](https://wiki.leagueoflegends.com/en-us/?oldid=3980942)
says the increase to base resistance does not count as bonus resistance, without
establishing that it truly becomes base resistance. Current derived stats split
resistance into base and bonus and put total-percentage gains into bonus.
Adding ordinary 3% resistance statuses would therefore affect bonus-resistance
ratios and penetration incorrectly.

[Armor 4073057](https://wiki.leagueoflegends.com/en-us/?oldid=4073057) and
[Magic resistance 4073058](https://wiki.leagueoflegends.com/en-us/?oldid=4073058)
multiply Conditioning by other total multipliers in worked examples; the
current engine sums those percentage statuses. [Recursion 4060420](https://wiki.leagueoflegends.com/en-us/?oldid=4060420)
also explicitly lists Conditioning with Poppy and Malphite, using coupled
multipliers with a `1 - A × B` denominator. The worked resistance examples do
not show that denominator. This disagreement needs source comparison or
controlled measurement rather than selecting the easier formula.

Poppy's health threshold, Malphite's shield state and Rammus W can change the
relevant multipliers during combat. A start-only snapshot misses those changes;
a compensating per-tick flat grant can be stale inside synchronous effects.
Ornn also needs source-qualified rune stats before innate initialization.
The manual model now uses one declared match clock and begins the permanent
grant before the first combat event at the eligible tick. It keeps the rune's
base-origin share outside bonus-only penetration and evaluates the selected
reciprocal model against Poppy's current health and Malphite's current shield.
The general resistance examples supply the ordinary multiplicative case.
Live bonus-resistance classification, recursion and item composition remain
open. Malphite's retained ability revision includes an editor note about the
recursion claim's age. [Thunderclap](https://wiki.leagueoflegends.com/en-us/?oldid=4091409) · [Manual duel rules](README.md#conditioning)

## Unflinching: damage and crowd-control phases

[Unflinching 4053306](https://wiki.leagueoflegends.com/en-us/?oldid=4053306), its
[template 3958701](https://wiki.leagueoflegends.com/en-us/?oldid=3958701) and the
current client agree on 10 bonus armor and magic resistance while affected by
hostile champion crowd control and for two seconds afterward. The article
includes all crowd control except kinematics/disruption, and explicitly puts
simultaneous damage before activation of the resistance buff.

The manual model settles accepted control at the end of each native spell,
attack, trap, summon or scheduled contact. The next separate contact can use
the grant in the same tick. The model tracks the latest active eligible
impairment and starts the two-second linger at natural expiry or observed
early termination. Native resurrection entry resets the current window.

Live timing of child damage, custom kit callbacks and successive impacts
still needs measurement. The source-qualified manual scope covers champion
bodies and ordinary champion-owned combat summons. Clone, neutral and
multiplayer attribution and item composition need separate validation.
[Manual duel rules](README.md#unflinching)

## Legend runes and Garen attack-speed eligibility

The retained [Alacrity template 3958705](https://wiki.leagueoflegends.com/en-us/?oldid=3958705)
and [article 3980881](https://wiki.leagueoflegends.com/en-us/?oldid=3980881) agree
with the client on 3% bonus attack speed plus 1.5% per stack, at most ten stacks.
[Bloodline template 3971359](https://wiki.leagueoflegends.com/en-us/?oldid=3971359)
and [article 4021767](https://wiki.leagueoflegends.com/en-us/?oldid=4021767) give
0.45% lifesteal per stack, at most fifteen stacks, and 85 bonus health only at the
cap. These values do not establish a match's earned history.

**Alacrity now has an explicit manual subset.** Each selected side supplies
starting Legend points, including explicit zero. The rune grants its initial
attack speed before the kit's `onStart` hook and progresses by 100 points for
actual enemy champion-body kills, capped at ten stacks. It preserves point remainders and
native owner credit and kill deduplication. The complete
[Takedown revision 4081718](https://wiki.leagueoflegends.com/en-us/?oldid=4081718)
and [Champion summoned units revision 4023248](https://wiki.leagueoflegends.com/en-us/?oldid=4023248)
are retained in the current 42-page combat bundle, which preserves the previous
thirty complete source objects and frozen client bytes.
Clone/Spirit victims do not become champion takedowns through their targeting
class. Protected resurrection entry gives no points; counted post-death kills
give one award. A dead owner can gain progress through a committed hit or pet
kill without healing or revival.

Runtime farm, assists and minion/monster reward classification remain outside
this subset. Starting points may represent prior real events; level 20 does not
infer that history. Point updates use the current after-kit kill-hook phase,
whose complete ordering relative to live champion effects is not measured.
Bloodline now adds the bounded manual subset described below. All three Legend
choices share one row and require explicit starting history for each selecting
side; farm, assists and monster progression remain unfinished.

**Haste now has the same declared-history and champion-kill subset.** Each
completed 100-point stack adds 1.5 basic ability haste, with zero base and a cap
of ten stacks and 15 haste. Alacrity and Haste share the Legend row, so one side
cannot select both. The full
[Haste template 3958696](https://wiki.leagueoflegends.com/en-us/?oldid=3958696)
and [article 3980882](https://wiki.leagueoflegends.com/en-us/?oldid=3980882)
agree with the client's named base, per-stack and cap fields. This progression
does not add farm, assists or monsters, nor infer maximum stacks from level 20.

The full [Haste revision 4070414](https://wiki.leagueoflegends.com/en-us/?oldid=4070414)
adds generic haste to eligible basic, ultimate and ability-specific haste, with
the resulting total capped at 500. Scheduling, recharge, held cooldowns and total
refunds now use reviewed ability classes; passive, internal and static timers
retain their specific rules. Item haste follows the same qualified stat and
ability metadata rather than a slot-only cooldown multiplier. General
combat-rune/item composition remains unsupported despite this shared engine work.
A rune stack changes later scheduling rather than rescaling an already-running
timer; the retained pages do not establish a general mid-timer rescale rule.

Udyr's specific [Bridge Between revision 3983420](https://wiki.leagueoflegends.com/en-us/?oldid=3983420)
defines four basic stances, including R, and an ordinary 1.5-second global lock
affected by haste. Awakened Spirit separately ignores generic/basic haste and
receives only ultimate haste. The generic Champion ability page's pseudo-ultimate
label for Wingborne Storm concerns ultimate interactions; it does not replace
the specific stance cooldown classification. The empowered 0.5-second client
lock retains its fixed interpretation because its haste eligibility is not
established. This remains a model qualification, not a measured live-game result.

The shared engine, item and Udyr changes altered default results. The
[8 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42468696945)
genuinely recomputed all 14,878 pairings per matrix, with zero reuse, and all
29,756 checkpoints match the final forward and reverse outputs. There are 172
changed plain-stat pairings, all involving Udyr, and 186 changed build payloads
(182 aggregate scores). All 22 jobs, the full test suite, both matrix freshness
checks and the final production build passed. The
[accuracy log](../../ACCURACY.md) records the completed release checks and exact
result comparison; the mechanics qualifications above remain.

### Bloodline: direct health, packet eligibility and proof limits

Bloodline (9103) is the eighth partial manual effect. It has zero base life
steal, adds 0.45% per completed 100-point stack, caps at fifteen stacks and
6.75%, and awards 85 direct bonus health once only at 1,500 points. At 1,499
points it gives 6.3% life steal and no health. Each selected side must declare
its own nonnegative safe-integer points, including zero; remainders are retained
and effective points cap at 1,500. Actual hostile champion-body kills add 100
with native owner credit and deduplication; the duel creates no farm, assist or
monster history. The after-kit kill callback phase remains an engine assumption;
the lethal packet's life steal against a newly earned stack and exact ordering
with other live kill effects remain unmeasured.

The current 42-page bundle adds twelve complete pages to the thirty retained
for Haste. The frozen complete client file and descriptor remain byte-exact.
An independent remote refetch changed only an unrelated Electrocute VFX entry;
Bloodline's full object matches. That mutable-URL drift is recorded in the
external source audit rather than imported into the frozen inputs. Opaque
100-valued client fields remain unnamed; the complete Bloodline wording
establishes the points contract.

[Health 4073062](https://wiki.leagueoflegends.com/en-us/?oldid=4073062) says
maximum-health increases restore the same amount of current HP.
[Healing 4041638](https://wiki.leagueoflegends.com/en-us/?oldid=4041638)
distinguishes direct restoration from healing. Thus the ordinary living-owner
award is +85 maximum and current HP once, without Grievous Wounds, heal
amplification, `noHealing` or healing totals. Treating a living owner at a
protected healing floor this way composes general rules; it is not a measured
Bloodline-specific interaction. Reinitialization or a later capped kill must not
restore the award again. Life steal itself retains the normal healing rules.

Source-qualified exceptions are now part of the narrow health-award contract:

- [Ornn 4089066](https://wiki.leagueoflegends.com/en-us/?oldid=4089066): 10% plus
  4% per upgrade from all sources. The frozen five-upgrade kit uses 30% and
  receives 110.5 HP. An 18%/100.3-HP award would require two upgrades.
- [Pyke 4007005](https://wiki.leagueoflegends.com/en-us/?oldid=4007005): 85/14 AD,
  with no maximum/current-HP gain, for seeded and later awards.
- [Vladimir 4073468](https://wiki.leagueoflegends.com/en-us/?oldid=4073468):
  2.83305 AP from external 85 health, without recursive passive output or extra
  current-HP restoration. Broader external multiplier/item loops remain open.
- [Kled mounted 4058479](https://wiki.leagueoflegends.com/en-us/?oldid=4058479)
  and [dismounted 4038397](https://wiki.leagueoflegends.com/en-us/?oldid=4038397):
  bonus health belongs to Skaarl; dismounted direct restoration uses Kled's
  fixed own cap. Remount uses Skaarl's increased maximum and preserves own HP.
- [K'Sante 4051537](https://wiki.leagueoflegends.com/en-us/?oldid=4051537):
  preserve the original absolute healing/regeneration ceiling of 65% of maximum
  HP on All Out entry. Direct health may exceed it, while later healing cannot.
  Brief threshold-reset timing is unspecified; no invented tick is evidence.

Seeded cap health precedes [Malphite 3973718](https://wiki.leagueoflegends.com/en-us/?oldid=3973718)
and [Galio 3990299](https://wiki.leagueoflegends.com/en-us/?oldid=3990299) shield
setup (+8.5 ordinary shield / +11.475 rank-five magic shield). Later recharge
uses the new maximum; future Galio casts use new bonus HP. Immediate resizing of
an existing shield or resnapshotting an active reduction remains unproven, so
the earned award does neither.

Dead, zero-HP, fallen, death-defied and resurrecting owners retain progress and
permanent stats but receive no current-health restoration. This is an explicit
conservative simulator policy, not measured parity. General source wording does
not resolve committed/pet credit in those windows; positive HP or `alive` alone
does not establish the interaction.

The complete [Life steal 4060425](https://wiki.leagueoflegends.com/en-us/?oldid=4060425)
expressly includes Kled W's fourth hit and K'Sante All Out's bonus from attacks.
Their explicit life-steal flags retain attack blocking and scaling; K'Sante's
mark and ordinary spells remain excluded. His 20% All Out omnivamp is a separate
effect. Physical, magic and true basic damage may use life steal through the
normal packet/healing path, including healing modifiers and the existing
`noHealing` life-steal exception. Existing shield, overkill and damage-hook
conventions are model boundaries, and the source's specific pet exceptions do
not establish blanket pet-vamp inheritance.

The genuine [10 November full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42769645596)
computed all 14,878 pairings per matrix with zero reuse. All 29,756 genuine
checkpoints match the complete final forward/reverse payloads. Plain-stat
payloads are unchanged; 22 build pairings changed, all involving Kled or K'Sante.
Aggregate scores changed in 22, scenarios in 19 and decoded build lists/item
sets in nine; variants and spending are unchanged. All 22 workflow jobs and
9,151 tests across 262 files passed, with five existing skips. See the
[accuracy log](../../ACCURACY.md) for the complete comparison and validation
receipts. Checkpoint correspondence establishes stored-result consistency; it
does not resolve the live-game timing, policy or packet boundaries above or
establish global build optimality. Browser combat-rune controls
and rune-aware allocation remain unfinished (every champion's stored page and its search have existed since 29 November, with item builds).

The known **Garen attack-speed shard defect is corrected** in the follow-up to
the Absorb Life batch:
[Judgment revision 4009435](https://wiki.leagueoflegends.com/en-us/?oldid=4009435)
limits spin scaling to item attack speed and level growth. The
[Garen kit](../../kits/champions/Garen.ts) now subtracts the recorded direct
shard contribution and active flat rune-AS statuses, including Alacrity, when
calculating Judgment pulses. Both retain their ordinary attack-speed benefits.
A shared channel pulse-count callback is
used by actual cast scheduling and budget estimates; ordinary formula and
interval channels retain their existing path.

The status filter follows the same conditional-activation predicate as derived
stats, so removed or inactive rune statuses do not leave a stale subtraction.
This remains a narrow rune-origin contract, rather than a complete source
classifier for every possible attack-speed effect. Alacrity affects combat AS
and Kai'Sa E charge timing without qualifying for her permanent-stat evolutions;
Jhin's existing conversion turns it into AD while his basic attack rate stays
fixed.

Existing item-passive behavior is preserved. [Garen's patch history,
revision 4051881](https://wiki.leagueoflegends.com/en-us/?oldid=4051881), explicitly
records a V11.2 fix making Trinity Force's former Mythic passive count toward
spins, so a blanket exclusion of all item passives would be unsupported.
The current [Guinsoo's Rageblade revision 4065931](https://wiki.leagueoflegends.com/en-us/?oldid=4065931)
does not establish whether temporary Seething Strike attack speed qualifies.
That eligibility remains unverified. Capturing the count once at cast also
retains the simulator's timing assumption; the full checked sources do not
establish live-game snapshot or mid-channel update timing.

The [full refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42225042960)
computed all 14,878 unordered pairings in each default matrix. All 22 jobs
succeeded, including the combined TypeScript checks and full test suite. Default
scores, scenarios, builds, variants and spending match the previous baseline;
the new calculation keys and provenance identify the corrected runtime. The
[accuracy log](../../ACCURACY.md) records refresh and release validation.

The [Alacrity refresh](https://github.com/marvelagent210-sys/leagueoflegendscounterpicker/actions/runs/42382830823)
computed 172 affected pairings per matrix and verified all 344 new checkpoints;
default numerical results match the previous baseline. Completed release checks
are recorded in the [accuracy log](../../ACCURACY.md). These remaining gaps keep
step 1 of the [roadmap](../IMPROVEMENT_ROADMAP.md) in progress; the eight manual
effects do not establish full rune-page fidelity or make deferred runes ineffective
in the game.

## Dark Harvest health sampling and Soul credit

The model samples the opposing champion's health before the triggering
packet. Damage qualifies at exactly two mitigated points and includes
damage absorbed by shields. It uses normal mitigation for the separate
adaptive packet after the trigger. Qualifying pet damage, small positive
Blaze ticks and Toxic Shot's hit and poison use their native provenance.
At 30 ticks per second, a new Soul arrives on the 53rd tick after the
trigger. A pending Soul prevents another proc even if the cooldown was
shortened by a takedown.

Live tests could resolve the health sampling frame, shield-only and lethal
hits, and whether a reset ever extends a shorter cooldown. The current
model covers living champion targets, while native clone-victim attribution
and indirect champion kills from minions, monsters and turrets need their
own damage or kill-credit events. Exact adaptive ties follow the
champion's recorded adaptive damage type.

[Template](https://wiki.leagueoflegends.com/en-us/?oldid=4046509) · [Rune notes](https://wiki.leagueoflegends.com/en-us/?oldid=4015232)

## Group 1 duel coverage

Guardian needs a distinct allied champion to guard. A simulator side has one
champion body, so the solo duel leaves Guardian unavailable. The Wiki lists a
2-second shield and 3-second targeted guard, while the frozen client reports
1.5 and 2.5 seconds. Those values need reconciliation alongside allied
damage attribution. Aery's allied shield and Glacial Augment's allied damage
reduction need allied recipients too. [Guardian template](https://wiki.leagueoflegends.com/en-us/?oldid=4022993) · [Guardian notes](https://wiki.leagueoflegends.com/en-us/?oldid=4022966)

Glacial Augment models one ray and substitutes First Strike for Yorick.
Other champion substitutions depend on a kit-wide immobilization review.
Ultimate Hunter's documented replacements on Bel'Veth and Samira are still
unavailable. Cosmic Insight feeds native active cooldowns. Item-specific
passive timers and general manual fixed-item rune combinations remain outside
this installment. [Glacial Augment notes](https://wiki.leagueoflegends.com/en-us/?oldid=4015113) · [Ultimate Hunter notes](https://wiki.leagueoflegends.com/en-us/?oldid=4000983)

Arcane Comet uses continuous capped distance scaling and a fixed launch
destination. It respects native spell shields, projectile destruction and
Braum's interception. The intermediate live distance rounding is unmeasured.
First Strike uses the declared 0.25-second contact window, with accepted
zero-damage activity and the first bonus packet delayed by 0.4 seconds.
Its gold stays outside the pre-fight budget. [Comet patch notes](https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-9-notes/) · [First Strike notes](https://wiki.leagueoflegends.com/en-us/?oldid=4065516)

Deathfire Touch relies on available spell and pet classification. Existing
unclassified custom packets need review. Aery's return speed is stepped on the
simulator clock. Approach Velocity updates from observed facing, control and
movement. Exact timing of the live sampling remains open. Biscuit regeneration uses the frozen 1.5% maximum-health ratio and
snapshots missing health before the maximum-health grant. [Deathfire Touch notes](https://wiki.leagueoflegends.com/en-us/?oldid=4064330) · [Biscuit patch history](https://wiki.leagueoflegends.com/en-us/?oldid=3971313)
