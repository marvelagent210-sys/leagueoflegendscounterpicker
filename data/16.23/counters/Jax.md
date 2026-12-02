# Counters to Jax (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Jax: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Jax wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Jax --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.68 |
| 2 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.21 |
| 3 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.33 |
| 4 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.09 |
| 5 | Trundle | +0.52 | +0.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 6 | Quinn | +0.34 | +0.58 | +0.58 | +0.93 | +0.06 | −1.00 | −0.92 |
| 7 | Shyvana | +0.33 | +0.49 | −0.04 | +1.00 | −0.00 | – | −0.32 |
| 8 | Taric | +0.28 | +0.00 | +1.00 | +0.00 | +0.00 | – | −0.03 |
| 9 | Kalista | +0.06 | +1.00 | −1.00 | +0.00 | +0.01 | +1.00 | −0.78 |
| 10 | Kled | +0.05 | +1.00 | +0.00 | −1.00 | +0.02 | – | −0.10 |
| 11 | Poppy | +0.05 | +0.00 | +0.00 | +0.00 | +0.24 | – | +0.12 |
| 12 | Karma | −0.10 | −0.14 | +1.00 | −1.00 | −0.02 | −1.00 | −0.16 |
| 13 | K'Sante | −0.23 | +0.00 | −1.00 | +0.00 | +0.27 | +0.00 | −0.32 |
| 14 | Ashe | −0.31 | −1.00 | +1.00 | −1.00 | −0.05 | −1.00 | −0.16 |
| 15 | Corki | −0.33 | −1.00 | +1.00 | −1.00 | +0.09 | −1.00 | −0.76 |
| 16 | Singed | −0.42 | −1.00 | −0.51 | −0.01 | −0.01 | – | +0.03 |
| 17 | Illaoi | −0.57 | −1.00 | −1.00 | +0.00 | −0.02 | – | −0.21 |
| 18 | Bel'Veth | −0.57 | −1.00 | −1.00 | −0.02 | +0.08 | – | −0.45 |
| 19 | Zaahen | −0.63 | −1.00 | −1.00 | −0.13 | −0.10 | – | −0.46 |
| 20 | Gnar | −0.64 | −1.00 | −1.00 | −1.00 | −0.06 | +0.85 | −0.33 |
| 21 | Sion | −0.66 | −1.00 | −1.00 | −0.50 | −0.03 | – | +0.16 |
| 22 | Braum | −0.71 | −1.00 | −1.00 | −1.00 | −0.02 | −0.04 | −0.15 |
| 23 | Rengar | −0.72 | −1.00 | −1.00 | −1.00 | +0.37 | – | −0.09 |
| 24 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.41 | −1.00 | −0.12 |
| 25 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.35 |
| 26 | Udyr | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.42 |
| 27 | Ezreal | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | −0.53 | −0.23 |
| 28 | Olaf | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.45 |
| 29 | Yorick | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.14 |
| 30 | Gangplank | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.27 |
| 31 | Yasuo | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.08 |
| 32 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.14 |
| 33 | Camille | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.02 |
| 34 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.27 |
| 35 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.00 |
| 36 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 37 | Cho'Gath | −0.77 | −1.00 | −0.87 | −1.00 | −0.01 | – | −0.54 |
| 38 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.08 |
| 39 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.48 |
| 40 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.25 |
| 41 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.11 |
| 42 | Sett | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.18 |
| 43 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.14 |
| 44 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.02 |
| 45 | Rakan | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.24 |
| 46 | Zac | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 47 | Master Yi | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.10 |
| 48 | Malphite | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.11 |
| 49 | Nilah | −0.79 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | −0.38 |
| 50 | Diana | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.32 |
| 51 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.08 |
| 52 | Garen | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.42 |
| 53 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.47 |
| 54 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.10 |
| 55 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.34 |
| 56 | Ornn | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.09 |
| 57 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.22 |
| 58 | Fiora | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.04 |
| 59 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.15 |
| 60 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.06 |
| 61 | Jayce | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.06 |
| 62 | Renekton | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.25 |
| 63 | Annie | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.09 |
| 64 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.19 |
| 65 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.07 |
| 66 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.29 |
| 67 | Lee Sin | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.32 |
| 68 | Viego | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.64 |
| 69 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.77 |
| 70 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.25 |
| 71 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.10 |
| 72 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.09 |
| 73 | Warwick | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.20 |
| 74 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.09 |
| 75 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.05 |
| 76 | Riven | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.53 |
| 77 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.36 |
| 78 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.17 |
| 79 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.22 |
| 80 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.22 |
| 81 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.11 |
| 82 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.20 |
| 83 | Lulu | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.44 |
| 84 | Maokai | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.23 |
| 85 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.42 |
| 86 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.26 |
| 87 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.36 |
| 88 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.06 |
| 89 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.24 |
| 90 | Mordekaiser | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.21 |
| 91 | Varus | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.12 |
| 92 | Yone | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.46 |
| 93 | Teemo | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.11 |
| 94 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.17 |
| 95 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.42 |
| 96 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.07 |
| 97 | Fizz | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.30 |
| 98 | Briar | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.45 |
| 99 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.21 |
| 100 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.58 |
| 101 | Rumble | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.51 |
| 102 | Draven | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.50 |
| 103 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.08 |
| 104 | Tryndamere | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.34 |
| 105 | Tahm Kench | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.15 |
| 106 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.28 |
| 107 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.39 |
| 108 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.42 |
| 109 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.33 |
| 110 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.48 |
| 111 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.34 |
| 112 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.30 |
| 113 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.48 |
| 114 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.34 |
| 115 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.43 |
| 116 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.37 |
| 117 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.39 |
| 118 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.33 |
| 119 | Azir | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.21 |
| 120 | Sivir | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.39 |
| 121 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.28 |
| 122 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.55 |
| 123 | Ivern | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.40 |
| 124 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.60 |
| 125 | Aatrox | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.66 |
| 126 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.38 |
| 127 | Kog'Maw | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 128 | Volibear | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.31 |
| 129 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.53 |
| 130 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.49 |
| 131 | Orianna | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.39 |
| 132 | Jinx | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.49 |
| 133 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.21 |
| 134 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.47 |
| 135 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.46 |
| 136 | Karthus | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.43 |
| 137 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.53 |
| 138 | Zeri | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.34 |
| 139 | Milio | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.39 |
| 140 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.40 |
| 141 | Twisted Fate | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.34 |
| 142 | Tristana | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.61 |
| 143 | Akali | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.18 |
| 144 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.30 |
| 145 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.54 |
| 146 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.61 |
| 147 | Samira | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.56 |
| 148 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.50 |
| 149 | Anivia | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.08 |
| 150 | Caitlyn | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.80 |
| 151 | Xin Zhao | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.81 |
| 152 | Xayah | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.77 |
| 153 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.49 |
| 154 | Nami | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.59 |
| 155 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.56 |
| 156 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.65 |
| 157 | Swain | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.64 |
| 158 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.68 |
| 159 | Aphelios | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −1.00 |
| 160 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.91 |
| 161 | Graves | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.96 |
| 162 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.75 |
| 163 | Kayle | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.65 |
| 164 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.69 |
| 165 | Irelia | −0.85 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.46 |
| 166 | Kindred | −0.85 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.70 |
| 167 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.72 |
| 168 | Kai'Sa | −0.86 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.84 |
| 169 | Evelynn | −0.86 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.52 |
| 170 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.64 |
| 171 | Gwen | −0.87 | −1.00 | −1.00 | −1.00 | −0.47 | – | −0.30 |
| 172 | Wukong | −0.91 | −1.00 | −1.00 | −1.00 | −0.47 | – | −0.88 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Jax's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Jax's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Jax` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Vladimir (net +0.88)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 2 s, long enough to use ahead of Grandmaster-at-Arms. (Vladimir W Sanguine Pool → Jax R Grandmaster-at-Arms)
- **0.52** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jax's Counter Strike. Untargetable for 2 s, long enough to use ahead of Counter Strike. (Vladimir W Sanguine Pool → Jax E Counter Strike)
- **0.50** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jax's Leap Strike. Untargetable for 2 s, long enough to use ahead of Leap Strike. (Vladimir W Sanguine Pool → Jax Q Leap Strike)
- Watch out: Counter Strike dodges Vladimir's basic attacks.

#### 2. Yuumi (net +0.87)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Jax's Leap Strike. Untargetable for ?, timed to Leap Strike. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Jax Q Leap Strike)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for ?; Grandmaster-at-Arms takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Jax R Grandmaster-at-Arms)
- **0.42** untargetable: You and Me! makes Yuumi untargetable, dodging Jax's Counter Strike. Untargetable for ?; Counter Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Jax E Counter Strike)
- Watch out: Counter Strike dodges Yuumi's basic attacks (with Feline Friendship).

#### 3. Lissandra (net +0.84)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 2.5 s, long enough to use ahead of Grandmaster-at-Arms. (Lissandra R Frozen Tomb → Jax R Grandmaster-at-Arms)
- **0.36** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jax's Leap Strike. Untargetable for 2.5 s, long enough to use ahead of Leap Strike. (Lissandra R Frozen Tomb → Jax Q Leap Strike)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jax's Counter Strike. Untargetable for 2.5 s, long enough to use ahead of Counter Strike. (Lissandra R Frozen Tomb → Jax E Counter Strike)
- Watch out: Counter Strike dodges Lissandra's basic attacks.

#### 4. Bard (net +0.79)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 2.5 s, long enough to use ahead of Grandmaster-at-Arms. (Bard R Tempered Fate → Jax R Grandmaster-at-Arms)
- **0.36** range: Bard's basic attacks reach 375 units farther than Jax's (500 vs 125 attack range). Jax closes the gap with Leap Strike. (Bard basic attacks → Jax basic attacks)
- **0.36** untargetable: Tempered Fate makes Bard untargetable, dodging Jax's Leap Strike. Untargetable for 2.5 s, long enough to use ahead of Leap Strike. (Bard R Tempered Fate → Jax Q Leap Strike)
- Watch out: Counter Strike dodges Bard's basic attacks (with Traveler's Call).

#### 5. Sivir (net +0.78)

- **0.49** spell shield: Spell Shield's spell shield blocks Jax's Counter Strike. Spell shield for 1.5 s, long enough to use ahead of Counter Strike. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Jax E Counter Strike)
- **0.48** spell shield: Spell Shield's spell shield blocks Jax's Leap Strike. Spell shield for 1.5 s, long enough to use ahead of Leap Strike. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Jax Q Leap Strike)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Jax's (500 vs 125 attack range). Jax closes the gap with Leap Strike. (Sivir basic attacks → Jax basic attacks)
- Watch out: Counter Strike dodges Sivir's basic attacks (with Fleet of Foot).

#### 6. Xayah (net +0.77)

- **0.52** untargetable: Featherstorm makes Xayah untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 1.5 s, long enough to use ahead of Grandmaster-at-Arms. (Xayah R Featherstorm → Jax R Grandmaster-at-Arms)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Jax's (525 vs 125 attack range). Jax closes the gap with Leap Strike. (Xayah basic attacks → Jax basic attacks)
- **0.35** untargetable: Featherstorm makes Xayah untargetable, dodging Jax's Leap Strike. Untargetable for 1.5 s, long enough to use ahead of Leap Strike. (Xayah R Featherstorm → Jax Q Leap Strike)
- Watch out: Counter Strike dodges Xayah's basic attacks (with Clean Cuts).

#### 7. Aurora (net +0.74)

- **0.52** untargetable: Between Worlds makes Aurora untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 0.4 s; Grandmaster-at-Arms takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Jax R Grandmaster-at-Arms)
- **0.35** untargetable: Between Worlds makes Aurora untargetable, dodging Jax's Leap Strike. Untargetable for 0.4 s, timed to Leap Strike. Does not destroy inbound projectiles. (Aurora R Between Worlds → Jax Q Leap Strike)
- **0.29** range: Aurora's basic attacks reach 425 units farther than Jax's (550 vs 125 attack range). Jax closes the gap with Leap Strike. (Aurora basic attacks → Jax basic attacks)
- Watch out: Counter Strike dodges Aurora's basic attacks (with Spirit Abjuration).

#### 8. Maokai (net +0.73)

- **0.61** untargetable: Twisted Advance makes Maokai untargetable, dodging Jax's Leap Strike. Untargetable for 1.4 s, timed to Leap Strike. (Maokai W Twisted Advance → Jax Q Leap Strike)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Jax's Grandmaster-at-Arms. Untargetable for 1.4 s; Grandmaster-at-Arms takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Jax R Grandmaster-at-Arms)
- **0.39** untargetable: Twisted Advance makes Maokai untargetable, dodging Jax's Counter Strike. Untargetable for 1.4 s; Counter Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Jax E Counter Strike)
- Watch out: Counter Strike dodges Maokai's basic attacks (with Sap Magic).

#### 9. Kayle (net +0.70)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Jax's Grandmaster-at-Arms. Invulnerable for 2.5 s, long enough to use ahead of Grandmaster-at-Arms. (Kayle R Divine Judgment → Jax R Grandmaster-at-Arms)
- **0.36** invulnerable: Divine Judgment makes Kayle invulnerable to Jax's Leap Strike. Invulnerable for 2.5 s, long enough to use ahead of Leap Strike. (Kayle R Divine Judgment → Jax Q Leap Strike)
- **0.36** range: Kayle's basic attacks reach 500 units farther than Jax's (625 vs 125 attack range). Jax closes the gap with Leap Strike. (Kayle basic attacks → Jax basic attacks)
- Watch out: Counter Strike dodges Kayle's basic attacks (with Divine Ascent).

#### 10. Nocturne (net +0.58)

- **0.60** spell shield: Shroud of Darkness's spell shield blocks Jax's Counter Strike. Spell shield for 1.5 s, long enough to use ahead of Counter Strike. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Jax E Counter Strike)
- **0.56** spell shield: Shroud of Darkness's spell shield blocks Jax's Leap Strike. Spell shield for 1.5 s, long enough to use ahead of Leap Strike. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Jax Q Leap Strike)
- **0.30** spell shield: Shroud of Darkness's spell shield blocks Jax's Empower. Spell shield for 1.5 s, long enough to use ahead of Empower. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Jax W Empower)
- Watch out: Counter Strike dodges Nocturne's basic attacks (with Umbra Blades).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Vladimir | +0.88 | 1.15 | 0.27 |  |
| 2 | Yuumi | +0.87 | 1.54 | 0.67 |  |
| 3 | Lissandra | +0.84 | 1.07 | 0.23 |  |
| 4 | Bard | +0.79 | 1.20 | 0.41 |  |
| 5 | Sivir | +0.78 | 1.31 | 0.53 |  |
| 6 | Xayah | +0.77 | 1.18 | 0.41 |  |
| 7 | Aurora | +0.74 | 1.05 | 0.31 |  |
| 8 | Maokai | +0.73 | 1.01 | 0.28 |  |
| 9 | Kayle | +0.70 | 1.17 | 0.47 |  |
| 10 | Nocturne | +0.58 | 0.99 | 0.41 |  |
| 11 | Teemo | +0.57 | 0.95 | 0.38 | blind (Blinding Dart) |
| 12 | Gwen | +0.50 | 0.88 | 0.38 |  |
| 13 | Morgana | +0.46 | 0.71 | 0.25 |  |
| 14 | Zed | +0.45 | 0.76 | 0.31 |  |
| 15 | Rek'Sai | +0.44 | 0.84 | 0.40 |  |
| 16 | Evelynn | +0.41 | 0.80 | 0.39 |  |
| 17 | Fiora | +0.37 | 0.93 | 0.56 |  |
| 18 | Cassiopeia | +0.37 | 0.60 | 0.23 |  |
| 19 | Milio | +0.32 | 0.73 | 0.41 |  |
| 20 | Hwei | +0.29 | 0.53 | 0.24 |  |
| 21 | Lulu | +0.28 | 0.66 | 0.38 |  |
| 22 | Jinx | +0.28 | 0.59 | 0.31 |  |
| 23 | Fizz | +0.27 | 1.09 | 0.82 |  |
| 24 | Ahri | +0.27 | 0.50 | 0.23 |  |
| 25 | Veigar | +0.25 | 0.50 | 0.25 |  |
| 26 | Vex | +0.24 | 0.52 | 0.28 |  |
| 27 | Kayn | +0.23 | 0.80 | 0.57 |  |
| 28 | Camille | +0.22 | 0.79 | 0.57 |  |
| 29 | Malzahar | +0.22 | 0.74 | 0.52 |  |
| 30 | Master Yi | +0.21 | 0.88 | 0.67 |  |
| 31 | Kalista | +0.12 | 0.57 | 0.45 |  |
| 32 | Poppy | +0.12 | 0.50 | 0.38 | dash stop (Steadfast Presence) |
| 33 | Singed | +0.11 | 0.39 | 0.28 |  |
| 34 | Viktor | +0.07 | 0.59 | 0.52 |  |
| 35 | Xin Zhao | +0.02 | 0.77 | 0.75 |  |
| 36 | Nilah | +0.02 | 0.64 | 0.62 |  |
| 37 | Sion | -0.01 | 0.34 | 0.35 |  |
| 38 | Mel | -0.01 | 0.27 | 0.28 |  |
| 39 | Orianna | -0.01 | 0.27 | 0.28 |  |
| 40 | Soraka | -0.01 | 0.27 | 0.28 |  |
| 41 | Ziggs | -0.01 | 0.27 | 0.28 |  |
| 42 | Anivia | -0.01 | 0.24 | 0.25 |  |
| 43 | Zyra | -0.01 | 0.24 | 0.25 |  |
| 44 | Annie | -0.01 | 0.22 | 0.23 |  |
| 45 | Brand | -0.01 | 0.22 | 0.23 |  |
| 46 | Karma | -0.01 | 0.22 | 0.23 |  |
| 47 | LeBlanc | -0.01 | 0.22 | 0.23 |  |
| 48 | Nami | -0.01 | 0.22 | 0.23 |  |
| 49 | Neeko | -0.01 | 0.22 | 0.23 |  |
| 50 | Syndra | -0.01 | 0.22 | 0.23 |  |
| 51 | Swain | -0.01 | 0.21 | 0.22 |  |
| 52 | Heimerdinger | -0.01 | 0.20 | 0.21 |  |
| 53 | Ashe | -0.02 | 0.36 | 0.38 |  |
| 54 | Yunara | -0.02 | 0.36 | 0.38 |  |
| 55 | Nidalee | -0.02 | 0.30 | 0.32 |  |
| 56 | Kennen | -0.02 | 0.29 | 0.31 |  |
| 57 | Lux | -0.02 | 0.29 | 0.31 |  |
| 58 | Seraphine | -0.02 | 0.29 | 0.31 |  |
| 59 | Twitch | -0.03 | 0.43 | 0.46 |  |
| 60 | Sona | -0.03 | 0.41 | 0.44 |  |
| 61 | Kai'Sa | -0.03 | 0.38 | 0.41 |  |
| 62 | Renata Glasc | -0.03 | 0.38 | 0.41 |  |
| 63 | Gnar | -0.03 | 0.33 | 0.36 |  |
| 64 | Corki | -0.03 | 0.32 | 0.35 |  |
| 65 | Senna | -0.03 | 0.32 | 0.35 |  |
| 66 | Zilean | -0.03 | 0.32 | 0.35 |  |
| 67 | Zoe | -0.03 | 0.32 | 0.35 |  |
| 68 | Gangplank | -0.04 | 0.44 | 0.48 |  |
| 69 | Udyr | -0.05 | 0.70 | 0.75 |  |
| 70 | Samira | -0.05 | 0.30 | 0.35 |  |
| 71 | Aurelion Sol | -0.05 | 0.22 | 0.27 |  |
| 72 | Kindred | -0.06 | 0.47 | 0.53 |  |
| 73 | Thresh | -0.06 | 0.19 | 0.25 |  |
| 74 | Olaf | -0.08 | 0.33 | 0.41 |  |
| 75 | Graves | -0.11 | 0.24 | 0.35 |  |
| 76 | Amumu | -0.11 | 0.17 | 0.28 |  |
| 77 | Kled | -0.12 | 0.32 | 0.44 |  |
| 78 | Smolder | -0.12 | 0.32 | 0.44 |  |
| 79 | Ivern | -0.12 | 0.19 | 0.31 |  |
| 80 | Lillia | -0.12 | 0.11 | 0.23 |  |
| 81 | Quinn | -0.13 | 0.38 | 0.51 |  |
| 82 | Rammus | -0.13 | 0.32 | 0.45 |  |
| 83 | Tristana | -0.14 | 0.36 | 0.50 |  |
| 84 | Elise | -0.15 | 0.32 | 0.47 |  |
| 85 | Jhin | -0.15 | 0.27 | 0.42 |  |
| 86 | Vel'Koz | -0.15 | 0.27 | 0.42 |  |
| 87 | Caitlyn | -0.16 | 0.36 | 0.52 |  |
| 88 | Xerath | -0.17 | 0.27 | 0.44 |  |
| 89 | Shaco | -0.18 | 0.80 | 0.98 |  |
| 90 | Shen | -0.18 | 0.56 | 0.74 |  |
| 91 | Rakan | -0.18 | 0.13 | 0.31 |  |
| 92 | Lucian | -0.19 | 0.36 | 0.55 |  |
| 93 | Nasus | -0.19 | 0.33 | 0.52 |  |
| 94 | Vayne | -0.22 | 0.43 | 0.65 |  |
| 95 | Jayce | -0.22 | 0.30 | 0.52 |  |
| 96 | Karthus | -0.22 | 0.19 | 0.41 |  |
| 97 | Rengar | -0.23 | 0.53 | 0.76 |  |
| 98 | Janna | -0.23 | 0.36 | 0.59 |  |
| 99 | Pantheon | -0.24 | 0.89 | 1.13 |  |
| 100 | Ezreal | -0.24 | 0.32 | 0.56 |  |
| 101 | Ryze | -0.24 | 0.24 | 0.48 |  |
| 102 | Urgot | -0.24 | 0.15 | 0.39 |  |
| 103 | Draven | -0.25 | 0.36 | 0.61 |  |
| 104 | Kha'Zix | -0.25 | 0.00 | 0.25 |  |
| 105 | Alistar | -0.26 | 0.26 | 0.52 |  |
| 106 | Miss Fortune | -0.27 | 0.32 | 0.59 |  |
| 107 | Mordekaiser | -0.27 | 0.08 | 0.35 |  |
| 108 | Ambessa | -0.27 | 0.00 | 0.27 |  |
| 109 | Diana | -0.28 | 0.00 | 0.28 |  |
| 110 | Lee Sin | -0.28 | 0.00 | 0.28 |  |
| 111 | Ornn | -0.28 | 0.00 | 0.28 |  |
| 112 | Yone | -0.29 | 0.18 | 0.47 |  |
| 113 | Akali | -0.31 | 0.00 | 0.31 |  |
| 114 | Cho'Gath | -0.31 | 0.00 | 0.31 |  |
| 115 | Leona | -0.31 | 0.00 | 0.31 |  |
| 116 | Rumble | -0.31 | 0.00 | 0.31 |  |
| 117 | Shyvana | -0.31 | 0.00 | 0.31 |  |
| 118 | Sylas | -0.31 | 0.00 | 0.31 |  |
| 119 | Fiddlesticks | -0.32 | 0.20 | 0.52 |  |
| 120 | Qiyana | -0.32 | 0.00 | 0.32 |  |
| 121 | Kog'Maw | -0.34 | 0.27 | 0.61 |  |
| 122 | Azir | -0.35 | 0.27 | 0.62 |  |
| 123 | Taliyah | -0.35 | 0.27 | 0.62 |  |
| 124 | Varus | -0.35 | 0.27 | 0.62 |  |
| 125 | Braum | -0.35 | 0.00 | 0.35 |  |
| 126 | Nautilus | -0.35 | 0.00 | 0.35 |  |
| 127 | Sejuani | -0.35 | 0.00 | 0.35 |  |
| 128 | Skarner | -0.35 | 0.00 | 0.35 |  |
| 129 | Malphite | -0.36 | 0.21 | 0.57 |  |
| 130 | Jarvan IV | -0.38 | 0.00 | 0.38 |  |
| 131 | Talon | -0.38 | 0.00 | 0.38 |  |
| 132 | Aphelios | -0.39 | 0.38 | 0.77 |  |
| 133 | Pyke | -0.39 | 0.00 | 0.39 |  |
| 134 | Aatrox | -0.41 | 0.00 | 0.41 |  |
| 135 | Kassadin | -0.41 | 0.00 | 0.41 |  |
| 136 | Riven | -0.41 | 0.00 | 0.41 |  |
| 137 | Taric | -0.41 | 0.00 | 0.41 |  |
| 138 | Zeri | -0.43 | 0.44 | 0.87 |  |
| 139 | Sett | -0.44 | 0.00 | 0.44 |  |
| 140 | Twisted Fate | -0.45 | 0.43 | 0.88 |  |
| 141 | Yasuo | -0.45 | 0.00 | 0.45 |  |
| 142 | Illaoi | -0.46 | 0.00 | 0.46 |  |
| 143 | K'Sante | -0.46 | 0.00 | 0.46 |  |
| 144 | Tryndamere | -0.46 | 0.00 | 0.46 |  |
| 145 | Garen | -0.49 | 0.18 | 0.67 |  |
| 146 | Akshan | -0.52 | 0.34 | 0.86 |  |
| 147 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 148 | Gragas | -0.53 | 0.00 | 0.53 |  |
| 149 | Trundle | -0.53 | 0.00 | 0.53 |  |
| 150 | Zaahen | -0.54 | 0.20 | 0.74 |  |
| 151 | Darius | -0.55 | 0.00 | 0.55 |  |
| 152 | Nunu & Willump | -0.56 | 0.00 | 0.56 |  |
| 153 | Hecarim | -0.57 | 0.00 | 0.57 |  |
| 154 | Yorick | -0.60 | 0.00 | 0.60 |  |
| 155 | Locke | -0.61 | 0.00 | 0.61 |  |
| 156 | Naafiri | -0.61 | 0.00 | 0.61 |  |
| 157 | Katarina | -0.63 | 0.00 | 0.63 |  |
| 158 | Zac | -0.64 | 0.34 | 0.98 |  |
| 159 | Tahm Kench | -0.66 | 0.00 | 0.66 |  |
| 160 | Briar | -0.67 | 0.00 | 0.67 |  |
| 161 | Galio | -0.69 | 0.00 | 0.69 |  |
| 162 | Bel'Veth | -0.71 | 0.00 | 0.71 |  |
| 163 | Wukong | -0.71 | 0.00 | 0.71 |  |
| 164 | Vi | -0.72 | 0.00 | 0.72 |  |
| 165 | Irelia | -0.73 | 0.05 | 0.78 |  |
| 166 | Viego | -0.77 | 0.09 | 0.86 |  |
| 167 | Blitzcrank | -0.77 | 0.00 | 0.77 |  |
| 168 | Renekton | -0.83 | 0.00 | 0.83 |  |
| 169 | Ekko | -0.87 | 0.00 | 0.87 |  |
| 170 | Rell | -1.19 | 0.00 | 1.19 |  |
| 171 | Warwick | -1.22 | 0.29 | 1.51 |  |
| 172 | Volibear | -1.22 | 0.00 | 1.22 |  |
