# Counters to Ezreal (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ezreal: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ezreal wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ezreal --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Master Yi | +0.85 | +1.00 | +0.96 | +1.00 | +0.09 | +1.00 | +1.00 |
| 2 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.84 |
| 3 | Tristana | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.13 |
| 4 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.95 |
| 5 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.34 |
| 6 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.59 |
| 7 | Nasus | +0.81 | +0.99 | +0.98 | +1.00 | −0.06 | +1.00 | +0.56 |
| 8 | Camille | +0.81 | +1.00 | +0.89 | +1.00 | −0.06 | +1.00 | +0.93 |
| 9 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 10 | Yasuo | +0.81 | +0.99 | +0.97 | +0.99 | +0.00 | +0.97 | +0.45 |
| 11 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.05 |
| 12 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.38 |
| 13 | Neeko | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.00 |
| 14 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.48 |
| 15 | Caitlyn | +0.80 | +1.00 | +1.00 | +0.99 | +0.03 | +1.00 | −0.09 |
| 16 | Tahm Kench | +0.80 | +0.97 | +0.97 | +1.00 | −0.01 | +0.99 | +0.26 |
| 17 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.27 |
| 18 | Yorick | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.12 |
| 19 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.11 |
| 20 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.19 |
| 21 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.02 |
| 22 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.04 |
| 23 | Miss Fortune | +0.79 | +1.00 | +1.00 | +0.96 | +0.06 | – | +0.12 |
| 24 | Xayah | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.01 |
| 25 | Twitch | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.05 |
| 26 | Jinx | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.01 |
| 27 | Jayce | +0.78 | +1.00 | +0.99 | +0.96 | +0.07 | +0.61 | +0.46 |
| 28 | Annie | +0.78 | +0.99 | +1.00 | +1.00 | +0.02 | – | +0.11 |
| 29 | Samira | +0.78 | +1.00 | +0.99 | +1.00 | +0.03 | – | +0.04 |
| 30 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.00 |
| 31 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.00 |
| 32 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.04 |
| 33 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.00 |
| 34 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.08 |
| 35 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.00 |
| 36 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.03 |
| 37 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.03 |
| 38 | Aphelios | +0.78 | +0.98 | +0.98 | +1.00 | +0.03 | – | +0.02 |
| 39 | Draven | +0.77 | +1.00 | +0.99 | +0.96 | +0.02 | – | +0.07 |
| 40 | Aurora | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.11 |
| 41 | Zilean | +0.77 | +1.00 | +0.99 | +1.00 | +0.00 | – | −0.00 |
| 42 | Sivir | +0.77 | +0.95 | +1.00 | +0.96 | +0.01 | – | +0.27 |
| 43 | Olaf | +0.77 | +1.00 | +0.95 | +1.00 | −0.17 | +1.00 | +0.14 |
| 44 | Twisted Fate | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.21 |
| 45 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.33 |
| 46 | Zaahen | +0.76 | +0.98 | +0.85 | +1.00 | −0.03 | +1.00 | +0.08 |
| 47 | Darius | +0.76 | +1.00 | +0.98 | +1.00 | +0.03 | +0.56 | +0.04 |
| 48 | Ziggs | +0.76 | +1.00 | +1.00 | +0.80 | +0.13 | – | +0.08 |
| 49 | Jax | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | +0.53 | +0.23 |
| 50 | Hwei | +0.75 | +0.94 | +0.94 | +1.00 | +0.04 | – | +0.01 |
| 51 | Milio | +0.75 | +0.98 | +0.98 | +0.90 | +0.00 | – | −0.02 |
| 52 | Ivern | +0.73 | +0.99 | +0.86 | +1.00 | −0.04 | – | +0.06 |
| 53 | Trundle | +0.73 | +1.00 | +1.00 | +1.00 | −0.19 | +0.32 | +0.58 |
| 54 | Kennen | +0.73 | +1.00 | +0.92 | +0.82 | +0.10 | – | +0.02 |
| 55 | Volibear | +0.73 | +1.00 | +0.89 | +1.00 | +0.06 | +0.20 | +0.66 |
| 56 | Kalista | +0.70 | +0.83 | +0.88 | +1.00 | +0.00 | – | +0.01 |
| 57 | Lucian | +0.69 | +0.97 | +1.00 | +0.52 | +0.01 | – | +0.45 |
| 58 | Kled | +0.68 | +0.94 | +0.94 | +0.51 | −0.03 | +0.85 | +0.55 |
| 59 | Gwen | +0.66 | +0.93 | +0.93 | +0.81 | −0.16 | +0.20 | +0.70 |
| 60 | Zac | +0.65 | +1.00 | +1.00 | +1.00 | −0.13 | −0.31 | +0.06 |
| 61 | Rengar | +0.65 | +0.78 | +0.99 | +0.36 | −0.04 | +0.95 | +0.81 |
| 62 | Renekton | +0.64 | +1.00 | +0.79 | +1.00 | −0.06 | −0.25 | +0.54 |
| 63 | Xin Zhao | +0.62 | +1.00 | +1.00 | +1.00 | −0.08 | −0.64 | −0.01 |
| 64 | Nilah | +0.62 | +0.25 | +1.00 | +1.00 | +0.06 | +1.00 | +0.03 |
| 65 | Gangplank | +0.61 | +0.98 | +0.98 | +0.14 | +0.07 | +0.73 | +0.12 |
| 66 | Cho'Gath | +0.60 | +0.99 | +0.84 | +0.87 | −0.09 | −0.21 | −0.05 |
| 67 | Anivia | +0.58 | +0.65 | +0.75 | +0.94 | −0.08 | – | −0.04 |
| 68 | Gnar | +0.58 | +0.63 | +0.98 | +0.79 | +0.01 | +0.19 | +0.00 |
| 69 | Udyr | +0.58 | +0.68 | +0.95 | +1.00 | −0.00 | −0.69 | +0.75 |
| 70 | Alistar | +0.56 | +0.71 | +0.69 | +0.85 | +0.01 | +0.32 | +0.13 |
| 71 | Zoe | +0.56 | +0.67 | +1.00 | +0.38 | −0.01 | +0.67 | −0.01 |
| 72 | Sona | +0.55 | +0.95 | +0.98 | +0.03 | +0.02 | – | +0.03 |
| 73 | Karma | +0.51 | +0.88 | +0.96 | +0.01 | −0.01 | – | −0.00 |
| 74 | Pantheon | +0.51 | +0.07 | +0.88 | +1.00 | −0.00 | +0.70 | +0.01 |
| 75 | Mordekaiser | +0.47 | −0.21 | +0.85 | +0.96 | −0.03 | +0.99 | +0.55 |
| 76 | Varus | +0.45 | +1.00 | +1.00 | −0.46 | +0.00 | – | −0.06 |
| 77 | Sion | +0.45 | +0.48 | +0.40 | +1.00 | −0.06 | +0.42 | −0.10 |
| 78 | Ryze | +0.45 | +0.71 | +0.91 | +0.07 | +0.05 | +0.23 | −0.07 |
| 79 | Kayn | +0.43 | +0.92 | +0.78 | +0.06 | −0.09 | +0.16 | −0.10 |
| 80 | Brand | +0.42 | +0.93 | +0.34 | +0.56 | +0.02 | −0.08 | −0.03 |
| 81 | Garen | +0.42 | +1.00 | −0.07 | +1.00 | −0.05 | −0.07 | +0.05 |
| 82 | Swain | +0.40 | +0.67 | +0.46 | +0.38 | +0.03 | – | −0.07 |
| 83 | Aatrox | +0.36 | +0.39 | +0.68 | +0.48 | −0.08 | +0.11 | +0.01 |
| 84 | Mel | +0.34 | +0.48 | +0.29 | +0.49 | +0.09 | – | +0.00 |
| 85 | Fizz | +0.33 | +1.00 | −0.73 | +1.00 | −0.07 | +0.27 | +0.99 |
| 86 | Taric | +0.32 | +0.17 | +0.84 | +0.79 | +0.00 | −0.92 | +0.03 |
| 87 | Graves | +0.30 | +1.00 | +1.00 | −0.92 | +0.31 | −0.66 | +0.05 |
| 88 | Vel'Koz | +0.27 | −0.10 | −0.10 | +0.97 | +0.18 | +0.92 | +0.10 |
| 89 | Rumble | +0.24 | +0.98 | +0.98 | −0.78 | −0.09 | −0.99 | +0.44 |
| 90 | Riven | +0.24 | +1.00 | −0.75 | +1.00 | −0.02 | −0.54 | +0.73 |
| 91 | Sett | +0.23 | +0.82 | −0.79 | +1.00 | +0.01 | +0.11 | +0.21 |
| 92 | Viego | +0.20 | −0.01 | −0.33 | +1.00 | −0.01 | +0.69 | +0.30 |
| 93 | Wukong | +0.18 | +1.00 | −0.73 | +1.00 | −0.14 | −0.97 | +0.58 |
| 94 | Sylas | +0.18 | +0.62 | +0.95 | −1.00 | −0.03 | −0.29 | +0.37 |
| 95 | Zed | +0.14 | +1.00 | −0.99 | +1.00 | −0.07 | −0.82 | +0.69 |
| 96 | Braum | +0.13 | −0.81 | +0.87 | +1.00 | −0.01 | −0.84 | −0.01 |
| 97 | Lux | +0.13 | +0.54 | +0.54 | −0.77 | +0.00 | – | −0.01 |
| 98 | Bel'Veth | +0.10 | −0.15 | +0.55 | +0.07 | +0.02 | −0.14 | −0.04 |
| 99 | Nocturne | +0.10 | +0.02 | −0.66 | +0.87 | −0.04 | +0.50 | +0.86 |
| 100 | Janna | −0.01 | −0.21 | −0.15 | +0.41 | +0.01 | – | +0.01 |
| 101 | Heimerdinger | −0.05 | −0.39 | −0.35 | +1.00 | +0.06 | −0.76 | +0.00 |
| 102 | Syndra | −0.07 | −0.73 | +0.24 | +0.21 | +0.05 | – | +0.30 |
| 103 | Briar | −0.08 | −0.58 | −0.58 | +1.00 | −0.20 | +0.29 | +0.24 |
| 104 | Illaoi | −0.08 | −0.14 | −0.68 | +0.84 | −0.04 | −0.42 | +0.04 |
| 105 | Kindred | −0.09 | −0.31 | +0.15 | −0.19 | −0.06 | – | +0.15 |
| 106 | Maokai | −0.09 | −0.37 | +0.46 | −0.86 | −0.01 | +0.52 | +0.19 |
| 107 | Fiddlesticks | −0.15 | −0.64 | +0.94 | −1.00 | −0.05 | – | −0.04 |
| 108 | Renata Glasc | −0.15 | −0.03 | −0.03 | −0.63 | +0.05 | – | +0.00 |
| 109 | Irelia | −0.16 | −0.93 | +0.95 | −0.57 | +0.03 | −0.70 | +0.23 |
| 110 | Xerath | −0.19 | −0.46 | +0.47 | −1.00 | +0.03 | +0.05 | −0.02 |
| 111 | Akshan | −0.19 | −0.13 | −0.13 | −0.56 | +0.01 | – | +0.13 |
| 112 | Vi | −0.22 | −0.85 | +0.87 | −0.58 | +0.01 | −1.00 | −0.21 |
| 113 | Aurelion Sol | −0.26 | −0.93 | +0.62 | −0.98 | +0.10 | −0.01 | −0.01 |
| 114 | Yone | −0.27 | −0.92 | +0.24 | −0.61 | −0.11 | +0.11 | +0.47 |
| 115 | Seraphine | −0.36 | +0.07 | −0.63 | −0.89 | −0.01 | – | −0.08 |
| 116 | Akali | −0.37 | −0.99 | −0.78 | +0.54 | −0.01 | −0.35 | −0.01 |
| 117 | Vex | −0.37 | −0.67 | −0.67 | −0.00 | −0.00 | – | −0.02 |
| 118 | Shaco | −0.39 | −0.67 | −0.67 | +0.00 | −0.08 | −0.39 | +0.01 |
| 119 | Ahri | −0.41 | −0.95 | +0.07 | −0.83 | +0.02 | – | +0.25 |
| 120 | Rammus | −0.41 | −0.05 | −0.59 | −0.94 | +0.00 | −0.98 | +0.71 |
| 121 | Urgot | −0.42 | −1.00 | −1.00 | +1.00 | −0.13 | −1.00 | +0.10 |
| 122 | Senna | −0.45 | −0.46 | −0.46 | −0.97 | +0.07 | – | +0.10 |
| 123 | Kassadin | −0.50 | −0.44 | −0.60 | −0.86 | −0.10 | −0.73 | +0.50 |
| 124 | Diana | −0.50 | −0.73 | −0.43 | −0.73 | +0.16 | −0.90 | +0.13 |
| 125 | Lee Sin | −0.57 | −1.00 | −0.99 | −0.67 | −0.09 | +0.45 | +0.59 |
| 126 | Rell | −0.57 | −0.16 | −0.99 | −1.00 | +0.02 | −0.96 | +0.18 |
| 127 | Karthus | −0.61 | −0.66 | −0.55 | −1.00 | −0.02 | −1.00 | −0.02 |
| 128 | Lillia | −0.61 | −0.82 | −0.82 | −0.85 | +0.03 | −0.51 | +0.28 |
| 129 | Ambessa | −0.61 | −0.99 | −0.52 | −0.98 | +0.04 | −0.79 | +0.72 |
| 130 | Warwick | −0.62 | −0.90 | −0.85 | −0.57 | −0.03 | −1.00 | +0.60 |
| 131 | Bard | −0.63 | −1.00 | −0.46 | −0.94 | −0.07 | – | −0.10 |
| 132 | Gragas | −0.63 | −0.70 | −0.70 | −1.00 | −0.02 | −1.00 | +0.44 |
| 133 | Skarner | −0.66 | −0.97 | −0.97 | −0.57 | +0.12 | −0.86 | +0.15 |
| 134 | Nami | −0.67 | −0.82 | −0.82 | −0.97 | +0.02 | – | +0.00 |
| 135 | Rakan | −0.67 | −1.00 | −1.00 | −0.42 | +0.02 | −0.97 | +0.07 |
| 136 | Vladimir | −0.68 | −1.00 | −1.00 | −1.00 | −0.16 | +0.36 | +0.07 |
| 137 | Malphite | −0.71 | −1.00 | −1.00 | −0.63 | −0.06 | −0.98 | +0.53 |
| 138 | Jarvan IV | −0.71 | −1.00 | −0.99 | −1.00 | +0.26 | −1.00 | +0.89 |
| 139 | Sejuani | −0.72 | −1.00 | −0.76 | −0.97 | −0.01 | −0.96 | +0.30 |
| 140 | Leona | −0.73 | −1.00 | −1.00 | −0.68 | −0.02 | −0.99 | +0.19 |
| 141 | Veigar | −0.73 | −0.96 | −0.99 | −0.74 | +0.01 | −0.97 | −0.03 |
| 142 | Morgana | −0.75 | −1.00 | −1.00 | −0.73 | −0.02 | −1.00 | −0.03 |
| 143 | Shen | −0.75 | −0.99 | −1.00 | −0.83 | +0.02 | −1.00 | +0.21 |
| 144 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.30 | −1.00 | −0.01 |
| 145 | Ornn | −0.76 | −0.82 | −1.00 | −1.00 | −0.07 | −1.00 | +0.05 |
| 146 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.52 |
| 147 | Nidalee | −0.76 | −0.99 | −0.99 | −0.95 | −0.00 | – | −0.04 |
| 148 | Taliyah | −0.77 | −1.00 | −0.99 | −1.00 | +0.07 | – | −0.05 |
| 149 | Elise | −0.77 | −1.00 | −1.00 | −0.99 | +0.02 | – | +0.00 |
| 150 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.48 |
| 151 | Viktor | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.05 |
| 152 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.06 |
| 153 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.72 |
| 154 | Amumu | −0.78 | −1.00 | −0.97 | −0.99 | −0.07 | −1.00 | +0.45 |
| 155 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.00 |
| 156 | Lissandra | −0.78 | −0.98 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 157 | Galio | −0.78 | −0.99 | −0.95 | −1.00 | −0.02 | −0.97 | +0.07 |
| 158 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.28 |
| 159 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −0.95 | +0.03 |
| 160 | Talon | −0.79 | −1.00 | −0.99 | −1.00 | −0.02 | −1.00 | +0.25 |
| 161 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.20 |
| 162 | Blitzcrank | −0.79 | −1.00 | −1.00 | −0.99 | −0.00 | −1.00 | +0.16 |
| 163 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.31 |
| 164 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.12 |
| 165 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.15 |
| 166 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.03 |
| 167 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.21 |
| 168 | Singed | −0.80 | −0.99 | −1.00 | −0.97 | −0.06 | −1.00 | +0.04 |
| 169 | Rek'Sai | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.03 |
| 170 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.04 |
| 171 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.07 |
| 172 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.00 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ezreal's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ezreal's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ezreal` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.90)

- **0.55** projectile block: Blade Whirl blocks Ezreal's Trueshot Barrage, a projectile. Blade Whirl for 0.75 s; Trueshot Barrage takes 1 s to land, enough to react. (Samira W Blade Whirl → Ezreal R Trueshot Barrage)
- **0.47** projectile block: Blade Whirl blocks Ezreal's Arcane Shift, a projectile. Blade Whirl for 0.75 s; Arcane Shift takes 0.49 s to land, enough to react. (Samira W Blade Whirl → Ezreal E Arcane Shift)
- **0.28** projectile block: Blade Whirl blocks Ezreal's Essence Flux, a projectile. Blade Whirl for 0.75 s; Essence Flux takes 0.96 s to land, enough to react. (Samira W Blade Whirl → Ezreal W Essence Flux)

#### 2. Mel (net +0.89)

- **0.55** projectile block: Rebuttal blocks Ezreal's Trueshot Barrage, a projectile. Rebuttal for ?; Trueshot Barrage takes 1 s to land, enough to react. (Mel W Rebuttal → Ezreal R Trueshot Barrage)
- **0.45** projectile block: Rebuttal blocks Ezreal's Arcane Shift, a projectile. Rebuttal for ?; Arcane Shift takes 0.49 s to land, enough to react. (Mel W Rebuttal → Ezreal E Arcane Shift)
- **0.27** projectile block: Rebuttal blocks Ezreal's Essence Flux, a projectile. Rebuttal for ?; Essence Flux takes 0.96 s to land, enough to react. (Mel W Rebuttal → Ezreal W Essence Flux)

#### 3. Yasuo (net +0.76)

- **0.55** projectile block: Wind Wall blocks Ezreal's Trueshot Barrage, a projectile. Wind Wall for 4 s, long enough to use ahead of Trueshot Barrage. (Yasuo W Wind Wall → Ezreal R Trueshot Barrage)
- **0.54** projectile block: Wind Wall blocks Ezreal's Arcane Shift, a projectile. Wind Wall for 4 s, long enough to use ahead of Arcane Shift. (Yasuo W Wind Wall → Ezreal E Arcane Shift)
- **0.35** projectile block: Wind Wall blocks Ezreal's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Ezreal basic attacks)
- Watch out: Ezreal's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 4. Braum (net +0.74)

- **0.60** projectile block: Unbreakable blocks Ezreal's Arcane Shift, a projectile. Unbreakable for 4 s, long enough to use ahead of Arcane Shift. (Braum E Unbreakable → Ezreal E Arcane Shift)
- **0.55** projectile block: Unbreakable blocks Ezreal's Trueshot Barrage, a projectile. Unbreakable for 4 s, long enough to use ahead of Trueshot Barrage. (Braum E Unbreakable → Ezreal R Trueshot Barrage)
- **0.45** projectile block: Unbreakable blocks Ezreal's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Ezreal basic attacks)
- Watch out: Ezreal's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 5. Kayle (net +0.73)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Ezreal's Trueshot Barrage. Invulnerable for 2.5 s, long enough to use ahead of Trueshot Barrage. (Kayle R Divine Judgment → Ezreal R Trueshot Barrage)
- **0.21** invulnerable: Divine Judgment makes Kayle invulnerable to Ezreal's Essence Flux. Invulnerable for 2.5 s, long enough to use ahead of Essence Flux. (Kayle R Divine Judgment → Ezreal W Essence Flux)
- **0.07** range: Kayle's basic attacks reach 75 units farther than Ezreal's (625 vs 550 attack range). Ezreal closes the gap with Arcane Shift. (Kayle basic attacks → Ezreal basic attacks)

#### 6. Yuumi (net +0.68)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Ezreal's Trueshot Barrage. Untargetable for ?; Trueshot Barrage takes 1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ezreal R Trueshot Barrage)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Ezreal's Essence Flux. Untargetable for ?; Essence Flux takes 0.96 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ezreal W Essence Flux)
- Watch out: Ezreal's basic attacks reach 125 units farther than Yuumi's (550 vs 425 attack range).

#### 7. Bard (net +0.66)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Ezreal's Trueshot Barrage. Untargetable for 2.5 s, long enough to use ahead of Trueshot Barrage. (Bard R Tempered Fate → Ezreal R Trueshot Barrage)
- **0.21** untargetable: Tempered Fate makes Bard untargetable, dodging Ezreal's Essence Flux. Untargetable for 2.5 s, long enough to use ahead of Essence Flux. (Bard R Tempered Fate → Ezreal W Essence Flux)

#### 8. Lissandra (net +0.66)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Ezreal's Trueshot Barrage. Untargetable for 2.5 s, long enough to use ahead of Trueshot Barrage. (Lissandra R Frozen Tomb → Ezreal R Trueshot Barrage)
- **0.21** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Ezreal's Essence Flux. Untargetable for 2.5 s, long enough to use ahead of Essence Flux. (Lissandra R Frozen Tomb → Ezreal W Essence Flux)

#### 9. Fizz (net +0.63)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Ezreal's Trueshot Barrage. Untargetable for 0.75 s; Trueshot Barrage takes 1 s to land, enough to react. (Fizz E Playful → Ezreal R Trueshot Barrage)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Ezreal's Essence Flux. Untargetable for 0.75 s; Essence Flux takes 0.96 s to land, enough to react. (Fizz E Playful → Ezreal W Essence Flux)
- Watch out: Ezreal's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 10. Sivir (net +0.63)

- **0.55** spell shield: Spell Shield's spell shield blocks Ezreal's Trueshot Barrage. Spell shield for 1.5 s, long enough to use ahead of Trueshot Barrage. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ezreal R Trueshot Barrage)
- **0.15** spell shield: Spell Shield's spell shield blocks part of Ezreal's Essence Flux. Spell shield for 1.5 s, long enough to use ahead of Essence Flux. A spell shield blocks only the first enemy ability that reaches it. Spell shield prevents the mark from being triggered by an ability. If the mark is triggered by a basic attack, spell shield will prevent Essence Flux's damage. (Sivir E Spell Shield → Ezreal W Essence Flux)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.90 | 0.90 | 0.00 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 2 | Mel | +0.89 | 0.89 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 3 | Yasuo | +0.76 | 0.96 | 0.20 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 4 | Braum | +0.74 | 1.06 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Kayle | +0.73 | 0.73 | 0.00 |  |
| 6 | Yuumi | +0.68 | 0.78 | 0.10 |  |
| 7 | Bard | +0.66 | 0.66 | 0.00 |  |
| 8 | Lissandra | +0.66 | 0.66 | 0.00 |  |
| 9 | Fizz | +0.63 | 0.78 | 0.15 |  |
| 10 | Sivir | +0.63 | 0.63 | 0.00 |  |
| 11 | Aurora | +0.62 | 0.62 | 0.00 |  |
| 12 | Xayah | +0.62 | 0.62 | 0.00 |  |
| 13 | Vladimir | +0.55 | 0.71 | 0.16 |  |
| 14 | Teemo | +0.51 | 0.51 | 0.00 | blind (Blinding Dart) |
| 15 | Pantheon | +0.50 | 0.70 | 0.20 |  |
| 16 | Camille | +0.49 | 0.65 | 0.16 |  |
| 17 | Kayn | +0.46 | 0.66 | 0.20 |  |
| 18 | Rek'Sai | +0.46 | 0.66 | 0.20 |  |
| 19 | Evelynn | +0.44 | 0.66 | 0.22 |  |
| 20 | Shaco | +0.44 | 0.66 | 0.22 |  |
| 21 | Maokai | +0.43 | 0.75 | 0.32 |  |
| 22 | Fiora | +0.41 | 0.73 | 0.32 |  |
| 23 | Master Yi | +0.40 | 0.70 | 0.30 |  |
| 24 | Zed | +0.40 | 0.62 | 0.22 |  |
| 25 | Gwen | +0.38 | 0.70 | 0.32 |  |
| 26 | Nocturne | +0.32 | 0.64 | 0.32 |  |
| 27 | Xin Zhao | +0.32 | 0.62 | 0.30 |  |
| 28 | Shen | +0.31 | 0.53 | 0.22 |  |
| 29 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 30 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 31 | Jax | +0.24 | 0.56 | 0.32 |  |
| 32 | Nilah | +0.19 | 0.45 | 0.26 |  |
| 33 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 34 | Caitlyn | +0.09 | 0.09 | 0.00 |  |
| 35 | Annie | +0.04 | 0.04 | 0.00 |  |
| 36 | Rammus | 0.00 | 0.32 | 0.32 |  |
| 37 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 38 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 39 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 40 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 41 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 42 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 43 | Azir | 0.00 | 0.00 | 0.00 |  |
| 44 | Brand | 0.00 | 0.00 | 0.00 |  |
| 45 | Corki | 0.00 | 0.00 | 0.00 |  |
| 46 | Draven | 0.00 | 0.00 | 0.00 |  |
| 47 | Elise | 0.00 | 0.00 | 0.00 |  |
| 48 | Fiddlesticks | 0.00 | 0.00 | 0.00 |  |
| 49 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 50 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 51 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 52 | Janna | 0.00 | 0.00 | 0.00 |  |
| 53 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 54 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 55 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 56 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 57 | Kalista | 0.00 | 0.00 | 0.00 |  |
| 58 | Karma | 0.00 | 0.00 | 0.00 |  |
| 59 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 60 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 61 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 62 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 63 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 64 | Lux | 0.00 | 0.00 | 0.00 |  |
| 65 | Malzahar | 0.00 | 0.00 | 0.00 |  |
| 66 | Milio | 0.00 | 0.00 | 0.00 |  |
| 67 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 68 | Nami | 0.00 | 0.00 | 0.00 |  |
| 69 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 70 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 71 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 72 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 73 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 74 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 75 | Senna | 0.00 | 0.00 | 0.00 |  |
| 76 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 77 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 78 | Sona | 0.00 | 0.00 | 0.00 |  |
| 79 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 80 | Swain | 0.00 | 0.00 | 0.00 |  |
| 81 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 82 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 83 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 84 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 85 | Varus | 0.00 | 0.00 | 0.00 |  |
| 86 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 87 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 88 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 89 | Vex | 0.00 | 0.00 | 0.00 |  |
| 90 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 91 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 92 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 93 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 94 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 95 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 96 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 97 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 98 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 99 | Ivern | -0.06 | 0.00 | 0.06 |  |
| 100 | Graves | -0.07 | 0.00 | 0.07 |  |
| 101 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 102 | Kled | -0.12 | 0.00 | 0.12 |  |
| 103 | Rakan | -0.14 | 0.00 | 0.14 |  |
| 104 | Viego | -0.14 | 0.00 | 0.14 |  |
| 105 | Jarvan IV | -0.15 | 0.00 | 0.15 |  |
| 106 | Sylas | -0.15 | 0.00 | 0.15 |  |
| 107 | Yone | -0.15 | 0.00 | 0.15 |  |
| 108 | Briar | -0.16 | 0.00 | 0.16 |  |
| 109 | Karthus | -0.16 | 0.00 | 0.16 |  |
| 110 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 111 | Morgana | -0.16 | 0.00 | 0.16 |  |
| 112 | Naafiri | -0.16 | 0.00 | 0.16 |  |
| 113 | Urgot | -0.16 | 0.00 | 0.16 |  |
| 114 | Lillia | -0.18 | 0.00 | 0.18 |  |
| 115 | Hecarim | -0.20 | 0.00 | 0.20 |  |
| 116 | Wukong | -0.20 | 0.00 | 0.20 |  |
| 117 | Ornn | -0.20 | 0.00 | 0.20 |  |
| 118 | Rell | -0.20 | 0.00 | 0.20 |  |
| 119 | Zaahen | -0.20 | 0.00 | 0.20 |  |
| 120 | Akali | -0.22 | 0.00 | 0.22 |  |
| 121 | Ambessa | -0.22 | 0.00 | 0.22 |  |
| 122 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 123 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 124 | Galio | -0.22 | 0.00 | 0.22 |  |
| 125 | Lee Sin | -0.22 | 0.00 | 0.22 |  |
| 126 | Pyke | -0.22 | 0.00 | 0.22 |  |
| 127 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 128 | Riven | -0.22 | 0.00 | 0.22 |  |
| 129 | Talon | -0.22 | 0.00 | 0.22 |  |
| 130 | Vi | -0.22 | 0.00 | 0.22 |  |
| 131 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 132 | Warwick | -0.22 | 0.00 | 0.22 |  |
| 133 | Irelia | -0.28 | 0.00 | 0.28 |  |
| 134 | Aatrox | -0.30 | 0.00 | 0.30 |  |
| 135 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 136 | Tahm Kench | -0.30 | 0.00 | 0.30 |  |
| 137 | Tryndamere | -0.30 | 0.00 | 0.30 |  |
| 138 | Zac | -0.30 | 0.00 | 0.30 |  |
| 139 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 140 | Alistar | -0.32 | 0.00 | 0.32 |  |
| 141 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 142 | Diana | -0.32 | 0.00 | 0.32 |  |
| 143 | Gragas | -0.32 | 0.00 | 0.32 |  |
| 144 | Illaoi | -0.32 | 0.00 | 0.32 |  |
| 145 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 146 | Katarina | -0.32 | 0.00 | 0.32 |  |
| 147 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 148 | Leona | -0.32 | 0.00 | 0.32 |  |
| 149 | Locke | -0.32 | 0.00 | 0.32 |  |
| 150 | Poppy | -0.32 | 0.00 | 0.32 |  |
| 151 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 152 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 153 | Sett | -0.32 | 0.00 | 0.32 |  |
| 154 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 155 | Udyr | -0.32 | 0.00 | 0.32 |  |
| 156 | Singed | -0.35 | 0.30 | 0.65 |  |
| 157 | Mordekaiser | -0.53 | 0.08 | 0.61 |  |
| 158 | Darius | -0.61 | 0.00 | 0.61 |  |
| 159 | Garen | -0.61 | 0.00 | 0.61 |  |
| 160 | Sion | -0.61 | 0.00 | 0.61 |  |
| 161 | Trundle | -0.61 | 0.00 | 0.61 |  |
| 162 | Yorick | -0.61 | 0.00 | 0.61 |  |
| 163 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 164 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 165 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 166 | Gangplank | -0.65 | 0.00 | 0.65 |  |
| 167 | Nunu & Willump | -0.65 | 0.00 | 0.65 |  |
| 168 | Olaf | -0.65 | 0.00 | 0.65 |  |
| 169 | Rengar | -0.65 | 0.00 | 0.65 |  |
| 170 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 171 | Skarner | -0.65 | 0.00 | 0.65 |  |
| 172 | Taric | -0.65 | 0.00 | 0.65 |  |
