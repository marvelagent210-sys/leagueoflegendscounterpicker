# Counters to Mel (patch 26.23)

Every champion ranked by what its kit does against Mel's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Mel's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Mel` for the full ledger of a matchup, with sources.

## Top 10

### 1. Master Yi (net +0.66)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Golden Eclipse. Untargetable for ?; Golden Eclipse takes 0.75 s to land, enough to react. (Master Yi Q Alpha Strike → Mel R Golden Eclipse)
- **0.49** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Solar Snare. Untargetable for ?; Solar Snare takes 1.16 s to land, enough to react. (Master Yi Q Alpha Strike → Mel E Solar Snare)
- **0.08** cc immunity: Highlander makes Master Yi immune to Mel's Solar Snare (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range).

### 2. Kayn (net +0.47)

- **0.47** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.25 s; Golden Eclipse takes 0.75 s to land, enough to react. (Kayn R Umbral Trespass → Mel R Golden Eclipse)
- **0.33** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Solar Snare. Untargetable for 0.25 s; Solar Snare takes 1.16 s to land, enough to react. (Kayn R Umbral Trespass → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Kayn's (550 vs 175 attack range).

### 3. Camille (net +0.47)

- **0.44** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.5 s; Golden Eclipse takes 0.75 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel R Golden Eclipse)
- **0.32** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Solar Snare. Untargetable for 0.5 s; Solar Snare takes 1.16 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 425 units farther than Camille's (550 vs 125 attack range).

### 4. Yasuo (net +0.46)

- **0.50** projectile block: Wind Wall blocks Mel's Solar Snare, a projectile. Wind Wall for 4 s, long enough to use ahead of Solar Snare. (Yasuo W Wind Wall → Mel E Solar Snare)
- **0.45** projectile block: Wind Wall blocks Mel's Rebuttal, a projectile. Wind Wall for 4 s, long enough to use ahead of Rebuttal. (Yasuo W Wind Wall → Mel W Rebuttal)
- **0.29** projectile block: Wind Wall blocks Mel's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Mel basic attacks)
- Watch out: Rebuttal blocks part of Yasuo's Steel Tempest, a projectile.

### 5. Fizz (net +0.45)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Mel's Solar Snare. Untargetable for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. (Fizz E Playful → Mel E Solar Snare)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fizz E Playful → Mel R Golden Eclipse)
- Watch out: Rebuttal blocks part of Fizz's Chum the Waters, a projectile.

### 6. Vladimir (net +0.43)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Golden Eclipse. Untargetable for 2 s, long enough to use ahead of Golden Eclipse. (Vladimir W Sanguine Pool → Mel R Golden Eclipse)
- **0.52** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Solar Snare. Untargetable for 2 s, long enough to use ahead of Solar Snare. (Vladimir W Sanguine Pool → Mel E Solar Snare)
- Watch out: Rebuttal blocks Vladimir's basic attacks, which are projectiles.

### 7. Pantheon (net +0.42)

- **0.55** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Golden Eclipse. Invulnerable for 1.5 s, long enough to use ahead of Golden Eclipse. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel R Golden Eclipse)
- **0.24** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Solar Snare (its crowd control still applies). Invulnerable for 1.5 s, long enough to use ahead of Solar Snare. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Pantheon's (550 vs 175 attack range).

### 8. Samira (net +0.30)

- **0.45** projectile block: Blade Whirl blocks Mel's Solar Snare, a projectile. Blade Whirl for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. (Samira W Blade Whirl → Mel E Solar Snare)
- **0.27** projectile block: Blade Whirl blocks Mel's Rebuttal, a projectile. Blade Whirl for 0.75 s; Rebuttal lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Samira W Blade Whirl → Mel W Rebuttal)
- **0.25** projectile block: Blade Whirl blocks Mel's Radiant Barrage, a projectile. Blade Whirl for 0.75 s; Radiant Barrage takes 0.65 s to land, enough to react. (Samira W Blade Whirl → Mel Q Radiant Barrage)
- Watch out: Rebuttal blocks Samira's basic attacks, which are projectiles.

### 9. Fiora (net +0.28)

- **0.62** parry: Riposte parries Mel's Solar Snare and stuns back. Parry for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. Negating Solar Snare's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Mel E Solar Snare)
- **0.55** parry: Riposte parries Mel's Golden Eclipse. Parry for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fiora W Riposte → Mel R Golden Eclipse)
- **0.06** attack speed slow: Riposte cuts Mel's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Mel basic attacks)
- Watch out: Rebuttal blocks Fiora's Riposte, a projectile.

### 10. Udyr (net +0.28)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Mel's Solar Snare (slow, root). Immune for 1.5 s, long enough to use ahead of Solar Snare. (Udyr E Blazing Stampede → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

## Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Master Yi | +0.66 | 0.91 | 0.25 |  |
| 2 | Kayn | +0.47 | 0.64 | 0.17 |  |
| 3 | Camille | +0.47 | 0.60 | 0.13 |  |
| 4 | Yasuo | +0.46 | 0.83 | 0.37 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 5 | Fizz | +0.45 | 0.98 | 0.53 |  |
| 6 | Vladimir | +0.43 | 0.81 | 0.38 |  |
| 7 | Pantheon | +0.42 | 0.67 | 0.25 |  |
| 8 | Samira | +0.30 | 0.68 | 0.38 | projectile block (Blade Whirl) |
| 9 | Fiora | +0.28 | 0.91 | 0.63 |  |
| 10 | Udyr | +0.28 | 0.70 | 0.42 |  |
| 11 | Xin Zhao | +0.25 | 0.50 | 0.25 |  |
| 12 | Kayle | +0.23 | 0.69 | 0.46 |  |
| 13 | Bard | +0.20 | 0.64 | 0.44 |  |
| 14 | Aurora | +0.20 | 0.58 | 0.38 |  |
| 15 | Shaco | +0.19 | 0.64 | 0.45 |  |
| 16 | Evelynn | +0.18 | 0.64 | 0.46 |  |
| 17 | Rek'Sai | +0.18 | 0.64 | 0.46 |  |
| 18 | Malzahar | +0.17 | 0.35 | 0.18 |  |
| 19 | Nocturne | +0.16 | 0.70 | 0.54 |  |
| 20 | Zed | +0.15 | 0.58 | 0.43 |  |
| 21 | Warwick | +0.15 | 0.33 | 0.18 |  |
| 22 | Sivir | +0.13 | 0.67 | 0.54 |  |
| 23 | Yuumi | +0.12 | 0.98 | 0.86 |  |
| 24 | Xayah | +0.08 | 0.58 | 0.50 |  |
| 25 | Lissandra | +0.04 | 0.64 | 0.60 |  |
| 26 | Nilah | +0.03 | 0.25 | 0.22 |  |
| 27 | Shen | +0.02 | 0.27 | 0.25 |  |
| 28 | Jax | +0.01 | 0.28 | 0.27 |  |
| 29 | Rammus | 0.00 | 0.27 | 0.27 |  |
| 30 | Alistar | -0.01 | 0.26 | 0.27 |  |
| 31 | Gwen | -0.02 | 0.80 | 0.82 |  |
| 32 | Braum | -0.13 | 1.07 | 1.20 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 33 | Jarvan IV | -0.13 | 0.00 | 0.13 |  |
| 34 | Morgana | -0.16 | 0.52 | 0.68 |  |
| 35 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 36 | Rell | -0.17 | 0.00 | 0.17 |  |
| 37 | Garen | -0.18 | 0.32 | 0.50 |  |
| 38 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 39 | Aurelion Sol | -0.18 | 0.00 | 0.18 |  |
| 40 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 41 | Vi | -0.18 | 0.00 | 0.18 |  |
| 42 | Volibear | -0.18 | 0.00 | 0.18 |  |
| 43 | Kalista | -0.21 | 0.25 | 0.46 |  |
| 44 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 45 | Milio | -0.26 | 0.35 | 0.61 |  |
| 46 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 47 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 48 | Sett | -0.27 | 0.00 | 0.27 |  |
| 49 | Annie | -0.29 | 0.08 | 0.37 |  |
| 50 | Sion | -0.30 | 0.34 | 0.64 |  |
| 51 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 52 | Nidalee | -0.31 | 0.00 | 0.31 |  |
| 53 | Gangplank | -0.32 | 0.44 | 0.76 |  |
| 54 | Karthus | -0.32 | 0.00 | 0.32 |  |
| 55 | Zaahen | -0.33 | 0.33 | 0.66 |  |
| 56 | K'Sante | -0.33 | 0.00 | 0.33 |  |
| 57 | Olaf | -0.34 | 0.33 | 0.67 |  |
| 58 | Lulu | -0.34 | 0.25 | 0.59 |  |
| 59 | Jayce | -0.34 | 0.00 | 0.34 |  |
| 60 | Malphite | -0.36 | 0.18 | 0.54 |  |
| 61 | Rakan | -0.37 | 0.00 | 0.37 |  |
| 62 | Ryze | -0.37 | 0.00 | 0.37 |  |
| 63 | Yone | -0.38 | 0.00 | 0.38 |  |
| 64 | Naafiri | -0.39 | 0.00 | 0.39 |  |
| 65 | Soraka | -0.39 | 0.00 | 0.39 |  |
| 66 | Maokai | -0.40 | 0.94 | 1.34 |  |
| 67 | Kennen | -0.40 | 0.00 | 0.40 |  |
| 68 | Teemo | -0.41 | 0.35 | 0.76 |  |
| 69 | Orianna | -0.42 | 0.00 | 0.42 |  |
| 70 | Vel'Koz | -0.42 | 0.00 | 0.42 |  |
| 71 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 72 | Lee Sin | -0.43 | 0.00 | 0.43 |  |
| 73 | Viktor | -0.43 | 0.00 | 0.43 |  |
| 74 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 75 | Ekko | -0.44 | 0.00 | 0.44 |  |
| 76 | Galio | -0.44 | 0.00 | 0.44 |  |
| 77 | Rengar | -0.45 | 0.53 | 0.98 |  |
| 78 | Karma | -0.45 | 0.00 | 0.45 |  |
| 79 | Quinn | -0.45 | 0.00 | 0.45 |  |
| 80 | Azir | -0.46 | 0.00 | 0.46 |  |
| 81 | Gnar | -0.47 | 0.00 | 0.47 |  |
| 82 | LeBlanc | -0.47 | 0.00 | 0.47 |  |
| 83 | Twitch | -0.48 | 0.00 | 0.48 |  |
| 84 | Yunara | -0.48 | 0.00 | 0.48 |  |
| 85 | Darius | -0.50 | 0.00 | 0.50 |  |
| 86 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 87 | Kled | -0.51 | 0.31 | 0.82 |  |
| 88 | Kog'Maw | -0.51 | 0.00 | 0.51 |  |
| 89 | Cassiopeia | -0.52 | 0.00 | 0.52 |  |
| 90 | Twisted Fate | -0.52 | 0.00 | 0.52 |  |
| 91 | Kai'Sa | -0.53 | 0.00 | 0.53 |  |
| 92 | Kassadin | -0.53 | 0.00 | 0.53 |  |
| 93 | Miss Fortune | -0.53 | 0.00 | 0.53 |  |
| 94 | Taric | -0.53 | 0.00 | 0.53 |  |
| 95 | Riven | -0.54 | 0.00 | 0.54 |  |
| 96 | Shyvana | -0.54 | 0.00 | 0.54 |  |
| 97 | Zilean | -0.55 | 0.00 | 0.55 |  |
| 98 | Zyra | -0.56 | 0.00 | 0.56 |  |
| 99 | Aatrox | -0.57 | 0.00 | 0.57 |  |
| 100 | Thresh | -0.57 | 0.00 | 0.57 |  |
| 101 | Xerath | -0.57 | 0.00 | 0.57 |  |
| 102 | Anivia | -0.59 | 0.00 | 0.59 |  |
| 103 | Aphelios | -0.60 | 0.07 | 0.67 |  |
| 104 | Diana | -0.61 | 0.00 | 0.61 |  |
| 105 | Elise | -0.61 | 0.00 | 0.61 |  |
| 106 | Tahm Kench | -0.62 | 0.00 | 0.62 |  |
| 107 | Fiddlesticks | -0.63 | 0.00 | 0.63 |  |
| 108 | Neeko | -0.63 | 0.00 | 0.63 |  |
| 109 | Lux | -0.64 | 0.00 | 0.64 |  |
| 110 | Talon | -0.64 | 0.00 | 0.64 |  |
| 111 | Caitlyn | -0.65 | 0.18 | 0.83 |  |
| 112 | Kindred | -0.66 | 0.00 | 0.66 |  |
| 113 | Swain | -0.66 | 0.00 | 0.66 |  |
| 114 | Vayne | -0.66 | 0.00 | 0.66 |  |
| 115 | Zac | -0.67 | 0.00 | 0.67 |  |
| 116 | Locke | -0.68 | 0.00 | 0.68 |  |
| 117 | Ivern | -0.69 | 0.00 | 0.69 |  |
| 118 | Corki | -0.70 | 0.00 | 0.70 |  |
| 119 | Kha'Zix | -0.70 | 0.00 | 0.70 |  |
| 120 | Pyke | -0.70 | 0.00 | 0.70 |  |
| 121 | Viego | -0.72 | 0.00 | 0.72 |  |
| 122 | Skarner | -0.73 | 0.09 | 0.82 |  |
| 123 | Janna | -0.73 | 0.00 | 0.73 |  |
| 124 | Katarina | -0.73 | 0.00 | 0.73 |  |
| 125 | Syndra | -0.73 | 0.00 | 0.73 |  |
| 126 | Veigar | -0.74 | 0.00 | 0.74 |  |
| 127 | Zoe | -0.74 | 0.00 | 0.74 |  |
| 128 | Tristana | -0.77 | 0.27 | 1.04 |  |
| 129 | Akali | -0.77 | 0.00 | 0.77 |  |
| 130 | Jinx | -0.77 | 0.00 | 0.77 |  |
| 131 | Nautilus | -0.77 | 0.00 | 0.77 |  |
| 132 | Yorick | -0.77 | 0.00 | 0.77 |  |
| 133 | Lucian | -0.78 | 0.00 | 0.78 |  |
| 134 | Rumble | -0.78 | 0.00 | 0.78 |  |
| 135 | Sylas | -0.78 | 0.00 | 0.78 |  |
| 136 | Brand | -0.79 | 0.00 | 0.79 |  |
| 137 | Senna | -0.79 | 0.00 | 0.79 |  |
| 138 | Heimerdinger | -0.80 | 0.07 | 0.87 |  |
| 139 | Smolder | -0.80 | 0.00 | 0.80 |  |
| 140 | Cho'Gath | -0.81 | 0.00 | 0.81 |  |
| 141 | Dr. Mundo | -0.81 | 0.00 | 0.81 |  |
| 142 | Leona | -0.82 | 0.00 | 0.82 |  |
| 143 | Qiyana | -0.83 | 0.00 | 0.83 |  |
| 144 | Akshan | -0.86 | 0.00 | 0.86 |  |
| 145 | Singed | -0.86 | 0.00 | 0.86 |  |
| 146 | Draven | -0.88 | 0.00 | 0.88 |  |
| 147 | Ziggs | -0.88 | 0.00 | 0.88 |  |
| 148 | Ezreal | -0.89 | 0.00 | 0.89 |  |
| 149 | Jhin | -0.90 | 0.00 | 0.90 |  |
| 150 | Nunu & Willump | -0.91 | 0.20 | 1.11 |  |
| 151 | Hwei | -0.95 | 0.00 | 0.95 |  |
| 152 | Vex | -0.96 | 0.00 | 0.96 |  |
| 153 | Amumu | -0.97 | 0.00 | 0.97 |  |
| 154 | Irelia | -1.01 | 0.00 | 1.01 |  |
| 155 | Sona | -1.01 | 0.00 | 1.01 |  |
| 156 | Ashe | -1.02 | 0.00 | 1.02 |  |
| 157 | Graves | -1.03 | 0.00 | 1.03 |  |
| 158 | Lillia | -1.03 | 0.00 | 1.03 |  |
| 159 | Ahri | -1.04 | 0.00 | 1.04 |  |
| 160 | Varus | -1.04 | 0.00 | 1.04 |  |
| 161 | Poppy | -1.07 | 0.00 | 1.07 |  |
| 162 | Blitzcrank | -1.09 | 0.00 | 1.09 |  |
| 163 | Nami | -1.11 | 0.00 | 1.11 |  |
| 164 | Seraphine | -1.13 | 0.00 | 1.13 |  |
| 165 | Taliyah | -1.13 | 0.00 | 1.13 |  |
| 166 | Urgot | -1.13 | 0.00 | 1.13 |  |
| 167 | Hecarim | -1.17 | 0.00 | 1.17 |  |
| 168 | Renata Glasc | -1.19 | 0.00 | 1.19 |  |
| 169 | Gragas | -1.20 | 0.00 | 1.20 |  |
| 170 | Briar | -1.24 | 0.00 | 1.24 |  |
| 171 | Sejuani | -1.25 | 0.00 | 1.25 |  |
| 172 | Ornn | -1.37 | 0.00 | 1.37 |  |
