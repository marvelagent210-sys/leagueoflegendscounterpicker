# Counters to Xin Zhao (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Xin Zhao: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Xin Zhao wins every time) to +1 (the champion does). Run `npm run duel -- <champion> XinZhao --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.90 | +1.00 | +1.00 | +1.00 | +0.48 | +1.00 | +0.56 |
| 2 | K'Sante | +0.87 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.01 |
| 3 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.64 |
| 4 | Malphite | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.79 |
| 5 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.79 |
| 6 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.77 |
| 7 | Darius | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.41 |
| 8 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.81 |
| 9 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.65 |
| 10 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.81 |
| 11 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.18 |
| 12 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.48 |
| 13 | Kennen | +0.81 | +1.00 | +0.96 | +0.97 | +0.03 | +1.00 | +0.47 |
| 14 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.42 |
| 15 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.31 |
| 16 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.39 |
| 17 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.18 |
| 18 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.14 |
| 19 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.46 |
| 20 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.11 |
| 21 | Alistar | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.03 |
| 22 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.15 |
| 23 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.14 |
| 24 | Wukong | +0.74 | +1.00 | +1.00 | +0.77 | −0.10 | – | +0.46 |
| 25 | Sivir | +0.72 | +0.96 | +0.94 | +0.89 | −0.17 | +0.95 | −0.18 |
| 26 | Xayah | +0.65 | +0.51 | +1.00 | +0.77 | −0.01 | +1.00 | +0.43 |
| 27 | Ashe | +0.65 | +0.26 | +1.00 | +1.00 | +0.10 | +0.99 | +0.41 |
| 28 | Kog'Maw | +0.63 | +1.00 | +1.00 | +0.45 | +0.05 | +0.43 | −0.16 |
| 29 | Rakan | +0.62 | +1.00 | +1.00 | +0.00 | −0.01 | +1.00 | +0.42 |
| 30 | Quinn | +0.55 | +1.00 | +0.81 | +0.97 | +0.03 | −1.00 | −0.15 |
| 31 | Lulu | +0.50 | +0.57 | +0.90 | +1.00 | +0.17 | −1.00 | +0.15 |
| 32 | Milio | +0.46 | +0.94 | +0.93 | −0.28 | +0.25 | +0.08 | −0.01 |
| 33 | Illaoi | +0.45 | +0.41 | +0.45 | +1.00 | +0.01 | – | −0.21 |
| 34 | Braum | +0.45 | +0.43 | +0.39 | +1.00 | −0.03 | – | +0.08 |
| 35 | Ambessa | +0.43 | +1.00 | +1.00 | −1.00 | +0.37 | – | +0.54 |
| 36 | Gwen | +0.38 | +1.00 | +1.00 | −1.00 | +0.14 | – | +0.48 |
| 37 | Aurora | +0.29 | −0.07 | −0.05 | +1.00 | −0.01 | +1.00 | +0.36 |
| 38 | Morgana | +0.28 | +0.19 | −0.01 | +1.00 | +0.13 | −0.04 | +0.31 |
| 39 | Karma | +0.26 | +0.78 | +0.83 | −0.24 | −0.13 | −0.89 | +0.27 |
| 40 | Vel'Koz | +0.20 | +0.92 | +0.97 | −1.00 | +0.20 | −1.00 | +0.03 |
| 41 | Singed | +0.20 | +0.04 | +0.56 | +0.06 | +0.05 | – | +0.21 |
| 42 | Elise | +0.19 | +0.08 | −0.16 | +1.00 | +0.16 | −0.49 | +0.68 |
| 43 | Zilean | +0.12 | −0.93 | +1.00 | +1.00 | −0.02 | −1.00 | +0.01 |
| 44 | Kalista | +0.05 | −0.24 | +0.10 | −0.07 | +0.15 | +1.00 | −0.45 |
| 45 | Yasuo | +0.05 | −1.00 | +0.25 | +1.00 | +0.01 | – | +0.53 |
| 46 | Janna | +0.01 | −0.32 | +0.82 | −1.00 | +0.13 | +0.39 | +0.45 |
| 47 | Yunara | −0.01 | −0.13 | −0.02 | −0.06 | −0.07 | +0.54 | −0.14 |
| 48 | Corki | −0.05 | −1.00 | +1.00 | −0.17 | +0.11 | −0.17 | −0.35 |
| 49 | Draven | −0.09 | +0.13 | −0.07 | −1.00 | +0.02 | +1.00 | −0.06 |
| 50 | Udyr | −0.16 | +1.00 | −1.00 | −1.00 | +0.16 | – | +0.71 |
| 51 | Cassiopeia | −0.19 | −1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.38 |
| 52 | Cho'Gath | −0.21 | +0.77 | −0.69 | −1.00 | −0.03 | – | −0.14 |
| 53 | Neeko | −0.21 | +0.59 | −1.00 | −1.00 | +0.07 | +0.66 | +0.25 |
| 54 | Hwei | −0.22 | −0.56 | −0.11 | −0.03 | −0.10 | −0.46 | +0.25 |
| 55 | Anivia | −0.23 | −0.24 | −0.36 | −0.25 | −0.13 | −0.14 | +0.13 |
| 56 | Bel'Veth | −0.28 | −0.98 | −1.00 | +0.97 | +0.25 | – | +0.25 |
| 57 | Zaahen | −0.28 | −0.85 | −0.96 | +1.00 | +0.01 | – | −0.04 |
| 58 | Graves | −0.32 | −1.00 | +0.89 | −1.00 | +0.26 | −1.00 | −0.58 |
| 59 | Heimerdinger | −0.33 | −0.93 | −1.00 | +1.00 | +0.22 | −1.00 | +0.43 |
| 60 | Pantheon | −0.33 | −0.22 | −0.24 | −1.00 | +0.20 | – | −0.32 |
| 61 | Nocturne | −0.34 | −1.00 | +0.44 | −1.00 | −0.01 | – | +0.76 |
| 62 | Nilah | −0.35 | −0.10 | −0.55 | −1.00 | +0.25 | – | +0.17 |
| 63 | Brand | −0.36 | −0.31 | −0.28 | −1.00 | +0.01 | −0.09 | −0.11 |
| 64 | Orianna | −0.42 | −1.00 | −1.00 | +1.00 | −0.06 | −1.00 | −0.23 |
| 65 | Sion | −0.45 | −0.51 | −0.72 | −0.50 | −0.06 | – | +0.29 |
| 66 | Bard | −0.47 | −0.82 | −0.44 | −1.00 | +0.15 | +0.04 | +0.31 |
| 67 | Jayce | −0.55 | −1.00 | −1.00 | −0.28 | +0.15 | – | +0.78 |
| 68 | LeBlanc | −0.57 | −1.00 | −1.00 | +0.13 | +0.04 | −1.00 | −0.09 |
| 69 | Annie | −0.59 | −1.00 | −1.00 | −1.00 | +0.17 | +0.87 | −0.01 |
| 70 | Miss Fortune | −0.60 | −0.11 | −1.00 | −1.00 | −0.05 | −1.00 | −0.41 |
| 71 | Ezreal | −0.62 | −1.00 | −1.00 | −1.00 | +0.08 | +0.64 | +0.01 |
| 72 | Zeri | −0.63 | −1.00 | −1.00 | −1.00 | −0.16 | +1.00 | −0.09 |
| 73 | Varus | −0.64 | −0.30 | −1.00 | −1.00 | −0.06 | −1.00 | −0.17 |
| 74 | Tristana | −0.64 | −1.00 | −1.00 | −1.00 | +0.05 | +0.64 | −0.28 |
| 75 | Kai'Sa | −0.65 | −1.00 | −1.00 | −1.00 | −0.10 | +0.91 | −0.50 |
| 76 | Syndra | −0.66 | −0.87 | −0.57 | −1.00 | −0.05 | −1.00 | +0.19 |
| 77 | Malzahar | −0.66 | −0.39 | −1.00 | −1.00 | −0.10 | −1.00 | +0.03 |
| 78 | Lillia | −0.69 | −1.00 | −1.00 | −1.00 | −0.01 | −0.05 | +0.28 |
| 79 | Gnar | −0.70 | −1.00 | −1.00 | −1.00 | −0.06 | −0.01 | +0.30 |
| 80 | Jarvan IV | −0.71 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.92 |
| 81 | Riven | −0.71 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.69 |
| 82 | Master Yi | −0.72 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.63 |
| 83 | Warwick | −0.72 | −1.00 | −0.96 | −1.00 | +0.10 | – | +0.49 |
| 84 | Evelynn | −0.72 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.41 |
| 85 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.25 | – | +0.19 |
| 86 | Zed | −0.73 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.62 |
| 87 | Ornn | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.10 |
| 88 | Volibear | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.06 |
| 89 | Nunu & Willump | −0.73 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.31 |
| 90 | Ahri | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | −0.70 | +0.32 |
| 91 | Kayn | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.31 |
| 92 | Skarner | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.13 |
| 93 | Hecarim | −0.74 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.13 |
| 94 | Viego | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.17 |
| 95 | Vex | −0.75 | −1.00 | −1.00 | −0.64 | −0.14 | −1.00 | +0.01 |
| 96 | Gangplank | −0.75 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.61 |
| 97 | Sylas | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.11 |
| 98 | Garen | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.03 |
| 99 | Yone | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.48 |
| 100 | Kha'Zix | −0.76 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.91 |
| 101 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.18 |
| 102 | Diana | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.25 |
| 103 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.62 |
| 104 | Tahm Kench | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.08 |
| 105 | Lee Sin | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.13 |
| 106 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.11 |
| 107 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.36 |
| 108 | Zac | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.22 |
| 109 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.22 |
| 110 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.18 |
| 111 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.28 |
| 112 | Irelia | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.03 |
| 113 | Rell | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.04 |
| 114 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.21 |
| 115 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.09 |
| 116 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | −0.39 | −0.37 |
| 117 | Briar | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.02 |
| 118 | Sett | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.14 |
| 119 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.14 |
| 120 | Vi | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.01 |
| 121 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.04 |
| 122 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.03 |
| 123 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 124 | Kled | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.36 |
| 125 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.02 |
| 126 | Qiyana | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.06 |
| 127 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.01 |
| 128 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.07 |
| 129 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.07 |
| 130 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.28 |
| 131 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.17 |
| 132 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.37 |
| 133 | Mordekaiser | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.08 |
| 134 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.18 |
| 135 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.11 |
| 136 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.12 |
| 137 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.02 |
| 138 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.31 |
| 139 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.12 |
| 140 | Mel | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.07 |
| 141 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.01 |
| 142 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.06 |
| 143 | Aurelion Sol | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.15 |
| 144 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.24 |
| 145 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.29 |
| 146 | Jinx | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.25 |
| 147 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.23 |
| 148 | Samira | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.35 |
| 149 | Azir | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.14 |
| 150 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.16 |
| 151 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.06 |
| 152 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.47 |
| 153 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.32 |
| 154 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.17 |
| 155 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.09 |
| 156 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.17 |
| 157 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.43 |
| 158 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.61 |
| 159 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.25 |
| 160 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.12 |
| 161 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.20 |
| 162 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.03 |
| 163 | Swain | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.23 |
| 164 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.34 | – | +0.21 |
| 165 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 166 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.32 |
| 167 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.23 |
| 168 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.42 |
| 169 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.40 |
| 170 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.27 |
| 171 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.76 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.15 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Xin Zhao's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Xin Zhao's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> XinZhao` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.57)

- **0.80** spell shield: Spell Shield's spell shield blocks Xin Zhao's Crescent Guard. Spell shield for 1.5 s, long enough to use ahead of Crescent Guard. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Xin Zhao R Crescent Guard)
- **0.61** spell shield: Spell Shield's spell shield blocks Xin Zhao's Audacious Charge. Spell shield for 1.5 s, long enough to use ahead of Audacious Charge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Xin Zhao E Audacious Charge)
- **0.41** range: Sivir's basic attacks reach 325 units farther than Xin Zhao's (500 vs 175 attack range). Xin Zhao closes the gap with Audacious Charge. (Sivir basic attacks → Xin Zhao basic attacks)

#### 2. Bard (net +1.28)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Xin Zhao's Crescent Guard. Untargetable for 2.5 s, long enough to use ahead of Crescent Guard. (Bard R Tempered Fate → Xin Zhao R Crescent Guard)
- **0.39** untargetable: Tempered Fate makes Bard untargetable, dodging Xin Zhao's Audacious Charge. Untargetable for 2.5 s, long enough to use ahead of Audacious Charge. (Bard R Tempered Fate → Xin Zhao E Audacious Charge)
- **0.31** range: Bard's basic attacks reach 325 units farther than Xin Zhao's (500 vs 175 attack range). Xin Zhao closes the gap with Audacious Charge. (Bard basic attacks → Xin Zhao basic attacks)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Bard's Cosmic Binding (its crowd control still applies).

#### 3. Fiora (net +1.17)

- **0.90** parry: Riposte parries Xin Zhao's Crescent Guard and stuns back. Parry for 0.75 s; Crescent Guard takes 0.35 s to land, enough to react. Negating Crescent Guard's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Xin Zhao R Crescent Guard)
- **0.65** parry: Riposte parries Xin Zhao's Audacious Charge. Parry for 0.75 s; Audacious Charge takes 0.26 s to land, enough to react. (Fiora W Riposte → Xin Zhao E Audacious Charge)
- **0.35** parry: Riposte parries Xin Zhao's Three Talon Strike and stuns back. Parry for 0.75 s; Three Talon Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Three Talon Strike's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Xin Zhao Q Three Talon Strike)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Fiora's Riposte (its crowd control still applies).

#### 4. Udyr (net +1.06)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Xin Zhao's Crescent Guard (airborne, stun). Immune for 1.5 s, long enough to use ahead of Crescent Guard. (Udyr E Blazing Stampede → Xin Zhao R Crescent Guard)
- **0.63** cc immunity: Blazing Stampede makes Udyr immune to Xin Zhao's Three Talon Strike (airborne). Immune for 1.5 s, long enough to use ahead of Three Talon Strike. (Udyr E Blazing Stampede → Xin Zhao Q Three Talon Strike)
- **0.20** cc immunity: Blazing Stampede makes Udyr immune to Xin Zhao's Audacious Charge (slow). Immune for 1.5 s, long enough to use ahead of Audacious Charge. (Udyr E Blazing Stampede → Xin Zhao E Audacious Charge)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Udyr's Wingborne Storm (its crowd control still applies).

#### 5. Aurora (net +0.97)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Xin Zhao's Crescent Guard. Untargetable for 0.4 s; Crescent Guard takes 0.35 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Xin Zhao R Crescent Guard)
- **0.37** untargetable: Between Worlds makes Aurora untargetable, dodging Xin Zhao's Audacious Charge. Untargetable for 0.4 s; Audacious Charge takes 0.26 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Xin Zhao E Audacious Charge)
- **0.27** range: Aurora's basic attacks reach 375 units farther than Xin Zhao's (550 vs 175 attack range). Xin Zhao closes the gap with Audacious Charge. (Aurora basic attacks → Xin Zhao basic attacks)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Aurora's Between Worlds (its crowd control still applies).

#### 6. Kled (net +0.96)

- **0.76** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Xin Zhao's Crescent Guard (airborne, stun). Immune for ?; Crescent Guard takes 0.35 s to land, enough to react. (Kled R Chaaaaaaaarge!!! → Xin Zhao R Crescent Guard)
- **0.18** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Xin Zhao's Three Talon Strike (airborne). Immune for ?; Three Talon Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Kled R Chaaaaaaaarge!!! → Xin Zhao Q Three Talon Strike)
- **0.09** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Xin Zhao's Audacious Charge (slow). Immune for ?; Audacious Charge takes 0.26 s to land, enough to react. (Kled R Chaaaaaaaarge!!! → Xin Zhao E Audacious Charge)

#### 7. Gwen (net +0.93)

- **0.80** untargetable: Hallowed Mist makes Gwen untargetable, dodging Xin Zhao's Crescent Guard. Untargetable for ?; Crescent Guard takes 0.35 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Xin Zhao R Crescent Guard)
- **0.61** untargetable: Hallowed Mist makes Gwen untargetable, dodging Xin Zhao's Audacious Charge. Untargetable for ?; Audacious Charge takes 0.26 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Xin Zhao E Audacious Charge)
- **0.24** untargetable: Hallowed Mist makes Gwen untargetable, dodging Xin Zhao's Three Talon Strike. Untargetable for ?; Three Talon Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Xin Zhao Q Three Talon Strike)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Gwen's Needlework (its crowd control still applies).

#### 8. Teemo (net +0.90)

- **0.58** blind: Blinding Dart's blind makes Xin Zhao's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Xin Zhao basic attacks)
- **0.46** blind: Blinding Dart's blind makes Xin Zhao's Three Talon Strike, an empowered attack, miss. Blind for 3 s. Spell shield will only block the knock up. (Teemo Q Blinding Dart → Xin Zhao Q Three Talon Strike)
- **0.29** range: Teemo's basic attacks reach 325 units farther than Xin Zhao's (500 vs 175 attack range). Xin Zhao closes the gap with Audacious Charge. (Teemo basic attacks → Xin Zhao basic attacks)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Teemo's Noxious Trap (its crowd control still applies).

#### 9. Nocturne (net +0.89)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Xin Zhao's Crescent Guard. Spell shield for 1.5 s, long enough to use ahead of Crescent Guard. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Xin Zhao R Crescent Guard)
- **0.76** spell shield: Shroud of Darkness's spell shield blocks Xin Zhao's Audacious Charge. Spell shield for 1.5 s, long enough to use ahead of Audacious Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Xin Zhao E Audacious Charge)
- **0.23** spell shield: Shroud of Darkness's spell shield blocks part of Xin Zhao's Three Talon Strike. Spell shield for 1.5 s, long enough to use ahead of Three Talon Strike. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block the knock up. (Nocturne W Shroud of Darkness → Xin Zhao Q Three Talon Strike)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Nocturne's Paranoia (its crowd control still applies).

#### 10. Lissandra (net +0.88)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Xin Zhao's Crescent Guard. Untargetable for 2.5 s, long enough to use ahead of Crescent Guard. (Lissandra R Frozen Tomb → Xin Zhao R Crescent Guard)
- **0.39** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Xin Zhao's Audacious Charge. Untargetable for 2.5 s, long enough to use ahead of Audacious Charge. (Lissandra R Frozen Tomb → Xin Zhao E Audacious Charge)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Xin Zhao's Three Talon Strike. Untargetable for 2.5 s, long enough to use ahead of Three Talon Strike. (Lissandra R Frozen Tomb → Xin Zhao Q Three Talon Strike)
- Watch out: Crescent Guard makes Xin Zhao invulnerable to Lissandra's Frozen Tomb (its crowd control still applies).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.57 | 1.57 | 0.00 |  |
| 2 | Bard | +1.28 | 1.38 | 0.10 |  |
| 3 | Fiora | +1.17 | 1.33 | 0.16 |  |
| 4 | Udyr | +1.06 | 1.18 | 0.12 |  |
| 5 | Aurora | +0.97 | 1.32 | 0.35 |  |
| 6 | Kled | +0.96 | 0.96 | 0.00 |  |
| 7 | Gwen | +0.93 | 1.17 | 0.24 |  |
| 8 | Teemo | +0.90 | 1.10 | 0.20 | blind (Blinding Dart), blind (Blinding Dart) |
| 9 | Nocturne | +0.89 | 1.42 | 0.53 |  |
| 10 | Lissandra | +0.88 | 1.31 | 0.43 |  |
| 11 | Milio | +0.87 | 1.03 | 0.16 |  |
| 12 | Morgana | +0.86 | 1.22 | 0.36 |  |
| 13 | Kalista | +0.86 | 1.00 | 0.14 |  |
| 14 | Olaf | +0.79 | 0.99 | 0.20 |  |
| 15 | Xayah | +0.77 | 1.40 | 0.63 |  |
| 16 | Maokai | +0.74 | 1.27 | 0.53 |  |
| 17 | Fizz | +0.70 | 1.28 | 0.58 |  |
| 18 | Kayle | +0.69 | 0.89 | 0.20 |  |
| 19 | Yuumi | +0.68 | 1.58 | 0.90 |  |
| 20 | Lulu | +0.65 | 0.75 | 0.10 | disarm (Whimsy) |
| 21 | Master Yi | +0.62 | 1.31 | 0.69 |  |
| 22 | Vladimir | +0.61 | 1.38 | 0.77 |  |
| 23 | Singed | +0.59 | 0.75 | 0.16 |  |
| 24 | Rengar | +0.57 | 0.89 | 0.32 |  |
| 25 | Shaco | +0.56 | 1.04 | 0.48 |  |
| 26 | Rek'Sai | +0.51 | 1.10 | 0.59 |  |
| 27 | Alistar | +0.49 | 0.79 | 0.30 |  |
| 28 | Gangplank | +0.47 | 0.85 | 0.38 |  |
| 29 | Camille | +0.43 | 1.06 | 0.63 |  |
| 30 | Sion | +0.42 | 0.99 | 0.57 |  |
| 31 | Vex | +0.41 | 0.76 | 0.35 |  |
| 32 | Twitch | +0.40 | 0.40 | 0.00 |  |
| 33 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 34 | Kai'Sa | +0.34 | 0.34 | 0.00 |  |
| 35 | Kindred | +0.31 | 0.41 | 0.10 |  |
| 36 | Viktor | +0.30 | 0.64 | 0.34 |  |
| 37 | Nasus | +0.22 | 0.45 | 0.23 | attack speed slow (Wither) |
| 38 | Jinx | +0.20 | 0.65 | 0.45 | dash stop (Flame Chompers!) |
| 39 | Hwei | +0.20 | 0.61 | 0.41 | dash stop (Grim Visage) |
| 40 | Renata Glasc | +0.19 | 0.36 | 0.17 |  |
| 41 | Veigar | +0.15 | 0.57 | 0.42 |  |
| 42 | Zilean | +0.14 | 0.30 | 0.16 |  |
| 43 | Zed | +0.13 | 1.03 | 0.90 |  |
| 44 | Zoe | +0.13 | 0.30 | 0.17 |  |
| 45 | Garen | +0.11 | 0.45 | 0.34 |  |
| 46 | Cassiopeia | +0.10 | 0.59 | 0.49 |  |
| 47 | Soraka | +0.08 | 0.25 | 0.17 |  |
| 48 | Varus | +0.07 | 0.51 | 0.44 |  |
| 49 | Ashe | +0.06 | 0.36 | 0.30 |  |
| 50 | Heimerdinger | +0.06 | 0.30 | 0.24 |  |
| 51 | Nilah | +0.05 | 0.60 | 0.55 | attack dodge (Jubilant Veil) |
| 52 | Vayne | +0.02 | 0.40 | 0.38 |  |
| 53 | Zaahen | +0.01 | 0.92 | 0.91 |  |
| 54 | Corki | +0.01 | 0.30 | 0.29 |  |
| 55 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 56 | Evelynn | -0.01 | 1.04 | 1.05 |  |
| 57 | Malzahar | -0.01 | 0.98 | 0.99 |  |
| 58 | Jax | -0.02 | 0.75 | 0.77 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 59 | Gnar | -0.02 | 0.29 | 0.31 |  |
| 60 | Kog'Maw | -0.02 | 0.24 | 0.26 |  |
| 61 | Karma | -0.03 | 0.19 | 0.22 |  |
| 62 | Zeri | -0.04 | 0.41 | 0.45 |  |
| 63 | Jayce | -0.04 | 0.26 | 0.30 |  |
| 64 | Kayn | -0.05 | 1.04 | 1.09 |  |
| 65 | Aphelios | -0.05 | 0.47 | 0.52 |  |
| 66 | Mordekaiser | -0.05 | 0.11 | 0.16 |  |
| 67 | Elise | -0.06 | 0.30 | 0.36 |  |
| 68 | LeBlanc | -0.06 | 0.19 | 0.25 |  |
| 69 | Nidalee | -0.10 | 0.26 | 0.36 |  |
| 70 | Anivia | -0.10 | 0.24 | 0.34 |  |
| 71 | Sona | -0.11 | 0.39 | 0.50 |  |
| 72 | Smolder | -0.14 | 0.30 | 0.44 |  |
| 73 | Samira | -0.14 | 0.26 | 0.40 |  |
| 74 | Tristana | -0.15 | 0.36 | 0.51 |  |
| 75 | Shyvana | -0.15 | 0.18 | 0.33 |  |
| 76 | Malphite | -0.16 | 0.47 | 0.63 |  |
| 77 | Lux | -0.16 | 0.27 | 0.43 |  |
| 78 | Brand | -0.17 | 0.21 | 0.38 |  |
| 79 | Taric | -0.17 | 0.00 | 0.17 |  |
| 80 | Yone | -0.18 | 0.37 | 0.55 |  |
| 81 | Ahri | -0.19 | 0.59 | 0.78 |  |
| 82 | Dr. Mundo | -0.20 | 0.00 | 0.20 |  |
| 83 | Thresh | -0.21 | 0.16 | 0.37 |  |
| 84 | Aatrox | -0.21 | 0.00 | 0.21 |  |
| 85 | Zyra | -0.22 | 0.24 | 0.46 |  |
| 86 | Orianna | -0.22 | 0.23 | 0.45 |  |
| 87 | Seraphine | -0.23 | 0.25 | 0.48 |  |
| 88 | Yorick | -0.23 | 0.00 | 0.23 |  |
| 89 | K'Sante | -0.24 | 0.36 | 0.60 |  |
| 90 | Rumble | -0.24 | 0.00 | 0.24 |  |
| 91 | Poppy | -0.25 | 0.50 | 0.75 | dash stop (Steadfast Presence) |
| 92 | Mel | -0.25 | 0.25 | 0.50 |  |
| 93 | Neeko | -0.25 | 0.21 | 0.46 |  |
| 94 | Ivern | -0.26 | 0.16 | 0.42 |  |
| 95 | Warwick | -0.28 | 1.14 | 1.42 |  |
| 96 | Kennen | -0.28 | 0.27 | 0.55 |  |
| 97 | Azir | -0.28 | 0.25 | 0.53 |  |
| 98 | Bel'Veth | -0.28 | 0.00 | 0.28 |  |
| 99 | Blitzcrank | -0.28 | 0.00 | 0.28 |  |
| 100 | Quinn | -0.29 | 0.34 | 0.63 |  |
| 101 | Ziggs | -0.30 | 0.25 | 0.55 |  |
| 102 | Lee Sin | -0.30 | 0.00 | 0.30 |  |
| 103 | Caitlyn | -0.31 | 0.36 | 0.67 |  |
| 104 | Skarner | -0.31 | 0.13 | 0.44 |  |
| 105 | Shen | -0.32 | 0.72 | 1.04 | attack block (Spirit's Refuge), attack block (Spirit's Refuge) |
| 106 | Ezreal | -0.32 | 0.30 | 0.62 |  |
| 107 | Urgot | -0.32 | 0.12 | 0.44 |  |
| 108 | Lillia | -0.32 | 0.08 | 0.40 |  |
| 109 | Graves | -0.33 | 0.20 | 0.53 |  |
| 110 | Amumu | -0.33 | 0.19 | 0.52 |  |
| 111 | Akshan | -0.34 | 0.29 | 0.63 |  |
| 112 | Nami | -0.34 | 0.21 | 0.55 |  |
| 113 | Kha'Zix | -0.34 | 0.00 | 0.34 |  |
| 114 | Senna | -0.36 | 0.32 | 0.68 |  |
| 115 | Jarvan IV | -0.37 | 0.18 | 0.55 |  |
| 116 | Katarina | -0.38 | 0.24 | 0.62 |  |
| 117 | Twisted Fate | -0.39 | 0.38 | 0.77 |  |
| 118 | Sett | -0.40 | 0.18 | 0.58 |  |
| 119 | Braum | -0.40 | 0.00 | 0.40 |  |
| 120 | Draven | -0.41 | 0.34 | 0.75 |  |
| 121 | Hecarim | -0.41 | 0.19 | 0.60 |  |
| 122 | Rakan | -0.41 | 0.09 | 0.50 |  |
| 123 | Riven | -0.41 | 0.00 | 0.41 |  |
| 124 | Volibear | -0.43 | 0.18 | 0.61 |  |
| 125 | Rammus | -0.44 | 0.44 | 0.88 | attack reflect (Defensive Ball Curl) |
| 126 | Aurelion Sol | -0.44 | 0.21 | 0.65 |  |
| 127 | Nautilus | -0.44 | 0.00 | 0.44 |  |
| 128 | Vel'Koz | -0.45 | 0.23 | 0.68 |  |
| 129 | Ornn | -0.45 | 0.18 | 0.63 |  |
| 130 | Leona | -0.45 | 0.00 | 0.45 |  |
| 131 | Illaoi | -0.46 | 0.18 | 0.64 |  |
| 132 | Sylas | -0.47 | 0.00 | 0.47 |  |
| 133 | Swain | -0.48 | 0.18 | 0.66 |  |
| 134 | Jhin | -0.50 | 0.25 | 0.75 |  |
| 135 | Annie | -0.50 | 0.22 | 0.72 |  |
| 136 | Ambessa | -0.50 | 0.00 | 0.50 |  |
| 137 | Syndra | -0.52 | 0.21 | 0.73 |  |
| 138 | Irelia | -0.52 | 0.00 | 0.52 |  |
| 139 | Darius | -0.53 | 0.00 | 0.53 |  |
| 140 | Cho'Gath | -0.54 | 0.00 | 0.54 |  |
| 141 | Kassadin | -0.54 | 0.00 | 0.54 |  |
| 142 | Sejuani | -0.54 | 0.00 | 0.54 |  |
| 143 | Trundle | -0.54 | 0.00 | 0.54 |  |
| 144 | Rell | -0.55 | 0.00 | 0.55 |  |
| 145 | Yasuo | -0.55 | 0.00 | 0.55 |  |
| 146 | Diana | -0.56 | 0.00 | 0.56 |  |
| 147 | Renekton | -0.56 | 0.00 | 0.56 |  |
| 148 | Janna | -0.57 | 0.34 | 0.91 |  |
| 149 | Briar | -0.60 | 0.00 | 0.60 |  |
| 150 | Talon | -0.60 | 0.00 | 0.60 |  |
| 151 | Wukong | -0.61 | 0.00 | 0.61 |  |
| 152 | Pantheon | -0.62 | 0.61 | 1.23 |  |
| 153 | Qiyana | -0.62 | 0.00 | 0.62 |  |
| 154 | Ryze | -0.64 | 0.22 | 0.86 |  |
| 155 | Locke | -0.64 | 0.00 | 0.64 |  |
| 156 | Viego | -0.65 | 0.18 | 0.83 |  |
| 157 | Zac | -0.67 | 0.40 | 1.07 | dash stop (Stretching Strikes) |
| 158 | Lucian | -0.67 | 0.31 | 0.98 |  |
| 159 | Akali | -0.68 | 0.00 | 0.68 |  |
| 160 | Nunu & Willump | -0.70 | 0.27 | 0.97 |  |
| 161 | Miss Fortune | -0.73 | 0.30 | 1.03 |  |
| 162 | Gragas | -0.74 | 0.00 | 0.74 |  |
| 163 | Karthus | -0.81 | 0.16 | 0.97 |  |
| 164 | Taliyah | -0.82 | 0.23 | 1.05 |  |
| 165 | Ekko | -0.83 | 0.00 | 0.83 |  |
| 166 | Xerath | -0.84 | 0.23 | 1.07 |  |
| 167 | Tahm Kench | -0.88 | 0.00 | 0.88 |  |
| 168 | Vi | -0.98 | 0.18 | 1.16 |  |
| 169 | Naafiri | -1.05 | 0.00 | 1.05 |  |
| 170 | Fiddlesticks | -1.14 | 0.17 | 1.31 |  |
| 171 | Pyke | -1.30 | 0.00 | 1.30 |  |
| 172 | Galio | -1.42 | 0.00 | 1.42 |  |
