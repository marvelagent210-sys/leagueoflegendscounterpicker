# Counters to Camille (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Camille: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Camille wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Camille --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.52 | – | +0.74 |
| 2 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.97 |
| 3 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.29 | – | +0.61 |
| 4 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.34 |
| 5 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.32 |
| 6 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.78 |
| 7 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.29 |
| 8 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.10 |
| 9 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.35 |
| 10 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.22 |
| 11 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.27 |
| 12 | Shyvana | +0.77 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.39 |
| 13 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.06 |
| 14 | Jax | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.08 |
| 15 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.80 |
| 16 | Darius | +0.76 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.35 |
| 17 | Zaahen | +0.76 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.71 |
| 18 | Diana | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.50 |
| 19 | Aphelios | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.88 |
| 20 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.16 |
| 21 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.32 |
| 22 | Braum | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.40 |
| 23 | Renekton | +0.74 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.67 |
| 24 | Volibear | +0.71 | +1.00 | +0.89 | +1.00 | −0.23 | – | +0.09 |
| 25 | Aatrox | +0.69 | +1.00 | +1.00 | +1.00 | −0.27 | – | −0.71 |
| 26 | Illaoi | +0.63 | +0.46 | +1.00 | +1.00 | −0.06 | – | +0.13 |
| 27 | Lulu | +0.61 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | −0.21 |
| 28 | Xin Zhao | +0.48 | +1.00 | +0.00 | +1.00 | −0.08 | – | −0.20 |
| 29 | Kog'Maw | +0.47 | +0.00 | +1.00 | +1.00 | +0.29 | +0.00 | −0.53 |
| 30 | Cho'Gath | +0.45 | +0.98 | +0.07 | +0.87 | −0.00 | – | −0.62 |
| 31 | Pantheon | +0.35 | +1.00 | +1.00 | −1.00 | +0.24 | – | −0.44 |
| 32 | Gwen | +0.34 | +1.00 | +1.00 | −1.00 | +0.23 | – | −0.62 |
| 33 | Kled | +0.33 | +1.00 | +0.00 | +0.00 | +0.17 | – | +0.48 |
| 34 | Sion | +0.33 | +0.00 | +0.31 | +1.00 | −0.03 | – | +0.48 |
| 35 | Nocturne | +0.32 | +1.00 | +1.00 | −1.00 | −0.08 | – | +0.05 |
| 36 | Yone | +0.31 | +1.00 | +1.00 | −1.00 | −0.01 | – | −0.37 |
| 37 | Ashe | +0.29 | −1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.86 |
| 38 | Nilah | +0.23 | +1.00 | +1.00 | −1.00 | +0.39 | −1.00 | −0.65 |
| 39 | Yasuo | +0.22 | +1.00 | −1.00 | +1.00 | −0.09 | – | +0.23 |
| 40 | Elise | +0.20 | +1.00 | +1.00 | −1.00 | +0.14 | −1.00 | −0.39 |
| 41 | Vi | +0.19 | +1.00 | −1.00 | +1.00 | −0.16 | – | −0.17 |
| 42 | Lee Sin | −0.04 | +1.00 | −1.00 | +0.00 | −0.05 | – | −0.54 |
| 43 | Draven | −0.06 | +1.00 | +0.00 | −1.00 | +0.12 | −1.00 | −0.56 |
| 44 | Senna | −0.15 | +0.31 | +0.31 | −1.00 | −0.03 | −1.00 | +0.02 |
| 45 | Udyr | −0.17 | −1.00 | +1.00 | −1.00 | +0.00 | – | +0.98 |
| 46 | Jarvan IV | −0.19 | +1.00 | −1.00 | −1.00 | +0.10 | – | +0.20 |
| 47 | Gangplank | −0.21 | +1.00 | −1.00 | −1.00 | +0.10 | – | −0.00 |
| 48 | Sett | −0.23 | −1.00 | +1.00 | −1.00 | +0.06 | – | −0.40 |
| 49 | Anivia | −0.24 | −0.10 | −0.09 | −1.00 | −0.04 | −0.03 | +0.24 |
| 50 | Viego | −0.25 | −1.00 | +1.00 | −1.00 | +0.08 | – | −0.69 |
| 51 | Garen | −0.25 | +1.00 | −1.00 | −1.00 | +0.01 | – | −0.50 |
| 52 | Corki | −0.32 | −1.00 | +1.00 | −1.00 | +0.19 | −1.00 | −0.94 |
| 53 | Alistar | −0.33 | −1.00 | −1.00 | +1.00 | +0.11 | – | −0.28 |
| 54 | K'Sante | −0.33 | +0.00 | −0.50 | −1.00 | +0.18 | – | +0.00 |
| 55 | Quinn | −0.33 | +0.00 | +0.00 | −1.00 | +0.12 | −1.00 | −0.99 |
| 56 | Twisted Fate | −0.34 | +1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.97 |
| 57 | Lux | −0.35 | −1.00 | +0.85 | −1.00 | +0.14 | −1.00 | −0.66 |
| 58 | Mordekaiser | −0.38 | −1.00 | +0.62 | −1.00 | −0.12 | – | −0.58 |
| 59 | Heimerdinger | −0.40 | −1.00 | −1.00 | +1.00 | +0.13 | −1.00 | −0.45 |
| 60 | Janna | −0.41 | +0.66 | −1.00 | −1.00 | +0.14 | −1.00 | −0.87 |
| 61 | Jinx | −0.46 | −1.00 | −1.00 | +0.61 | +0.09 | −1.00 | +0.12 |
| 62 | Shen | −0.52 | −1.00 | +0.00 | −1.00 | +0.02 | – | −0.33 |
| 63 | Bel'Veth | −0.53 | +0.00 | −1.00 | −1.00 | −0.17 | – | −0.09 |
| 64 | Riven | −0.56 | −1.00 | −1.00 | +0.00 | +0.13 | – | −0.44 |
| 65 | Lillia | −0.57 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.38 |
| 66 | Rell | −0.57 | −1.00 | −1.00 | −1.00 | +0.11 | +1.00 | +0.26 |
| 67 | Tahm Kench | −0.59 | −1.00 | −1.00 | +0.00 | −0.05 | – | −0.44 |
| 68 | Sivir | −0.59 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | +0.27 |
| 69 | Karma | −0.60 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | +0.33 |
| 70 | Annie | −0.60 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.30 |
| 71 | Kennen | −0.62 | −1.00 | −1.00 | −1.00 | +0.15 | +0.44 | +0.35 |
| 72 | Hwei | −0.63 | −0.31 | −1.00 | −1.00 | −0.01 | −1.00 | −0.03 |
| 73 | Kalista | −0.63 | −1.00 | −1.00 | −1.00 | +0.05 | +1.00 | −0.79 |
| 74 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.43 | – | −0.16 |
| 75 | Thresh | −0.73 | −1.00 | −1.00 | −1.00 | +0.18 | −0.22 | −0.79 |
| 76 | Milio | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | −0.22 | −0.51 |
| 77 | Rakan | −0.75 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | +0.48 |
| 78 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.61 |
| 79 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.07 |
| 80 | Master Yi | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.64 |
| 81 | Kayn | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.16 |
| 82 | Malzahar | −0.76 | −1.00 | −0.84 | −1.00 | −0.01 | −1.00 | +0.03 |
| 83 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.37 |
| 84 | Leona | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.30 |
| 85 | Kha'Zix | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.32 |
| 86 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.35 |
| 87 | Ambessa | −0.77 | −1.00 | −1.00 | −1.00 | +0.23 | – | −0.51 |
| 88 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.32 |
| 89 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.46 |
| 90 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.03 |
| 91 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.10 |
| 92 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.64 |
| 93 | Zac | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 94 | Jayce | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.13 |
| 95 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.15 |
| 96 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.58 |
| 97 | Singed | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.08 |
| 98 | Kayle | −0.79 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.30 |
| 99 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.23 |
| 100 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.46 |
| 101 | Urgot | −0.79 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | −0.41 |
| 102 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.61 |
| 103 | Zeri | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.05 |
| 104 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.15 |
| 105 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.47 |
| 106 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.03 |
| 107 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.14 |
| 108 | Tristana | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.17 |
| 109 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.29 |
| 110 | Aurelion Sol | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.30 |
| 111 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.18 |
| 112 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 113 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.33 |
| 114 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.69 |
| 115 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.59 |
| 116 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | −0.70 |
| 117 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.28 |
| 118 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.43 |
| 119 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.42 |
| 120 | Ezreal | −0.81 | −0.86 | −1.00 | −1.00 | +0.05 | −1.00 | −0.94 |
| 121 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.62 |
| 122 | Fizz | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.50 |
| 123 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.25 |
| 124 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.02 |
| 125 | Irelia | −0.81 | −1.00 | −1.00 | −0.95 | −0.11 | – | −0.53 |
| 126 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.48 |
| 127 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.55 |
| 128 | Orianna | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.58 |
| 129 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.78 |
| 130 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.64 |
| 131 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.65 |
| 132 | Neeko | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.70 |
| 133 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.59 |
| 134 | Gnar | −0.82 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.98 |
| 135 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.80 |
| 136 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.69 |
| 137 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.41 |
| 138 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.58 |
| 139 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.54 |
| 140 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.21 |
| 141 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.84 |
| 142 | Zilean | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.39 |
| 143 | Varus | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.27 |
| 144 | Azir | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.28 |
| 145 | Zyra | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.62 |
| 146 | Zoe | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.64 |
| 147 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.59 |
| 148 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.32 |
| 149 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.06 |
| 150 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.78 |
| 151 | Karthus | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.59 |
| 152 | Twitch | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.59 |
| 153 | Soraka | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.54 |
| 154 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.67 |
| 155 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.53 |
| 156 | Mel | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.81 |
| 157 | Kai'Sa | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.83 |
| 158 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.92 |
| 159 | Nami | −0.83 | −1.00 | −1.00 | −0.99 | −0.03 | −1.00 | −0.62 |
| 160 | Swain | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.61 |
| 161 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.79 |
| 162 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.78 |
| 163 | Brand | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.73 |
| 164 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.82 |
| 165 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.69 |
| 166 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.90 |
| 167 | Samira | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.82 |
| 168 | Bard | −0.85 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.98 |
| 169 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.94 |
| 170 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.11 | – | −1.00 |
| 171 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.80 |
| 172 | Briar | −0.88 | −1.00 | −1.00 | −1.00 | −0.36 | – | −0.80 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Camille's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Camille's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Camille` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.60)

- **1.00** spell shield: Spell Shield's spell shield blocks Camille's The Hextech Ultimatum. Spell shield for 1.5 s, long enough to use ahead of The Hextech Ultimatum. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Camille R The Hextech Ultimatum)
- **0.73** spell shield: Spell Shield's spell shield blocks Camille's Wall Dive. Spell shield for 1.5 s, long enough to use ahead of Wall Dive. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Camille E Wall Dive)
- **0.23** range: Sivir's basic attacks reach 375 units farther than Camille's (500 vs 125 attack range). Camille closes the gap with Hookshot, The Hextech Ultimatum, Wall Dive. (Sivir basic attacks → Camille basic attacks)

#### 2. Udyr (net +1.19)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Camille's The Hextech Ultimatum (airborne, disrupt). Immune for 1.5 s, long enough to use ahead of The Hextech Ultimatum. (Udyr E Blazing Stampede → Camille R The Hextech Ultimatum)
- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Camille's Wall Dive (airborne, stun). Immune for 1.5 s, long enough to use ahead of Wall Dive. (Udyr E Blazing Stampede → Camille E Wall Dive)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Camille's Tactical Sweep (slow). Immune for 1.5 s, long enough to use ahead of Tactical Sweep. (Udyr E Blazing Stampede → Camille W Tactical Sweep)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Udyr's Blazing Stampede.

#### 3. Olaf (net +1.05)

- **1.00** cc immunity: Ragnarok makes Olaf immune to Camille's The Hextech Ultimatum (airborne, disrupt). Immune for 3 s, long enough to use ahead of The Hextech Ultimatum. (Olaf R Ragnarok → Camille R The Hextech Ultimatum)
- **0.48** cc immunity: Ragnarok makes Olaf immune to Camille's Wall Dive (airborne, stun). Immune for 3 s, long enough to use ahead of Wall Dive. (Olaf R Ragnarok → Camille E Wall Dive)
- **0.05** cc immunity: Ragnarok makes Olaf immune to Camille's Tactical Sweep (slow). Immune for 3 s, long enough to use ahead of Tactical Sweep. (Olaf R Ragnarok → Camille W Tactical Sweep)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Olaf's Reckless Swing.

#### 4. Vladimir (net +0.99)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Camille's The Hextech Ultimatum. Untargetable for 2 s, long enough to use ahead of The Hextech Ultimatum. (Vladimir W Sanguine Pool → Camille R The Hextech Ultimatum)
- **0.78** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Camille's Wall Dive. Untargetable for 2 s, long enough to use ahead of Wall Dive. (Vladimir W Sanguine Pool → Camille E Wall Dive)
- **0.13** untargetable: Sanguine Pool can deny the initial targeting of Camille's Precision Protocol, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. The enhanced attack will still complete and hit the target even if they become untargetable during the attack's windup. (Vladimir W Sanguine Pool → Camille Q Precision Protocol)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Vladimir's Hemoplague.

#### 5. Fiora (net +0.99)

- **0.88** parry: Riposte parries Camille's Wall Dive and stuns back. Parry for 0.75 s; Wall Dive takes 0.38 s to land, enough to react. Negating Wall Dive's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Camille E Wall Dive)
- **0.70** parry: Riposte parries Camille's The Hextech Ultimatum and stuns back. Parry for 0.75 s; The Hextech Ultimatum lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating The Hextech Ultimatum's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Camille R The Hextech Ultimatum)
- **0.16** parry: Riposte parries Camille's Precision Protocol. Parry for 0.75 s; Precision Protocol lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Camille Q Precision Protocol)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Fiora's Riposte.

#### 6. Xayah (net +0.95)

- **0.94** untargetable: Featherstorm makes Xayah untargetable, dodging Camille's The Hextech Ultimatum. Untargetable for 1.5 s, long enough to use ahead of The Hextech Ultimatum. (Xayah R Featherstorm → Camille R The Hextech Ultimatum)
- **0.46** untargetable: Featherstorm makes Xayah untargetable, dodging Camille's Wall Dive. Untargetable for 1.5 s, long enough to use ahead of Wall Dive. (Xayah R Featherstorm → Camille E Wall Dive)
- **0.19** range: Xayah's basic attacks reach 400 units farther than Camille's (525 vs 125 attack range). Camille closes the gap with Hookshot, The Hextech Ultimatum, Wall Dive. (Xayah basic attacks → Camille basic attacks)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Xayah's Featherstorm.

#### 7. Morgana (net +0.79)

- **1.00** cc immunity: Black Shield makes Morgana immune to Camille's The Hextech Ultimatum (airborne, disrupt). Immune for 5 s, long enough to use ahead of The Hextech Ultimatum. (Morgana E Black Shield → Camille R The Hextech Ultimatum)
- **0.78** cc immunity: Black Shield makes Morgana immune to Camille's Wall Dive (airborne, stun). Immune for 5 s, long enough to use ahead of Wall Dive. (Morgana E Black Shield → Camille E Wall Dive)
- **0.10** range: Morgana's basic attacks reach 325 units farther than Camille's (450 vs 125 attack range). Camille closes the gap with Hookshot, The Hextech Ultimatum, Wall Dive. (Morgana basic attacks → Camille basic attacks)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Morgana's Soul Shackles.

#### 8. Rengar (net +0.73)

- **0.80** cleanse: Battle Roar cleanses Camille's The Hextech Ultimatum (airborne) after it lands. 10 s cooldown; usable while crowd controlled. Doesn't remove disrupt. (Rengar W Battle Roar → Camille R The Hextech Ultimatum)
- **0.80** cleanse: Battle Roar cleanses Camille's Wall Dive (airborne, stun) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Camille E Wall Dive)
- **0.09** cleanse: Battle Roar cleanses Camille's Tactical Sweep (slow) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Camille W Tactical Sweep)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Rengar's Bola Strike.

#### 9. Kayle (net +0.73)

- **0.50** invulnerable: Divine Judgment makes Kayle invulnerable to Camille's The Hextech Ultimatum (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of The Hextech Ultimatum. (Kayle R Divine Judgment → Camille R The Hextech Ultimatum)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Camille's Wall Dive (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Wall Dive. (Kayle R Divine Judgment → Camille E Wall Dive)
- **0.20** invulnerable: Divine Judgment makes Kayle invulnerable to Camille's Precision Protocol. Invulnerable for 2.5 s, long enough to use ahead of Precision Protocol. (Kayle R Divine Judgment → Camille Q Precision Protocol)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Kayle's Starfire Spellblade.

#### 10. Sion (net +0.63)

- **1.00** cc immunity: Unstoppable Onslaught makes Sion immune to Camille's The Hextech Ultimatum (airborne, disrupt). Immune for 8 s, long enough to use ahead of The Hextech Ultimatum. (Sion R Unstoppable Onslaught → Camille R The Hextech Ultimatum)
- **0.50** cc immunity: Unstoppable Onslaught makes Sion immune to Camille's Wall Dive (airborne, stun). Immune for 8 s, long enough to use ahead of Wall Dive. (Sion R Unstoppable Onslaught → Camille E Wall Dive)
- **0.06** cc immunity: Unstoppable Onslaught makes Sion immune to Camille's Tactical Sweep (slow). Immune for 8 s, long enough to use ahead of Tactical Sweep. (Sion R Unstoppable Onslaught → Camille W Tactical Sweep)
- Watch out: The Hextech Ultimatum makes Camille untargetable, dodging Sion's Unstoppable Onslaught.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.60 | 1.60 | 0.00 |  |
| 2 | Udyr | +1.19 | 1.53 | 0.34 |  |
| 3 | Olaf | +1.05 | 1.25 | 0.20 |  |
| 4 | Vladimir | +0.99 | 1.51 | 0.52 |  |
| 5 | Fiora | +0.99 | 1.28 | 0.29 |  |
| 6 | Xayah | +0.95 | 1.38 | 0.43 |  |
| 7 | Morgana | +0.79 | 1.51 | 0.72 |  |
| 8 | Rengar | +0.73 | 1.22 | 0.49 |  |
| 9 | Kayle | +0.73 | 0.85 | 0.12 |  |
| 10 | Sion | +0.63 | 1.26 | 0.63 |  |
| 11 | Bard | +0.62 | 1.44 | 0.82 |  |
| 12 | Nocturne | +0.60 | 1.60 | 1.00 |  |
| 13 | Lissandra | +0.58 | 1.44 | 0.86 |  |
| 14 | Master Yi | +0.58 | 1.12 | 0.54 |  |
| 15 | Aurora | +0.55 | 0.97 | 0.42 |  |
| 16 | Gwen | +0.54 | 1.05 | 0.51 |  |
| 17 | Gangplank | +0.50 | 1.15 | 0.65 |  |
| 18 | Singed | +0.49 | 0.94 | 0.45 | grounding (Mega Adhesive) |
| 19 | Fizz | +0.43 | 1.33 | 0.90 |  |
| 20 | Teemo | +0.41 | 0.82 | 0.41 | blind (Blinding Dart) |
| 21 | Alistar | +0.40 | 1.00 | 0.60 |  |
| 22 | Yuumi | +0.36 | 1.50 | 1.14 |  |
| 23 | Shaco | +0.34 | 0.86 | 0.52 |  |
| 24 | Jinx | +0.34 | 0.84 | 0.50 | dash stop (Flame Chompers!), dash stop (Flame Chompers!) |
| 25 | Kalista | +0.33 | 1.03 | 0.70 |  |
| 26 | Milio | +0.33 | 0.70 | 0.37 |  |
| 27 | Zed | +0.27 | 0.81 | 0.54 |  |
| 28 | Rek'Sai | +0.26 | 1.28 | 1.02 |  |
| 29 | Twitch | +0.21 | 0.21 | 0.00 |  |
| 30 | Maokai | +0.20 | 1.32 | 1.12 |  |
| 31 | Kai'Sa | +0.19 | 0.19 | 0.00 |  |
| 32 | Yunara | +0.18 | 0.18 | 0.00 |  |
| 33 | Vex | +0.12 | 0.84 | 0.72 |  |
| 34 | Nasus | +0.11 | 0.39 | 0.28 |  |
| 35 | Malzahar | +0.10 | 1.21 | 1.11 |  |
| 36 | Veigar | +0.09 | 0.72 | 0.63 | dash stop (Event Horizon) |
| 37 | Viktor | +0.04 | 0.78 | 0.74 | dash stop (Gravity Field) |
| 38 | Kindred | +0.03 | 0.23 | 0.20 |  |
| 39 | Hwei | +0.02 | 0.81 | 0.79 | dash stop (Grim Visage), dash stop (Grim Visage) |
| 40 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 41 | Lulu | -0.07 | 0.54 | 0.61 |  |
| 42 | Zilean | -0.07 | 0.16 | 0.23 |  |
| 43 | Nidalee | -0.07 | 0.15 | 0.22 |  |
| 44 | Ahri | -0.12 | 0.76 | 0.88 | dash stop (Charm), dash stop (Charm) |
| 45 | Kog'Maw | -0.12 | 0.14 | 0.26 |  |
| 46 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 47 | Nilah | -0.13 | 0.53 | 0.66 |  |
| 48 | Corki | -0.13 | 0.16 | 0.29 |  |
| 49 | Cassiopeia | -0.16 | 0.76 | 0.92 | grounding (Miasma) |
| 50 | LeBlanc | -0.20 | 0.11 | 0.31 |  |
| 51 | Taric | -0.20 | 0.00 | 0.20 |  |
| 52 | Jax | -0.22 | 0.57 | 0.79 | attack dodge (Counter Strike) |
| 53 | Soraka | -0.22 | 0.13 | 0.35 |  |
| 54 | Zaahen | -0.23 | 0.85 | 1.08 |  |
| 55 | Garen | -0.23 | 0.37 | 0.60 |  |
| 56 | Zoe | -0.23 | 0.16 | 0.39 |  |
| 57 | Samira | -0.23 | 0.15 | 0.38 |  |
| 58 | Kayn | -0.24 | 0.86 | 1.10 |  |
| 59 | Zeri | -0.26 | 0.22 | 0.48 |  |
| 60 | Evelynn | -0.27 | 0.86 | 1.13 |  |
| 61 | Vayne | -0.29 | 0.21 | 0.50 |  |
| 62 | Jayce | -0.30 | 0.15 | 0.45 |  |
| 63 | Yorick | -0.31 | 0.00 | 0.31 |  |
| 64 | Karma | -0.33 | 0.11 | 0.44 |  |
| 65 | Kha'Zix | -0.34 | 0.00 | 0.34 |  |
| 66 | Quinn | -0.35 | 0.19 | 0.54 |  |
| 67 | Elise | -0.35 | 0.16 | 0.51 |  |
| 68 | Heimerdinger | -0.35 | 0.15 | 0.50 |  |
| 69 | Sylas | -0.36 | 0.00 | 0.36 |  |
| 70 | Shyvana | -0.38 | 0.15 | 0.53 |  |
| 71 | Kled | -0.39 | 0.82 | 1.21 |  |
| 72 | Warwick | -0.40 | 1.08 | 1.48 |  |
| 73 | Lux | -0.40 | 0.14 | 0.54 |  |
| 74 | Xin Zhao | -0.43 | 0.63 | 1.06 |  |
| 75 | Graves | -0.44 | 0.12 | 0.56 |  |
| 76 | Illaoi | -0.45 | 0.15 | 0.60 |  |
| 77 | Ashe | -0.46 | 0.18 | 0.64 |  |
| 78 | Aatrox | -0.46 | 0.00 | 0.46 |  |
| 79 | Varus | -0.47 | 0.31 | 0.78 |  |
| 80 | Mel | -0.47 | 0.13 | 0.60 |  |
| 81 | Poppy | -0.48 | 0.78 | 1.26 | dash stop (Steadfast Presence), dash stop (Steadfast Presence) |
| 82 | Katarina | -0.48 | 0.18 | 0.66 |  |
| 83 | Anivia | -0.48 | 0.12 | 0.60 |  |
| 84 | Talon | -0.48 | 0.00 | 0.48 |  |
| 85 | Ezreal | -0.49 | 0.16 | 0.65 |  |
| 86 | Gnar | -0.50 | 0.16 | 0.66 |  |
| 87 | Smolder | -0.51 | 0.16 | 0.67 |  |
| 88 | Rumble | -0.51 | 0.00 | 0.51 |  |
| 89 | Ivern | -0.53 | 0.10 | 0.63 |  |
| 90 | Draven | -0.54 | 0.18 | 0.72 |  |
| 91 | Kennen | -0.54 | 0.14 | 0.68 |  |
| 92 | Kassadin | -0.54 | 0.00 | 0.54 |  |
| 93 | Blitzcrank | -0.55 | 0.00 | 0.55 |  |
| 94 | Riven | -0.55 | 0.00 | 0.55 |  |
| 95 | Pantheon | -0.58 | 0.75 | 1.33 |  |
| 96 | Twisted Fate | -0.58 | 0.21 | 0.79 |  |
| 97 | Bel'Veth | -0.59 | 0.00 | 0.59 |  |
| 98 | Ziggs | -0.60 | 0.13 | 0.73 |  |
| 99 | Sett | -0.61 | 0.15 | 0.76 |  |
| 100 | Brand | -0.61 | 0.11 | 0.72 |  |
| 101 | Syndra | -0.61 | 0.11 | 0.72 |  |
| 102 | Renekton | -0.61 | 0.00 | 0.61 |  |
| 103 | Shen | -0.63 | 0.55 | 1.18 |  |
| 104 | Senna | -0.63 | 0.16 | 0.79 |  |
| 105 | Annie | -0.64 | 0.11 | 0.75 |  |
| 106 | Wukong | -0.64 | 0.00 | 0.64 |  |
| 107 | Sona | -0.65 | 0.21 | 0.86 |  |
| 108 | Miss Fortune | -0.65 | 0.16 | 0.81 |  |
| 109 | Mordekaiser | -0.66 | 0.09 | 0.75 |  |
| 110 | Yasuo | -0.66 | 0.00 | 0.66 |  |
| 111 | Aurelion Sol | -0.68 | 0.11 | 0.79 |  |
| 112 | Cho'Gath | -0.68 | 0.00 | 0.68 |  |
| 113 | Lee Sin | -0.68 | 0.00 | 0.68 |  |
| 114 | Swain | -0.69 | 0.10 | 0.79 |  |
| 115 | Tristana | -0.70 | 0.18 | 0.88 |  |
| 116 | Thresh | -0.70 | 0.10 | 0.80 |  |
| 117 | Locke | -0.70 | 0.00 | 0.70 |  |
| 118 | Akshan | -0.71 | 0.17 | 0.88 |  |
| 119 | Vel'Koz | -0.71 | 0.13 | 0.84 |  |
| 120 | Irelia | -0.71 | 0.03 | 0.74 |  |
| 121 | Yone | -0.72 | 0.49 | 1.21 |  |
| 122 | Amumu | -0.72 | 0.33 | 1.05 |  |
| 123 | Akali | -0.72 | 0.00 | 0.72 |  |
| 124 | Darius | -0.72 | 0.00 | 0.72 |  |
| 125 | Trundle | -0.73 | 0.00 | 0.73 |  |
| 126 | Orianna | -0.75 | 0.13 | 0.88 |  |
| 127 | Aphelios | -0.76 | 0.24 | 1.00 |  |
| 128 | Xerath | -0.76 | 0.13 | 0.89 |  |
| 129 | Malphite | -0.77 | 0.40 | 1.17 |  |
| 130 | Lillia | -0.79 | 0.05 | 0.84 |  |
| 131 | Renata Glasc | -0.80 | 0.19 | 0.99 |  |
| 132 | Azir | -0.80 | 0.13 | 0.93 |  |
| 133 | Ryze | -0.80 | 0.12 | 0.92 |  |
| 134 | Skarner | -0.81 | 0.06 | 0.87 |  |
| 135 | Ekko | -0.82 | 0.00 | 0.82 |  |
| 136 | Seraphine | -0.83 | 0.14 | 0.97 |  |
| 137 | Diana | -0.83 | 0.00 | 0.83 |  |
| 138 | Lucian | -0.84 | 0.18 | 1.02 |  |
| 139 | Urgot | -0.84 | 0.08 | 0.92 |  |
| 140 | Braum | -0.84 | 0.00 | 0.84 |  |
| 141 | Karthus | -0.87 | 0.10 | 0.97 |  |
| 142 | Neeko | -0.88 | 0.11 | 0.99 |  |
| 143 | Caitlyn | -0.89 | 0.18 | 1.07 |  |
| 144 | Zyra | -0.89 | 0.12 | 1.01 |  |
| 145 | Leona | -0.91 | 0.00 | 0.91 |  |
| 146 | Zac | -0.92 | 0.70 | 1.62 | dash stop (Stretching Strikes), dash stop (Stretching Strikes) |
| 147 | Nami | -0.93 | 0.11 | 1.04 |  |
| 148 | Volibear | -0.94 | 0.15 | 1.09 |  |
| 149 | K'Sante | -0.97 | 0.30 | 1.27 |  |
| 150 | Jhin | -0.97 | 0.13 | 1.10 |  |
| 151 | Nautilus | -0.97 | 0.00 | 0.97 |  |
| 152 | Hecarim | -0.99 | 0.15 | 1.14 |  |
| 153 | Ambessa | -1.00 | 0.00 | 1.00 |  |
| 154 | Nunu & Willump | -1.01 | 0.13 | 1.14 |  |
| 155 | Rammus | -1.03 | 0.38 | 1.41 |  |
| 156 | Janna | -1.03 | 0.18 | 1.21 |  |
| 157 | Fiddlesticks | -1.03 | 0.10 | 1.13 |  |
| 158 | Rakan | -1.03 | 0.06 | 1.09 |  |
| 159 | Qiyana | -1.07 | 0.00 | 1.07 |  |
| 160 | Jarvan IV | -1.10 | 0.15 | 1.25 |  |
| 161 | Rell | -1.12 | 0.00 | 1.12 |  |
| 162 | Ornn | -1.14 | 0.15 | 1.29 |  |
| 163 | Gragas | -1.15 | 0.00 | 1.15 |  |
| 164 | Sejuani | -1.15 | 0.00 | 1.15 |  |
| 165 | Briar | -1.17 | 0.00 | 1.17 |  |
| 166 | Pyke | -1.17 | 0.00 | 1.17 |  |
| 167 | Viego | -1.22 | 0.20 | 1.42 |  |
| 168 | Vi | -1.45 | 0.15 | 1.60 |  |
| 169 | Naafiri | -1.50 | 0.00 | 1.50 |  |
| 170 | Tahm Kench | -1.55 | 0.00 | 1.55 |  |
| 171 | Galio | -1.60 | 0.00 | 1.60 |  |
| 172 | Taliyah | -1.68 | 0.13 | 1.81 |  |
