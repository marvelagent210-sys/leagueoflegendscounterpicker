# Counters to Swain (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Swain: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Swain wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Swain --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.21 |
| 2 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.98 |
| 3 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +1.00 |
| 4 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.74 |
| 5 | Viego | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +1.00 |
| 6 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.97 |
| 7 | Jax | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.64 |
| 8 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.13 |
| 9 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 10 | Wukong | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.58 |
| 11 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.88 |
| 12 | Darius | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.51 |
| 13 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +1.00 |
| 14 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | – | +1.00 |
| 15 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.23 |
| 16 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.85 |
| 17 | Garen | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.33 |
| 18 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.55 |
| 19 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.06 |
| 20 | Xin Zhao | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.23 |
| 21 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.38 |
| 22 | Rumble | +0.82 | +1.00 | +0.99 | +1.00 | −0.09 | +0.99 | +0.76 |
| 23 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.75 |
| 24 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.66 |
| 25 | Maokai | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.33 |
| 26 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +1.00 |
| 27 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.62 |
| 28 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.62 |
| 29 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.38 |
| 30 | Sett | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.46 |
| 31 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.34 |
| 32 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.04 |
| 33 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.61 |
| 34 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.32 |
| 35 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.31 |
| 36 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.25 |
| 37 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.46 |
| 38 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.17 |
| 39 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.18 |
| 40 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.43 |
| 41 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.56 |
| 42 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.51 |
| 43 | Skarner | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.13 |
| 44 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.21 |
| 45 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.38 |
| 46 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.15 |
| 47 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.32 |
| 48 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.31 |
| 49 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.42 |
| 50 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.15 |
| 51 | Kai'Sa | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.43 |
| 52 | Briar | +0.79 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.47 |
| 53 | Galio | +0.79 | +0.99 | +0.95 | +0.97 | +0.03 | +0.95 | +0.14 |
| 54 | Cho'Gath | +0.79 | +0.99 | +1.00 | +1.00 | −0.10 | +1.00 | +0.08 |
| 55 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.25 |
| 56 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.17 |
| 57 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.12 |
| 58 | Neeko | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.18 |
| 59 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.35 |
| 60 | Ekko | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.13 |
| 61 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.37 |
| 62 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.20 |
| 63 | Leona | +0.78 | +0.96 | +0.99 | +0.99 | −0.04 | +0.99 | +0.04 |
| 64 | Teemo | +0.78 | +0.99 | +0.99 | +1.00 | −0.03 | – | +0.21 |
| 65 | Rek'Sai | +0.78 | +0.97 | +0.97 | +0.97 | −0.04 | +0.97 | +0.14 |
| 66 | Kayn | +0.78 | +1.00 | +1.00 | +0.99 | −0.20 | +1.00 | +0.18 |
| 67 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.19 |
| 68 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.06 |
| 69 | Zeri | +0.77 | +1.00 | +0.91 | +1.00 | −0.14 | – | +0.79 |
| 70 | Smolder | +0.75 | +0.81 | +1.00 | +1.00 | +0.09 | – | +0.19 |
| 71 | Draven | +0.75 | +0.99 | +0.97 | +1.00 | −0.07 | – | −0.11 |
| 72 | Orianna | +0.74 | +0.92 | +0.92 | +1.00 | −0.05 | – | +0.31 |
| 73 | Zilean | +0.74 | +0.77 | +1.00 | +1.00 | +0.06 | – | +0.25 |
| 74 | Sejuani | +0.72 | +0.78 | +0.97 | +0.89 | −0.06 | +0.97 | +0.43 |
| 75 | Talon | +0.72 | +0.91 | +0.90 | +0.91 | −0.06 | +0.90 | +0.10 |
| 76 | Yorick | +0.71 | +0.53 | +1.00 | +1.00 | −0.00 | +1.00 | +0.56 |
| 77 | Gnar | +0.69 | +1.00 | +1.00 | +1.00 | −0.11 | −0.15 | +0.51 |
| 78 | Aurora | +0.68 | +0.95 | +0.68 | +0.94 | +0.00 | – | +0.32 |
| 79 | Gangplank | +0.67 | +0.35 | +1.00 | +1.00 | −0.03 | +1.00 | +0.82 |
| 80 | Aatrox | +0.66 | +0.63 | +0.97 | +0.95 | −0.16 | +0.97 | +0.03 |
| 81 | Twisted Fate | +0.56 | +0.69 | +0.56 | +1.00 | −0.04 | – | −0.01 |
| 82 | Milio | +0.53 | +0.41 | +0.78 | +0.80 | +0.08 | – | +0.21 |
| 83 | Jhin | +0.51 | +1.00 | +0.02 | +0.99 | +0.08 | – | −0.02 |
| 84 | Ivern | +0.50 | +1.00 | +0.06 | +1.00 | −0.05 | – | −0.04 |
| 85 | Rell | +0.50 | +0.96 | +0.52 | +0.34 | +0.08 | +0.52 | −0.04 |
| 86 | Sona | +0.49 | +0.25 | +0.73 | +1.00 | −0.06 | – | +0.19 |
| 87 | Yone | +0.47 | +1.00 | +0.01 | +1.00 | −0.06 | +0.01 | +0.41 |
| 88 | Alistar | +0.42 | +0.42 | +0.92 | −0.07 | +0.01 | +0.92 | +0.06 |
| 89 | Rammus | +0.41 | +1.00 | +1.00 | −0.99 | −0.05 | +1.00 | +0.33 |
| 90 | Quinn | +0.36 | +0.81 | +0.62 | −0.19 | +0.03 | – | −0.03 |
| 91 | Gragas | +0.31 | +0.90 | +0.01 | +0.53 | −0.13 | +0.01 | −0.04 |
| 92 | Kassadin | +0.30 | −1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.45 |
| 93 | Nidalee | +0.24 | +0.56 | −0.41 | +1.00 | −0.08 | – | −0.15 |
| 94 | Urgot | +0.21 | −0.02 | +0.09 | +0.98 | −0.05 | +0.09 | −0.13 |
| 95 | Zac | +0.21 | +0.20 | +0.29 | +0.38 | −0.11 | +0.29 | −0.08 |
| 96 | Amumu | +0.17 | +0.14 | +0.87 | −0.82 | −0.01 | +0.87 | −0.07 |
| 97 | Tristana | +0.17 | +0.24 | +0.26 | −0.50 | +0.14 | +1.00 | +0.47 |
| 98 | Lucian | +0.16 | −1.00 | +0.80 | +0.90 | −0.09 | – | +0.61 |
| 99 | Kennen | +0.15 | +0.14 | −0.46 | +0.99 | +0.01 | – | +0.32 |
| 100 | Varus | +0.15 | −0.39 | +0.92 | +0.03 | −0.09 | – | +0.20 |
| 101 | Caitlyn | +0.15 | −0.24 | +0.99 | −0.47 | −0.01 | +0.58 | +0.00 |
| 102 | Jarvan IV | +0.13 | +0.94 | −0.93 | +1.00 | −0.03 | −0.93 | +0.39 |
| 103 | Jinx | +0.10 | +0.57 | +0.64 | −1.00 | −0.06 | – | −0.08 |
| 104 | Taric | +0.08 | +0.10 | +0.07 | +0.14 | +0.02 | +0.07 | +0.03 |
| 105 | Singed | +0.06 | +0.02 | +0.06 | +0.11 | −0.01 | +0.06 | +0.25 |
| 106 | Illaoi | +0.04 | +0.45 | −0.80 | +1.00 | −0.07 | −0.80 | +0.46 |
| 107 | Tahm Kench | +0.03 | +0.02 | −0.01 | +0.14 | −0.04 | −0.01 | +0.07 |
| 108 | Azir | −0.00 | −0.24 | −0.27 | +0.55 | −0.06 | – | +0.47 |
| 109 | Shen | −0.01 | −0.06 | −0.06 | +0.08 | −0.02 | −0.06 | +0.24 |
| 110 | Miss Fortune | −0.01 | +0.81 | +0.00 | −1.00 | −0.10 | – | +0.07 |
| 111 | Akshan | −0.02 | +0.01 | −0.03 | −0.03 | −0.07 | – | +0.13 |
| 112 | Ornn | −0.04 | +0.02 | −0.08 | −0.01 | −0.07 | −0.08 | −0.04 |
| 113 | Nunu & Willump | −0.10 | −0.07 | −0.14 | −0.18 | −0.06 | −0.14 | +0.23 |
| 114 | Annie | −0.14 | −0.09 | −0.20 | −0.34 | −0.01 | −0.03 | +0.21 |
| 115 | Kha'Zix | −0.15 | −0.22 | −0.19 | −0.22 | −0.01 | −0.19 | +0.24 |
| 116 | Lillia | −0.22 | +0.36 | −0.75 | −0.28 | −0.08 | −0.75 | +0.41 |
| 117 | Anivia | −0.23 | −0.28 | −0.26 | −0.27 | −0.13 | – | +0.01 |
| 118 | Akali | −0.24 | −0.76 | −0.05 | −0.13 | −0.07 | −0.05 | +0.06 |
| 119 | Elise | −0.29 | +0.79 | −1.00 | −1.00 | +0.01 | – | −0.15 |
| 120 | Rakan | −0.30 | −1.00 | −0.73 | +0.89 | +0.04 | −0.73 | +0.44 |
| 121 | Samira | −0.31 | −0.97 | −1.00 | +1.00 | +0.03 | – | +0.15 |
| 122 | Soraka | −0.31 | −0.08 | −0.17 | −1.00 | −0.08 | – | −0.14 |
| 123 | Karthus | −0.36 | −0.48 | −0.46 | −0.43 | −0.03 | – | −0.01 |
| 124 | Ezreal | −0.40 | −0.46 | −0.67 | −0.38 | −0.03 | – | +0.07 |
| 125 | Hwei | −0.40 | −0.23 | −0.57 | −0.75 | −0.10 | – | +0.15 |
| 126 | Twitch | −0.41 | −0.35 | −0.72 | −0.44 | −0.04 | – | −0.02 |
| 127 | Vladimir | −0.54 | −0.82 | −0.88 | −0.21 | −0.14 | – | +0.15 |
| 128 | Cassiopeia | −0.63 | −0.90 | −1.00 | −0.47 | −0.01 | – | +0.09 |
| 129 | Mel | −0.65 | −0.97 | −0.67 | −1.00 | +0.10 | – | +0.14 |
| 130 | Graves | −0.66 | −0.97 | −0.67 | −1.00 | +0.10 | −0.67 | +0.09 |
| 131 | Fiddlesticks | −0.67 | −1.00 | −0.58 | −1.00 | −0.08 | – | +0.06 |
| 132 | Heimerdinger | −0.68 | −0.71 | −1.00 | −1.00 | +0.07 | – | +0.15 |
| 133 | Veigar | −0.73 | −1.00 | −0.77 | −1.00 | −0.08 | – | +0.05 |
| 134 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.31 | – | +0.00 |
| 135 | Zyra | −0.73 | −0.88 | −0.92 | −1.00 | −0.03 | – | +0.01 |
| 136 | Morgana | −0.73 | −1.00 | −0.86 | −1.00 | −0.04 | – | +0.33 |
| 137 | Vel'Koz | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.02 |
| 138 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.14 |
| 139 | Ryze | −0.77 | −1.00 | −1.00 | −0.95 | −0.03 | – | +0.05 |
| 140 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.17 |
| 141 | Nami | −0.78 | −1.00 | −0.95 | −1.00 | −0.09 | – | +0.06 |
| 142 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.01 |
| 143 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.11 |
| 144 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.14 |
| 145 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.06 |
| 146 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.14 |
| 147 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.07 |
| 148 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.33 |
| 149 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.14 |
| 150 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.19 |
| 151 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.06 |
| 152 | Brand | −0.79 | −1.00 | −0.99 | −1.00 | −0.03 | – | −0.14 |
| 153 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.06 |
| 154 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.04 |
| 155 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.09 |
| 156 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.02 |
| 157 | Nautilus | −0.79 | −1.00 | −1.00 | −0.96 | +0.07 | −1.00 | −0.17 |
| 158 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.33 |
| 159 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.01 |
| 160 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.06 |
| 161 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.00 |
| 162 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.40 |
| 163 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.19 |
| 164 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.14 |
| 165 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.09 |
| 166 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.18 |
| 167 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.11 |
| 168 | Blitzcrank | −0.81 | −0.99 | −1.00 | −1.00 | −0.05 | −1.00 | −0.11 |
| 169 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.11 |
| 170 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.01 |
| 171 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.09 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.00 |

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
