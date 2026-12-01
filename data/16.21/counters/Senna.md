# Counters to Senna (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Senna: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Senna wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Senna --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.89 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.87 |
| 2 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.71 |
| 3 | Gangplank | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.89 |
| 4 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.57 |
| 5 | Diana | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.61 |
| 6 | Tristana | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.34 |
| 7 | Rengar | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.57 |
| 8 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.89 |
| 9 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.52 |
| 10 | Rell | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.20 |
| 11 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.84 |
| 12 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.53 |
| 13 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 14 | Graves | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.05 |
| 15 | Vel'Koz | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.19 |
| 16 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.45 |
| 17 | Tahm Kench | +0.83 | +0.98 | +0.98 | +1.00 | +0.17 | +1.00 | +0.22 |
| 18 | Gragas | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.49 |
| 19 | Zed | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.86 |
| 20 | Kled | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.59 |
| 21 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.38 |
| 22 | Lillia | +0.83 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.52 |
| 23 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.43 |
| 24 | Sion | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.62 |
| 25 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.42 |
| 26 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.17 |
| 27 | Viego | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.35 |
| 28 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.56 |
| 29 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.63 |
| 30 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.84 |
| 31 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.62 |
| 32 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.28 |
| 33 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.55 |
| 34 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.52 |
| 35 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.93 |
| 36 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.03 |
| 37 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.41 |
| 38 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.07 |
| 39 | Jinx | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.18 |
| 40 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.38 |
| 41 | Kha'Zix | +0.81 | +1.00 | +0.92 | +1.00 | −0.08 | +1.00 | +0.81 |
| 42 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.40 |
| 43 | Evelynn | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.09 |
| 44 | Lucian | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.13 |
| 45 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.11 |
| 46 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.42 |
| 47 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.25 |
| 48 | Kassadin | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.16 |
| 49 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.21 |
| 50 | Lissandra | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.52 |
| 51 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.25 |
| 52 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.08 |
| 53 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.50 |
| 54 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.48 |
| 55 | Rumble | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.25 |
| 56 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.01 |
| 57 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.14 |
| 58 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.03 |
| 59 | Ziggs | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.00 |
| 60 | Kai'Sa | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.55 |
| 61 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.21 |
| 62 | Zilean | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.53 |
| 63 | Malzahar | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.16 |
| 64 | Fiddlesticks | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.25 |
| 65 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.03 |
| 66 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.04 |
| 67 | Miss Fortune | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.38 |
| 68 | Sona | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.29 |
| 69 | Kayn | +0.79 | +1.00 | +0.99 | +1.00 | −0.13 | +0.99 | +0.34 |
| 70 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.28 |
| 71 | Mel | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.14 |
| 72 | Swain | +0.79 | +1.00 | +0.99 | +1.00 | +0.08 | – | +0.10 |
| 73 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.04 |
| 74 | Kindred | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.00 |
| 75 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.33 |
| 76 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.40 |
| 77 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.28 |
| 78 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.11 |
| 79 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.14 |
| 80 | Talon | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.08 |
| 81 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.29 |
| 82 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.06 |
| 83 | Syndra | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.09 |
| 84 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.38 |
| 85 | Anivia | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.35 |
| 86 | Nami | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.09 |
| 87 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.01 |
| 88 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.13 |
| 89 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.06 |
| 90 | Lux | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.17 |
| 91 | Zoe | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.04 |
| 92 | Caitlyn | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.19 |
| 93 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.05 |
| 94 | Twitch | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.12 |
| 95 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.13 |
| 96 | Ahri | +0.78 | +1.00 | +0.99 | +1.00 | −0.10 | – | +0.33 |
| 97 | Yasuo | +0.78 | +1.00 | +0.95 | +0.93 | +0.04 | +0.95 | +0.07 |
| 98 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.05 |
| 99 | Janna | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.01 |
| 100 | Shaco | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.08 |
| 101 | Brand | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.01 |
| 102 | Ryze | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.07 |
| 103 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.04 |
| 104 | Corki | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.05 |
| 105 | Neeko | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.02 |
| 106 | Karma | +0.77 | +0.94 | +1.00 | +1.00 | −0.01 | – | +0.14 |
| 107 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.09 |
| 108 | Veigar | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.09 |
| 109 | Bel'Veth | +0.76 | +0.93 | +0.96 | +1.00 | −0.05 | +1.00 | −0.08 |
| 110 | Renata Glasc | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.20 |
| 111 | Kennen | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.04 |
| 112 | Hwei | +0.67 | +0.85 | +0.77 | +1.00 | −0.03 | – | +0.08 |
| 113 | Nautilus | +0.67 | +0.68 | +0.70 | +1.00 | +0.05 | +1.00 | +0.36 |
| 114 | Malphite | +0.65 | +0.62 | +0.62 | +1.00 | +0.14 | +1.00 | +0.42 |
| 115 | Ezreal | +0.64 | +0.78 | +0.78 | +1.00 | −0.05 | – | −0.08 |
| 116 | Amumu | +0.63 | +0.60 | +0.64 | +0.99 | −0.04 | +1.00 | +0.53 |
| 117 | Locke | +0.63 | +0.84 | +0.89 | +1.00 | −0.10 | +0.05 | +0.13 |
| 118 | Singed | +0.60 | +1.00 | +0.27 | +1.00 | −0.16 | +1.00 | +0.07 |
| 119 | Leona | +0.58 | +0.64 | +0.64 | +0.81 | −0.06 | +0.98 | +0.13 |
| 120 | Garen | +0.55 | +1.00 | +0.41 | +1.00 | −0.14 | +0.21 | +0.07 |
| 121 | Aatrox | +0.45 | −0.12 | +0.95 | +0.91 | −0.13 | +0.88 | −0.12 |
| 122 | Zac | +0.41 | +0.23 | +0.23 | +0.93 | +0.14 | +1.00 | −0.27 |
| 123 | Skarner | +0.40 | +1.00 | +1.00 | −0.95 | −0.06 | +1.00 | −0.00 |
| 124 | Nilah | +0.40 | +1.00 | +0.94 | −0.72 | −0.12 | +0.66 | +0.22 |
| 125 | Master Yi | +0.39 | +0.00 | +1.00 | +0.00 | −0.08 | +1.00 | +0.97 |
| 126 | Naafiri | +0.39 | +1.00 | −0.10 | +0.25 | −0.00 | +1.00 | +0.25 |
| 127 | Yone | +0.38 | +1.00 | +1.00 | −1.00 | −0.19 | +1.00 | +0.18 |
| 128 | Taric | +0.36 | +0.70 | +0.35 | +0.34 | +0.02 | +0.26 | +0.08 |
| 129 | Bard | +0.35 | +0.33 | +0.27 | +1.00 | −0.21 | +0.28 | +0.07 |
| 130 | Zaahen | +0.33 | +0.01 | −0.03 | +1.00 | +0.15 | +1.00 | +0.16 |
| 131 | Vladimir | +0.32 | +0.06 | +0.12 | +1.00 | −0.16 | +1.00 | +0.01 |
| 132 | Mordekaiser | +0.32 | +0.22 | +0.24 | +1.00 | −0.09 | +0.02 | +0.27 |
| 133 | Sivir | +0.31 | −1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.43 |
| 134 | Gnar | +0.30 | +0.19 | +0.62 | +1.00 | −0.07 | −0.92 | +0.08 |
| 135 | Rek'Sai | +0.24 | +1.00 | −0.21 | +0.13 | +0.01 | +0.01 | +0.35 |
| 136 | Braum | +0.22 | −0.05 | −0.10 | +1.00 | −0.03 | +0.58 | +0.12 |
| 137 | Galio | +0.21 | +0.00 | +0.00 | +1.00 | −0.13 | +0.00 | +0.51 |
| 138 | Xayah | +0.20 | −0.08 | −0.12 | +1.00 | −0.04 | – | +0.74 |
| 139 | Ekko | +0.17 | +1.00 | −0.71 | +1.00 | −0.05 | −1.00 | −0.02 |
| 140 | Darius | +0.16 | −0.39 | +1.00 | −0.52 | −0.02 | +1.00 | +0.36 |
| 141 | Urgot | +0.11 | −0.17 | −0.17 | +1.00 | −0.05 | −0.07 | +0.16 |
| 142 | Katarina | +0.10 | +1.00 | −1.00 | +1.00 | −0.02 | −1.00 | +0.11 |
| 143 | Cho'Gath | +0.10 | −0.14 | −0.15 | +1.00 | −0.10 | −0.14 | −0.04 |
| 144 | Aurelion Sol | +0.08 | +0.10 | +0.10 | +0.07 | +0.04 | – | −0.02 |
| 145 | Nunu & Willump | +0.02 | −0.09 | +0.15 | −0.04 | +0.14 | −0.16 | +0.21 |
| 146 | Akali | +0.02 | +0.17 | −0.06 | −0.09 | −0.04 | −0.08 | +0.47 |
| 147 | Lee Sin | +0.01 | −0.20 | −0.92 | +1.00 | −0.10 | +1.00 | +0.19 |
| 148 | Blitzcrank | +0.01 | −0.11 | −0.09 | −0.18 | +0.02 | +0.82 | +0.22 |
| 149 | Vex | −0.00 | −0.41 | −0.41 | +1.00 | −0.04 | – | +0.17 |
| 150 | Shen | −0.04 | −0.15 | −0.04 | −0.05 | +0.16 | −0.15 | +0.16 |
| 151 | Ornn | −0.07 | −0.14 | −0.17 | +0.09 | −0.05 | −0.09 | +0.05 |
| 152 | Briar | −0.12 | −0.53 | −0.53 | +1.00 | −0.08 | −0.50 | +0.20 |
| 153 | LeBlanc | −0.13 | −0.78 | +0.53 | −0.22 | −0.04 | – | +0.03 |
| 154 | Annie | −0.14 | −1.00 | −0.39 | +1.00 | +0.06 | – | +0.30 |
| 155 | Karthus | −0.16 | −0.23 | −0.21 | −0.16 | +0.01 | −0.24 | +0.10 |
| 156 | Quinn | −0.17 | +0.07 | +0.04 | −0.76 | −0.13 | – | −0.13 |
| 157 | Illaoi | −0.24 | −0.69 | −0.65 | +1.00 | −0.10 | −0.98 | +0.16 |
| 158 | Zyra | −0.25 | −0.03 | −0.07 | −1.00 | −0.04 | – | +0.15 |
| 159 | Soraka | −0.29 | −0.93 | −0.93 | +1.00 | +0.02 | – | −0.04 |
| 160 | Xerath | −0.31 | −1.00 | −1.00 | +0.99 | −0.00 | – | +0.39 |
| 161 | Qiyana | −0.35 | −0.94 | −0.94 | +1.00 | −0.04 | −0.81 | +0.18 |
| 162 | Elise | −0.37 | −0.66 | −0.66 | +0.02 | −0.03 | – | −0.02 |
| 163 | Hecarim | −0.37 | −0.96 | −0.97 | +1.00 | −0.06 | −1.00 | +0.41 |
| 164 | Nidalee | −0.43 | −0.91 | −0.91 | +0.45 | −0.07 | – | −0.17 |
| 165 | Taliyah | −0.46 | −0.49 | −0.51 | −1.00 | +0.13 | – | +0.24 |
| 166 | Morgana | −0.54 | −1.00 | −1.00 | +0.33 | −0.08 | −1.00 | +0.16 |
| 167 | Ambessa | −0.57 | −0.94 | −0.94 | −0.95 | −0.16 | +1.00 | +0.30 |
| 168 | Seraphine | −0.77 | −0.95 | −0.95 | −1.00 | −0.10 | – | −0.00 |
| 169 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.12 |
| 170 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.05 |
| 171 | Pyke | −0.83 | −0.96 | −1.00 | −1.00 | −0.22 | −1.00 | −0.06 |
| 172 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.09 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Senna's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Senna's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Senna` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +1.08)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Senna's Last Embrace. Untargetable for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. (Fizz E Playful → Senna W Last Embrace)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Senna's Dawning Shadow. Untargetable for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Fizz E Playful → Senna R Dawning Shadow)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Senna's Piercing Darkness. Untargetable for 0.75 s; Piercing Darkness takes 80 s to land, enough to react. (Fizz E Playful → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 425 units farther than Fizz's (600 vs 175 attack range).

#### 2. Yuumi (net +0.99)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Last Embrace. Untargetable for ?; Last Embrace takes 1.33 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna W Last Embrace)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Dawning Shadow. Untargetable for ?; Dawning Shadow takes 1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna R Dawning Shadow)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Piercing Darkness. Untargetable for ?; Piercing Darkness takes 80 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 175 units farther than Yuumi's (600 vs 425 attack range).

#### 3. Maokai (net +0.81)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Last Embrace. Untargetable for 1.4 s; Last Embrace takes 1.33 s to land, enough to react. (Maokai W Twisted Advance → Senna W Last Embrace)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Dawning Shadow. Untargetable for 1.4 s; Dawning Shadow takes 1 s to land, enough to react. (Maokai W Twisted Advance → Senna R Dawning Shadow)
- **0.45** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Piercing Darkness. Untargetable for 1.4 s; Piercing Darkness takes 80 s to land, enough to react. (Maokai W Twisted Advance → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 475 units farther than Maokai's (600 vs 125 attack range).

#### 4. Lissandra (net +0.80)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Dawning Shadow. Untargetable for 2.5 s, long enough to use ahead of Dawning Shadow. (Lissandra R Frozen Tomb → Senna R Dawning Shadow)
- **0.34** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Last Embrace. Untargetable for 2.5 s, long enough to use ahead of Last Embrace. (Lissandra R Frozen Tomb → Senna W Last Embrace)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Piercing Darkness. Untargetable for 2.5 s, long enough to use ahead of Piercing Darkness. (Lissandra R Frozen Tomb → Senna Q Piercing Darkness)

#### 5. Aurora (net +0.79)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Dawning Shadow. Untargetable for 0.4 s; Dawning Shadow takes 1 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna R Dawning Shadow)
- **0.33** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Last Embrace. Untargetable for 0.4 s; Last Embrace takes 1.33 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna W Last Embrace)
- **0.22** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Piercing Darkness. Untargetable for 0.4 s; Piercing Darkness takes 80 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna Q Piercing Darkness)

#### 6. Mel (net +0.78)

- **0.55** projectile block: Rebuttal blocks Senna's Dawning Shadow, a projectile. Rebuttal for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Mel W Rebuttal → Senna R Dawning Shadow)
- **0.46** projectile block: Rebuttal blocks Senna's Last Embrace, a projectile. Rebuttal for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. (Mel W Rebuttal → Senna W Last Embrace)

#### 7. Fiora (net +0.77)

- **0.67** parry: Riposte parries Senna's Last Embrace and stuns back. Parry for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. Negating Last Embrace's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Senna W Last Embrace)
- **0.55** parry: Riposte parries Senna's Dawning Shadow. Parry for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Fiora W Riposte → Senna R Dawning Shadow)
- **0.43** parry: Riposte parries Senna's Piercing Darkness. Parry for 0.75 s; Piercing Darkness takes 80 s to land, enough to react. (Fiora W Riposte → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 450 units farther than Fiora's (600 vs 150 attack range).

#### 8. Samira (net +0.75)

- **0.55** projectile block: Blade Whirl blocks Senna's Dawning Shadow, a projectile. Blade Whirl for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Samira W Blade Whirl → Senna R Dawning Shadow)
- **0.49** projectile block: Blade Whirl blocks Senna's Last Embrace, a projectile. Blade Whirl for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. (Samira W Blade Whirl → Senna W Last Embrace)
- Watch out: Senna's basic attacks reach 100 units farther than Samira's (600 vs 500 attack range).

#### 9. Vladimir (net +0.74)

- **0.57** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Last Embrace. Untargetable for 2 s, long enough to use ahead of Last Embrace. (Vladimir W Sanguine Pool → Senna W Last Embrace)
- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Dawning Shadow. Untargetable for 2 s, long enough to use ahead of Dawning Shadow. (Vladimir W Sanguine Pool → Senna R Dawning Shadow)
- **0.43** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Piercing Darkness. Untargetable for 2 s, long enough to use ahead of Piercing Darkness. (Vladimir W Sanguine Pool → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 150 units farther than Vladimir's (600 vs 450 attack range).

#### 10. Yasuo (net +0.72)

- **0.55** projectile block: Wind Wall blocks Senna's Dawning Shadow, a projectile. Wind Wall for 4 s, long enough to use ahead of Dawning Shadow. (Yasuo W Wind Wall → Senna R Dawning Shadow)
- **0.55** projectile block: Wind Wall blocks Senna's Last Embrace, a projectile. Wind Wall for 4 s, long enough to use ahead of Last Embrace. (Yasuo W Wind Wall → Senna W Last Embrace)
- **0.11** reveal: Last Breath reveals Senna through Curse of the Black Mist's stealth. (Yasuo R Last Breath → Senna E Curse of the Black Mist)
- Watch out: Senna's basic attacks reach 425 units farther than Yasuo's (600 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +1.08 | 1.24 | 0.16 |  |
| 2 | Yuumi | +0.99 | 1.13 | 0.14 |  |
| 3 | Maokai | +0.81 | 1.13 | 0.32 |  |
| 4 | Lissandra | +0.80 | 0.80 | 0.00 |  |
| 5 | Aurora | +0.79 | 0.79 | 0.00 |  |
| 6 | Mel | +0.78 | 0.78 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 7 | Fiora | +0.77 | 1.09 | 0.32 |  |
| 8 | Samira | +0.75 | 0.80 | 0.05 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 9 | Vladimir | +0.74 | 0.98 | 0.24 |  |
| 10 | Yasuo | +0.72 | 0.94 | 0.22 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 11 | Bard | +0.72 | 0.80 | 0.08 |  |
| 12 | Sivir | +0.71 | 0.87 | 0.16 |  |
| 13 | Master Yi | +0.70 | 1.02 | 0.32 |  |
| 14 | Kayle | +0.69 | 0.69 | 0.00 |  |
| 15 | Nocturne | +0.67 | 0.99 | 0.32 |  |
| 16 | Xayah | +0.67 | 0.79 | 0.12 |  |
| 17 | Braum | +0.66 | 0.98 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 18 | Gwen | +0.63 | 0.95 | 0.32 |  |
| 19 | Camille | +0.63 | 0.79 | 0.16 |  |
| 20 | Evelynn | +0.58 | 0.80 | 0.22 |  |
| 21 | Kayn | +0.58 | 0.80 | 0.22 |  |
| 22 | Rek'Sai | +0.58 | 0.80 | 0.22 |  |
| 23 | Shaco | +0.58 | 0.80 | 0.22 |  |
| 24 | Zed | +0.57 | 0.79 | 0.22 |  |
| 25 | Pantheon | +0.55 | 0.77 | 0.22 |  |
| 26 | Morgana | +0.50 | 0.74 | 0.24 |  |
| 27 | Kled | +0.47 | 0.61 | 0.14 |  |
| 28 | Udyr | +0.44 | 0.76 | 0.32 |  |
| 29 | Lulu | +0.41 | 0.41 | 0.00 |  |
| 30 | Xin Zhao | +0.36 | 0.68 | 0.32 |  |
| 31 | Malzahar | +0.33 | 0.49 | 0.16 |  |
| 32 | Teemo | +0.27 | 0.43 | 0.16 | blind (Blinding Dart) |
| 33 | Shen | +0.26 | 0.48 | 0.22 |  |
| 34 | Milio | +0.24 | 0.36 | 0.12 |  |
| 35 | Varus | +0.24 | 0.24 | 0.00 |  |
| 36 | Kalista | +0.23 | 0.27 | 0.04 |  |
| 37 | Caitlyn | +0.22 | 0.22 | 0.00 |  |
| 38 | Hwei | +0.22 | 0.22 | 0.00 |  |
| 39 | Warwick | +0.20 | 0.42 | 0.22 |  |
| 40 | Rengar | +0.18 | 0.83 | 0.65 |  |
| 41 | Jax | +0.18 | 0.50 | 0.32 |  |
| 42 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 43 | Fiddlesticks | +0.16 | 0.22 | 0.06 |  |
| 44 | Zaahen | +0.15 | 0.37 | 0.22 |  |
| 45 | Elise | +0.11 | 0.11 | 0.00 |  |
| 46 | Renata Glasc | +0.11 | 0.11 | 0.00 |  |
| 47 | Vex | +0.11 | 0.11 | 0.00 |  |
| 48 | Zyra | +0.11 | 0.11 | 0.00 |  |
| 49 | Nilah | +0.10 | 0.40 | 0.30 |  |
| 50 | Karma | +0.10 | 0.22 | 0.12 |  |
| 51 | Kai'Sa | +0.05 | 0.11 | 0.06 |  |
| 52 | LeBlanc | +0.05 | 0.11 | 0.06 |  |
| 53 | Nidalee | +0.05 | 0.11 | 0.06 |  |
| 54 | Twisted Fate | +0.05 | 0.11 | 0.06 |  |
| 55 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 56 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 57 | Akshan | +0.03 | 0.11 | 0.08 |  |
| 58 | Thresh | +0.03 | 0.11 | 0.08 |  |
| 59 | Rammus | 0.00 | 0.32 | 0.32 |  |
| 60 | Lee Sin | 0.00 | 0.22 | 0.22 |  |
| 61 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 62 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 63 | Annie | 0.00 | 0.00 | 0.00 |  |
| 64 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 65 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 66 | Brand | 0.00 | 0.00 | 0.00 |  |
| 67 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 68 | Corki | 0.00 | 0.00 | 0.00 |  |
| 69 | Draven | 0.00 | 0.00 | 0.00 |  |
| 70 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 71 | Janna | 0.00 | 0.00 | 0.00 |  |
| 72 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 73 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 74 | Lux | 0.00 | 0.00 | 0.00 |  |
| 75 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 76 | Nami | 0.00 | 0.00 | 0.00 |  |
| 77 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 78 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 79 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 80 | Sona | 0.00 | 0.00 | 0.00 |  |
| 81 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 82 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 83 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 84 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 85 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 86 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 87 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 88 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 89 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 90 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 91 | Alistar | -0.02 | 0.30 | 0.32 |  |
| 92 | Azir | -0.04 | 0.00 | 0.04 |  |
| 93 | Briar | -0.05 | 0.11 | 0.16 |  |
| 94 | Naafiri | -0.05 | 0.11 | 0.16 |  |
| 95 | Sylas | -0.05 | 0.11 | 0.16 |  |
| 96 | Gnar | -0.05 | 0.00 | 0.05 |  |
| 97 | Quinn | -0.06 | 0.00 | 0.06 |  |
| 98 | Taliyah | -0.06 | 0.00 | 0.06 |  |
| 99 | Katarina | -0.08 | 0.24 | 0.32 |  |
| 100 | Jayce | -0.08 | 0.00 | 0.08 |  |
| 101 | Kindred | -0.08 | 0.00 | 0.08 |  |
| 102 | Lucian | -0.08 | 0.00 | 0.08 |  |
| 103 | Urgot | -0.09 | 0.11 | 0.20 |  |
| 104 | Graves | -0.09 | 0.00 | 0.09 |  |
| 105 | Ivern | -0.10 | 0.00 | 0.10 |  |
| 106 | Gangplank | -0.11 | 0.54 | 0.65 |  |
| 107 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 108 | Akali | -0.11 | 0.11 | 0.22 |  |
| 109 | Ambessa | -0.11 | 0.11 | 0.22 |  |
| 110 | Vi | -0.11 | 0.11 | 0.22 |  |
| 111 | Jinx | -0.12 | 0.00 | 0.12 |  |
| 112 | Orianna | -0.12 | 0.00 | 0.12 |  |
| 113 | Seraphine | -0.12 | 0.00 | 0.12 |  |
| 114 | Swain | -0.12 | 0.00 | 0.12 |  |
| 115 | Vel'Koz | -0.12 | 0.00 | 0.12 |  |
| 116 | Viktor | -0.12 | 0.00 | 0.12 |  |
| 117 | Xerath | -0.12 | 0.00 | 0.12 |  |
| 118 | Jarvan IV | -0.16 | 0.00 | 0.16 |  |
| 119 | Kog'Maw | -0.16 | 0.00 | 0.16 |  |
| 120 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 121 | Rakan | -0.16 | 0.00 | 0.16 |  |
| 122 | Viego | -0.16 | 0.00 | 0.16 |  |
| 123 | Yone | -0.16 | 0.00 | 0.16 |  |
| 124 | Aatrox | -0.21 | 0.11 | 0.32 |  |
| 125 | Illaoi | -0.21 | 0.11 | 0.32 |  |
| 126 | Sett | -0.21 | 0.11 | 0.32 |  |
| 127 | Zac | -0.21 | 0.11 | 0.32 |  |
| 128 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 129 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 130 | Galio | -0.22 | 0.00 | 0.22 |  |
| 131 | Hecarim | -0.22 | 0.00 | 0.22 |  |
| 132 | Lillia | -0.22 | 0.00 | 0.22 |  |
| 133 | Wukong | -0.22 | 0.00 | 0.22 |  |
| 134 | Ornn | -0.22 | 0.00 | 0.22 |  |
| 135 | Pyke | -0.22 | 0.00 | 0.22 |  |
| 136 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 137 | Rell | -0.22 | 0.00 | 0.22 |  |
| 138 | Riven | -0.22 | 0.00 | 0.22 |  |
| 139 | Talon | -0.22 | 0.00 | 0.22 |  |
| 140 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 141 | Karthus | -0.24 | 0.00 | 0.24 |  |
| 142 | Garen | -0.25 | 0.40 | 0.65 |  |
| 143 | Sion | -0.26 | 0.39 | 0.65 |  |
| 144 | Olaf | -0.28 | 0.37 | 0.65 |  |
| 145 | Singed | -0.29 | 0.36 | 0.65 |  |
| 146 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 147 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 148 | Diana | -0.32 | 0.00 | 0.32 |  |
| 149 | Gragas | -0.32 | 0.00 | 0.32 |  |
| 150 | Irelia | -0.32 | 0.00 | 0.32 |  |
| 151 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 152 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 153 | Leona | -0.32 | 0.00 | 0.32 |  |
| 154 | Locke | -0.32 | 0.00 | 0.32 |  |
| 155 | Nautilus | -0.32 | 0.00 | 0.32 |  |
| 156 | Poppy | -0.32 | 0.00 | 0.32 |  |
| 157 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 158 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 159 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 160 | Tahm Kench | -0.32 | 0.00 | 0.32 |  |
| 161 | Tryndamere | -0.32 | 0.00 | 0.32 |  |
| 162 | Skarner | -0.40 | 0.25 | 0.65 |  |
| 163 | Mordekaiser | -0.50 | 0.15 | 0.65 |  |
| 164 | Nunu & Willump | -0.51 | 0.14 | 0.65 |  |
| 165 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 166 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 167 | Darius | -0.65 | 0.00 | 0.65 |  |
| 168 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 169 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 170 | Taric | -0.65 | 0.00 | 0.65 |  |
| 171 | Trundle | -0.65 | 0.00 | 0.65 |  |
| 172 | Yorick | -0.65 | 0.00 | 0.65 |  |
