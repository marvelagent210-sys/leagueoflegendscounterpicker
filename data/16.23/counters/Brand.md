# Counters to Brand (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Brand: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Brand wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Brand --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.84 |
| 2 | Sylas | +0.87 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.28 |
| 3 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +1.00 |
| 4 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.41 |
| 5 | Nasus | +0.85 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.95 |
| 6 | Yasuo | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.62 |
| 7 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.73 |
| 8 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.89 |
| 9 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.34 |
| 10 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +1.00 |
| 11 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.64 |
| 12 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.78 |
| 13 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.82 |
| 14 | Gragas | +0.83 | +0.97 | +0.97 | +1.00 | +0.24 | +1.00 | +0.20 |
| 15 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.47 |
| 16 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.95 |
| 17 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.57 |
| 18 | Smolder | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.51 |
| 19 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.39 |
| 20 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.49 |
| 21 | Vel'Koz | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.07 |
| 22 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.36 |
| 23 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.51 |
| 24 | Ashe | +0.82 | +0.91 | +1.00 | +1.00 | +0.06 | +1.00 | +0.57 |
| 25 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.20 |
| 26 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +0.85 | +0.54 |
| 27 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.05 |
| 28 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.42 |
| 29 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 30 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.23 |
| 31 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.03 |
| 32 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 33 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.12 |
| 34 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.37 |
| 35 | Ziggs | +0.81 | +1.00 | +1.00 | +0.89 | +0.17 | +1.00 | +0.11 |
| 36 | Caitlyn | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.02 |
| 37 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.06 |
| 38 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +0.82 | +0.58 |
| 39 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.19 |
| 40 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.15 |
| 41 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.41 |
| 42 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.41 |
| 43 | Gwen | +0.80 | +0.89 | +0.88 | +1.00 | +0.10 | +1.00 | +0.86 |
| 44 | Mordekaiser | +0.80 | +1.00 | +0.93 | +1.00 | −0.04 | +1.00 | +0.48 |
| 45 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.36 |
| 46 | Corki | +0.80 | +0.95 | +1.00 | +1.00 | +0.04 | +1.00 | +0.06 |
| 47 | Aurora | +0.79 | +1.00 | +0.99 | +1.00 | +0.03 | – | +0.28 |
| 48 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.07 |
| 49 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.10 |
| 50 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.06 |
| 51 | Zilean | +0.79 | +0.96 | +0.98 | +1.00 | +0.06 | – | +0.27 |
| 52 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +0.30 | +0.79 |
| 53 | Milio | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.11 |
| 54 | Quinn | +0.78 | +1.00 | +0.95 | +1.00 | +0.02 | – | +0.25 |
| 55 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.18 |
| 56 | Samira | +0.78 | +0.98 | +1.00 | +0.99 | +0.03 | – | +0.02 |
| 57 | Cho'Gath | +0.77 | +1.00 | +1.00 | +0.98 | −0.05 | +0.87 | −0.11 |
| 58 | Gnar | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | +0.49 | +0.47 |
| 59 | Twisted Fate | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.15 |
| 60 | Zac | +0.76 | +0.94 | +0.93 | +0.93 | +0.06 | +0.91 | +0.00 |
| 61 | Rek'Sai | +0.74 | +1.00 | +0.69 | +1.00 | +0.02 | +1.00 | +0.25 |
| 62 | Rumble | +0.74 | +0.97 | +0.91 | +0.98 | −0.01 | +0.43 | +0.60 |
| 63 | Twitch | +0.71 | +1.00 | +1.00 | +0.65 | +0.03 | – | +0.14 |
| 64 | Leona | +0.70 | +0.70 | +0.99 | +0.91 | −0.02 | +0.94 | +0.12 |
| 65 | Maokai | +0.70 | +1.00 | +0.56 | +1.00 | −0.02 | +1.00 | +0.17 |
| 66 | Rell | +0.68 | +0.97 | +0.63 | +0.97 | +0.11 | +0.64 | +0.01 |
| 67 | Sion | +0.65 | +0.68 | +0.73 | +0.92 | −0.03 | +0.98 | +0.35 |
| 68 | Rengar | +0.61 | +0.34 | +1.00 | +1.00 | +0.45 | −0.21 | +0.52 |
| 69 | Fiddlesticks | +0.61 | +0.47 | +0.90 | +1.00 | +0.00 | – | +0.12 |
| 70 | Malphite | +0.57 | −0.02 | +1.00 | +1.00 | +0.01 | +1.00 | +0.42 |
| 71 | Annie | +0.56 | +0.73 | +0.42 | +1.00 | +0.05 | – | +0.18 |
| 72 | Ezreal | +0.56 | +0.70 | +0.43 | +0.99 | −0.01 | +0.73 | +0.03 |
| 73 | Draven | +0.55 | +0.97 | +1.00 | −0.03 | +0.02 | – | +0.11 |
| 74 | Hwei | +0.55 | +0.84 | +0.89 | +0.28 | +0.03 | – | +0.04 |
| 75 | Nilah | +0.44 | +0.38 | +0.40 | +1.00 | −0.06 | +0.37 | +0.34 |
| 76 | Darius | +0.43 | +0.57 | −0.11 | +1.00 | −0.02 | +1.00 | +0.35 |
| 77 | Sona | +0.42 | +1.00 | +1.00 | −1.00 | +0.04 | +1.00 | +0.33 |
| 78 | Jinx | +0.41 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | −0.03 |
| 79 | Wukong | +0.39 | +1.00 | −0.26 | +1.00 | −0.08 | −0.10 | +0.59 |
| 80 | Irelia | +0.39 | +0.19 | +1.00 | +0.47 | +0.02 | −0.20 | +0.36 |
| 81 | Shen | +0.36 | +0.54 | −0.01 | +1.00 | +0.08 | +0.03 | +0.24 |
| 82 | Sett | +0.36 | +1.00 | −0.84 | +1.00 | −0.04 | +1.00 | +0.50 |
| 83 | Janna | +0.34 | +0.86 | +0.87 | −0.95 | +0.07 | +0.86 | +0.08 |
| 84 | Zoe | +0.34 | +1.00 | +1.00 | −1.00 | +0.05 | – | −0.02 |
| 85 | Braum | +0.32 | +0.11 | +0.47 | +0.81 | −0.02 | +0.04 | +0.23 |
| 86 | Varus | +0.31 | +1.00 | +0.86 | −1.00 | +0.04 | – | +0.24 |
| 87 | Malzahar | +0.31 | +0.89 | +1.00 | −1.00 | +0.00 | – | +0.07 |
| 88 | Azir | +0.30 | +1.00 | +0.83 | −1.00 | +0.01 | – | +0.22 |
| 89 | Xayah | +0.30 | +1.00 | +0.79 | −1.00 | +0.02 | – | +0.39 |
| 90 | Mel | +0.29 | +0.83 | +0.94 | −1.00 | +0.06 | – | +0.14 |
| 91 | Neeko | +0.27 | +0.79 | +0.91 | −0.94 | +0.03 | – | +0.03 |
| 92 | Karma | +0.26 | +0.56 | +0.91 | −0.69 | +0.02 | – | +0.13 |
| 93 | Xin Zhao | +0.25 | +0.26 | −0.51 | +1.00 | +0.02 | +1.00 | +0.15 |
| 94 | Singed | +0.23 | +1.00 | −0.87 | +1.00 | −0.01 | −0.20 | +0.35 |
| 95 | Orianna | +0.23 | +0.83 | −0.81 | +0.86 | +0.02 | +0.31 | +0.25 |
| 96 | Sivir | +0.22 | +0.72 | +0.80 | −0.98 | −0.02 | – | +0.28 |
| 97 | Bel'Veth | +0.21 | +0.02 | −0.35 | +1.00 | −0.05 | +1.00 | −0.05 |
| 98 | Nami | +0.19 | +0.57 | +0.90 | −1.00 | +0.05 | – | −0.01 |
| 99 | Zeri | +0.18 | +0.29 | +1.00 | −1.00 | +0.04 | – | +0.69 |
| 100 | Miss Fortune | +0.18 | +0.61 | +0.82 | −1.00 | +0.06 | +0.03 | +0.19 |
| 101 | Warwick | +0.17 | +0.56 | −1.00 | +1.00 | −0.17 | +1.00 | +0.12 |
| 102 | Tahm Kench | +0.16 | +0.17 | +0.16 | +0.20 | +0.11 | +0.20 | +0.04 |
| 103 | Kai'Sa | +0.14 | +0.66 | +0.65 | −1.00 | −0.01 | – | +0.04 |
| 104 | Taric | +0.13 | +0.16 | +0.05 | +0.29 | +0.03 | +0.08 | +0.11 |
| 105 | Thresh | +0.07 | −0.05 | −0.07 | +0.57 | −0.07 | −0.04 | +0.06 |
| 106 | Anivia | +0.05 | −0.08 | −0.06 | +0.27 | −0.02 | +0.22 | +0.24 |
| 107 | Riven | +0.02 | −0.87 | −0.30 | +1.00 | +0.01 | +1.00 | +0.28 |
| 108 | Ornn | +0.02 | +0.00 | −0.00 | +0.11 | −0.05 | +0.01 | +0.09 |
| 109 | Skarner | +0.02 | −0.78 | +0.49 | +1.00 | −0.09 | −1.00 | +0.12 |
| 110 | Lillia | −0.01 | +0.21 | +0.08 | −0.47 | −0.03 | −0.03 | +0.32 |
| 111 | Vladimir | −0.02 | −0.05 | +0.08 | −0.23 | −0.07 | +0.24 | +0.19 |
| 112 | Urgot | −0.02 | −0.07 | −0.05 | +0.04 | +0.03 | −0.09 | +0.12 |
| 113 | Fizz | −0.04 | −0.90 | +1.00 | −0.81 | −0.11 | +1.00 | +0.35 |
| 114 | Garen | −0.05 | +1.00 | −0.42 | −1.00 | +0.04 | −0.14 | +0.38 |
| 115 | Nidalee | −0.06 | +0.11 | +0.28 | −0.73 | −0.01 | – | −0.12 |
| 116 | Kassadin | −0.08 | +1.00 | −1.00 | −0.96 | −0.08 | +1.00 | +0.45 |
| 117 | Zaahen | −0.11 | +0.06 | −0.73 | −0.06 | −0.00 | +0.47 | +0.39 |
| 118 | Zyra | −0.13 | +0.35 | −0.04 | −1.00 | +0.05 | – | −0.00 |
| 119 | Rakan | −0.13 | −0.53 | −0.81 | +0.67 | −0.01 | +0.54 | +0.36 |
| 120 | Briar | −0.13 | −0.88 | −0.88 | +1.00 | +0.00 | +1.00 | +0.13 |
| 121 | Viego | −0.16 | −0.97 | −0.93 | +1.00 | −0.14 | +1.00 | +0.70 |
| 122 | Kennen | −0.17 | −0.63 | −0.57 | +0.62 | +0.01 | – | +0.36 |
| 123 | Lux | −0.20 | −0.14 | +0.18 | −1.00 | +0.01 | – | +0.15 |
| 124 | Veigar | −0.24 | −0.01 | −0.06 | −1.00 | +0.01 | – | −0.01 |
| 125 | Karthus | −0.26 | −0.18 | −0.11 | −0.89 | +0.04 | −0.16 | +0.10 |
| 126 | Kayn | −0.29 | −0.03 | −0.66 | −0.90 | −0.08 | +0.64 | +0.23 |
| 127 | Elise | −0.30 | −0.96 | −0.91 | +1.00 | +0.03 | – | −0.05 |
| 128 | Amumu | −0.32 | −0.03 | −0.17 | −1.00 | +0.01 | −0.92 | +0.30 |
| 129 | Illaoi | −0.39 | −0.68 | −0.22 | −0.45 | −0.04 | −0.66 | −0.10 |
| 130 | Yone | −0.42 | −1.00 | +0.05 | −0.38 | −0.14 | −0.86 | +0.03 |
| 131 | Yunara | −0.43 | −0.68 | −0.71 | −1.00 | +0.06 | +1.00 | +0.13 |
| 132 | Evelynn | −0.44 | −0.22 | −0.59 | −1.00 | +0.03 | −0.57 | +0.25 |
| 133 | Aatrox | −0.47 | −0.46 | −0.41 | −0.82 | −0.15 | −0.63 | +0.00 |
| 134 | Locke | −0.50 | +0.16 | −1.00 | −1.00 | −0.08 | −1.00 | +0.35 |
| 135 | Akali | −0.52 | −0.79 | −0.56 | −0.60 | −0.03 | −0.74 | +0.40 |
| 136 | Xerath | −0.52 | −0.65 | −0.46 | −1.00 | +0.01 | – | +0.18 |
| 137 | Renata Glasc | −0.53 | −0.56 | −0.59 | −1.00 | +0.04 | – | +0.04 |
| 138 | Syndra | −0.57 | −0.75 | −0.57 | −1.00 | +0.06 | – | +0.20 |
| 139 | Vi | −0.67 | −1.00 | −0.42 | −1.00 | −0.13 | −1.00 | +0.13 |
| 140 | Lucian | −0.67 | −0.97 | −0.69 | −1.00 | −0.04 | – | +0.32 |
| 141 | Morgana | −0.68 | −0.82 | −0.93 | −0.94 | +0.01 | −0.58 | +0.11 |
| 142 | Bard | −0.69 | −0.95 | −0.67 | −1.00 | −0.07 | – | −0.03 |
| 143 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.23 | – | +0.05 |
| 144 | Cassiopeia | −0.74 | −0.99 | −0.90 | −1.00 | +0.04 | – | −0.04 |
| 145 | Ekko | −0.74 | −0.95 | −0.86 | −0.96 | −0.04 | −0.99 | +0.10 |
| 146 | Pantheon | −0.74 | −0.95 | −0.95 | −0.95 | +0.09 | −0.95 | +0.04 |
| 147 | Akshan | −0.74 | −0.96 | −0.95 | −1.00 | −0.02 | – | +0.21 |
| 148 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | −0.99 | +0.51 |
| 149 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.06 |
| 150 | Ambessa | −0.75 | −0.94 | −1.00 | −0.97 | −0.03 | −0.89 | +0.36 |
| 151 | Naafiri | −0.76 | −0.93 | −1.00 | −1.00 | +0.04 | −1.00 | +0.35 |
| 152 | Seraphine | −0.76 | −0.97 | −0.97 | −1.00 | −0.02 | – | +0.02 |
| 153 | Ryze | −0.77 | −0.95 | −1.00 | −1.00 | +0.01 | – | −0.09 |
| 154 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.17 |
| 155 | Vex | −0.77 | −1.00 | −0.99 | −1.00 | −0.01 | – | +0.13 |
| 156 | Viktor | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.15 |
| 157 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −0.90 | +0.07 |
| 158 | Sejuani | −0.78 | −0.94 | −1.00 | −1.00 | −0.07 | −1.00 | +0.37 |
| 159 | Soraka | −0.78 | −0.93 | −0.98 | −1.00 | +0.04 | −1.00 | −0.13 |
| 160 | Shaco | −0.78 | −0.97 | −0.96 | −1.00 | −0.07 | −1.00 | +0.21 |
| 161 | Nunu & Willump | −0.78 | −1.00 | −0.98 | −1.00 | +0.04 | −1.00 | +0.13 |
| 162 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.04 |
| 163 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.59 |
| 164 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −0.93 | +0.26 |
| 165 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.50 |
| 166 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.25 |
| 167 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.22 |
| 168 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.19 |
| 169 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.23 |
| 170 | Blitzcrank | −0.79 | −1.00 | −0.99 | −1.00 | +0.03 | −1.00 | −0.01 |
| 171 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.11 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.01 |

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
