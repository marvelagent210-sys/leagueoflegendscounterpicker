# Counters to Jinx (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Jinx: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Jinx wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Jinx --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.52 |
| 2 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.94 |
| 3 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.80 |
| 4 | Tristana | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.43 |
| 5 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.98 |
| 6 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.96 |
| 7 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.96 |
| 8 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.49 |
| 9 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.92 |
| 10 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.43 |
| 11 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.56 |
| 12 | Yasuo | +0.81 | +0.99 | +1.00 | +1.00 | +0.04 | +1.00 | +0.15 |
| 13 | Tahm Kench | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.18 |
| 14 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.25 |
| 15 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.47 |
| 16 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.42 |
| 17 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.59 |
| 18 | Shyvana | +0.80 | +1.00 | +1.00 | +0.93 | −0.10 | +1.00 | +0.60 |
| 19 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +0.81 | +0.37 |
| 20 | Kennen | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.49 |
| 21 | Miss Fortune | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.36 |
| 22 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.37 |
| 23 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.25 | +0.49 | +0.02 |
| 24 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.33 |
| 25 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.28 |
| 26 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.12 |
| 27 | Renekton | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.06 |
| 28 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.08 |
| 29 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.43 |
| 30 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.04 |
| 31 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.08 |
| 32 | Aurelion Sol | +0.77 | +1.00 | +1.00 | +0.47 | +0.47 | +1.00 | +0.07 |
| 33 | Gangplank | +0.76 | +1.00 | +1.00 | +1.00 | +0.10 | +0.02 | +0.97 |
| 34 | Rumble | +0.76 | +0.89 | +0.89 | +1.00 | −0.09 | +1.00 | +0.63 |
| 35 | Quinn | +0.76 | +0.99 | +0.99 | +1.00 | −0.08 | – | −0.00 |
| 36 | Fiddlesticks | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.11 |
| 37 | Udyr | +0.74 | +0.67 | +1.00 | +1.00 | −0.12 | +1.00 | +0.76 |
| 38 | Wukong | +0.73 | +1.00 | +1.00 | +1.00 | −0.11 | +0.12 | +0.63 |
| 39 | Kassadin | +0.71 | +0.74 | +1.00 | +1.00 | −0.13 | +0.63 | +0.57 |
| 40 | Nocturne | +0.69 | +1.00 | +0.45 | +1.00 | −0.13 | +1.00 | +0.96 |
| 41 | Zaahen | +0.67 | +0.74 | +0.74 | +1.00 | −0.06 | +1.00 | +0.25 |
| 42 | Twitch | +0.67 | +1.00 | +1.00 | +0.51 | +0.00 | – | +0.02 |
| 43 | Heimerdinger | +0.63 | +1.00 | +1.00 | +1.00 | +0.09 | −1.00 | +0.34 |
| 44 | Aphelios | +0.63 | +0.76 | +0.76 | +1.00 | −0.10 | – | +0.08 |
| 45 | Lee Sin | +0.60 | +1.00 | +0.14 | +1.00 | −0.07 | +1.00 | +0.46 |
| 46 | Kalista | +0.59 | +0.68 | +0.67 | +1.00 | −0.07 | – | +0.18 |
| 47 | Trundle | +0.57 | −0.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.96 |
| 48 | Riven | +0.56 | +1.00 | +0.00 | +1.00 | −0.07 | +1.00 | +0.34 |
| 49 | Pantheon | +0.55 | +1.00 | +0.04 | +1.00 | −0.07 | +1.00 | +0.06 |
| 50 | Rengar | +0.53 | +0.39 | +0.52 | +1.00 | +0.40 | +0.13 | +0.68 |
| 51 | Gragas | +0.49 | +1.00 | +1.00 | −0.61 | −0.03 | +1.00 | +0.27 |
| 52 | Jayce | +0.48 | +0.00 | +1.00 | +0.98 | +0.02 | +0.19 | +0.33 |
| 53 | Volibear | +0.46 | +0.24 | +0.90 | +0.23 | −0.03 | +0.95 | +0.83 |
| 54 | Skarner | +0.44 | +0.96 | +0.96 | −0.88 | +0.17 | +1.00 | +0.26 |
| 55 | Camille | +0.44 | +1.00 | +1.00 | −0.63 | −0.18 | +1.00 | −0.17 |
| 56 | Nilah | +0.41 | +1.00 | −0.76 | +1.00 | +0.03 | +1.00 | +0.93 |
| 57 | Poppy | +0.40 | +1.00 | −0.70 | +1.00 | +0.02 | +1.00 | +0.42 |
| 58 | Zac | +0.39 | +1.00 | +1.00 | −0.66 | +0.07 | +0.19 | −0.06 |
| 59 | Draven | +0.39 | +0.40 | +0.23 | +1.00 | −0.07 | – | +0.09 |
| 60 | Anivia | +0.38 | +0.28 | +0.28 | +1.00 | −0.11 | – | +0.34 |
| 61 | Ziggs | +0.36 | +1.00 | +1.00 | −1.00 | +0.13 | – | +0.07 |
| 62 | Mordekaiser | +0.34 | +0.35 | +0.31 | +1.00 | −0.10 | −0.26 | +0.40 |
| 63 | Vi | +0.34 | +1.00 | +1.00 | −0.55 | −0.01 | −0.61 | +0.21 |
| 64 | Fizz | +0.30 | +1.00 | +1.00 | −0.82 | +0.03 | −0.57 | +0.41 |
| 65 | Cassiopeia | +0.27 | −0.83 | +1.00 | +1.00 | −0.06 | – | +0.20 |
| 66 | Kindred | +0.25 | +1.00 | −0.93 | +1.00 | −0.04 | – | +0.33 |
| 67 | Diana | +0.24 | −0.27 | +1.00 | −0.30 | +0.11 | +1.00 | −0.03 |
| 68 | Leona | +0.19 | +0.67 | +0.67 | −1.00 | −0.03 | +0.59 | +0.05 |
| 69 | Zilean | +0.17 | −0.21 | +1.00 | −0.21 | −0.12 | – | +0.30 |
| 70 | Ashe | +0.15 | +0.15 | +0.15 | +0.38 | −0.06 | – | −0.23 |
| 71 | Kled | +0.14 | +0.17 | +0.17 | +0.31 | −0.12 | −0.12 | +0.37 |
| 72 | Olaf | +0.13 | −0.25 | −0.25 | +1.00 | −0.20 | +0.32 | +0.95 |
| 73 | Briar | +0.11 | −0.09 | −0.09 | +0.51 | −0.18 | +0.48 | +0.53 |
| 74 | Akshan | +0.08 | +0.49 | +0.49 | −0.87 | −0.06 | – | +0.25 |
| 75 | Tryndamere | +0.08 | −0.42 | −0.42 | +1.00 | −0.17 | +1.00 | +0.31 |
| 76 | Bel'Veth | +0.06 | −0.92 | +0.00 | +1.00 | −0.06 | +1.00 | −0.00 |
| 77 | Jarvan IV | −0.01 | −0.55 | +1.00 | −0.55 | +0.09 | −0.62 | +0.73 |
| 78 | Darius | −0.02 | −1.00 | +1.00 | +0.33 | −0.21 | −0.99 | +0.84 |
| 79 | Mel | −0.08 | −0.44 | −0.72 | +1.00 | +0.06 | – | +0.21 |
| 80 | Swain | −0.10 | −0.64 | −0.57 | +1.00 | +0.06 | – | +0.08 |
| 81 | Sion | −0.10 | −0.81 | +0.41 | +0.35 | −0.06 | −0.79 | +0.43 |
| 82 | Shaco | −0.11 | −1.00 | +1.00 | +0.00 | −0.11 | −1.00 | +0.19 |
| 83 | Lillia | −0.11 | −0.09 | −0.09 | −0.02 | −0.04 | −0.87 | +0.63 |
| 84 | Neeko | −0.11 | −0.24 | −1.00 | +1.00 | −0.01 | +0.00 | −0.06 |
| 85 | Malphite | −0.13 | −0.16 | −0.16 | −0.46 | −0.02 | +0.22 | +0.36 |
| 86 | Irelia | −0.16 | −0.81 | −0.80 | +1.00 | −0.02 | +0.24 | +0.32 |
| 87 | Sejuani | −0.18 | −0.99 | −0.97 | +1.00 | −0.06 | +1.00 | +0.32 |
| 88 | Taric | −0.18 | −0.24 | −0.17 | −0.24 | +0.02 | −0.41 | +0.11 |
| 89 | Viego | −0.19 | −1.00 | −1.00 | +1.00 | −0.04 | +1.00 | +0.31 |
| 90 | Yone | −0.19 | −0.94 | −0.89 | +1.00 | −0.05 | +0.62 | +0.21 |
| 91 | Hwei | −0.20 | −0.79 | −0.69 | +1.00 | −0.04 | – | −0.03 |
| 92 | Sett | −0.20 | −0.46 | +0.86 | −1.00 | −0.17 | −0.89 | +0.18 |
| 93 | Maokai | −0.21 | −1.00 | +1.00 | −1.00 | −0.06 | −0.03 | +0.11 |
| 94 | Smolder | −0.21 | −0.77 | −0.77 | +1.00 | −0.07 | – | +0.12 |
| 95 | Aatrox | −0.24 | +0.03 | −0.26 | −0.35 | −0.15 | −0.91 | +0.03 |
| 96 | Warwick | −0.28 | −0.89 | −0.89 | +1.00 | +0.23 | −0.94 | +0.52 |
| 97 | Jhin | −0.28 | −0.92 | −0.92 | +1.00 | +0.05 | – | +0.09 |
| 98 | Braum | −0.30 | −0.95 | −0.92 | +1.00 | −0.04 | −0.41 | +0.36 |
| 99 | Illaoi | −0.30 | −0.58 | −1.00 | +1.00 | −0.07 | −1.00 | +0.12 |
| 100 | Zed | −0.30 | +1.00 | −1.00 | −0.99 | −0.15 | −1.00 | +0.32 |
| 101 | Vel'Koz | −0.31 | −1.00 | −1.00 | +1.00 | +0.24 | −0.50 | +0.07 |
| 102 | Samira | −0.33 | −1.00 | −1.00 | +1.00 | −0.02 | – | +0.12 |
| 103 | Karthus | −0.33 | −0.06 | −1.00 | −0.17 | −0.01 | – | +0.01 |
| 104 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.03 |
| 105 | Amumu | −0.34 | −0.51 | −0.50 | −0.90 | −0.01 | +0.81 | +0.16 |
| 106 | Twisted Fate | −0.36 | −1.00 | −1.00 | +1.00 | −0.08 | – | −0.28 |
| 107 | Kayn | −0.39 | −0.40 | −0.39 | −1.00 | −0.15 | +0.20 | +0.24 |
| 108 | Annie | −0.39 | −1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.19 |
| 109 | Garen | −0.39 | −0.39 | −0.82 | −0.24 | +0.06 | −0.76 | +0.51 |
| 110 | Urgot | −0.39 | −1.00 | −1.00 | +1.00 | −0.02 | −1.00 | +0.20 |
| 111 | Gnar | −0.40 | −1.00 | −1.00 | +0.94 | −0.09 | −1.00 | +0.50 |
| 112 | Brand | −0.41 | −1.00 | −1.00 | +1.00 | −0.06 | −1.00 | +0.04 |
| 113 | Aurora | −0.41 | −1.00 | −1.00 | +0.75 | −0.09 | – | −0.18 |
| 114 | Ryze | −0.42 | −1.00 | −1.00 | +1.00 | −0.02 | −1.00 | −0.33 |
| 115 | Corki | −0.44 | −0.60 | −0.40 | −0.74 | +0.00 | – | −0.01 |
| 116 | Ornn | −0.48 | −0.96 | −0.96 | +0.48 | −0.07 | −0.97 | +0.13 |
| 117 | Rakan | −0.49 | −1.00 | −1.00 | −0.19 | +0.00 | +0.20 | +0.62 |
| 118 | Rammus | −0.51 | −0.72 | −0.72 | −0.50 | −0.09 | −0.64 | +0.51 |
| 119 | Cho'Gath | −0.66 | −0.87 | −0.87 | −0.58 | −0.07 | −0.95 | −0.05 |
| 120 | Naafiri | −0.67 | −1.00 | −1.00 | −0.51 | +0.00 | −1.00 | +0.61 |
| 121 | Galio | −0.67 | −0.85 | −0.87 | −0.85 | −0.01 | −0.91 | +0.41 |
| 122 | Karma | −0.68 | −1.00 | −1.00 | −0.54 | +0.01 | – | −0.04 |
| 123 | Caitlyn | −0.68 | −1.00 | −1.00 | −0.37 | −0.02 | −1.00 | −0.05 |
| 124 | Nidalee | −0.68 | −1.00 | −1.00 | −0.50 | −0.08 | – | −0.03 |
| 125 | Rek'Sai | −0.70 | −0.86 | −0.94 | −0.76 | −0.09 | −0.97 | +0.34 |
| 126 | Ahri | −0.71 | −0.77 | −1.00 | −1.00 | −0.05 | – | +0.22 |
| 127 | Akali | −0.73 | −1.00 | −1.00 | −1.00 | −0.06 | −0.34 | +0.36 |
| 128 | Kha'Zix | −0.73 | −1.00 | −1.00 | −1.00 | −0.14 | −0.23 | +0.32 |
| 129 | Viktor | −0.75 | −1.00 | −1.00 | −0.90 | −0.05 | – | +0.27 |
| 130 | Milio | −0.75 | −1.00 | −1.00 | −0.99 | +0.13 | – | −0.01 |
| 131 | Morgana | −0.75 | −1.00 | −1.00 | −0.89 | −0.02 | – | +0.07 |
| 132 | Nautilus | −0.76 | −0.95 | −0.95 | −1.00 | +0.06 | −0.99 | +0.19 |
| 133 | Sona | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.44 |
| 134 | Sivir | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.50 |
| 135 | Ambessa | −0.76 | −0.96 | −0.96 | −1.00 | −0.26 | −0.59 | +0.31 |
| 136 | Shen | −0.77 | −0.98 | −1.00 | −0.93 | +0.02 | −0.99 | +0.24 |
| 137 | Talon | −0.77 | −0.98 | −0.94 | −0.98 | −0.08 | −0.96 | +0.33 |
| 138 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.25 |
| 139 | Alistar | −0.77 | −0.98 | −0.96 | −0.98 | −0.03 | −0.90 | +0.12 |
| 140 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.13 |
| 141 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.10 |
| 142 | Rell | −0.77 | −0.99 | −0.98 | −1.00 | +0.12 | −0.95 | −0.05 |
| 143 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.39 |
| 144 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.25 |
| 145 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.05 |
| 146 | Varus | −0.78 | −0.98 | −0.98 | −1.00 | −0.05 | – | −0.05 |
| 147 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.00 |
| 148 | Vex | −0.78 | −1.00 | −1.00 | −0.97 | −0.13 | – | +0.22 |
| 149 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.01 |
| 150 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.03 |
| 151 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.24 |
| 152 | Hecarim | −0.79 | −0.99 | −0.99 | −1.00 | −0.07 | −0.94 | +0.28 |
| 153 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 154 | Zyra | −0.79 | −1.00 | −1.00 | −0.95 | −0.03 | −1.00 | +0.09 |
| 155 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.19 |
| 156 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.18 |
| 157 | Locke | −0.79 | −1.00 | −1.00 | −0.92 | −0.16 | −1.00 | +0.31 |
| 158 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.30 |
| 159 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.31 |
| 160 | Ekko | −0.79 | −0.85 | −1.00 | −1.00 | −0.17 | −1.00 | −0.09 |
| 161 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.09 |
| 162 | Singed | −0.80 | −0.94 | −1.00 | −0.96 | −0.14 | −1.00 | +0.05 |
| 163 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.04 |
| 164 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.05 |
| 165 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.11 |
| 166 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.32 |
| 167 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.03 |
| 168 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.16 |
| 169 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.22 |
| 170 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.02 |
| 171 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.02 |
| 172 | Pyke | −0.82 | −0.94 | −1.00 | −1.00 | −0.27 | −1.00 | +0.04 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Jinx's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Jinx's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Jinx` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +0.77)

- **0.55** projectile block: Rebuttal blocks Jinx's Super Mega Death Rocket!, a projectile. Rebuttal for ?; Super Mega Death Rocket! takes 0.6 s to land, enough to react. (Mel W Rebuttal → Jinx R Super Mega Death Rocket!)
- **0.28** projectile block: Rebuttal blocks Jinx's Zap!, a projectile. Rebuttal for ?; Zap! takes 1.05 s to land, enough to react. (Mel W Rebuttal → Jinx W Zap!)
- **0.23** projectile block: Rebuttal blocks Jinx's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Jinx basic attacks)

#### 2. Vladimir (net +0.71)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for 2 s, long enough to use ahead of Super Mega Death Rocket!. (Vladimir W Sanguine Pool → Jinx R Super Mega Death Rocket!)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jinx's Flame Chompers!. Untargetable for 2 s, long enough to use ahead of Flame Chompers!. (Vladimir W Sanguine Pool → Jinx E Flame Chompers!)
- Watch out: Jinx's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 3. Yuumi (net +0.69)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for ?; Super Mega Death Rocket! takes 0.6 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Jinx R Super Mega Death Rocket!)
- **0.42** untargetable: You and Me! makes Yuumi untargetable, dodging Jinx's Flame Chompers!. Untargetable for ?; Flame Chompers! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Jinx E Flame Chompers!)
- Watch out: Jinx's basic attacks reach 100 units farther than Yuumi's (525 vs 425 attack range).

#### 4. Kayle (net +0.68)

- **0.41** invulnerable: Divine Judgment makes Kayle invulnerable to Jinx's Super Mega Death Rocket!. Invulnerable for 2.5 s, long enough to use ahead of Super Mega Death Rocket!. (Kayle R Divine Judgment → Jinx R Super Mega Death Rocket!)
- **0.18** range: Kayle's basic attacks reach 100 units farther than Jinx's (625 vs 525 attack range). Jinx has no dash or blink to close the gap. (Kayle basic attacks → Jinx basic attacks)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Jinx's Flame Chompers! (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Flame Chompers!. (Kayle R Divine Judgment → Jinx E Flame Chompers!)

#### 5. Lissandra (net +0.57)

- **0.41** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for 2.5 s, long enough to use ahead of Super Mega Death Rocket!. (Lissandra R Frozen Tomb → Jinx R Super Mega Death Rocket!)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jinx's Flame Chompers!. Untargetable for 2.5 s, long enough to use ahead of Flame Chompers!. (Lissandra R Frozen Tomb → Jinx E Flame Chompers!)

#### 6. Master Yi (net +0.54)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for ?; Super Mega Death Rocket! takes 0.6 s to land, enough to react. (Master Yi Q Alpha Strike → Jinx R Super Mega Death Rocket!)
- **0.31** untargetable: Alpha Strike makes Master Yi untargetable, dodging Jinx's Flame Chompers!. Untargetable for ?; Flame Chompers! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Jinx E Flame Chompers!)
- **0.06** cc immunity: Highlander makes Master Yi immune to Jinx's Zap! (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Jinx W Zap!)
- Watch out: Jinx's basic attacks reach 350 units farther than Master Yi's (525 vs 175 attack range).

#### 7. Xayah (net +0.53)

- **0.37** untargetable: Featherstorm makes Xayah untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for 1.5 s, long enough to use ahead of Super Mega Death Rocket!. (Xayah R Featherstorm → Jinx R Super Mega Death Rocket!)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Jinx's Flame Chompers!. Untargetable for 1.5 s, long enough to use ahead of Flame Chompers!. (Xayah R Featherstorm → Jinx E Flame Chompers!)

#### 8. Maokai (net +0.47)

- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Jinx's Super Mega Death Rocket!. Untargetable for 1.4 s; Super Mega Death Rocket! takes 0.6 s to land, enough to react. (Maokai W Twisted Advance → Jinx R Super Mega Death Rocket!)
- **0.42** untargetable: Twisted Advance makes Maokai untargetable, dodging Jinx's Flame Chompers!. Untargetable for 1.4 s; Flame Chompers! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Jinx E Flame Chompers!)
- Watch out: Jinx's basic attacks reach 400 units farther than Maokai's (525 vs 125 attack range).

#### 9. Udyr (net +0.47)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Jinx's Flame Chompers! (knockdown, root). Immune for 1.5 s, long enough to use ahead of Flame Chompers!. (Udyr E Blazing Stampede → Jinx E Flame Chompers!)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Jinx's Zap! (slow). Immune for 1.5 s, long enough to use ahead of Zap!. (Udyr E Blazing Stampede → Jinx W Zap!)
- Watch out: Jinx's basic attacks reach 400 units farther than Udyr's (525 vs 125 attack range).

#### 10. Morgana (net +0.47)

- **0.54** cc immunity: Black Shield makes Morgana immune to Jinx's Flame Chompers! (knockdown, root). Immune for 5 s, long enough to use ahead of Flame Chompers!. (Morgana E Black Shield → Jinx E Flame Chompers!)
- **0.08** cc immunity: Black Shield makes Morgana immune to Jinx's Zap! (slow). Immune for 5 s, long enough to use ahead of Zap!. (Morgana E Black Shield → Jinx W Zap!)
- Watch out: Jinx's basic attacks reach 75 units farther than Morgana's (525 vs 450 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +0.77 | 0.77 | 0.00 | projectile block (Rebuttal) |
| 2 | Vladimir | +0.71 | 0.82 | 0.11 |  |
| 3 | Yuumi | +0.69 | 0.76 | 0.07 |  |
| 4 | Kayle | +0.68 | 0.68 | 0.00 |  |
| 5 | Lissandra | +0.57 | 0.57 | 0.00 |  |
| 6 | Master Yi | +0.54 | 0.79 | 0.25 |  |
| 7 | Xayah | +0.53 | 0.53 | 0.00 |  |
| 8 | Maokai | +0.47 | 0.76 | 0.29 |  |
| 9 | Udyr | +0.47 | 0.76 | 0.29 |  |
| 10 | Morgana | +0.47 | 0.58 | 0.11 |  |
| 11 | Yasuo | +0.46 | 0.81 | 0.35 | projectile block (Wind Wall) |
| 12 | Sivir | +0.41 | 0.41 | 0.00 |  |
| 13 | Malzahar | +0.39 | 0.39 | 0.00 |  |
| 14 | Teemo | +0.38 | 0.38 | 0.00 |  |
| 15 | Samira | +0.36 | 0.77 | 0.41 | projectile block (Blade Whirl) |
| 16 | Milio | +0.36 | 0.36 | 0.00 |  |
| 17 | Shaco | +0.32 | 0.51 | 0.19 |  |
| 18 | Zed | +0.28 | 0.47 | 0.19 |  |
| 19 | Bard | +0.27 | 0.57 | 0.30 |  |
| 20 | Lulu | +0.27 | 0.27 | 0.00 |  |
| 21 | Braum | +0.26 | 0.90 | 0.64 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 22 | Fiora | +0.21 | 0.78 | 0.57 |  |
| 23 | Nocturne | +0.21 | 0.50 | 0.29 |  |
| 24 | Ashe | +0.14 | 0.14 | 0.00 |  |
| 25 | Pantheon | +0.13 | 0.68 | 0.55 |  |
| 26 | Senna | +0.12 | 0.12 | 0.00 |  |
| 27 | Annie | +0.11 | 0.11 | 0.00 |  |
| 28 | Anivia | +0.09 | 0.09 | 0.00 |  |
| 29 | Fizz | +0.08 | 0.76 | 0.68 |  |
| 30 | Warwick | +0.08 | 0.27 | 0.19 |  |
| 31 | Kayn | +0.06 | 0.51 | 0.45 |  |
| 32 | Kalista | +0.06 | 0.28 | 0.22 |  |
| 33 | Aphelios | +0.06 | 0.06 | 0.00 |  |
| 34 | Heimerdinger | +0.06 | 0.06 | 0.00 |  |
| 35 | Gwen | +0.04 | 0.71 | 0.67 |  |
| 36 | Vex | +0.04 | 0.04 | 0.00 |  |
| 37 | Aurora | +0.03 | 0.48 | 0.45 |  |
| 38 | Rek'Sai | +0.02 | 0.59 | 0.57 |  |
| 39 | Tristana | +0.02 | 0.32 | 0.30 |  |
| 40 | Rammus | 0.00 | 0.29 | 0.29 |  |
| 41 | Brand | 0.00 | 0.00 | 0.00 |  |
| 42 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 43 | Draven | 0.00 | 0.00 | 0.00 |  |
| 44 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 45 | Fiddlesticks | 0.00 | 0.00 | 0.00 |  |
| 46 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 47 | Janna | 0.00 | 0.00 | 0.00 |  |
| 48 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 49 | Karma | 0.00 | 0.00 | 0.00 |  |
| 50 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 51 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 52 | Lux | 0.00 | 0.00 | 0.00 |  |
| 53 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 54 | Nami | 0.00 | 0.00 | 0.00 |  |
| 55 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 56 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 57 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 58 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 59 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 60 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 61 | Sona | 0.00 | 0.00 | 0.00 |  |
| 62 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 63 | Swain | 0.00 | 0.00 | 0.00 |  |
| 64 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 65 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 66 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 67 | Varus | 0.00 | 0.00 | 0.00 |  |
| 68 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 69 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 70 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 71 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 72 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 73 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 74 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 75 | Caitlyn | -0.04 | 0.22 | 0.26 |  |
| 76 | Malphite | -0.06 | 0.23 | 0.29 |  |
| 77 | Evelynn | -0.08 | 0.51 | 0.59 |  |
| 78 | Gangplank | -0.09 | 0.49 | 0.58 |  |
| 79 | Karthus | -0.11 | 0.00 | 0.11 |  |
| 80 | Sion | -0.13 | 0.38 | 0.51 |  |
| 81 | Vayne | -0.18 | 0.00 | 0.18 |  |
| 82 | Xin Zhao | -0.20 | 0.45 | 0.65 |  |
| 83 | Olaf | -0.22 | 0.36 | 0.58 |  |
| 84 | Garen | -0.23 | 0.28 | 0.51 |  |
| 85 | Shyvana | -0.23 | 0.04 | 0.27 |  |
| 86 | Elise | -0.23 | 0.00 | 0.23 |  |
| 87 | Jayce | -0.23 | 0.00 | 0.23 |  |
| 88 | Nidalee | -0.23 | 0.00 | 0.23 |  |
| 89 | Sett | -0.25 | 0.04 | 0.29 |  |
| 90 | Tahm Kench | -0.25 | 0.00 | 0.25 |  |
| 91 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 92 | Jax | -0.28 | 0.31 | 0.59 |  |
| 93 | Kindred | -0.28 | 0.00 | 0.28 |  |
| 94 | Yunara | -0.28 | 0.00 | 0.28 |  |
| 95 | Nasus | -0.29 | 0.29 | 0.58 |  |
| 96 | Zaahen | -0.29 | 0.23 | 0.52 |  |
| 97 | Katarina | -0.29 | 0.00 | 0.29 |  |
| 98 | Rengar | -0.30 | 0.60 | 0.90 |  |
| 99 | Akshan | -0.30 | 0.00 | 0.30 |  |
| 100 | Aurelion Sol | -0.30 | 0.00 | 0.30 |  |
| 101 | Corki | -0.30 | 0.00 | 0.30 |  |
| 102 | Lucian | -0.30 | 0.00 | 0.30 |  |
| 103 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 104 | Hecarim | -0.33 | 0.04 | 0.37 |  |
| 105 | Camille | -0.34 | 0.50 | 0.84 |  |
| 106 | Nilah | -0.35 | 0.27 | 0.62 |  |
| 107 | Ahri | -0.35 | 0.00 | 0.35 |  |
| 108 | Kai'Sa | -0.35 | 0.00 | 0.35 |  |
| 109 | Azir | -0.36 | 0.00 | 0.36 |  |
| 110 | Quinn | -0.37 | 0.00 | 0.37 |  |
| 111 | Alistar | -0.39 | 0.30 | 0.69 |  |
| 112 | Illaoi | -0.39 | 0.04 | 0.43 |  |
| 113 | Volibear | -0.39 | 0.04 | 0.43 |  |
| 114 | Galio | -0.39 | 0.00 | 0.39 |  |
| 115 | LeBlanc | -0.39 | 0.00 | 0.39 |  |
| 116 | Shen | -0.40 | 0.29 | 0.69 |  |
| 117 | K'Sante | -0.41 | 0.08 | 0.49 |  |
| 118 | Yone | -0.41 | 0.04 | 0.45 |  |
| 119 | Ivern | -0.43 | 0.00 | 0.43 |  |
| 120 | Ziggs | -0.43 | 0.00 | 0.43 |  |
| 121 | Nunu & Willump | -0.44 | 0.14 | 0.58 |  |
| 122 | Mordekaiser | -0.44 | 0.07 | 0.51 |  |
| 123 | Lillia | -0.44 | 0.00 | 0.44 |  |
| 124 | Bel'Veth | -0.45 | 0.00 | 0.45 |  |
| 125 | Gnar | -0.45 | 0.00 | 0.45 |  |
| 126 | Kled | -0.47 | 0.22 | 0.69 |  |
| 127 | Skarner | -0.47 | 0.07 | 0.54 |  |
| 128 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 129 | Jarvan IV | -0.49 | 0.04 | 0.53 |  |
| 130 | Ambessa | -0.51 | 0.00 | 0.51 |  |
| 131 | Darius | -0.51 | 0.00 | 0.51 |  |
| 132 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 133 | Yorick | -0.51 | 0.00 | 0.51 |  |
| 134 | Viego | -0.52 | 0.04 | 0.56 |  |
| 135 | Ekko | -0.52 | 0.00 | 0.52 |  |
| 136 | Thresh | -0.52 | 0.00 | 0.52 |  |
| 137 | Vi | -0.53 | 0.04 | 0.57 |  |
| 138 | Aatrox | -0.53 | 0.00 | 0.53 |  |
| 139 | Irelia | -0.54 | 0.00 | 0.54 |  |
| 140 | Taric | -0.54 | 0.00 | 0.54 |  |
| 141 | Graves | -0.55 | 0.00 | 0.55 |  |
| 142 | Urgot | -0.56 | 0.00 | 0.56 |  |
| 143 | Blitzcrank | -0.58 | 0.00 | 0.58 |  |
| 144 | Cho'Gath | -0.58 | 0.00 | 0.58 |  |
| 145 | Dr. Mundo | -0.58 | 0.00 | 0.58 |  |
| 146 | Rumble | -0.58 | 0.00 | 0.58 |  |
| 147 | Singed | -0.58 | 0.00 | 0.58 |  |
| 148 | Tryndamere | -0.60 | 0.00 | 0.60 |  |
| 149 | Talon | -0.61 | 0.00 | 0.61 |  |
| 150 | Nautilus | -0.65 | 0.00 | 0.65 |  |
| 151 | Diana | -0.67 | 0.00 | 0.67 |  |
| 152 | Leona | -0.67 | 0.00 | 0.67 |  |
| 153 | Pyke | -0.68 | 0.00 | 0.68 |  |
| 154 | Qiyana | -0.68 | 0.00 | 0.68 |  |
| 155 | Kha'Zix | -0.69 | 0.00 | 0.69 |  |
| 156 | Locke | -0.69 | 0.00 | 0.69 |  |
| 157 | Poppy | -0.69 | 0.00 | 0.69 |  |
| 158 | Renekton | -0.69 | 0.00 | 0.69 |  |
| 159 | Zac | -0.72 | 0.00 | 0.72 |  |
| 160 | Briar | -0.73 | 0.00 | 0.73 |  |
| 161 | Wukong | -0.74 | 0.00 | 0.74 |  |
| 162 | Lee Sin | -0.76 | 0.00 | 0.76 |  |
| 163 | Naafiri | -0.76 | 0.00 | 0.76 |  |
| 164 | Sejuani | -0.77 | 0.00 | 0.77 |  |
| 165 | Amumu | -0.79 | 0.00 | 0.79 |  |
| 166 | Gragas | -0.79 | 0.00 | 0.79 |  |
| 167 | Rell | -0.80 | 0.00 | 0.80 |  |
| 168 | Rakan | -0.81 | 0.00 | 0.81 |  |
| 169 | Ornn | -0.83 | 0.04 | 0.87 |  |
| 170 | Akali | -0.84 | 0.00 | 0.84 |  |
| 171 | Riven | -0.84 | 0.00 | 0.84 |  |
| 172 | Sylas | -0.89 | 0.00 | 0.89 |  |
