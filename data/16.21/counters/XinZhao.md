# Counters to Xin Zhao (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Xin Zhao: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Xin Zhao wins every time) to +1 (the champion does). Run `npm run duel -- <champion> XinZhao --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | K'Sante | +0.87 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.12 |
| 2 | Malphite | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.88 |
| 3 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.44 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.78 |
| 5 | Darius | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.60 |
| 6 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.81 |
| 7 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.69 |
| 8 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.17 |
| 9 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.74 |
| 10 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.56 |
| 11 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.25 |
| 12 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.61 |
| 13 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.77 |
| 14 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.66 |
| 15 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.23 |
| 16 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.12 |
| 17 | Kayle | +0.80 | +1.00 | +0.66 | +1.00 | +0.39 | +1.00 | +0.61 |
| 18 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.22 |
| 19 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.16 |
| 20 | Yasuo | +0.79 | +1.00 | +0.94 | +1.00 | +0.00 | – | +0.47 |
| 21 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.26 |
| 22 | Aatrox | +0.75 | +0.98 | +1.00 | +1.00 | −0.15 | – | +0.02 |
| 23 | Ashe | +0.73 | +0.59 | +1.00 | +1.00 | +0.09 | +1.00 | +0.36 |
| 24 | Sivir | +0.72 | +0.80 | +0.97 | +0.95 | −0.05 | +0.98 | −0.04 |
| 25 | Corki | +0.65 | +0.56 | +1.00 | +0.78 | +0.10 | +0.97 | −0.11 |
| 26 | Singed | +0.63 | +0.61 | +1.00 | +0.77 | +0.06 | – | +0.10 |
| 27 | Lulu | +0.62 | +1.00 | +0.97 | +1.00 | +0.15 | −1.00 | +0.04 |
| 28 | Zaahen | +0.52 | +0.49 | +0.49 | +1.00 | −0.02 | – | +0.41 |
| 29 | Rakan | +0.50 | +1.00 | +1.00 | −0.60 | −0.02 | +1.00 | +0.40 |
| 30 | Twisted Fate | +0.47 | +0.81 | +0.52 | +0.57 | +0.07 | +0.21 | −0.13 |
| 31 | Milio | +0.42 | +0.91 | +0.91 | −0.32 | +0.26 | −0.15 | +0.09 |
| 32 | Kog'Maw | +0.41 | +1.00 | +0.45 | +0.00 | +0.05 | +0.45 | −0.07 |
| 33 | Braum | +0.40 | +0.26 | +0.39 | +1.00 | −0.03 | – | +0.11 |
| 34 | Kled | +0.33 | −0.18 | +0.64 | +0.97 | −0.16 | – | +0.33 |
| 35 | Morgana | +0.32 | +0.19 | +0.18 | +0.97 | +0.07 | −0.03 | +0.54 |
| 36 | Dr. Mundo | +0.31 | +0.09 | +0.12 | +1.00 | +0.04 | – | +0.43 |
| 37 | Xayah | +0.24 | −1.00 | +1.00 | +0.63 | −0.02 | +1.00 | +0.39 |
| 38 | Graves | +0.22 | +1.00 | +1.00 | −1.00 | +0.31 | −0.93 | −0.63 |
| 39 | Illaoi | +0.21 | +0.13 | −0.17 | +1.00 | +0.01 | – | −0.08 |
| 40 | Syndra | +0.20 | +1.00 | +1.00 | −1.00 | −0.06 | −1.00 | +0.16 |
| 41 | Quinn | +0.18 | +1.00 | +0.94 | −1.00 | +0.01 | −1.00 | −0.18 |
| 42 | Volibear | +0.18 | +0.97 | −0.83 | +0.47 | +0.11 | – | +0.25 |
| 43 | Zilean | +0.10 | −0.95 | +1.00 | +1.00 | −0.03 | −1.00 | −0.04 |
| 44 | Kalista | +0.10 | +0.38 | −0.60 | +0.27 | +0.14 | +1.00 | −0.27 |
| 45 | Brand | +0.09 | +0.24 | +0.30 | −0.16 | +0.00 | −0.01 | −0.14 |
| 46 | Zac | +0.06 | −1.00 | +0.70 | +0.61 | −0.04 | – | +0.26 |
| 47 | Wukong | −0.01 | −1.00 | +1.00 | +0.00 | −0.17 | – | +0.42 |
| 48 | Anivia | −0.04 | −0.12 | +0.06 | −0.07 | −0.11 | +0.01 | +0.14 |
| 49 | Karma | −0.10 | +0.15 | +0.17 | −1.00 | −0.13 | +0.28 | +0.20 |
| 50 | Neeko | −0.11 | +0.63 | −0.67 | −1.00 | +0.03 | +0.84 | +0.20 |
| 51 | Zeri | −0.12 | +1.00 | −1.00 | −1.00 | −0.12 | +1.00 | +0.03 |
| 52 | Draven | −0.13 | −0.04 | −0.07 | −1.00 | +0.02 | +1.00 | −0.05 |
| 53 | Vel'Koz | −0.14 | −0.38 | +0.89 | −1.00 | +0.18 | −1.00 | +0.10 |
| 54 | Janna | −0.20 | +0.62 | −1.00 | −1.00 | +0.11 | +0.62 | +0.23 |
| 55 | Riven | −0.21 | −1.00 | +0.00 | +0.00 | +0.17 | – | +0.73 |
| 56 | Elise | −0.27 | +0.08 | −0.16 | −1.00 | +0.13 | −1.00 | +0.66 |
| 57 | Kennen | −0.27 | −1.00 | −1.00 | +0.66 | +0.01 | +0.74 | +0.44 |
| 58 | Jayce | −0.28 | −1.00 | −1.00 | +1.00 | +0.11 | – | +0.63 |
| 59 | Miss Fortune | −0.33 | +1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.41 |
| 60 | Heimerdinger | −0.36 | −1.00 | −1.00 | +1.00 | +0.15 | −1.00 | +0.32 |
| 61 | Cassiopeia | −0.40 | −1.00 | +0.49 | −1.00 | +0.03 | −1.00 | +0.45 |
| 62 | Bard | −0.41 | −0.86 | −0.20 | −1.00 | +0.12 | +0.28 | +0.19 |
| 63 | Orianna | −0.41 | −1.00 | −1.00 | +1.00 | −0.05 | −1.00 | −0.08 |
| 64 | Sion | −0.45 | −0.51 | −0.72 | −0.50 | −0.04 | – | +0.25 |
| 65 | Annie | −0.45 | −1.00 | −0.35 | −0.91 | +0.17 | +0.40 | +0.14 |
| 66 | Yunara | −0.52 | −0.69 | −0.35 | −1.00 | −0.02 | −0.46 | −0.27 |
| 67 | Hwei | −0.55 | −0.22 | −0.82 | −1.00 | −0.06 | −1.00 | +0.27 |
| 68 | Lucian | −0.58 | −1.00 | −1.00 | −1.00 | +0.03 | +0.82 | +0.59 |
| 69 | Nilah | −0.59 | −0.52 | −1.00 | −1.00 | +0.25 | – | +0.25 |
| 70 | Lillia | −0.61 | −1.00 | −1.00 | −1.00 | +0.03 | +0.69 | +0.32 |
| 71 | Kai'Sa | −0.63 | −1.00 | −1.00 | −1.00 | −0.09 | +0.93 | −0.22 |
| 72 | Ziggs | −0.67 | −1.00 | −1.00 | −1.00 | +0.03 | +0.22 | +0.09 |
| 73 | Tahm Kench | −0.67 | −0.77 | −0.91 | −1.00 | +0.10 | – | −0.06 |
| 74 | Jinx | −0.69 | −0.60 | −0.99 | −1.00 | +0.05 | −0.82 | −0.26 |
| 75 | Varus | −0.69 | −1.00 | −1.00 | −1.00 | +0.03 | −0.03 | +0.12 |
| 76 | Tristana | −0.70 | −1.00 | −1.00 | −1.00 | −0.06 | +0.26 | −0.27 |
| 77 | Ambessa | −0.70 | −1.00 | −1.00 | −1.00 | +0.33 | – | +0.44 |
| 78 | Udyr | −0.71 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.68 |
| 79 | Jarvan IV | −0.71 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.80 |
| 80 | Rengar | −0.72 | −1.00 | −1.00 | −1.00 | +0.25 | – | +0.36 |
| 81 | Warwick | −0.72 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.82 |
| 82 | Evelynn | −0.72 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.39 |
| 83 | Vex | −0.73 | −0.96 | −0.99 | −0.66 | −0.10 | −0.99 | +0.16 |
| 84 | Master Yi | −0.73 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.59 |
| 85 | Zed | −0.73 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.64 |
| 86 | Ornn | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.16 |
| 87 | Hecarim | −0.73 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.34 |
| 88 | Ezreal | −0.73 | −1.00 | −1.00 | −0.76 | +0.07 | −0.95 | +0.03 |
| 89 | Kayn | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.34 |
| 90 | Garen | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.19 |
| 91 | Viego | −0.74 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.51 |
| 92 | Gangplank | −0.75 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.69 |
| 93 | Diana | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.50 |
| 94 | Amumu | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.23 |
| 95 | Skarner | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.07 |
| 96 | Gwen | −0.75 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.61 |
| 97 | Nunu & Willump | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.11 |
| 98 | Yone | −0.75 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.52 |
| 99 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.45 |
| 100 | Pantheon | −0.76 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.27 |
| 101 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.30 |
| 102 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.02 |
| 103 | Bel'Veth | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.05 |
| 104 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.16 |
| 105 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.29 |
| 106 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.19 |
| 107 | Renekton | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.19 |
| 108 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.24 |
| 109 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.02 |
| 110 | Maokai | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.06 |
| 111 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.49 |
| 112 | Blitzcrank | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.16 |
| 113 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.23 |
| 114 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.12 |
| 115 | Irelia | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.10 |
| 116 | Rell | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.01 |
| 117 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.21 |
| 118 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.06 |
| 119 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.03 |
| 120 | Sett | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.08 |
| 121 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.06 |
| 122 | Vi | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.01 |
| 123 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.04 |
| 124 | Mordekaiser | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.07 |
| 125 | Camille | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.40 |
| 126 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.04 |
| 127 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.04 |
| 128 | Cho'Gath | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.00 |
| 129 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.11 |
| 130 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.31 |
| 131 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.06 |
| 132 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.12 |
| 133 | Briar | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.23 |
| 134 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.08 |
| 135 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.02 |
| 136 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.20 |
| 137 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.26 |
| 138 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.21 |
| 139 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.22 |
| 140 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.05 |
| 141 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.45 |
| 142 | Gnar | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.15 |
| 143 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.08 |
| 144 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.25 |
| 145 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.14 |
| 146 | Aurelion Sol | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.13 |
| 147 | Samira | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.31 |
| 148 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.06 |
| 149 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.03 |
| 150 | Caitlyn | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.38 |
| 151 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.02 |
| 152 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.01 |
| 153 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.26 |
| 154 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.10 |
| 155 | Nami | −0.81 | −1.00 | −0.98 | −1.00 | −0.06 | −1.00 | −0.16 |
| 156 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.09 |
| 157 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.30 |
| 158 | Seraphine | −0.81 | −0.99 | −1.00 | −1.00 | −0.14 | −0.76 | −0.35 |
| 159 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.05 |
| 160 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.07 |
| 161 | Jhin | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.05 |
| 162 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.16 |
| 163 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.08 |
| 164 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.26 |
| 165 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.09 |
| 166 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.19 |
| 167 | Swain | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.20 |
| 168 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.28 |
| 169 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.11 |
| 170 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.61 |
| 171 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.46 |
| 172 | Renata Glasc | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.52 |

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
| 92 | Neeko | -0.25 | 0.21 | 0.46 |  |
| 93 | Ivern | -0.26 | 0.16 | 0.42 |  |
| 94 | Warwick | -0.28 | 1.14 | 1.42 |  |
| 95 | Kennen | -0.28 | 0.27 | 0.55 |  |
| 96 | Bel'Veth | -0.28 | 0.00 | 0.28 |  |
| 97 | Blitzcrank | -0.28 | 0.00 | 0.28 |  |
| 98 | Quinn | -0.29 | 0.34 | 0.63 |  |
| 99 | Ziggs | -0.30 | 0.25 | 0.55 |  |
| 100 | Azir | -0.30 | 0.23 | 0.53 |  |
| 101 | Lee Sin | -0.30 | 0.00 | 0.30 |  |
| 102 | Caitlyn | -0.31 | 0.36 | 0.67 |  |
| 103 | Mel | -0.31 | 0.25 | 0.56 |  |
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
