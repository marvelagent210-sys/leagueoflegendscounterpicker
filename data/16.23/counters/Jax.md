# Counters to Jax (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Jax: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Jax wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Jax --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.69 |
| 2 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.33 |
| 3 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 4 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.21 |
| 5 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.21 |
| 6 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.06 |
| 7 | Taric | +0.55 | +1.00 | +1.00 | +0.00 | −0.02 | – | −0.07 |
| 8 | Quinn | +0.40 | +0.68 | +0.68 | +1.00 | +0.05 | −1.00 | −0.88 |
| 9 | Darius | +0.33 | +1.00 | +1.00 | −1.00 | +0.08 | – | −0.33 |
| 10 | Kalista | +0.27 | −1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.59 |
| 11 | Shyvana | +0.06 | +0.62 | +0.44 | −1.00 | +0.01 | – | −0.28 |
| 12 | Jayce | +0.01 | +1.00 | −1.00 | +0.00 | +0.00 | +0.00 | +0.11 |
| 13 | Singed | −0.00 | +0.01 | −0.02 | −0.01 | +0.00 | – | +0.02 |
| 14 | Volibear | −0.19 | −0.17 | −0.17 | −0.17 | −0.23 | – | −0.30 |
| 15 | Karma | −0.28 | −0.85 | +1.00 | −1.00 | −0.02 | −1.00 | −0.19 |
| 16 | Corki | −0.31 | −1.00 | +1.00 | −1.00 | +0.08 | −1.00 | −0.49 |
| 17 | Zaahen | −0.41 | −1.00 | −1.00 | +0.77 | −0.07 | – | −0.31 |
| 18 | K'Sante | −0.51 | −1.00 | −1.00 | +0.00 | +0.12 | +0.00 | −0.53 |
| 19 | Kled | −0.51 | +0.00 | −1.00 | −1.00 | −0.03 | – | −0.12 |
| 20 | Bel'Veth | −0.52 | −0.05 | −1.00 | −1.00 | +0.07 | – | −0.26 |
| 21 | Illaoi | −0.58 | −1.00 | −1.00 | +0.00 | −0.06 | – | −0.26 |
| 22 | Lillia | −0.61 | −1.00 | −1.00 | −1.00 | −0.01 | +0.84 | +0.15 |
| 23 | Gnar | −0.62 | −1.00 | −1.00 | −1.00 | −0.03 | +0.93 | −0.22 |
| 24 | Anivia | −0.63 | −0.21 | −1.00 | −1.00 | −0.16 | −1.00 | −0.04 |
| 25 | Sion | −0.66 | −1.00 | −1.00 | −0.50 | −0.03 | – | +0.16 |
| 26 | Rakan | −0.68 | −1.00 | −1.00 | −1.00 | +0.04 | +0.00 | +0.23 |
| 27 | Cho'Gath | −0.71 | −0.88 | −0.76 | −1.00 | −0.03 | – | −0.49 |
| 28 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.50 | −1.00 | −0.07 |
| 29 | Rengar | −0.74 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.02 |
| 30 | Poppy | −0.75 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.06 |
| 31 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.20 |
| 32 | Udyr | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.33 |
| 33 | Master Yi | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.24 |
| 34 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.20 |
| 35 | Gangplank | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.22 |
| 36 | Camille | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.08 |
| 37 | Nilah | −0.77 | −1.00 | −1.00 | −1.00 | +0.32 | −1.00 | −0.32 |
| 38 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.13 |
| 39 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.24 |
| 40 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.05 |
| 41 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.18 |
| 42 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.14 |
| 43 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.06 |
| 44 | Garen | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.33 |
| 45 | Malphite | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.13 |
| 46 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.38 |
| 47 | Zac | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 48 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.04 |
| 49 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.17 |
| 50 | Fiora | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.04 |
| 51 | Sett | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.26 |
| 52 | Diana | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.23 |
| 53 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.12 |
| 54 | Olaf | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.12 |
| 55 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.00 |
| 56 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.22 |
| 57 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −0.96 | −0.06 |
| 58 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.01 |
| 59 | Ornn | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.10 |
| 60 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 61 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.06 |
| 62 | Viego | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.47 |
| 63 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.57 |
| 64 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.12 |
| 65 | Riven | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.34 |
| 66 | Pantheon | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.41 |
| 67 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.20 |
| 68 | Lulu | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.34 |
| 69 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.25 |
| 70 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.07 |
| 71 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.20 |
| 72 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.06 |
| 73 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.26 |
| 74 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.07 |
| 75 | Warwick | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.18 |
| 76 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.08 |
| 77 | Lee Sin | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.32 |
| 78 | Vel'Koz | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.24 |
| 79 | Yone | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.29 |
| 80 | Maokai | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.18 |
| 81 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.06 |
| 82 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.16 |
| 83 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.15 |
| 84 | Briar | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.39 |
| 85 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.39 |
| 86 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.16 |
| 87 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.29 |
| 88 | Mordekaiser | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.19 |
| 89 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.26 |
| 90 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.35 |
| 91 | Varus | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.14 |
| 92 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.17 |
| 93 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.43 |
| 94 | Teemo | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.16 |
| 95 | Ziggs | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.20 |
| 96 | Fizz | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.27 |
| 97 | Kennen | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.02 |
| 98 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.01 |
| 99 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.62 |
| 100 | Tryndamere | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.26 |
| 101 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.12 |
| 102 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.32 |
| 103 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.17 |
| 104 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.28 |
| 105 | Rumble | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.46 |
| 106 | Braum | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.21 |
| 107 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.38 |
| 108 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.31 |
| 109 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.11 |
| 110 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.22 |
| 111 | Zilean | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.31 |
| 112 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.34 |
| 113 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.43 |
| 114 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.28 |
| 115 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.43 |
| 116 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.34 |
| 117 | Ivern | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.37 |
| 118 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.35 |
| 119 | Azir | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.18 |
| 120 | Tahm Kench | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.16 |
| 121 | Vi | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.48 |
| 122 | Orianna | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.20 |
| 123 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.17 |
| 124 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.26 |
| 125 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.38 |
| 126 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.34 |
| 127 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.37 |
| 128 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.41 |
| 129 | Kog'Maw | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.42 |
| 130 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.47 |
| 131 | Kayle | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.35 |
| 132 | Ashe | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.43 |
| 133 | Irelia | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.38 |
| 134 | Twisted Fate | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.32 |
| 135 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.49 |
| 136 | Milio | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.35 |
| 137 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.18 |
| 138 | Jinx | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.51 |
| 139 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.57 |
| 140 | Zeri | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.32 |
| 141 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.27 |
| 142 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.43 |
| 143 | Aatrox | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.70 |
| 144 | Smolder | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.53 |
| 145 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.35 |
| 146 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.47 |
| 147 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.39 |
| 148 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.50 |
| 149 | Xin Zhao | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.74 |
| 150 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.54 |
| 151 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.55 |
| 152 | Swain | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.55 |
| 153 | Sivir | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.53 |
| 154 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.48 |
| 155 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.52 |
| 156 | Yunara | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.73 |
| 157 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.61 |
| 158 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.53 |
| 159 | Samira | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.57 |
| 160 | Xayah | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.71 |
| 161 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.84 |
| 162 | Tristana | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.84 |
| 163 | Aphelios | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 164 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.56 |
| 165 | Graves | −0.85 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.96 |
| 166 | Renata Glasc | −0.85 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.94 |
| 167 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.60 |
| 168 | Evelynn | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.44 |
| 169 | Thresh | −0.85 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.56 |
| 170 | Kai'Sa | −0.86 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.79 |
| 171 | Gwen | −0.89 | −1.00 | −1.00 | −1.00 | −0.54 | – | −0.40 |
| 172 | Wukong | −0.90 | −1.00 | −1.00 | −1.00 | −0.42 | – | −0.86 |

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
