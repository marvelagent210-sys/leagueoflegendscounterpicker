# Counters to Swain (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Swain: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Swain wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Swain --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +1.00 |
| 2 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.93 |
| 3 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.79 |
| 4 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.60 |
| 5 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.93 |
| 6 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.59 |
| 7 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.80 |
| 8 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.84 |
| 9 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +1.00 |
| 10 | Darius | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.47 |
| 11 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +1.00 |
| 12 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.19 |
| 13 | Garen | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.38 |
| 14 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.60 |
| 15 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.55 |
| 16 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.39 |
| 17 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.65 |
| 18 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.56 |
| 19 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.12 |
| 20 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.26 |
| 21 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.36 |
| 22 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.71 |
| 23 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.43 |
| 24 | Maokai | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.20 |
| 25 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.41 |
| 26 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.55 |
| 27 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.51 |
| 28 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.22 |
| 29 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.35 |
| 30 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.36 |
| 31 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.49 |
| 32 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.02 |
| 33 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.31 |
| 34 | Nilah | +0.79 | +1.00 | +1.00 | +0.91 | −0.10 | +1.00 | +0.45 |
| 35 | Rakan | +0.78 | +0.94 | +0.99 | +0.85 | +0.09 | +0.99 | +0.36 |
| 36 | Ashe | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.19 |
| 37 | Braum | +0.77 | +0.99 | +0.95 | +1.00 | −0.08 | +0.95 | +0.04 |
| 38 | Aatrox | +0.76 | +0.99 | +0.93 | +1.00 | −0.14 | +0.93 | +0.15 |
| 39 | Aphelios | +0.76 | +1.00 | +0.95 | +1.00 | −0.06 | – | +0.02 |
| 40 | Yone | +0.73 | +1.00 | +0.76 | +1.00 | −0.09 | +0.76 | +0.47 |
| 41 | Teemo | +0.72 | +0.90 | +0.90 | +1.00 | −0.05 | – | +0.18 |
| 42 | Sylas | +0.72 | +0.80 | +0.94 | +0.97 | −0.03 | +0.94 | +0.04 |
| 43 | Corki | +0.72 | +0.93 | +0.90 | +0.79 | +0.18 | – | +0.05 |
| 44 | Leona | +0.71 | +0.78 | +0.90 | +1.00 | −0.05 | +0.90 | +0.06 |
| 45 | Kindred | +0.70 | +1.00 | +0.66 | +1.00 | +0.06 | – | +0.15 |
| 46 | Sion | +0.69 | +1.00 | +0.80 | +0.80 | −0.10 | +0.80 | +0.40 |
| 47 | Zeri | +0.66 | +0.78 | +0.82 | +0.95 | −0.18 | – | +0.63 |
| 48 | Cho'Gath | +0.65 | +0.78 | +0.79 | +1.00 | −0.10 | +0.79 | −0.10 |
| 49 | Pantheon | +0.59 | +0.27 | +1.00 | +1.00 | −0.15 | +1.00 | −0.00 |
| 50 | Viego | +0.57 | +0.05 | +0.95 | +0.95 | −0.02 | +0.95 | +0.82 |
| 51 | Riven | +0.48 | +1.00 | +0.10 | +1.00 | −0.15 | +0.10 | +0.34 |
| 52 | Rumble | +0.47 | +0.79 | +0.25 | +0.84 | −0.09 | +0.25 | +0.55 |
| 53 | Briar | +0.45 | −0.32 | +1.00 | +1.00 | −0.25 | +1.00 | +0.42 |
| 54 | Wukong | +0.45 | +1.00 | +1.00 | −0.86 | −0.02 | +1.00 | +0.50 |
| 55 | Gnar | +0.39 | +0.75 | +0.50 | +0.85 | −0.09 | −0.99 | +0.38 |
| 56 | Draven | +0.38 | −0.31 | +0.93 | +1.00 | −0.07 | – | −0.08 |
| 57 | Fizz | +0.33 | +0.19 | +0.19 | +1.00 | +0.00 | +0.19 | +0.28 |
| 58 | Ivern | +0.32 | +0.79 | −0.37 | +1.00 | −0.03 | – | −0.17 |
| 59 | Varus | +0.28 | −0.74 | +0.94 | +1.00 | −0.05 | – | +0.13 |
| 60 | Irelia | +0.27 | +1.00 | −0.18 | +0.45 | −0.04 | −0.18 | +0.03 |
| 61 | Skarner | +0.24 | +0.43 | −0.05 | +0.76 | −0.04 | −0.05 | +0.12 |
| 62 | Vi | +0.24 | −0.33 | +1.00 | +0.00 | −0.23 | +1.00 | +0.18 |
| 63 | Renekton | +0.23 | +0.11 | +0.11 | +0.85 | −0.10 | +0.11 | +0.19 |
| 64 | Rek'Sai | +0.20 | +0.20 | +0.30 | +0.20 | −0.05 | +0.30 | +0.15 |
| 65 | Kai'Sa | +0.18 | −0.58 | +0.38 | +1.00 | −0.09 | – | +0.51 |
| 66 | Kled | +0.16 | +1.00 | −0.83 | +0.97 | −0.05 | −0.83 | +0.35 |
| 67 | Smolder | +0.14 | −1.00 | +0.78 | +0.84 | +0.06 | – | +0.10 |
| 68 | Kalista | +0.14 | +0.18 | +0.10 | +0.28 | −0.06 | – | +0.15 |
| 69 | Yorick | +0.13 | +0.09 | +0.14 | +0.18 | +0.02 | +0.14 | +0.39 |
| 70 | Diana | +0.11 | +0.05 | +0.20 | +0.05 | +0.07 | +0.20 | +0.17 |
| 71 | Zac | +0.11 | +0.23 | +0.23 | −0.02 | −0.11 | +0.23 | −0.13 |
| 72 | Rengar | +0.10 | −0.99 | +1.00 | −0.29 | +0.30 | +1.00 | +0.23 |
| 73 | Taric | +0.04 | +0.08 | −0.03 | +0.12 | +0.01 | −0.03 | +0.08 |
| 74 | Singed | −0.01 | −0.00 | −0.04 | −0.02 | −0.02 | −0.04 | +0.25 |
| 75 | Gragas | −0.06 | −0.03 | −0.07 | −0.02 | −0.13 | −0.07 | −0.12 |
| 76 | Tahm Kench | −0.08 | −0.05 | −0.14 | −0.06 | −0.05 | −0.14 | −0.02 |
| 77 | Urgot | −0.08 | −0.18 | −0.02 | −0.06 | −0.05 | −0.02 | −0.17 |
| 78 | Quinn | −0.09 | −0.06 | +0.14 | −0.55 | +0.04 | – | +0.07 |
| 79 | Rell | −0.10 | −0.13 | −0.15 | −0.16 | +0.10 | −0.15 | −0.06 |
| 80 | Shen | −0.10 | −0.15 | −0.15 | −0.09 | −0.03 | −0.15 | +0.18 |
| 81 | Orianna | −0.14 | +0.08 | +0.08 | −0.86 | −0.05 | – | +0.23 |
| 82 | Senna | −0.15 | +0.62 | −0.64 | −0.64 | −0.01 | – | −0.02 |
| 83 | Akali | −0.16 | −0.23 | −0.14 | −0.23 | −0.07 | −0.14 | +0.04 |
| 84 | Graves | −0.17 | +1.00 | −0.67 | −1.00 | +0.11 | −0.67 | +0.08 |
| 85 | Alistar | −0.17 | −1.00 | +0.78 | −1.00 | +0.01 | +0.78 | +0.06 |
| 86 | Tristana | −0.20 | −0.40 | −0.43 | −0.74 | +0.17 | +1.00 | +0.63 |
| 87 | Ornn | −0.20 | −0.21 | −0.23 | −0.26 | −0.06 | −0.23 | −0.08 |
| 88 | Nunu & Willump | −0.21 | −0.22 | −0.30 | −0.22 | −0.06 | −0.30 | +0.12 |
| 89 | Kayn | −0.22 | +0.09 | −0.56 | −0.11 | −0.20 | −0.56 | +0.13 |
| 90 | Anivia | −0.28 | −0.31 | −0.34 | −0.35 | −0.12 | – | +0.03 |
| 91 | Samira | −0.34 | −1.00 | −1.00 | +0.99 | −0.06 | – | +0.16 |
| 92 | Sejuani | −0.37 | −0.96 | −0.91 | +0.89 | −0.07 | −0.91 | +0.36 |
| 93 | Heimerdinger | −0.38 | −1.00 | −1.00 | +0.66 | +0.10 | – | +0.31 |
| 94 | Jayce | −0.39 | −0.92 | −0.92 | +0.82 | −0.12 | −1.00 | +0.43 |
| 95 | Lulu | −0.42 | −0.36 | −0.98 | −0.22 | −0.01 | – | +0.14 |
| 96 | Annie | −0.44 | −0.61 | −0.59 | −0.44 | −0.00 | −0.60 | +0.21 |
| 97 | Illaoi | −0.47 | −1.00 | −1.00 | +0.60 | −0.04 | −1.00 | +0.42 |
| 98 | Twitch | −0.50 | −0.25 | −0.69 | −1.00 | −0.08 | – | −0.05 |
| 99 | Xayah | −0.50 | −0.73 | −0.28 | −1.00 | −0.11 | – | +0.30 |
| 100 | Karthus | −0.54 | −0.77 | −0.71 | −0.55 | −0.04 | – | −0.04 |
| 101 | Yunara | −0.56 | −0.97 | −0.42 | −0.78 | −0.03 | – | +0.13 |
| 102 | Galio | −0.60 | −0.47 | −0.84 | −1.00 | +0.02 | −0.84 | +0.12 |
| 103 | Milio | −0.62 | −0.71 | −1.00 | −0.77 | +0.10 | – | +0.21 |
| 104 | Caitlyn | −0.62 | −0.94 | −0.45 | −0.99 | −0.01 | −0.71 | +0.00 |
| 105 | Kennen | −0.62 | −0.61 | −1.00 | −0.87 | +0.03 | – | +0.24 |
| 106 | Twisted Fate | −0.69 | −1.00 | −0.78 | −0.80 | −0.07 | – | −0.07 |
| 107 | Sona | −0.72 | −1.00 | −0.79 | −1.00 | −0.06 | – | +0.11 |
| 108 | Neeko | −0.72 | −0.98 | −0.89 | −1.00 | +0.05 | – | +0.18 |
| 109 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.32 | – | +0.03 |
| 110 | Ezreal | −0.75 | −1.00 | −0.90 | −1.00 | −0.01 | – | +0.07 |
| 111 | Aurora | −0.75 | −1.00 | −0.97 | −0.98 | +0.03 | – | +0.19 |
| 112 | Elise | −0.75 | −0.88 | −1.00 | −1.00 | +0.02 | – | −0.15 |
| 113 | Mel | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.16 |
| 114 | Ziggs | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.26 |
| 115 | Zilean | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.22 |
| 116 | Azir | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.46 |
| 117 | Jhin | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.06 |
| 118 | Rammus | −0.77 | −1.00 | −0.95 | −1.00 | +0.00 | −0.95 | +0.28 |
| 119 | Vel'Koz | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.03 |
| 120 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.46 |
| 121 | Cassiopeia | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.20 |
| 122 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.15 |
| 123 | Morgana | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.23 |
| 124 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.20 |
| 125 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.06 |
| 126 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.17 |
| 127 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.09 |
| 128 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.13 |
| 129 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.07 |
| 130 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.05 |
| 131 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.03 |
| 132 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.13 |
| 133 | Hwei | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.12 |
| 134 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.00 |
| 135 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.08 |
| 136 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.09 |
| 137 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.34 |
| 138 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.34 |
| 139 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.48 |
| 140 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.04 |
| 141 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.01 |
| 142 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.11 |
| 143 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.12 |
| 144 | Brand | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.08 |
| 145 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.01 |
| 146 | Thresh | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.06 |
| 147 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.02 |
| 148 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.05 |
| 149 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.10 |
| 150 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.05 |
| 151 | Jinx | −0.79 | −0.99 | −1.00 | −1.00 | −0.05 | – | −0.14 |
| 152 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.11 |
| 153 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.37 |
| 154 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.33 |
| 155 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.18 |
| 156 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.14 |
| 157 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.46 |
| 158 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.23 |
| 159 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.13 |
| 160 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.09 |
| 161 | Amumu | −0.80 | −0.99 | −0.99 | −1.00 | −0.02 | −0.99 | −0.07 |
| 162 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.06 |
| 163 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.20 |
| 164 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.15 |
| 165 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.04 |
| 166 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.00 |
| 167 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.10 |
| 168 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 169 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.18 |
| 170 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.05 |
| 171 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.21 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.00 |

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
