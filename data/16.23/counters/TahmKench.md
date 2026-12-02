# Counters to Tahm Kench (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Tahm Kench: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Tahm Kench wins every time) to +1 (the champion does). Run `npm run duel -- <champion> TahmKench --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.87 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.67 |
| 2 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.50 |
| 3 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.64 |
| 4 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.04 |
| 5 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.32 |
| 6 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.15 |
| 7 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.11 |
| 8 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.33 |
| 9 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.01 |
| 10 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.06 |
| 11 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.13 |
| 12 | Gnar | +0.79 | +0.98 | +0.98 | +1.00 | +0.13 | +0.94 | −0.17 |
| 13 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.41 |
| 14 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.21 |
| 15 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.25 |
| 16 | Yone | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.28 |
| 17 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.42 |
| 18 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.01 |
| 19 | Xin Zhao | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.08 |
| 20 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.23 | – | −0.43 |
| 21 | Sylas | +0.69 | +0.78 | +0.78 | +1.00 | +0.22 | – | +0.03 |
| 22 | Briar | +0.69 | +1.00 | +1.00 | +0.63 | −0.14 | – | +0.26 |
| 23 | Udyr | +0.66 | +1.00 | +0.36 | +0.96 | +0.10 | +0.91 | +0.50 |
| 24 | Elise | +0.66 | +1.00 | +1.00 | +1.00 | +0.01 | −0.52 | +0.14 |
| 25 | Sett | +0.64 | +1.00 | +0.44 | +1.00 | +0.08 | – | +0.08 |
| 26 | Corki | +0.59 | +1.00 | +1.00 | +1.00 | +0.02 | −0.91 | −0.39 |
| 27 | Shyvana | +0.58 | +1.00 | +1.00 | +1.00 | −0.17 | −1.00 | +0.11 |
| 28 | Bel'Veth | +0.56 | +0.09 | +1.00 | +1.00 | +0.11 | – | +0.30 |
| 29 | Poppy | +0.55 | +0.23 | +0.78 | +1.00 | +0.16 | – | +0.35 |
| 30 | Trundle | +0.37 | +0.89 | −0.56 | +1.00 | −0.20 | +1.00 | +0.33 |
| 31 | Aurora | +0.35 | +0.42 | +0.33 | +0.56 | +0.05 | +0.37 | +0.14 |
| 32 | Zac | +0.25 | +0.32 | +0.32 | +0.29 | −0.03 | – | +0.25 |
| 33 | Dr. Mundo | +0.25 | +0.28 | +0.29 | +0.34 | +0.01 | – | +0.16 |
| 34 | Taric | +0.21 | +0.24 | +0.27 | +0.24 | +0.03 | – | +0.10 |
| 35 | Lulu | +0.19 | +0.12 | +0.13 | +0.99 | +0.06 | −0.91 | +0.23 |
| 36 | Cho'Gath | +0.16 | −0.24 | +0.52 | +0.34 | −0.01 | – | +0.12 |
| 37 | Volibear | +0.15 | +0.19 | +0.15 | +0.19 | +0.10 | – | −0.00 |
| 38 | Braum | +0.14 | +0.05 | +0.11 | +0.56 | −0.18 | – | +0.03 |
| 39 | Zeri | +0.11 | +0.22 | −0.33 | +0.24 | +0.04 | +0.81 | +0.00 |
| 40 | Ivern | +0.07 | +0.12 | +0.12 | +0.18 | −0.23 | +0.17 | −0.16 |
| 41 | Quinn | +0.05 | +0.14 | +0.13 | −0.30 | +0.14 | +0.30 | −0.27 |
| 42 | Lucian | +0.04 | +0.12 | −0.64 | +1.00 | −0.13 | −0.04 | −0.10 |
| 43 | Heimerdinger | +0.02 | −0.04 | −0.05 | +0.02 | +0.12 | +0.03 | +0.28 |
| 44 | Lee Sin | +0.01 | +0.05 | +0.01 | +0.01 | −0.03 | – | −0.10 |
| 45 | Renekton | +0.00 | +0.05 | −0.01 | +0.03 | −0.08 | – | +0.03 |
| 46 | Mordekaiser | −0.00 | +0.09 | +0.05 | −0.12 | −0.16 | – | +0.21 |
| 47 | Rell | −0.00 | −0.03 | −0.01 | −0.06 | +0.08 | +0.16 | −0.18 |
| 48 | Singed | −0.02 | +0.01 | −0.06 | +0.01 | +0.02 | – | −0.18 |
| 49 | Aphelios | −0.02 | −0.14 | −0.14 | +1.00 | −0.25 | −1.00 | −0.18 |
| 50 | Twisted Fate | −0.02 | −0.05 | −0.05 | −0.00 | +0.05 | −0.01 | −0.10 |
| 51 | Swain | −0.03 | +0.01 | −0.02 | −0.14 | +0.04 | +0.01 | −0.07 |
| 52 | Shen | −0.03 | −0.01 | +0.03 | −0.18 | +0.03 | – | +0.04 |
| 53 | Brand | −0.03 | −0.03 | −0.02 | +0.02 | −0.12 | −0.00 | −0.08 |
| 54 | Anivia | −0.05 | −0.04 | −0.04 | −0.08 | −0.14 | +0.01 | +0.17 |
| 55 | Kled | −0.07 | −0.17 | −0.17 | −0.04 | +0.16 | – | +0.20 |
| 56 | Ornn | −0.08 | −0.10 | −0.07 | −0.05 | −0.13 | – | +0.08 |
| 57 | Rumble | −0.08 | −0.05 | −0.05 | −0.03 | −0.25 | – | +0.00 |
| 58 | Sion | −0.08 | −0.12 | −0.08 | −0.14 | −0.03 | – | +0.27 |
| 59 | Hwei | −0.09 | −0.19 | −0.18 | +0.14 | −0.22 | −0.03 | +0.23 |
| 60 | Galio | −0.09 | −0.15 | −0.13 | −0.08 | +0.01 | – | +0.11 |
| 61 | Gragas | −0.09 | −0.17 | −0.17 | −0.14 | +0.14 | – | +0.17 |
| 62 | Skarner | −0.11 | −0.15 | −0.15 | −0.05 | −0.10 | – | −0.02 |
| 63 | Lillia | −0.11 | −0.21 | −0.21 | −0.08 | −0.09 | +0.07 | +0.28 |
| 64 | Zoe | −0.12 | −0.15 | −0.14 | −0.14 | +0.03 | −0.15 | −0.12 |
| 65 | Karma | −0.12 | −0.03 | −0.01 | −0.28 | −0.33 | −0.01 | −0.11 |
| 66 | Urgot | −0.17 | −0.15 | −0.15 | −0.08 | +0.15 | −1.00 | +0.03 |
| 67 | Syndra | −0.18 | −0.20 | −0.18 | −0.17 | −0.26 | −0.09 | −0.15 |
| 68 | Soraka | −0.20 | −0.26 | −0.27 | −0.15 | −0.02 | −0.19 | −0.31 |
| 69 | Zyra | −0.21 | −0.22 | −0.22 | −0.26 | −0.17 | −0.29 | +0.10 |
| 70 | Karthus | −0.22 | −0.36 | +0.00 | −0.36 | −0.14 | −0.35 | −0.07 |
| 71 | Sejuani | −0.24 | −0.20 | −0.20 | −0.55 | −0.10 | – | +0.23 |
| 72 | Nunu & Willump | −0.24 | −0.32 | −0.31 | −0.32 | +0.08 | – | −0.16 |
| 73 | Annie | −0.24 | −0.19 | −0.20 | −0.58 | −0.12 | −0.22 | +0.21 |
| 74 | Diana | −0.24 | +0.04 | −1.00 | +0.04 | +0.08 | – | −0.04 |
| 75 | Nami | −0.26 | −0.24 | −0.24 | −0.18 | −0.24 | −0.60 | −0.13 |
| 76 | Akshan | −0.27 | −0.32 | −0.32 | −0.19 | −0.25 | −0.25 | −0.17 |
| 77 | Maokai | −0.30 | −1.00 | −0.06 | −0.07 | +0.09 | – | −0.08 |
| 78 | Zilean | −0.31 | −0.73 | −0.52 | +0.03 | +0.03 | −0.11 | +0.17 |
| 79 | Pantheon | −0.31 | −1.00 | −1.00 | +1.00 | +0.17 | – | −0.08 |
| 80 | Riven | −0.31 | −1.00 | −1.00 | +1.00 | +0.08 | – | +0.15 |
| 81 | Viego | −0.32 | −1.00 | −1.00 | +1.00 | +0.11 | – | −0.02 |
| 82 | Viktor | −0.33 | −0.11 | −0.10 | −1.00 | −0.32 | −0.12 | −0.26 |
| 83 | Ahri | −0.33 | −0.95 | −0.21 | −0.18 | +0.02 | −0.13 | +0.17 |
| 84 | Malzahar | −0.35 | −0.24 | −0.28 | −1.00 | +0.06 | −0.28 | +0.09 |
| 85 | Morgana | −0.38 | −0.73 | −0.73 | +0.08 | +0.15 | −0.59 | +0.26 |
| 86 | Yunara | −0.39 | −0.96 | −0.96 | −0.03 | +0.01 | +1.00 | −0.13 |
| 87 | Vel'Koz | −0.40 | −0.30 | −0.30 | −0.95 | −0.16 | −0.33 | −0.10 |
| 88 | Veigar | −0.42 | −0.41 | −0.29 | −0.99 | −0.17 | −0.23 | +0.10 |
| 89 | Janna | −0.43 | −0.25 | −0.35 | −1.00 | +0.06 | −0.93 | +0.09 |
| 90 | Rakan | −0.43 | −0.07 | −1.00 | −0.47 | −0.28 | −0.46 | +0.34 |
| 91 | Jayce | −0.44 | −0.23 | −0.65 | −1.00 | +0.13 | – | +0.10 |
| 92 | Vex | −0.44 | −0.29 | −0.29 | −0.94 | −0.23 | −0.77 | +0.03 |
| 93 | Sivir | −0.47 | −0.60 | −0.61 | −0.64 | +0.08 | −0.59 | +0.18 |
| 94 | Bard | −0.48 | −0.95 | −0.94 | −0.06 | −0.01 | −0.05 | +0.14 |
| 95 | Ambessa | −0.49 | −1.00 | −1.00 | +0.00 | +0.27 | – | +0.30 |
| 96 | Kayle | −0.50 | −0.49 | −0.50 | −0.94 | +0.17 | −0.91 | −0.03 |
| 97 | Alistar | −0.51 | −0.09 | −1.00 | −1.00 | −0.01 | – | +0.23 |
| 98 | Xayah | −0.57 | −0.80 | −1.00 | −0.48 | +0.07 | −0.46 | +0.31 |
| 99 | Kennen | −0.57 | −0.95 | −0.62 | −0.90 | +0.03 | −0.03 | +0.08 |
| 100 | Ashe | −0.60 | −0.97 | −0.97 | −1.00 | +0.01 | +0.75 | +0.20 |
| 101 | Ziggs | −0.60 | −0.83 | −0.82 | −1.00 | +0.12 | −0.15 | +0.13 |
| 102 | Teemo | −0.61 | −0.67 | −0.83 | −0.84 | +0.07 | −0.73 | +0.01 |
| 103 | Fiddlesticks | −0.67 | −1.00 | −1.00 | −0.56 | −0.32 | −0.26 | +0.24 |
| 104 | Taliyah | −0.70 | −0.87 | −0.85 | −1.00 | +0.11 | −0.97 | +0.17 |
| 105 | Kalista | −0.71 | −0.79 | −0.77 | −0.93 | −0.24 | −0.87 | −0.21 |
| 106 | Neeko | −0.71 | −0.88 | −0.82 | −0.80 | −0.21 | −0.87 | −0.14 |
| 107 | LeBlanc | −0.72 | −1.00 | −1.00 | −1.00 | −0.03 | −0.09 | −0.17 |
| 108 | Gangplank | −0.72 | −1.00 | −1.00 | −0.99 | +0.12 | – | +0.59 |
| 109 | Akali | −0.73 | −1.00 | −0.73 | −1.00 | −0.14 | – | −0.02 |
| 110 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.24 |
| 111 | Orianna | −0.74 | −0.92 | −0.86 | −1.00 | +0.04 | −1.00 | −0.01 |
| 112 | Mel | −0.74 | −1.00 | −1.00 | −0.87 | +0.12 | −0.99 | +0.20 |
| 113 | Camille | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.43 |
| 114 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.16 |
| 115 | Rengar | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.15 |
| 116 | Irelia | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.13 |
| 117 | Master Yi | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | −0.97 | +0.65 |
| 118 | Aurelion Sol | −0.76 | −1.00 | −1.00 | −1.00 | −0.16 | −0.32 | −0.10 |
| 119 | Draven | −0.76 | −0.96 | −0.97 | −0.96 | −0.11 | −0.76 | +0.09 |
| 120 | Milio | −0.77 | −0.99 | −0.99 | −0.96 | +0.04 | −0.91 | +0.12 |
| 121 | Vi | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.07 |
| 122 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.24 |
| 123 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.05 |
| 124 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.24 |
| 125 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.22 |
| 126 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.09 |
| 127 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.15 |
| 128 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.18 |
| 129 | Graves | −0.78 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.38 |
| 130 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.17 |
| 131 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.12 |
| 132 | Miss Fortune | −0.79 | −1.00 | −1.00 | −0.97 | +0.07 | −0.96 | −0.18 |
| 133 | Tryndamere | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.11 |
| 134 | Senna | −0.79 | −0.87 | −0.87 | −0.99 | −0.28 | −0.99 | −0.34 |
| 135 | Garen | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.02 |
| 136 | Nautilus | −0.79 | −0.96 | −0.96 | −1.00 | −0.18 | – | −0.14 |
| 137 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.00 |
| 138 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.13 |
| 139 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.07 |
| 140 | Varus | −0.80 | −1.00 | −1.00 | −0.96 | +0.03 | −0.99 | −0.18 |
| 141 | Ezreal | −0.80 | −0.97 | −0.97 | −1.00 | +0.01 | −0.99 | −0.26 |
| 142 | Caitlyn | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.20 |
| 143 | Leona | −0.80 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.24 |
| 144 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.01 |
| 145 | Cassiopeia | −0.81 | −1.00 | −1.00 | −0.98 | −0.21 | −0.95 | +0.33 |
| 146 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.09 |
| 147 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.27 |
| 148 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.30 | – | +0.31 |
| 149 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.27 | – | +0.21 |
| 150 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.09 |
| 151 | Jinx | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.18 |
| 152 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.10 |
| 153 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.37 |
| 154 | Lux | −0.82 | −0.98 | −0.98 | −1.00 | −0.17 | −1.00 | −0.03 |
| 155 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.18 |
| 156 | Jhin | −0.82 | −0.99 | −0.99 | −0.99 | −0.18 | −0.98 | −0.05 |
| 157 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.18 |
| 158 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.04 |
| 159 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.11 |
| 160 | Fizz | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.19 |
| 161 | Kog'Maw | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.01 |
| 162 | Sona | −0.83 | −0.97 | −0.97 | −1.00 | −0.26 | −1.00 | −0.13 |
| 163 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.31 | – | −0.02 |
| 164 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.28 | – | −0.17 |
| 165 | Tristana | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.16 |
| 166 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.18 |
| 167 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.22 |
| 168 | Twitch | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.10 |
| 169 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | +0.00 |
| 170 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.22 |
| 171 | Kai'Sa | −0.86 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | −0.20 |
| 172 | Yuumi | −0.87 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.52 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Tahm Kench's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Tahm Kench's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> TahmKench` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +2.26)

- **0.50** interrupt: Ferromancy: Crash Down's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Tahm Kench W Abyssal Dive)
- **0.50** interrupt: Ferromancy: Mount Up's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Tahm Kench W Abyssal Dive)
- **0.50** interrupt: Full Tilt's stun interrupts Tahm Kench's Abyssal Dive (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Tahm Kench W Abyssal Dive)

#### 2. Zaahen (net +2.07)

- **0.80** cc immunity: Grim Deliverance makes Zaahen immune to Tahm Kench's Devour (suppression). Immune for ?; Devour takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Tahm Kench R Devour)
- **0.50** interrupt: Dreaded Return's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Tahm Kench W Abyssal Dive)
- **0.50** interrupt: The Darkin Glaive's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Tahm Kench W Abyssal Dive)

#### 3. Alistar (net +1.85)

- **0.64** cleanse: Unbreakable Will cleanses Tahm Kench's Devour (suppression) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Tahm Kench R Devour)
- **0.50** interrupt: Pulverize's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Pulverize must land during the channel. (Alistar Q Pulverize → Tahm Kench W Abyssal Dive)
- **0.50** interrupt: Trample's stun interrupts Tahm Kench's Abyssal Dive (movement channel). Trample must land during the channel. (Alistar E Trample → Tahm Kench W Abyssal Dive)

#### 4. Maokai (net +1.82)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Tahm Kench's Devour. Untargetable for 1.4 s; Devour takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Tahm Kench R Devour)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Tahm Kench's Regurgitate. Untargetable for 1.4 s, timed to Regurgitate. (Maokai W Twisted Advance → Tahm Kench R Regurgitate)
- **0.50** interrupt: Bramble Smash's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Tahm Kench W Abyssal Dive)

#### 5. Nocturne (net +1.69)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Tahm Kench's Devour. Spell shield for 1.5 s, long enough to use ahead of Devour. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Tahm Kench R Devour)
- **0.50** interrupt: Unspeakable Horror's fear interrupts Tahm Kench's Abyssal Dive (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Tahm Kench W Abyssal Dive)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Tahm Kench's Tongue Lash. Spell shield for 1.5 s, long enough to use ahead of Tongue Lash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Tahm Kench Q Tongue Lash)

#### 6. Fizz (net +1.60)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Tahm Kench's Devour. Untargetable for 0.75 s; Devour takes 0.25 s to land, enough to react. (Fizz E Playful → Tahm Kench R Devour)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Tahm Kench's Regurgitate. Untargetable for 0.75 s, timed to Regurgitate. (Fizz E Playful → Tahm Kench R Regurgitate)
- **0.54** untargetable: Playful makes Fizz untargetable, dodging Tahm Kench's Tongue Lash. Untargetable for 0.75 s; Tongue Lash takes 0.57 s to land, enough to react. (Fizz E Playful → Tahm Kench Q Tongue Lash)

#### 7. Rek'Sai (net +1.59)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Tahm Kench's Devour. Untargetable for 1.5 s, long enough to use ahead of Devour. (Rek'Sai R Void Rush → Tahm Kench R Devour)
- **0.50** interrupt: Unburrow's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Tahm Kench W Abyssal Dive)
- **0.38** untargetable: Void Rush makes Rek'Sai untargetable, dodging Tahm Kench's Regurgitate. Untargetable for 1.5 s, long enough to use ahead of Regurgitate. (Rek'Sai R Void Rush → Tahm Kench R Regurgitate)

#### 8. Singed (net +1.58)

- **0.50** interrupt: Fling's airborne interrupts Tahm Kench's Abyssal Dive (movement channel). Fling must land during the channel. (Singed E Fling → Tahm Kench W Abyssal Dive)
- **0.49** grounding: Mega Adhesive grounds Tahm Kench, who then can't cast Abyssal Dive. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Tahm Kench W Abyssal Dive)
- **0.28** anti-heal: Insanity Potion's Grievous Wounds cuts Tahm Kench's healing from Tongue Lash by 40%. (Singed R Insanity Potion → Tahm Kench Q Tongue Lash)

#### 9. Evelynn (net +1.57)

- **0.80** untargetable: Last Caress makes Evelynn untargetable, dodging Tahm Kench's Devour. Untargetable for ?; Devour takes 0.25 s to land, enough to react. (Evelynn R Last Caress → Tahm Kench R Devour)
- **0.50** interrupt: Allure's charm interrupts Tahm Kench's Abyssal Dive (movement channel). Allure must land during the channel. (Evelynn W Allure → Tahm Kench W Abyssal Dive)
- **0.38** untargetable: Last Caress makes Evelynn untargetable, dodging Tahm Kench's Regurgitate. Untargetable for ?, timed to Regurgitate. (Evelynn R Last Caress → Tahm Kench R Regurgitate)

#### 10. Shaco (net +1.57)

- **0.80** untargetable: Hallucinate makes Shaco untargetable, dodging Tahm Kench's Devour. Untargetable for 0.5 s; Devour takes 0.25 s to land, enough to react. (Shaco R Hallucinate → Tahm Kench R Devour)
- **0.50** interrupt: Jack in the Box's fear interrupts Tahm Kench's Abyssal Dive (movement channel). Jack in the Box must land during the channel. (Shaco W Jack in the Box → Tahm Kench W Abyssal Dive)
- **0.38** untargetable: Hallucinate makes Shaco untargetable, dodging Tahm Kench's Regurgitate. Untargetable for 0.5 s, timed to Regurgitate. (Shaco R Hallucinate → Tahm Kench R Regurgitate)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +2.26 | 2.26 | 0.00 |  |
| 2 | Zaahen | +2.07 | 2.07 | 0.00 |  |
| 3 | Alistar | +1.85 | 1.85 | 0.00 |  |
| 4 | Maokai | +1.82 | 1.82 | 0.00 |  |
| 5 | Nocturne | +1.69 | 1.69 | 0.00 |  |
| 6 | Fizz | +1.60 | 1.60 | 0.00 |  |
| 7 | Rek'Sai | +1.59 | 1.59 | 0.00 |  |
| 8 | Singed | +1.58 | 1.58 | 0.00 | grounding (Mega Adhesive) |
| 9 | Evelynn | +1.57 | 1.57 | 0.00 |  |
| 10 | Shaco | +1.57 | 1.57 | 0.00 |  |
| 11 | Camille | +1.55 | 1.55 | 0.00 |  |
| 12 | Kled | +1.54 | 1.54 | 0.00 |  |
| 13 | Milio | +1.50 | 1.50 | 0.00 |  |
| 14 | Blitzcrank | +1.46 | 1.46 | 0.00 |  |
| 15 | K'Sante | +1.42 | 1.42 | 0.00 |  |
| 16 | Udyr | +1.42 | 1.42 | 0.00 |  |
| 17 | Bard | +1.41 | 1.41 | 0.00 |  |
| 18 | Sivir | +1.41 | 1.41 | 0.00 |  |
| 19 | Fiora | +1.40 | 1.40 | 0.00 |  |
| 20 | Morgana | +1.37 | 1.37 | 0.00 |  |
| 21 | Lissandra | +1.31 | 1.31 | 0.00 |  |
| 22 | Xayah | +1.30 | 1.30 | 0.00 |  |
| 23 | Braum | +1.29 | 1.29 | 0.00 | projectile block (Unbreakable) |
| 24 | Yasuo | +1.27 | 1.27 | 0.00 | projectile block (Wind Wall) |
| 25 | Heimerdinger | +1.26 | 1.26 | 0.00 |  |
| 26 | Sejuani | +1.26 | 1.26 | 0.00 |  |
| 27 | Aurora | +1.25 | 1.25 | 0.00 |  |
| 28 | Anivia | +1.24 | 1.24 | 0.00 |  |
| 29 | Sion | +1.23 | 1.62 | 0.39 |  |
| 30 | Lulu | +1.22 | 1.22 | 0.00 |  |
| 31 | Gwen | +1.20 | 1.20 | 0.00 |  |
| 32 | Gnar | +1.16 | 1.16 | 0.00 |  |
| 33 | Thresh | +1.16 | 1.16 | 0.00 |  |
| 34 | Vladimir | +1.12 | 1.36 | 0.24 |  |
| 35 | Renata Glasc | +1.11 | 1.11 | 0.00 |  |
| 36 | Olaf | +1.07 | 1.07 | 0.00 |  |
| 37 | Rengar | +1.06 | 1.06 | 0.00 |  |
| 38 | Viktor | +1.04 | 1.04 | 0.00 |  |
| 39 | Kalista | +1.03 | 1.03 | 0.00 |  |
| 40 | Cho'Gath | +1.00 | 1.00 | 0.00 |  |
| 41 | Riven | +1.00 | 1.00 | 0.00 |  |
| 42 | Gangplank | +0.99 | 0.99 | 0.00 |  |
| 43 | Seraphine | +0.99 | 0.99 | 0.00 |  |
| 44 | Nami | +0.96 | 0.96 | 0.00 |  |
| 45 | Zed | +0.96 | 0.96 | 0.00 |  |
| 46 | Cassiopeia | +0.95 | 0.95 | 0.00 | grounding (Miasma) |
| 47 | Yone | +0.92 | 0.92 | 0.00 |  |
| 48 | Ornn | +0.91 | 0.91 | 0.00 |  |
| 49 | Vex | +0.91 | 0.91 | 0.00 |  |
| 50 | Vayne | +0.90 | 0.90 | 0.00 |  |
| 51 | Urgot | +0.89 | 0.89 | 0.00 |  |
| 52 | Xin Zhao | +0.88 | 0.88 | 0.00 |  |
| 53 | Rakan | +0.85 | 0.85 | 0.00 |  |
| 54 | Draven | +0.84 | 0.84 | 0.00 |  |
| 55 | Sett | +0.84 | 0.84 | 0.00 |  |
| 56 | Elise | +0.80 | 0.80 | 0.00 |  |
| 57 | Zilean | +0.80 | 0.80 | 0.00 |  |
| 58 | Zoe | +0.80 | 0.80 | 0.00 |  |
| 59 | Leona | +0.79 | 0.79 | 0.00 |  |
| 60 | Kennen | +0.77 | 0.77 | 0.00 |  |
| 61 | Jayce | +0.76 | 0.76 | 0.00 |  |
| 62 | Amumu | +0.75 | 0.75 | 0.00 |  |
| 63 | Soraka | +0.75 | 0.75 | 0.00 |  |
| 64 | Ziggs | +0.75 | 0.75 | 0.00 |  |
| 65 | Master Yi | +0.74 | 1.31 | 0.57 |  |
| 66 | Garen | +0.74 | 0.74 | 0.00 |  |
| 67 | Aurelion Sol | +0.72 | 0.96 | 0.24 |  |
| 68 | Annie | +0.72 | 0.72 | 0.00 |  |
| 69 | Veigar | +0.72 | 0.72 | 0.00 |  |
| 70 | Ahri | +0.71 | 0.71 | 0.00 |  |
| 71 | Brand | +0.71 | 0.71 | 0.00 |  |
| 72 | Hwei | +0.71 | 0.71 | 0.00 |  |
| 73 | Syndra | +0.71 | 0.71 | 0.00 |  |
| 74 | Swain | +0.68 | 0.68 | 0.00 |  |
| 75 | Teemo | +0.67 | 0.67 | 0.00 |  |
| 76 | Jax | +0.66 | 0.66 | 0.00 |  |
| 77 | Volibear | +0.66 | 0.66 | 0.00 |  |
| 78 | Ashe | +0.65 | 0.65 | 0.00 |  |
| 79 | Samira | +0.64 | 0.64 | 0.00 |  |
| 80 | Sona | +0.64 | 0.64 | 0.00 |  |
| 81 | Kayle | +0.63 | 0.63 | 0.00 |  |
| 82 | Mel | +0.62 | 0.62 | 0.00 |  |
| 83 | Tristana | +0.61 | 0.61 | 0.00 |  |
| 84 | Pyke | +0.59 | 1.00 | 0.41 |  |
| 85 | Shyvana | +0.58 | 0.58 | 0.00 |  |
| 86 | Mordekaiser | +0.57 | 0.57 | 0.00 |  |
| 87 | Nilah | +0.53 | 0.53 | 0.00 |  |
| 88 | Malphite | +0.52 | 0.52 | 0.00 |  |
| 89 | Rammus | +0.51 | 1.29 | 0.78 |  |
| 90 | Azir | +0.51 | 0.51 | 0.00 |  |
| 91 | Aatrox | +0.50 | 0.50 | 0.00 |  |
| 92 | Bel'Veth | +0.50 | 0.50 | 0.00 |  |
| 93 | Darius | +0.50 | 0.50 | 0.00 |  |
| 94 | Irelia | +0.50 | 0.50 | 0.00 |  |
| 95 | Kassadin | +0.50 | 0.50 | 0.00 |  |
| 96 | Renekton | +0.50 | 0.50 | 0.00 |  |
| 97 | Sylas | +0.50 | 0.50 | 0.00 |  |
| 98 | Taric | +0.50 | 0.50 | 0.00 |  |
| 99 | Trundle | +0.50 | 0.50 | 0.00 |  |
| 100 | Yorick | +0.50 | 0.50 | 0.00 |  |
| 101 | Zyra | +0.50 | 0.50 | 0.00 |  |
| 102 | Orianna | +0.49 | 0.49 | 0.00 |  |
| 103 | Neeko | +0.47 | 0.47 | 0.00 |  |
| 104 | Yuumi | +0.44 | 1.65 | 1.21 |  |
| 105 | Malzahar | +0.43 | 1.63 | 1.20 |  |
| 106 | Aphelios | +0.43 | 0.43 | 0.00 |  |
| 107 | Kindred | +0.41 | 0.41 | 0.00 |  |
| 108 | Zeri | +0.41 | 0.41 | 0.00 |  |
| 109 | Twitch | +0.40 | 0.40 | 0.00 |  |
| 110 | Varus | +0.38 | 0.66 | 0.28 |  |
| 111 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 112 | Skarner | +0.35 | 0.35 | 0.00 |  |
| 113 | Hecarim | +0.34 | 0.34 | 0.00 |  |
| 114 | Jarvan IV | +0.34 | 0.34 | 0.00 |  |
| 115 | Kai'Sa | +0.34 | 0.34 | 0.00 |  |
| 116 | Lillia | +0.33 | 0.33 | 0.00 |  |
| 117 | Senna | +0.32 | 0.32 | 0.00 |  |
| 118 | Corki | +0.30 | 0.30 | 0.00 |  |
| 119 | Ezreal | +0.30 | 0.30 | 0.00 |  |
| 120 | Smolder | +0.30 | 0.30 | 0.00 |  |
| 121 | Lee Sin | +0.29 | 0.29 | 0.00 |  |
| 122 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 123 | Gragas | +0.28 | 0.77 | 0.49 |  |
| 124 | Lux | +0.27 | 0.27 | 0.00 |  |
| 125 | Quinn | +0.26 | 0.84 | 0.58 |  |
| 126 | Briar | +0.26 | 0.26 | 0.00 |  |
| 127 | Diana | +0.26 | 0.26 | 0.00 |  |
| 128 | Wukong | +0.26 | 0.26 | 0.00 |  |
| 129 | Nautilus | +0.26 | 0.26 | 0.00 |  |
| 130 | Nidalee | +0.26 | 0.26 | 0.00 |  |
| 131 | Viego | +0.25 | 0.84 | 0.59 |  |
| 132 | Ambessa | +0.25 | 0.25 | 0.00 |  |
| 133 | Jinx | +0.25 | 0.25 | 0.00 |  |
| 134 | Kog'Maw | +0.24 | 0.24 | 0.00 |  |
| 135 | Qiyana | +0.24 | 0.24 | 0.00 |  |
| 136 | Kayn | +0.22 | 1.57 | 1.35 |  |
| 137 | Graves | +0.20 | 0.20 | 0.00 |  |
| 138 | Karma | +0.19 | 0.19 | 0.00 |  |
| 139 | LeBlanc | +0.19 | 0.19 | 0.00 |  |
| 140 | Illaoi | +0.16 | 0.16 | 0.00 |  |
| 141 | Zac | +0.06 | 1.26 | 1.20 |  |
| 142 | Taliyah | +0.03 | 1.47 | 1.44 |  |
| 143 | Akali | 0.00 | 0.00 | 0.00 |  |
| 144 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 145 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 146 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 147 | Locke | 0.00 | 0.00 | 0.00 |  |
| 148 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 149 | Talon | 0.00 | 0.00 | 0.00 |  |
| 150 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 151 | Janna | -0.11 | 1.09 | 1.20 |  |
| 152 | Vel'Koz | -0.11 | 0.73 | 0.84 |  |
| 153 | Warwick | -0.13 | 1.77 | 1.90 |  |
| 154 | Fiddlesticks | -0.15 | 1.17 | 1.32 |  |
| 155 | Twisted Fate | -0.17 | 0.88 | 1.05 |  |
| 156 | Ivern | -0.21 | 0.16 | 0.37 |  |
| 157 | Xerath | -0.23 | 0.73 | 0.96 |  |
| 158 | Vi | -0.26 | 0.84 | 1.10 |  |
| 159 | Poppy | -0.35 | 0.25 | 0.60 |  |
| 160 | Katarina | -0.37 | 0.39 | 0.76 |  |
| 161 | Caitlyn | -0.48 | 0.36 | 0.84 |  |
| 162 | Galio | -0.49 | 1.24 | 1.73 |  |
| 163 | Akshan | -0.52 | 0.29 | 0.81 |  |
| 164 | Lucian | -0.53 | 0.31 | 0.84 |  |
| 165 | Miss Fortune | -0.54 | 0.30 | 0.84 |  |
| 166 | Shen | -0.56 | 0.79 | 1.35 |  |
| 167 | Jhin | -0.59 | 0.25 | 0.84 |  |
| 168 | Karthus | -0.68 | 0.16 | 0.84 |  |
| 169 | Nunu & Willump | -0.76 | 0.59 | 1.35 |  |
| 170 | Ryze | -0.83 | 0.22 | 1.05 |  |
| 171 | Pantheon | -1.09 | 0.39 | 1.48 |  |
| 172 | Naafiri | -1.35 | 0.00 | 1.35 |  |
