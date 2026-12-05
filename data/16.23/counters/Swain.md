# Counters to Swain (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Swain: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Swain wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Swain --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +1.00 |
| 2 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +1.00 |
| 3 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.61 |
| 4 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.93 |
| 5 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.55 |
| 6 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.88 |
| 7 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +1.00 |
| 8 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.44 |
| 9 | Poppy | +0.82 | +1.00 | +1.00 | +0.99 | +0.10 | +1.00 | +0.16 |
| 10 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.42 |
| 11 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.51 |
| 12 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.56 |
| 13 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.35 |
| 14 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.74 |
| 15 | Bel'Veth | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.52 |
| 16 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.83 |
| 17 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.26 |
| 18 | Wukong | +0.81 | +1.00 | +0.95 | +1.00 | −0.01 | +0.95 | +0.64 |
| 19 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.29 |
| 20 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.62 |
| 21 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.57 |
| 22 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.27 |
| 23 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.13 |
| 24 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.33 |
| 25 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.32 |
| 26 | Nilah | +0.79 | +1.00 | +1.00 | +0.94 | −0.09 | +1.00 | +0.39 |
| 27 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.31 |
| 28 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.32 |
| 29 | Sion | +0.79 | +1.00 | +1.00 | +0.94 | −0.10 | +1.00 | +0.33 |
| 30 | Maokai | +0.79 | +0.95 | +0.97 | +1.00 | +0.02 | +0.97 | +0.17 |
| 31 | Aatrox | +0.78 | +1.00 | +0.96 | +1.00 | −0.13 | +0.96 | +0.16 |
| 32 | Braum | +0.77 | +0.93 | +1.00 | +1.00 | −0.08 | +1.00 | +0.03 |
| 33 | Kindred | +0.76 | +1.00 | +0.89 | +1.00 | +0.06 | – | +0.13 |
| 34 | Aphelios | +0.76 | +1.00 | +0.96 | +1.00 | −0.05 | – | +0.03 |
| 35 | Cho'Gath | +0.76 | +0.99 | +0.93 | +1.00 | −0.09 | +0.93 | −0.01 |
| 36 | Mordekaiser | +0.75 | +1.00 | +1.00 | +0.76 | −0.02 | +1.00 | −0.01 |
| 37 | Corki | +0.73 | +0.99 | +0.85 | +0.84 | +0.21 | – | +0.05 |
| 38 | Ashe | +0.71 | +0.70 | +1.00 | +1.00 | −0.03 | – | +0.30 |
| 39 | Gangplank | +0.68 | +0.35 | +1.00 | +1.00 | −0.01 | +1.00 | +0.83 |
| 40 | Twisted Fate | +0.59 | +0.82 | +0.57 | +1.00 | −0.09 | – | −0.06 |
| 41 | Zeri | +0.59 | +0.65 | +0.69 | +0.95 | −0.17 | – | +0.65 |
| 42 | Yone | +0.57 | +1.00 | +0.30 | +1.00 | −0.08 | +0.30 | +0.48 |
| 43 | Rumble | +0.56 | +0.88 | +0.36 | +0.98 | −0.10 | +0.36 | +0.66 |
| 44 | Sylas | +0.51 | +1.00 | +0.43 | +0.41 | +0.18 | +0.43 | −0.01 |
| 45 | Kled | +0.48 | +1.00 | +0.86 | −0.42 | −0.05 | +0.86 | +0.36 |
| 46 | Rek'Sai | +0.47 | +0.94 | +0.11 | +0.95 | −0.04 | +0.11 | +0.16 |
| 47 | Kai'Sa | +0.45 | −0.15 | +0.91 | +1.00 | −0.06 | – | +0.50 |
| 48 | Briar | +0.43 | −0.48 | +1.00 | +1.00 | −0.14 | +1.00 | +0.43 |
| 49 | Rengar | +0.38 | −0.91 | +1.00 | +1.00 | +0.30 | +1.00 | +0.19 |
| 50 | Garen | +0.36 | −0.85 | +1.00 | +1.00 | +0.02 | +1.00 | +0.38 |
| 51 | Teemo | +0.35 | +0.23 | +0.22 | +1.00 | −0.03 | – | +0.18 |
| 52 | Ivern | +0.34 | +1.00 | −0.52 | +1.00 | −0.03 | – | −0.17 |
| 53 | Viego | +0.33 | −0.94 | +1.00 | +0.94 | −0.04 | +1.00 | +0.65 |
| 54 | Rakan | +0.24 | −0.95 | +1.00 | +0.48 | +0.08 | +1.00 | +0.34 |
| 55 | Kennen | +0.23 | +0.62 | −0.13 | +0.33 | +0.02 | – | +0.26 |
| 56 | Varus | +0.22 | −0.89 | +0.89 | +1.00 | −0.05 | – | +0.14 |
| 57 | Vi | +0.21 | −0.86 | +0.70 | +1.00 | −0.20 | +0.70 | +0.25 |
| 58 | Leona | +0.20 | −0.91 | +0.71 | +0.93 | −0.05 | +0.71 | +0.06 |
| 59 | Master Yi | +0.20 | +0.63 | −0.36 | +0.63 | −0.03 | −0.36 | +0.95 |
| 60 | Smolder | +0.15 | −1.00 | +0.80 | +0.85 | +0.08 | – | +0.13 |
| 61 | Diana | +0.11 | +0.10 | +0.14 | +0.10 | +0.07 | +0.14 | +0.14 |
| 62 | Yorick | +0.10 | +0.06 | +0.10 | +0.13 | +0.02 | +0.10 | +0.40 |
| 63 | Sejuani | +0.10 | −0.96 | +0.53 | +0.73 | −0.08 | +0.53 | +0.35 |
| 64 | Taric | +0.05 | +0.09 | +0.02 | +0.05 | +0.01 | +0.02 | +0.10 |
| 65 | Riven | +0.04 | −0.86 | +0.18 | +1.00 | −0.19 | +0.18 | +0.34 |
| 66 | Renekton | +0.02 | +0.02 | +0.02 | +0.07 | −0.10 | +0.02 | +0.23 |
| 67 | Zac | +0.01 | +0.02 | +0.02 | +0.13 | −0.11 | +0.02 | −0.15 |
| 68 | Irelia | +0.01 | −1.00 | +0.19 | +0.98 | −0.06 | +0.19 | +0.10 |
| 69 | Tahm Kench | −0.01 | −0.01 | −0.04 | +0.06 | −0.05 | −0.04 | −0.01 |
| 70 | Senna | −0.01 | +0.99 | −0.62 | −0.53 | −0.01 | – | +0.04 |
| 71 | Ambessa | −0.04 | +1.00 | −0.51 | −0.51 | −0.13 | −0.51 | +0.24 |
| 72 | Singed | −0.07 | −0.07 | −0.13 | −0.08 | −0.01 | −0.13 | +0.23 |
| 73 | Fizz | −0.09 | −0.49 | −0.50 | +0.95 | +0.01 | −0.50 | +0.33 |
| 74 | Rell | −0.12 | −0.16 | −0.17 | −0.17 | +0.10 | −0.17 | −0.04 |
| 75 | Shen | −0.15 | −0.20 | −0.21 | −0.15 | −0.03 | −0.21 | +0.18 |
| 76 | Kalista | −0.18 | −0.21 | −0.96 | +0.64 | −0.02 | – | +0.17 |
| 77 | Ornn | −0.18 | −0.18 | −0.22 | −0.24 | −0.06 | −0.22 | −0.08 |
| 78 | Nunu & Willump | −0.19 | −0.20 | −0.27 | −0.20 | −0.06 | −0.27 | +0.12 |
| 79 | Gnar | −0.22 | +0.13 | +0.17 | −1.00 | −0.07 | −1.00 | +0.37 |
| 80 | Skarner | −0.23 | −0.20 | −1.00 | +0.83 | −0.03 | −1.00 | +0.13 |
| 81 | Tristana | −0.25 | −0.40 | −0.66 | −0.70 | +0.16 | +1.00 | +0.64 |
| 82 | Pantheon | −0.27 | −0.92 | −0.63 | +1.00 | −0.14 | −0.63 | +0.07 |
| 83 | Graves | −0.27 | +0.61 | −0.69 | −1.00 | +0.12 | −0.69 | +0.08 |
| 84 | Anivia | −0.29 | −0.34 | −0.35 | −0.34 | −0.15 | – | +0.01 |
| 85 | Samira | −0.35 | −1.00 | −1.00 | +0.93 | −0.05 | – | +0.20 |
| 86 | Annie | −0.37 | −0.27 | −0.69 | −0.55 | −0.01 | −0.35 | +0.21 |
| 87 | Illaoi | −0.41 | −1.00 | −1.00 | +0.89 | −0.08 | −1.00 | +0.38 |
| 88 | Jayce | −0.45 | −0.33 | −0.33 | −0.97 | −0.09 | −1.00 | +0.51 |
| 89 | Karthus | −0.45 | −0.50 | −0.80 | −0.41 | −0.01 | – | +0.02 |
| 90 | Yunara | −0.46 | −0.97 | −0.63 | −0.01 | −0.07 | – | +0.06 |
| 91 | Thresh | −0.48 | −1.00 | −1.00 | +0.41 | −0.12 | – | +0.10 |
| 92 | Rammus | −0.48 | +0.12 | −0.92 | −1.00 | −0.02 | −0.92 | +0.28 |
| 93 | Kayn | −0.48 | −0.98 | −0.38 | −0.38 | −0.20 | −0.38 | +0.08 |
| 94 | Lulu | −0.48 | −0.94 | −1.00 | +0.25 | −0.00 | – | +0.04 |
| 95 | Caitlyn | −0.48 | −0.65 | −0.40 | −0.89 | −0.01 | −0.42 | +0.00 |
| 96 | Xayah | −0.50 | −0.67 | −0.30 | −1.00 | −0.11 | – | +0.28 |
| 97 | Draven | −0.50 | −0.88 | −0.05 | −1.00 | −0.06 | – | −0.10 |
| 98 | Zilean | −0.50 | −1.00 | −0.06 | −1.00 | +0.04 | – | +0.20 |
| 99 | Sett | −0.51 | −0.94 | −1.00 | +0.35 | −0.07 | −1.00 | +0.34 |
| 100 | Aurora | −0.59 | −0.40 | −1.00 | −0.99 | +0.03 | – | +0.18 |
| 101 | Ezreal | −0.60 | −1.00 | −0.36 | −1.00 | −0.01 | – | +0.06 |
| 102 | Quinn | −0.66 | −1.00 | −0.63 | −1.00 | +0.07 | – | +0.08 |
| 103 | Neeko | −0.69 | −1.00 | −0.77 | −1.00 | +0.05 | – | +0.19 |
| 104 | Akali | −0.70 | −1.00 | −0.99 | −0.46 | −0.08 | −0.99 | +0.06 |
| 105 | Twitch | −0.70 | −1.00 | −0.69 | −1.00 | −0.04 | – | −0.04 |
| 106 | Orianna | −0.70 | −0.87 | −0.87 | −1.00 | −0.05 | – | +0.26 |
| 107 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.35 | – | +0.03 |
| 108 | Heimerdinger | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.29 |
| 109 | Jhin | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.02 |
| 110 | Milio | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.23 |
| 111 | Mel | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.09 |
| 112 | Azir | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.47 |
| 113 | Ziggs | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.21 |
| 114 | Sona | −0.77 | −1.00 | −0.95 | −1.00 | −0.06 | – | +0.14 |
| 115 | Vel'Koz | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.02 |
| 116 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.45 |
| 117 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.09 |
| 118 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.20 |
| 119 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.11 |
| 120 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.13 |
| 121 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.14 |
| 122 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.06 |
| 123 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.07 |
| 124 | Morgana | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.24 |
| 125 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.18 |
| 126 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.16 |
| 127 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.15 |
| 128 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.05 |
| 129 | Alistar | −0.78 | −1.00 | −0.97 | −1.00 | +0.02 | −0.97 | +0.08 |
| 130 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.09 |
| 131 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.07 |
| 132 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.34 |
| 133 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.10 |
| 134 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 135 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.13 |
| 136 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.32 |
| 137 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.04 |
| 138 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.05 |
| 139 | Hwei | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.10 |
| 140 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.49 |
| 141 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 142 | Brand | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.06 |
| 143 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.13 |
| 144 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.15 |
| 145 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.02 |
| 146 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.12 |
| 147 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.05 |
| 148 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.06 |
| 149 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.12 |
| 150 | Jinx | −0.79 | −0.99 | −1.00 | −1.00 | −0.05 | – | −0.15 |
| 151 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.03 |
| 152 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.19 |
| 153 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.10 |
| 154 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.31 |
| 155 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.42 |
| 156 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.14 |
| 157 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.14 |
| 158 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.03 |
| 159 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.05 |
| 160 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.39 |
| 161 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.08 |
| 162 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.07 |
| 163 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.22 |
| 164 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.01 |
| 165 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.15 |
| 166 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.14 |
| 167 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.00 |
| 168 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.14 |
| 169 | Gragas | −0.82 | −0.98 | −1.00 | −1.00 | −0.14 | −1.00 | −0.06 |
| 170 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.18 |
| 171 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.06 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.02 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Swain's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Swain's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Swain` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +1.02)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Swain's Nevermove. Untargetable for 0.75 s; Nevermove takes 1.01 s to land, enough to react. (Fizz E Playful → Swain E Nevermove)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Swain's Demonflare. Untargetable for 0.75 s; Demonflare takes 0.25 s to land, enough to react. (Fizz E Playful → Swain R Demonflare)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Swain's Demonic Ascension. Untargetable for 0.75 s; Demonic Ascension takes 0.5 s to land, enough to react. (Fizz E Playful → Swain R Demonic Ascension)
- Watch out: Swain's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 2. Maokai (net +0.89)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Swain's Nevermove. Untargetable for 1.4 s; Nevermove takes 1.01 s to land, enough to react. (Maokai W Twisted Advance → Swain E Nevermove)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Swain's Demonic Ascension. Untargetable for 1.4 s; Demonic Ascension takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Swain R Demonic Ascension)
- **0.48** untargetable: Twisted Advance makes Maokai untargetable, dodging Swain's Demonflare. Untargetable for 1.4 s; Demonflare takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Swain R Demonflare)
- Watch out: Swain's basic attacks reach 400 units farther than Maokai's (525 vs 125 attack range).

#### 3. Kayle (net +0.85)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Swain's Demonic Ascension. Invulnerable for 2.5 s, long enough to use ahead of Demonic Ascension. (Kayle R Divine Judgment → Swain R Demonic Ascension)
- **0.18** range: Kayle's basic attacks reach 100 units farther than Swain's (625 vs 525 attack range). Swain has no dash or blink to close the gap. (Kayle basic attacks → Swain basic attacks)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Swain's Nevermove (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Nevermove. (Kayle R Divine Judgment → Swain E Nevermove)

#### 4. Braum (net +0.84)

- **0.70** projectile block: Unbreakable blocks Swain's Nevermove, a projectile. Unbreakable for 4 s, long enough to use ahead of Nevermove. (Braum E Unbreakable → Swain E Nevermove)
- **0.55** projectile block: Unbreakable blocks Swain's Demonflare, a projectile. Unbreakable for 4 s, long enough to use ahead of Demonflare. (Braum E Unbreakable → Swain R Demonflare)
- **0.29** projectile block: Unbreakable blocks Swain's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Swain basic attacks)
- Watch out: Swain's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 5. Fiora (net +0.82)

- **0.64** parry: Riposte parries Swain's Nevermove and stuns back. Parry for 0.75 s; Nevermove takes 1.01 s to land, enough to react. Negating Nevermove's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Swain E Nevermove)
- **0.55** parry: Riposte parries Swain's Demonic Ascension. Parry for 0.75 s; Demonic Ascension takes 0.5 s to land, enough to react. (Fiora W Riposte → Swain R Demonic Ascension)
- **0.39** parry: Riposte parries Swain's Demonflare. Parry for 0.75 s; Demonflare takes 0.25 s to land, enough to react. (Fiora W Riposte → Swain R Demonflare)
- Watch out: Swain's basic attacks reach 375 units farther than Fiora's (525 vs 150 attack range).

#### 6. Aurora (net +0.78)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Swain's Demonic Ascension. Untargetable for 0.4 s; Demonic Ascension takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Swain R Demonic Ascension)
- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Swain's Nevermove. Untargetable for 0.4 s; Nevermove takes 1.01 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Swain E Nevermove)
- **0.25** untargetable: Between Worlds makes Aurora untargetable, dodging Swain's Demonflare. Untargetable for 0.4 s; Demonflare takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Swain R Demonflare)

#### 7. Bard (net +0.78)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Swain's Demonic Ascension. Untargetable for 2.5 s, long enough to use ahead of Demonic Ascension. (Bard R Tempered Fate → Swain R Demonic Ascension)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Swain's Nevermove. Untargetable for 2.5 s, long enough to use ahead of Nevermove. (Bard R Tempered Fate → Swain E Nevermove)
- **0.25** untargetable: Tempered Fate makes Bard untargetable, dodging Swain's Demonflare. Untargetable for 2.5 s, long enough to use ahead of Demonflare. (Bard R Tempered Fate → Swain R Demonflare)

#### 8. Lissandra (net +0.78)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Swain's Demonic Ascension. Untargetable for 2.5 s, long enough to use ahead of Demonic Ascension. (Lissandra R Frozen Tomb → Swain R Demonic Ascension)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Swain's Nevermove. Untargetable for 2.5 s, long enough to use ahead of Nevermove. (Lissandra R Frozen Tomb → Swain E Nevermove)
- **0.25** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Swain's Demonflare. Untargetable for 2.5 s, long enough to use ahead of Demonflare. (Lissandra R Frozen Tomb → Swain R Demonflare)

#### 9. Xayah (net +0.77)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Swain's Demonic Ascension. Untargetable for 1.5 s, long enough to use ahead of Demonic Ascension. (Xayah R Featherstorm → Swain R Demonic Ascension)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Swain's Nevermove. Untargetable for 1.5 s, long enough to use ahead of Nevermove. (Xayah R Featherstorm → Swain E Nevermove)
- **0.25** untargetable: Featherstorm makes Xayah untargetable, dodging Swain's Demonflare. Untargetable for 1.5 s, long enough to use ahead of Demonflare. (Xayah R Featherstorm → Swain R Demonflare)

#### 10. Vladimir (net +0.76)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Swain's Demonic Ascension. Untargetable for 2 s, long enough to use ahead of Demonic Ascension. (Vladimir W Sanguine Pool → Swain R Demonic Ascension)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Swain's Nevermove. Untargetable for 2 s, long enough to use ahead of Nevermove. (Vladimir W Sanguine Pool → Swain E Nevermove)
- **0.39** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Swain's Demonflare. Untargetable for 2 s, long enough to use ahead of Demonflare. (Vladimir W Sanguine Pool → Swain R Demonflare)
- Watch out: Nevermove's airborne interrupts Vladimir's Tides of Blood (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +1.02 | 1.11 | 0.09 |  |
| 2 | Maokai | +0.89 | 1.10 | 0.21 |  |
| 3 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 4 | Braum | +0.84 | 1.05 | 0.21 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Fiora | +0.82 | 1.02 | 0.20 |  |
| 6 | Aurora | +0.78 | 0.78 | 0.00 |  |
| 7 | Bard | +0.78 | 0.78 | 0.00 |  |
| 8 | Lissandra | +0.78 | 0.78 | 0.00 |  |
| 9 | Xayah | +0.77 | 0.77 | 0.00 |  |
| 10 | Vladimir | +0.76 | 0.92 | 0.16 |  |
| 11 | Gwen | +0.70 | 0.90 | 0.20 |  |
| 12 | Camille | +0.69 | 0.79 | 0.10 |  |
| 13 | Samira | +0.69 | 0.69 | 0.00 | projectile block (Blade Whirl) |
| 14 | Rek'Sai | +0.67 | 0.79 | 0.12 |  |
| 15 | Yasuo | +0.66 | 0.78 | 0.12 | projectile block (Wind Wall) |
| 16 | Mel | +0.66 | 0.66 | 0.00 | projectile block (Rebuttal) |
| 17 | Yuumi | +0.65 | 1.11 | 0.46 |  |
| 18 | Evelynn | +0.64 | 0.78 | 0.14 |  |
| 19 | Shaco | +0.64 | 0.78 | 0.14 |  |
| 20 | Zed | +0.63 | 0.77 | 0.14 |  |
| 21 | Master Yi | +0.59 | 1.00 | 0.41 |  |
| 22 | Udyr | +0.59 | 0.80 | 0.21 |  |
| 23 | Morgana | +0.54 | 0.62 | 0.08 |  |
| 24 | Sivir | +0.50 | 0.50 | 0.00 |  |
| 25 | Xin Zhao | +0.48 | 0.66 | 0.18 |  |
| 26 | Nocturne | +0.46 | 0.67 | 0.21 |  |
| 27 | Milio | +0.37 | 0.37 | 0.00 |  |
| 28 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 29 | Kled | +0.29 | 0.36 | 0.07 |  |
| 30 | Kalista | +0.29 | 0.29 | 0.00 |  |
| 31 | Teemo | +0.27 | 0.27 | 0.00 |  |
| 32 | Zaahen | +0.26 | 0.38 | 0.12 |  |
| 33 | Kayn | +0.21 | 0.78 | 0.57 |  |
| 34 | Rengar | +0.21 | 0.63 | 0.42 |  |
| 35 | Lulu | +0.19 | 0.19 | 0.00 |  |
| 36 | Varus | +0.17 | 0.28 | 0.11 |  |
| 37 | Ashe | +0.14 | 0.14 | 0.00 |  |
| 38 | Senna | +0.12 | 0.12 | 0.00 |  |
| 39 | Pantheon | +0.11 | 0.73 | 0.62 |  |
| 40 | Gangplank | +0.11 | 0.53 | 0.42 |  |
| 41 | Annie | +0.11 | 0.11 | 0.00 |  |
| 42 | Alistar | +0.10 | 0.31 | 0.21 |  |
| 43 | Anivia | +0.09 | 0.09 | 0.00 |  |
| 44 | Aphelios | +0.09 | 0.09 | 0.00 |  |
| 45 | Heimerdinger | +0.09 | 0.09 | 0.00 |  |
| 46 | Vex | +0.07 | 0.07 | 0.00 |  |
| 47 | K'Sante | +0.04 | 0.14 | 0.10 |  |
| 48 | Nilah | +0.03 | 0.19 | 0.16 |  |
| 49 | Jax | +0.01 | 0.22 | 0.21 |  |
| 50 | Singed | 0.00 | 0.42 | 0.42 |  |
| 51 | Malzahar | 0.00 | 0.40 | 0.40 |  |
| 52 | Garen | 0.00 | 0.36 | 0.36 |  |
| 53 | Malphite | 0.00 | 0.21 | 0.21 |  |
| 54 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 55 | Azir | 0.00 | 0.00 | 0.00 |  |
| 56 | Brand | 0.00 | 0.00 | 0.00 |  |
| 57 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 58 | Corki | 0.00 | 0.00 | 0.00 |  |
| 59 | Draven | 0.00 | 0.00 | 0.00 |  |
| 60 | Elise | 0.00 | 0.00 | 0.00 |  |
| 61 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 62 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 63 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 64 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 65 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 66 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 67 | Karma | 0.00 | 0.00 | 0.00 |  |
| 68 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 69 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 70 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 71 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 72 | Lux | 0.00 | 0.00 | 0.00 |  |
| 73 | Nami | 0.00 | 0.00 | 0.00 |  |
| 74 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 75 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 76 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 77 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 78 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 79 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 80 | Sona | 0.00 | 0.00 | 0.00 |  |
| 81 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 82 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 83 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 84 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 85 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 86 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 87 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 88 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 89 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 90 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 91 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 92 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 93 | Jarvan IV | -0.02 | 0.07 | 0.09 |  |
| 94 | Yone | -0.02 | 0.07 | 0.09 |  |
| 95 | Graves | -0.03 | 0.00 | 0.03 |  |
| 96 | Thresh | -0.03 | 0.00 | 0.03 |  |
| 97 | Olaf | -0.04 | 0.38 | 0.42 |  |
| 98 | Hecarim | -0.05 | 0.07 | 0.12 |  |
| 99 | Ornn | -0.05 | 0.07 | 0.12 |  |
| 100 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 101 | Volibear | -0.06 | 0.07 | 0.13 |  |
| 102 | Aurelion Sol | -0.08 | 0.00 | 0.08 |  |
| 103 | Rakan | -0.08 | 0.00 | 0.08 |  |
| 104 | Sion | -0.09 | 0.40 | 0.49 |  |
| 105 | Sylas | -0.09 | 0.00 | 0.09 |  |
| 106 | Urgot | -0.09 | 0.00 | 0.09 |  |
| 107 | Briar | -0.10 | 0.00 | 0.10 |  |
| 108 | Lillia | -0.10 | 0.00 | 0.10 |  |
| 109 | Wukong | -0.12 | 0.00 | 0.12 |  |
| 110 | Rell | -0.12 | 0.00 | 0.12 |  |
| 111 | Shyvana | -0.13 | 0.07 | 0.20 |  |
| 112 | Bel'Veth | -0.13 | 0.00 | 0.13 |  |
| 113 | Qiyana | -0.13 | 0.00 | 0.13 |  |
| 114 | Illaoi | -0.14 | 0.07 | 0.21 |  |
| 115 | Sett | -0.14 | 0.07 | 0.21 |  |
| 116 | Akali | -0.14 | 0.00 | 0.14 |  |
| 117 | Ambessa | -0.14 | 0.00 | 0.14 |  |
| 118 | Ekko | -0.14 | 0.00 | 0.14 |  |
| 119 | Lee Sin | -0.14 | 0.00 | 0.14 |  |
| 120 | Riven | -0.14 | 0.00 | 0.14 |  |
| 121 | Talon | -0.14 | 0.00 | 0.14 |  |
| 122 | Ivern | -0.15 | 0.00 | 0.15 |  |
| 123 | Irelia | -0.17 | 0.00 | 0.17 |  |
| 124 | Aatrox | -0.18 | 0.00 | 0.18 |  |
| 125 | Nautilus | -0.18 | 0.00 | 0.18 |  |
| 126 | Tryndamere | -0.18 | 0.00 | 0.18 |  |
| 127 | Quinn | -0.19 | 0.00 | 0.19 |  |
| 128 | Diana | -0.20 | 0.00 | 0.20 |  |
| 129 | Kassadin | -0.20 | 0.00 | 0.20 |  |
| 130 | Sejuani | -0.20 | 0.00 | 0.20 |  |
| 131 | Katarina | -0.21 | 0.28 | 0.49 |  |
| 132 | Nasus | -0.21 | 0.21 | 0.42 |  |
| 133 | Amumu | -0.21 | 0.00 | 0.21 |  |
| 134 | Kha'Zix | -0.21 | 0.00 | 0.21 |  |
| 135 | Leona | -0.21 | 0.00 | 0.21 |  |
| 136 | Locke | -0.21 | 0.00 | 0.21 |  |
| 137 | Renekton | -0.21 | 0.00 | 0.21 |  |
| 138 | Viego | -0.23 | 0.07 | 0.30 |  |
| 139 | Rammus | -0.27 | 0.21 | 0.48 |  |
| 140 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 141 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 142 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 143 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 144 | Pyke | -0.28 | 0.00 | 0.28 |  |
| 145 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 146 | Skarner | -0.29 | 0.10 | 0.39 |  |
| 147 | Mordekaiser | -0.31 | 0.05 | 0.36 |  |
| 148 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 149 | Warwick | -0.33 | 0.46 | 0.79 |  |
| 150 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 151 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 152 | Darius | -0.36 | 0.00 | 0.36 |  |
| 153 | Karthus | -0.36 | 0.00 | 0.36 |  |
| 154 | Trundle | -0.36 | 0.00 | 0.36 |  |
| 155 | Yorick | -0.36 | 0.00 | 0.36 |  |
| 156 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 157 | Shen | -0.38 | 0.21 | 0.59 |  |
| 158 | Taric | -0.39 | 0.00 | 0.39 |  |
| 159 | Janna | -0.40 | 0.00 | 0.40 |  |
| 160 | Poppy | -0.41 | 0.00 | 0.41 |  |
| 161 | Blitzcrank | -0.42 | 0.00 | 0.42 |  |
| 162 | Cho'Gath | -0.42 | 0.00 | 0.42 |  |
| 163 | Dr. Mundo | -0.42 | 0.00 | 0.42 |  |
| 164 | Rumble | -0.42 | 0.00 | 0.42 |  |
| 165 | Vi | -0.45 | 0.07 | 0.52 |  |
| 166 | Fiddlesticks | -0.45 | 0.00 | 0.45 |  |
| 167 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 168 | Naafiri | -0.55 | 0.00 | 0.55 |  |
| 169 | Zac | -0.65 | 0.00 | 0.65 |  |
| 170 | Tahm Kench | -0.68 | 0.00 | 0.68 |  |
| 171 | Nunu & Willump | -0.72 | 0.19 | 0.91 |  |
| 172 | Galio | -0.72 | 0.00 | 0.72 |  |
