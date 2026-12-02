# Counters to Brand (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Brand: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Brand wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Brand --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +1.00 |
| 2 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.88 |
| 3 | Camille | +0.85 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.79 |
| 4 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.94 |
| 5 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.34 |
| 6 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.81 |
| 7 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.92 |
| 8 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.92 |
| 9 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.90 |
| 10 | Gwen | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.53 |
| 11 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.61 |
| 12 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.85 |
| 13 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.52 |
| 14 | Yasuo | +0.83 | +1.00 | +0.96 | +1.00 | +0.09 | +1.00 | +0.54 |
| 15 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.54 |
| 16 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.20 |
| 17 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.72 |
| 18 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.95 |
| 19 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.49 |
| 20 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.42 |
| 21 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.00 |
| 22 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.19 |
| 23 | Vel'Koz | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.04 |
| 24 | Yunara | +0.81 | +0.99 | +1.00 | +1.00 | +0.05 | +1.00 | +0.08 |
| 25 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.31 |
| 26 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.06 |
| 27 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.08 |
| 28 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.41 |
| 29 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.41 |
| 30 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.37 |
| 31 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.09 |
| 32 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.14 |
| 33 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.07 |
| 34 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.40 |
| 35 | Lee Sin | +0.79 | +1.00 | +0.90 | +1.00 | −0.00 | +1.00 | +0.36 |
| 36 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +0.77 | +0.23 |
| 37 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.10 |
| 38 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.01 |
| 39 | Swain | +0.79 | +0.99 | +1.00 | +1.00 | +0.03 | – | +0.14 |
| 40 | Milio | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.12 |
| 41 | Samira | +0.78 | +0.97 | +1.00 | +1.00 | +0.05 | – | +0.12 |
| 42 | Aurora | +0.78 | +1.00 | +1.00 | +0.95 | +0.02 | – | +0.24 |
| 43 | Rumble | +0.78 | +1.00 | +1.00 | +0.96 | −0.01 | +0.63 | +0.56 |
| 44 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.15 |
| 45 | Gangplank | +0.78 | +1.00 | +1.00 | +1.00 | +0.17 | +0.18 | +0.71 |
| 46 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.14 |
| 47 | Ziggs | +0.77 | +1.00 | +1.00 | +0.68 | +0.17 | +1.00 | +0.15 |
| 48 | Mordekaiser | +0.73 | +1.00 | +0.63 | +1.00 | −0.04 | +1.00 | +0.52 |
| 49 | Caitlyn | +0.72 | +0.98 | +0.99 | +0.61 | +0.05 | +1.00 | −0.02 |
| 50 | Maokai | +0.72 | +1.00 | +0.66 | +1.00 | −0.04 | +1.00 | +0.16 |
| 51 | Rengar | +0.70 | +1.00 | +1.00 | +0.58 | +0.51 | −0.10 | +0.44 |
| 52 | Annie | +0.70 | +0.95 | +0.71 | +1.00 | +0.05 | – | +0.16 |
| 53 | Rell | +0.70 | +1.00 | +0.55 | +1.00 | +0.11 | +1.00 | −0.06 |
| 54 | Smolder | +0.66 | +0.54 | +1.00 | +1.00 | +0.04 | – | +0.06 |
| 55 | Twitch | +0.65 | +1.00 | +1.00 | +0.29 | +0.12 | – | +0.17 |
| 56 | Gragas | +0.64 | +1.00 | +1.00 | +0.08 | +0.15 | +1.00 | +0.11 |
| 57 | Quinn | +0.64 | +0.62 | +0.81 | +0.99 | +0.03 | – | +0.35 |
| 58 | Kled | +0.63 | +1.00 | +1.00 | +0.06 | +0.04 | +0.94 | +0.34 |
| 59 | Riven | +0.61 | +0.94 | +0.98 | +1.00 | +0.01 | −0.85 | +0.31 |
| 60 | Gnar | +0.60 | +1.00 | +0.99 | +0.24 | −0.04 | +0.36 | +0.41 |
| 61 | Kindred | +0.60 | +1.00 | +1.00 | +1.00 | −0.11 | −0.96 | +0.21 |
| 62 | Volibear | +0.59 | +1.00 | +0.19 | +1.00 | −0.04 | +0.79 | +0.42 |
| 63 | Hwei | +0.58 | +1.00 | +0.54 | +0.67 | +0.03 | – | +0.04 |
| 64 | Azir | +0.57 | +1.00 | +1.00 | +0.00 | +0.01 | – | +0.23 |
| 65 | Graves | +0.56 | +1.00 | +1.00 | −0.25 | +0.07 | +1.00 | +0.01 |
| 66 | Kennen | +0.42 | −0.28 | +0.90 | +1.00 | −0.00 | – | +0.45 |
| 67 | Janna | +0.42 | +1.00 | +1.00 | −0.99 | +0.09 | +1.00 | +0.00 |
| 68 | Sona | +0.41 | +0.98 | +1.00 | −1.00 | +0.04 | +1.00 | +0.25 |
| 69 | Jinx | +0.41 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | −0.04 |
| 70 | Miss Fortune | +0.37 | +1.00 | +1.00 | −1.00 | +0.06 | +0.52 | +0.20 |
| 71 | Xin Zhao | +0.36 | +0.28 | +0.31 | +1.00 | −0.01 | +0.09 | +0.11 |
| 72 | Zaahen | +0.35 | +0.01 | +0.13 | +1.00 | −0.08 | +1.00 | +0.47 |
| 73 | Bel'Veth | +0.34 | +0.00 | +1.00 | +1.00 | −0.06 | −0.95 | −0.05 |
| 74 | Zilean | +0.34 | +0.96 | +0.99 | −1.00 | +0.05 | – | +0.25 |
| 75 | Sett | +0.34 | −0.03 | +1.00 | +0.78 | −0.04 | −0.77 | +0.51 |
| 76 | Malzahar | +0.34 | +1.00 | +1.00 | −1.00 | −0.00 | – | +0.10 |
| 77 | Zoe | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | −0.03 |
| 78 | Neeko | +0.31 | +0.68 | +0.70 | −0.36 | +0.01 | – | +0.02 |
| 79 | Galio | +0.31 | +0.07 | +0.08 | +1.00 | +0.03 | +0.55 | +0.21 |
| 80 | Ryze | +0.30 | +0.91 | +1.00 | −1.00 | −0.00 | – | −0.08 |
| 81 | Braum | +0.28 | +0.75 | +0.01 | +0.29 | −0.02 | +0.20 | +0.29 |
| 82 | Twisted Fate | +0.28 | +0.92 | +0.92 | −1.00 | −0.01 | – | −0.14 |
| 83 | Ivern | +0.28 | +0.44 | +0.39 | +0.22 | −0.08 | – | +0.18 |
| 84 | Anivia | +0.25 | +0.32 | +0.32 | +0.25 | −0.03 | +0.34 | +0.23 |
| 85 | Varus | +0.21 | +0.57 | +0.92 | −1.00 | +0.03 | – | +0.19 |
| 86 | Sivir | +0.19 | +0.73 | +0.70 | −1.00 | −0.01 | – | +0.31 |
| 87 | Lillia | +0.13 | +0.19 | +0.13 | +0.07 | −0.00 | +0.13 | +0.49 |
| 88 | Wukong | +0.12 | +1.00 | −1.00 | +1.00 | −0.12 | −0.91 | +0.56 |
| 89 | Cassiopeia | +0.11 | +0.14 | +0.78 | −0.66 | +0.06 | – | −0.05 |
| 90 | Renekton | +0.08 | +0.12 | +0.03 | +0.11 | −0.01 | +0.02 | +0.34 |
| 91 | Briar | +0.08 | +0.09 | −0.29 | +0.50 | −0.04 | +0.25 | +0.16 |
| 92 | Leona | +0.03 | +0.08 | −0.99 | +1.00 | −0.03 | +0.60 | +0.05 |
| 93 | Tahm Kench | +0.03 | +0.02 | +0.03 | −0.02 | +0.12 | +0.00 | +0.08 |
| 94 | Zac | +0.03 | +0.09 | −0.17 | +0.17 | +0.07 | +0.01 | +0.01 |
| 95 | Syndra | +0.02 | +0.60 | +0.24 | −1.00 | +0.04 | – | +0.06 |
| 96 | Nocturne | −0.00 | +0.03 | −0.01 | −0.04 | −0.07 | −0.09 | +0.47 |
| 97 | Nidalee | −0.01 | −0.34 | −0.17 | +0.61 | −0.01 | – | −0.12 |
| 98 | Taric | −0.02 | −0.06 | −0.19 | +0.23 | +0.03 | −0.10 | +0.07 |
| 99 | Lux | −0.03 | +0.02 | +0.63 | −1.00 | +0.01 | – | +0.14 |
| 100 | Kayn | −0.04 | −0.12 | +0.72 | −0.94 | −0.06 | −0.04 | +0.26 |
| 101 | Nami | −0.04 | −0.37 | +0.99 | −1.00 | +0.05 | – | −0.01 |
| 102 | Warwick | −0.04 | +0.10 | +1.00 | −1.00 | −0.16 | −1.00 | +0.15 |
| 103 | Aatrox | −0.05 | +0.27 | +0.17 | −0.64 | −0.16 | −0.11 | +0.16 |
| 104 | Ornn | −0.05 | −0.10 | −0.01 | −0.06 | −0.06 | −0.10 | +0.14 |
| 105 | Skarner | −0.07 | +0.02 | +0.93 | −1.00 | −0.09 | −1.00 | +0.13 |
| 106 | Irelia | −0.07 | −0.74 | −0.18 | +0.17 | +0.03 | +1.00 | +0.35 |
| 107 | Sion | −0.11 | −0.18 | −0.16 | −0.14 | −0.02 | −0.12 | +0.37 |
| 108 | Darius | −0.12 | +0.28 | +0.09 | −0.87 | −0.04 | −0.49 | +0.37 |
| 109 | Singed | −0.12 | +1.00 | −0.98 | −0.32 | −0.02 | −0.76 | +0.33 |
| 110 | Urgot | −0.13 | −0.24 | −0.19 | −0.08 | +0.00 | −0.18 | +0.12 |
| 111 | Karthus | −0.16 | −0.22 | −0.22 | −0.14 | +0.00 | −0.19 | +0.05 |
| 112 | Naafiri | −0.16 | −0.58 | +0.97 | −0.98 | +0.03 | −0.87 | +0.35 |
| 113 | Viego | −0.18 | −0.95 | −0.99 | +1.00 | −0.12 | +0.87 | +0.78 |
| 114 | Diana | −0.20 | −0.85 | +1.00 | −0.85 | +0.08 | −0.85 | +0.02 |
| 115 | Karma | −0.23 | −0.41 | −0.07 | −0.47 | +0.02 | – | +0.13 |
| 116 | Shen | −0.24 | −0.59 | −0.22 | −0.19 | +0.09 | −0.21 | +0.21 |
| 117 | Ambessa | −0.25 | +1.00 | −0.94 | −0.94 | −0.00 | −0.97 | +0.35 |
| 118 | Illaoi | −0.26 | −0.68 | −0.70 | +0.94 | −0.03 | −0.90 | −0.06 |
| 119 | Aurelion Sol | −0.27 | −0.05 | −1.00 | −0.12 | +0.29 | – | +0.00 |
| 120 | Kalista | −0.29 | −0.37 | −0.19 | −0.68 | −0.04 | – | +0.41 |
| 121 | Alistar | −0.30 | −1.00 | +1.00 | −1.00 | −0.04 | −1.00 | +0.07 |
| 122 | Soraka | −0.33 | −0.35 | −0.22 | −0.92 | +0.04 | −0.04 | −0.11 |
| 123 | Elise | −0.33 | −0.99 | −0.99 | +1.00 | +0.01 | – | −0.04 |
| 124 | Ezreal | −0.42 | −0.34 | −0.93 | −0.56 | −0.02 | +0.08 | +0.03 |
| 125 | Zyra | −0.44 | −0.08 | −0.73 | −1.00 | +0.05 | – | −0.00 |
| 126 | Malphite | −0.46 | −0.72 | −0.19 | −0.81 | −0.01 | −0.90 | +0.45 |
| 127 | Lucian | −0.46 | −0.17 | −0.94 | −0.72 | −0.04 | – | +0.29 |
| 128 | Nilah | −0.50 | −0.52 | −0.83 | −0.57 | −0.07 | −0.60 | +0.39 |
| 129 | Fiddlesticks | −0.50 | −0.83 | −0.79 | −0.24 | −0.04 | – | +0.10 |
| 130 | Seraphine | −0.56 | −0.29 | −0.91 | −1.00 | −0.03 | – | +0.01 |
| 131 | Renata Glasc | −0.58 | −0.65 | −0.67 | −1.00 | +0.04 | – | +0.09 |
| 132 | Pantheon | −0.62 | −1.00 | −0.95 | −0.83 | +0.10 | +0.15 | +0.08 |
| 133 | Fizz | −0.63 | −0.77 | −0.86 | −0.68 | −0.13 | −0.88 | +0.36 |
| 134 | Rakan | −0.64 | −0.95 | −0.94 | −0.49 | −0.01 | −0.90 | +0.42 |
| 135 | Cho'Gath | −0.65 | −0.57 | −0.88 | −0.88 | −0.06 | −0.98 | −0.12 |
| 136 | Locke | −0.66 | −0.96 | −0.49 | −1.00 | −0.08 | −1.00 | +0.33 |
| 137 | Xerath | −0.67 | −0.67 | −0.97 | −1.00 | +0.01 | – | +0.18 |
| 138 | Nunu & Willump | −0.68 | −0.95 | −0.68 | −0.97 | +0.06 | −1.00 | +0.17 |
| 139 | Jarvan IV | −0.69 | −0.93 | −0.95 | −0.93 | +0.15 | −0.90 | +0.58 |
| 140 | Vladimir | −0.69 | −0.80 | −0.83 | −0.92 | −0.10 | −0.98 | +0.20 |
| 141 | Rek'Sai | −0.73 | −0.90 | −0.98 | −0.90 | +0.01 | −0.94 | +0.24 |
| 142 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.09 |
| 143 | Ekko | −0.75 | −0.96 | −0.92 | −0.95 | −0.04 | −0.94 | +0.13 |
| 144 | Garen | −0.75 | −1.00 | −0.99 | −1.00 | +0.04 | −0.82 | +0.44 |
| 145 | Morgana | −0.76 | −0.97 | −0.98 | −0.97 | +0.01 | −0.86 | +0.12 |
| 146 | Rammus | −0.76 | −0.94 | −0.96 | −0.99 | −0.07 | −1.00 | +0.38 |
| 147 | Viktor | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.17 |
| 148 | Sejuani | −0.77 | −0.92 | −1.00 | −1.00 | −0.06 | −1.00 | +0.40 |
| 149 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.14 |
| 150 | Senna | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 151 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.14 |
| 152 | Amumu | −0.78 | −0.98 | −0.98 | −1.00 | +0.00 | −0.98 | +0.20 |
| 153 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.04 |
| 154 | Yone | −0.78 | −1.00 | −0.97 | −1.00 | −0.04 | −0.88 | +0.09 |
| 155 | Akali | −0.78 | −0.98 | −1.00 | −1.00 | −0.03 | −1.00 | +0.32 |
| 156 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.00 |
| 157 | Bard | −0.79 | −1.00 | −0.98 | −1.00 | −0.09 | – | −0.03 |
| 158 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.44 |
| 159 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.18 |
| 160 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.04 |
| 161 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.26 |
| 162 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.15 |
| 163 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −0.96 | +0.01 |
| 164 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.27 |
| 165 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.24 |
| 166 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.18 |
| 167 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.16 |
| 168 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.37 |
| 169 | Thresh | −0.80 | −0.99 | −0.98 | −1.00 | −0.06 | −1.00 | +0.00 |
| 170 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.23 |
| 171 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.10 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | +0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Brand's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Brand's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Brand` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.89)

- **0.60** untargetable: Playful makes Fizz untargetable, dodging Brand's Sear. Untargetable for 0.75 s; Sear takes 0.94 s to land, enough to react. (Fizz E Playful → Brand Q Sear)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Brand's Pyroclasm. Untargetable for 0.75 s; Pyroclasm takes 1.25 s to land, enough to react. (Fizz E Playful → Brand R Pyroclasm)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Brand's Conflagration. Untargetable for 0.75 s; Conflagration takes 1 s to land, enough to react. (Fizz E Playful → Brand E Conflagration)
- Watch out: Brand's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 2. Mel (net +0.79)

- **0.55** projectile block: Rebuttal blocks Brand's Pyroclasm, a projectile. Rebuttal for ?; Pyroclasm takes 1.25 s to land, enough to react. (Mel W Rebuttal → Brand R Pyroclasm)
- **0.39** projectile block: Rebuttal blocks Brand's Sear, a projectile. Rebuttal for ?; Sear takes 0.94 s to land, enough to react. (Mel W Rebuttal → Brand Q Sear)
- **0.18** projectile block: Rebuttal blocks Brand's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Brand basic attacks)

#### 3. Samira (net +0.79)

- **0.55** projectile block: Blade Whirl blocks Brand's Pyroclasm, a projectile. Blade Whirl for 0.75 s; Pyroclasm takes 1.25 s to land, enough to react. (Samira W Blade Whirl → Brand R Pyroclasm)
- **0.39** projectile block: Blade Whirl blocks Brand's Sear, a projectile. Blade Whirl for 0.75 s; Sear takes 0.94 s to land, enough to react. (Samira W Blade Whirl → Brand Q Sear)
- **0.19** projectile block: Blade Whirl blocks Brand's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Brand basic attacks)

#### 4. Bard (net +0.76)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Brand's Pyroclasm. Untargetable for 2.5 s, long enough to use ahead of Pyroclasm. (Bard R Tempered Fate → Brand R Pyroclasm)
- **0.31** untargetable: Tempered Fate makes Bard untargetable, dodging Brand's Sear. Untargetable for 2.5 s, long enough to use ahead of Sear. (Bard R Tempered Fate → Brand Q Sear)
- **0.21** untargetable: Tempered Fate makes Bard untargetable, dodging Brand's Conflagration. Untargetable for 2.5 s, long enough to use ahead of Conflagration. (Bard R Tempered Fate → Brand E Conflagration)

#### 5. Lissandra (net +0.76)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Brand's Pyroclasm. Untargetable for 2.5 s, long enough to use ahead of Pyroclasm. (Lissandra R Frozen Tomb → Brand R Pyroclasm)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Brand's Sear. Untargetable for 2.5 s, long enough to use ahead of Sear. (Lissandra R Frozen Tomb → Brand Q Sear)
- **0.21** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Brand's Conflagration. Untargetable for 2.5 s, long enough to use ahead of Conflagration. (Lissandra R Frozen Tomb → Brand E Conflagration)

#### 6. Braum (net +0.73)

- **0.60** projectile block: Unbreakable blocks Brand's Sear, a projectile. Unbreakable for 4 s, long enough to use ahead of Sear. (Braum E Unbreakable → Brand Q Sear)
- **0.55** projectile block: Unbreakable blocks Brand's Pyroclasm, a projectile. Unbreakable for 4 s, long enough to use ahead of Pyroclasm. (Braum E Unbreakable → Brand R Pyroclasm)
- **0.31** projectile block: Unbreakable blocks Brand's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Brand basic attacks)
- Watch out: Brand's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 7. Maokai (net +0.70)

- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Brand's Pyroclasm. Untargetable for 1.4 s; Pyroclasm takes 1.25 s to land, enough to react. (Maokai W Twisted Advance → Brand R Pyroclasm)
- **0.53** untargetable: Twisted Advance makes Maokai untargetable, dodging Brand's Sear. Untargetable for 1.4 s; Sear takes 0.94 s to land, enough to react. (Maokai W Twisted Advance → Brand Q Sear)
- **0.42** untargetable: Twisted Advance makes Maokai untargetable, dodging Brand's Conflagration. Untargetable for 1.4 s; Conflagration takes 1 s to land, enough to react. (Maokai W Twisted Advance → Brand E Conflagration)
- Watch out: Brand's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 8. Fiora (net +0.69)

- **0.55** parry: Riposte parries Brand's Pyroclasm. Parry for 0.75 s; Pyroclasm takes 1.25 s to land, enough to react. (Fiora W Riposte → Brand R Pyroclasm)
- **0.54** parry: Riposte parries Brand's Sear and stuns back. Parry for 0.75 s; Sear takes 0.94 s to land, enough to react. Negating Sear's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Brand Q Sear)
- **0.33** parry: Riposte parries Brand's Conflagration. Parry for 0.75 s; Conflagration takes 1 s to land, enough to react. (Fiora W Riposte → Brand E Conflagration)
- Watch out: Brand's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 9. Yasuo (net +0.69)

- **0.55** projectile block: Wind Wall blocks Brand's Pyroclasm, a projectile. Wind Wall for 4 s, long enough to use ahead of Pyroclasm. (Yasuo W Wind Wall → Brand R Pyroclasm)
- **0.43** projectile block: Wind Wall blocks Brand's Sear, a projectile. Wind Wall for 4 s, long enough to use ahead of Sear. (Yasuo W Wind Wall → Brand Q Sear)
- **0.24** projectile block: Wind Wall blocks Brand's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Brand basic attacks)
- Watch out: Brand's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 10. Aurora (net +0.69)

- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Brand's Pyroclasm. Untargetable for 0.4 s; Pyroclasm takes 1.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Brand R Pyroclasm)
- **0.31** untargetable: Between Worlds makes Aurora untargetable, dodging Brand's Sear. Untargetable for 0.4 s; Sear takes 0.94 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Brand Q Sear)
- **0.20** untargetable: Between Worlds makes Aurora untargetable, dodging Brand's Conflagration. Untargetable for 0.4 s; Conflagration takes 1 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Brand E Conflagration)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.89 | 0.99 | 0.10 |  |
| 2 | Mel | +0.79 | 0.79 | 0.00 | projectile block (Rebuttal) |
| 3 | Samira | +0.79 | 0.79 | 0.00 | projectile block (Blade Whirl) |
| 4 | Bard | +0.76 | 0.76 | 0.00 |  |
| 5 | Lissandra | +0.76 | 0.76 | 0.00 |  |
| 6 | Braum | +0.73 | 0.95 | 0.22 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 7 | Maokai | +0.70 | 0.92 | 0.22 |  |
| 8 | Fiora | +0.69 | 0.91 | 0.22 |  |
| 9 | Yasuo | +0.69 | 0.83 | 0.14 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 10 | Aurora | +0.69 | 0.69 | 0.00 |  |
| 11 | Xayah | +0.69 | 0.69 | 0.00 |  |
| 12 | Sivir | +0.65 | 0.65 | 0.00 |  |
| 13 | Vladimir | +0.64 | 0.85 | 0.21 |  |
| 14 | Gwen | +0.62 | 0.84 | 0.22 |  |
| 15 | Rek'Sai | +0.62 | 0.76 | 0.14 |  |
| 16 | Evelynn | +0.61 | 0.76 | 0.15 |  |
| 17 | Shaco | +0.61 | 0.76 | 0.15 |  |
| 18 | Camille | +0.61 | 0.72 | 0.11 |  |
| 19 | Yuumi | +0.59 | 1.09 | 0.50 |  |
| 20 | Kayle | +0.56 | 0.56 | 0.00 |  |
| 21 | Udyr | +0.55 | 0.77 | 0.22 |  |
| 22 | Master Yi | +0.54 | 0.98 | 0.44 |  |
| 23 | Zed | +0.54 | 0.69 | 0.15 |  |
| 24 | Nocturne | +0.53 | 0.75 | 0.22 |  |
| 25 | Morgana | +0.40 | 0.51 | 0.11 |  |
| 26 | Milio | +0.36 | 0.36 | 0.00 |  |
| 27 | Teemo | +0.29 | 0.29 | 0.00 |  |
| 28 | Kled | +0.28 | 0.36 | 0.08 |  |
| 29 | Kalista | +0.28 | 0.28 | 0.00 |  |
| 30 | Tristana | +0.27 | 0.27 | 0.00 |  |
| 31 | Zaahen | +0.24 | 0.38 | 0.14 |  |
| 32 | Lulu | +0.21 | 0.21 | 0.00 |  |
| 33 | Kayn | +0.17 | 0.76 | 0.59 |  |
| 34 | Xin Zhao | +0.17 | 0.38 | 0.21 |  |
| 35 | Alistar | +0.09 | 0.31 | 0.22 |  |
| 36 | Annie | +0.08 | 0.08 | 0.00 |  |
| 37 | Aphelios | +0.06 | 0.06 | 0.00 |  |
| 38 | Heimerdinger | +0.06 | 0.06 | 0.00 |  |
| 39 | Rengar | +0.05 | 0.49 | 0.44 |  |
| 40 | Nilah | +0.02 | 0.20 | 0.18 |  |
| 41 | Jax | +0.01 | 0.23 | 0.22 |  |
| 42 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 43 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 44 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 45 | Azir | 0.00 | 0.00 | 0.00 |  |
| 46 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 47 | Corki | 0.00 | 0.00 | 0.00 |  |
| 48 | Draven | 0.00 | 0.00 | 0.00 |  |
| 49 | Elise | 0.00 | 0.00 | 0.00 |  |
| 50 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 51 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 52 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 53 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 54 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 55 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 56 | Karma | 0.00 | 0.00 | 0.00 |  |
| 57 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 58 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 59 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 60 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 61 | Lux | 0.00 | 0.00 | 0.00 |  |
| 62 | Nami | 0.00 | 0.00 | 0.00 |  |
| 63 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 64 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 65 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 66 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 67 | Senna | 0.00 | 0.00 | 0.00 |  |
| 68 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 69 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 70 | Sona | 0.00 | 0.00 | 0.00 |  |
| 71 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 72 | Swain | 0.00 | 0.00 | 0.00 |  |
| 73 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 74 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 75 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 76 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 77 | Vex | 0.00 | 0.00 | 0.00 |  |
| 78 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 79 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 80 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 81 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 82 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 83 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 84 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 85 | Gangplank | -0.01 | 0.43 | 0.44 |  |
| 86 | Malzahar | -0.01 | 0.39 | 0.40 |  |
| 87 | Thresh | -0.04 | 0.00 | 0.04 |  |
| 88 | Graves | -0.05 | 0.00 | 0.05 |  |
| 89 | Olaf | -0.06 | 0.38 | 0.44 |  |
| 90 | Malphite | -0.08 | 0.14 | 0.22 |  |
| 91 | Rakan | -0.09 | 0.00 | 0.09 |  |
| 92 | Garen | -0.10 | 0.31 | 0.41 |  |
| 93 | Caitlyn | -0.10 | 0.18 | 0.28 |  |
| 94 | Aurelion Sol | -0.10 | 0.00 | 0.10 |  |
| 95 | Jarvan IV | -0.10 | 0.00 | 0.10 |  |
| 96 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 97 | Yone | -0.10 | 0.00 | 0.10 |  |
| 98 | Briar | -0.11 | 0.00 | 0.11 |  |
| 99 | K'Sante | -0.11 | 0.00 | 0.11 |  |
| 100 | Urgot | -0.11 | 0.00 | 0.11 |  |
| 101 | Varus | -0.11 | 0.00 | 0.11 |  |
| 102 | Lillia | -0.12 | 0.00 | 0.12 |  |
| 103 | Pantheon | -0.14 | 0.51 | 0.65 |  |
| 104 | Hecarim | -0.14 | 0.00 | 0.14 |  |
| 105 | Wukong | -0.14 | 0.00 | 0.14 |  |
| 106 | Ornn | -0.14 | 0.00 | 0.14 |  |
| 107 | Rell | -0.14 | 0.00 | 0.14 |  |
| 108 | Akali | -0.15 | 0.00 | 0.15 |  |
| 109 | Ambessa | -0.15 | 0.00 | 0.15 |  |
| 110 | Bel'Veth | -0.15 | 0.00 | 0.15 |  |
| 111 | Ekko | -0.15 | 0.00 | 0.15 |  |
| 112 | Lee Sin | -0.15 | 0.00 | 0.15 |  |
| 113 | Qiyana | -0.15 | 0.00 | 0.15 |  |
| 114 | Riven | -0.15 | 0.00 | 0.15 |  |
| 115 | Talon | -0.15 | 0.00 | 0.15 |  |
| 116 | Volibear | -0.15 | 0.00 | 0.15 |  |
| 117 | Irelia | -0.19 | 0.00 | 0.19 |  |
| 118 | Ivern | -0.19 | 0.00 | 0.19 |  |
| 119 | Sion | -0.20 | 0.39 | 0.59 |  |
| 120 | Aatrox | -0.21 | 0.00 | 0.21 |  |
| 121 | Nautilus | -0.21 | 0.00 | 0.21 |  |
| 122 | Tryndamere | -0.21 | 0.00 | 0.21 |  |
| 123 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 124 | Amumu | -0.22 | 0.00 | 0.22 |  |
| 125 | Diana | -0.22 | 0.00 | 0.22 |  |
| 126 | Illaoi | -0.22 | 0.00 | 0.22 |  |
| 127 | Kassadin | -0.22 | 0.00 | 0.22 |  |
| 128 | Kha'Zix | -0.22 | 0.00 | 0.22 |  |
| 129 | Leona | -0.22 | 0.00 | 0.22 |  |
| 130 | Locke | -0.22 | 0.00 | 0.22 |  |
| 131 | Renekton | -0.22 | 0.00 | 0.22 |  |
| 132 | Sejuani | -0.22 | 0.00 | 0.22 |  |
| 133 | Sett | -0.22 | 0.00 | 0.22 |  |
| 134 | Shyvana | -0.22 | 0.00 | 0.22 |  |
| 135 | Quinn | -0.23 | 0.00 | 0.23 |  |
| 136 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 137 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 138 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 139 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 140 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 141 | Pyke | -0.33 | 0.00 | 0.33 |  |
| 142 | Xerath | -0.33 | 0.00 | 0.33 |  |
| 143 | Rammus | -0.35 | 0.22 | 0.57 |  |
| 144 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 145 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 146 | Viego | -0.35 | 0.00 | 0.35 |  |
| 147 | Mordekaiser | -0.36 | 0.05 | 0.41 |  |
| 148 | Skarner | -0.37 | 0.07 | 0.44 |  |
| 149 | Shen | -0.38 | 0.22 | 0.60 |  |
| 150 | Karthus | -0.39 | 0.00 | 0.39 |  |
| 151 | Janna | -0.40 | 0.00 | 0.40 |  |
| 152 | Darius | -0.41 | 0.00 | 0.41 |  |
| 153 | Trundle | -0.41 | 0.00 | 0.41 |  |
| 154 | Yorick | -0.41 | 0.00 | 0.41 |  |
| 155 | Gragas | -0.42 | 0.00 | 0.42 |  |
| 156 | Poppy | -0.42 | 0.00 | 0.42 |  |
| 157 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 158 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 159 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 160 | Rumble | -0.44 | 0.00 | 0.44 |  |
| 161 | Singed | -0.44 | 0.00 | 0.44 |  |
| 162 | Taric | -0.44 | 0.00 | 0.44 |  |
| 163 | Warwick | -0.46 | 0.39 | 0.85 |  |
| 164 | Fiddlesticks | -0.47 | 0.00 | 0.47 |  |
| 165 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 166 | Katarina | -0.50 | 0.00 | 0.50 |  |
| 167 | Naafiri | -0.56 | 0.00 | 0.56 |  |
| 168 | Vi | -0.65 | 0.00 | 0.65 |  |
| 169 | Tahm Kench | -0.71 | 0.00 | 0.71 |  |
| 170 | Zac | -0.71 | 0.00 | 0.71 |  |
| 171 | Galio | -0.74 | 0.00 | 0.74 |  |
| 172 | Nunu & Willump | -0.76 | 0.17 | 0.93 |  |
