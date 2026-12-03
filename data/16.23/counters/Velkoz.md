# Counters to Vel'Koz (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Vel'Koz: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Vel'Koz wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Velkoz --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.15 |
| 2 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.77 |
| 3 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.19 |
| 4 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.71 |
| 5 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.79 |
| 6 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.47 |
| 7 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.30 |
| 8 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.14 |
| 9 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.81 |
| 10 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.40 |
| 11 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.18 |
| 12 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.88 |
| 13 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.71 |
| 14 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.27 |
| 15 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.36 |
| 16 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.38 |
| 17 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.34 |
| 18 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.44 |
| 19 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.31 |
| 20 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.26 |
| 21 | Kled | +0.79 | +1.00 | +1.00 | +0.84 | +0.12 | +1.00 | +0.05 |
| 22 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.41 |
| 23 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.50 |
| 24 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.36 |
| 25 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.04 |
| 26 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.41 |
| 27 | Mordekaiser | +0.78 | +0.99 | +1.00 | +1.00 | −0.24 | +1.00 | +0.43 |
| 28 | Trundle | +0.78 | +1.00 | +1.00 | +1.00 | −0.36 | +1.00 | +0.64 |
| 29 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.12 |
| 30 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.23 |
| 31 | Swain | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.03 |
| 32 | Annie | +0.77 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | −0.01 |
| 33 | Maokai | +0.76 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | −0.10 |
| 34 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.24 | – | +0.43 |
| 35 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | −0.30 | +1.00 | +0.14 |
| 36 | Lucian | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.11 |
| 37 | Darius | +0.76 | +1.00 | +0.99 | +1.00 | −0.34 | +0.98 | +0.24 |
| 38 | Lulu | +0.75 | +1.00 | +1.00 | +1.00 | −0.23 | – | +0.25 |
| 39 | Sett | +0.75 | +0.98 | +0.98 | +0.96 | −0.26 | +1.00 | +0.15 |
| 40 | Senna | +0.75 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.01 |
| 41 | Briar | +0.75 | +1.00 | +1.00 | +1.00 | −0.36 | +1.00 | +0.02 |
| 42 | Smolder | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.09 |
| 43 | Draven | +0.74 | +1.00 | +1.00 | +1.00 | −0.24 | – | +0.01 |
| 44 | Aphelios | +0.74 | +1.00 | +1.00 | +1.00 | −0.34 | +1.00 | −0.26 |
| 45 | Ivern | +0.74 | +1.00 | +1.00 | +1.00 | −0.23 | – | −0.06 |
| 46 | Yasuo | +0.72 | +0.94 | +0.75 | +1.00 | +0.01 | +0.94 | +0.11 |
| 47 | Twisted Fate | +0.71 | +1.00 | +1.00 | +1.00 | −0.32 | – | −0.30 |
| 48 | Nilah | +0.69 | +1.00 | +0.68 | +1.00 | −0.30 | +1.00 | +0.25 |
| 49 | Gwen | +0.66 | +1.00 | +1.00 | −0.21 | +0.48 | +1.00 | +0.58 |
| 50 | Jayce | +0.60 | +1.00 | +0.20 | +1.00 | −0.11 | +1.00 | +0.35 |
| 51 | Zed | +0.59 | +1.00 | +1.00 | +0.04 | −0.32 | +1.00 | +0.61 |
| 52 | Fizz | +0.58 | +0.18 | +1.00 | +1.00 | −0.13 | +1.00 | +0.02 |
| 53 | Renekton | +0.56 | +1.00 | +0.09 | +1.00 | −0.12 | +1.00 | +0.10 |
| 54 | Yone | +0.56 | +1.00 | +0.04 | +1.00 | −0.16 | +1.00 | +0.39 |
| 55 | Zaahen | +0.55 | +1.00 | +0.12 | +1.00 | −0.26 | +1.00 | +0.21 |
| 56 | Shen | +0.54 | +1.00 | −0.02 | +0.98 | −0.03 | +1.00 | +0.10 |
| 57 | Kayn | +0.52 | +0.87 | +0.83 | +0.24 | −0.22 | +0.81 | −0.06 |
| 58 | Viego | +0.51 | +1.00 | −0.15 | +1.00 | −0.21 | +1.00 | +0.52 |
| 59 | Bel'Veth | +0.50 | +1.00 | −0.19 | +1.00 | −0.16 | +1.00 | +0.46 |
| 60 | Ekko | +0.49 | +0.39 | +1.00 | +1.00 | −0.25 | −0.18 | −0.07 |
| 61 | Riven | +0.48 | +1.00 | −0.24 | +1.00 | −0.15 | +1.00 | +0.22 |
| 62 | Skarner | +0.48 | +1.00 | +1.00 | −0.00 | −0.10 | +0.06 | −0.31 |
| 63 | Azir | +0.45 | +0.38 | +0.52 | +1.00 | −0.20 | – | +0.15 |
| 64 | Hwei | +0.42 | +0.66 | +0.59 | +0.43 | −0.26 | – | +0.38 |
| 65 | Ziggs | +0.40 | +1.00 | +1.00 | −1.00 | −0.08 | +1.00 | +0.21 |
| 66 | Amumu | +0.40 | +1.00 | +0.40 | −0.24 | −0.11 | +0.95 | +0.28 |
| 67 | Gnar | +0.38 | +1.00 | +1.00 | −0.97 | −0.11 | +1.00 | −0.07 |
| 68 | Rek'Sai | +0.38 | +1.00 | −0.03 | +1.00 | −0.25 | −0.30 | +0.18 |
| 69 | Camille | +0.37 | −0.69 | +1.00 | +1.00 | −0.23 | +1.00 | +0.55 |
| 70 | Zeri | +0.36 | +1.00 | +1.00 | −0.89 | −0.11 | – | +0.30 |
| 71 | Kassadin | +0.35 | +1.00 | −0.89 | +1.00 | −0.01 | +1.00 | +0.53 |
| 72 | Sona | +0.34 | +0.96 | +0.92 | −1.00 | −0.20 | +1.00 | +0.04 |
| 73 | Rengar | +0.33 | +1.00 | +0.48 | −1.00 | +0.32 | +1.00 | +0.29 |
| 74 | Samira | +0.33 | +1.00 | −0.57 | +1.00 | −0.02 | – | −0.12 |
| 75 | Diana | +0.33 | +0.45 | +0.07 | +0.42 | +0.10 | +1.00 | −0.05 |
| 76 | Alistar | +0.32 | +1.00 | −0.87 | +1.00 | −0.13 | +1.00 | +0.14 |
| 77 | Akali | +0.31 | +1.00 | −0.04 | −0.14 | −0.05 | +1.00 | +0.12 |
| 78 | Nautilus | +0.30 | +0.97 | −0.84 | +1.00 | −0.10 | +0.83 | +0.07 |
| 79 | Varus | +0.30 | +1.00 | +1.00 | −1.00 | −0.23 | – | +0.04 |
| 80 | Teemo | +0.29 | +1.00 | +1.00 | −1.00 | −0.23 | – | −0.08 |
| 81 | Lee Sin | +0.27 | +1.00 | −0.92 | +1.00 | −0.34 | +1.00 | −0.01 |
| 82 | Urgot | +0.27 | +0.01 | +0.01 | +1.00 | −0.21 | +0.96 | −0.03 |
| 83 | Galio | +0.26 | −0.72 | +1.00 | +1.00 | −0.14 | +0.12 | +0.00 |
| 84 | Jinx | +0.23 | +0.75 | +0.75 | −1.00 | −0.24 | +0.98 | −0.08 |
| 85 | Graves | +0.21 | −0.66 | +1.00 | +1.00 | −0.01 | −0.61 | −0.18 |
| 86 | Braum | +0.21 | −0.17 | −0.05 | +0.91 | −0.10 | +0.88 | +0.09 |
| 87 | Yunara | +0.20 | +0.87 | +0.44 | −1.00 | −0.26 | +1.00 | +0.14 |
| 88 | Neeko | +0.18 | −1.00 | +1.00 | +1.00 | −0.23 | – | −0.06 |
| 89 | Miss Fortune | +0.18 | +1.00 | +1.00 | −1.00 | −0.26 | −0.80 | −0.07 |
| 90 | Kennen | +0.16 | −1.00 | +0.78 | +1.00 | −0.16 | – | +0.49 |
| 91 | Taric | +0.16 | +0.28 | +0.06 | +0.33 | −0.07 | +0.17 | +0.07 |
| 92 | Rakan | +0.16 | +1.00 | −1.00 | +0.27 | −0.09 | +1.00 | +0.35 |
| 93 | Aurora | +0.14 | −0.66 | +1.00 | +0.35 | −0.15 | – | −0.15 |
| 94 | Aatrox | +0.12 | +0.90 | −0.78 | +0.82 | −0.43 | +0.02 | −0.14 |
| 95 | Tahm Kench | +0.12 | +0.15 | +0.15 | +0.13 | +0.04 | +0.05 | +0.11 |
| 96 | Kalista | +0.11 | +1.00 | −0.39 | −0.16 | −0.22 | – | +0.28 |
| 97 | Xayah | +0.10 | +1.00 | +0.00 | −0.94 | +0.07 | – | +0.26 |
| 98 | Xin Zhao | +0.08 | −0.71 | −0.04 | +1.00 | −0.17 | +1.00 | −0.03 |
| 99 | Singed | +0.08 | +1.00 | −0.99 | +1.00 | −0.24 | −0.95 | +0.08 |
| 100 | Janna | +0.07 | +0.83 | −1.00 | +0.32 | −0.22 | +0.89 | −0.03 |
| 101 | Gangplank | +0.07 | −0.55 | −0.55 | +1.00 | +0.01 | +1.00 | +0.75 |
| 102 | Ornn | +0.04 | +0.02 | +0.03 | +0.15 | −0.17 | +0.18 | +0.18 |
| 103 | Anivia | +0.02 | −0.08 | −0.10 | +0.27 | −0.16 | +0.35 | +0.01 |
| 104 | Ezreal | −0.00 | +0.36 | +0.36 | −0.87 | −0.12 | +0.12 | −0.07 |
| 105 | Cho'Gath | −0.04 | −0.49 | −0.83 | +1.00 | −0.22 | +1.00 | +0.47 |
| 106 | Zoe | −0.06 | +0.33 | +0.36 | −1.00 | −0.17 | – | −0.06 |
| 107 | Quinn | −0.07 | −0.03 | +0.68 | −1.00 | −0.08 | – | −0.38 |
| 108 | Leona | −0.08 | −0.68 | −0.68 | +1.00 | −0.23 | +0.85 | +0.26 |
| 109 | Olaf | −0.09 | −0.99 | +0.27 | +1.00 | −0.21 | −0.96 | +0.23 |
| 110 | Ambessa | −0.13 | −0.61 | −0.97 | +1.00 | −0.38 | +1.00 | +0.55 |
| 111 | Nunu & Willump | −0.13 | +0.06 | −0.65 | +0.01 | +0.06 | +0.08 | +0.02 |
| 112 | Vi | −0.14 | +1.00 | −1.00 | −0.88 | −0.42 | +1.00 | −0.01 |
| 113 | Veigar | −0.15 | −0.25 | −1.00 | +1.00 | −0.20 | – | +0.15 |
| 114 | Wukong | −0.15 | −0.69 | −0.77 | +1.00 | −0.16 | +0.07 | +0.53 |
| 115 | Rell | −0.20 | −0.24 | −0.91 | −0.05 | +0.01 | +1.00 | −0.07 |
| 116 | Pantheon | −0.21 | −0.99 | −0.97 | +1.00 | −0.17 | +1.00 | +0.18 |
| 117 | Mel | −0.21 | −0.06 | −0.07 | −0.92 | +0.12 | – | +0.18 |
| 118 | Shaco | −0.23 | −1.00 | −1.00 | +1.00 | −0.26 | +1.00 | +0.12 |
| 119 | Sivir | −0.26 | −1.00 | +1.00 | −0.99 | −0.23 | – | −0.02 |
| 120 | Malzahar | −0.37 | −1.00 | −1.00 | +1.00 | −0.15 | – | −0.18 |
| 121 | Elise | −0.37 | −1.00 | −1.00 | +1.00 | −0.21 | – | −0.04 |
| 122 | Illaoi | −0.37 | −0.83 | −0.91 | +1.00 | −0.24 | −0.98 | −0.03 |
| 123 | Soraka | −0.37 | −0.79 | −1.00 | +1.00 | −0.17 | −0.93 | −0.13 |
| 124 | Irelia | −0.38 | −0.78 | −0.97 | −0.06 | −0.20 | +1.00 | +0.03 |
| 125 | Kai'Sa | −0.40 | −1.00 | −1.00 | +1.00 | −0.35 | – | −0.14 |
| 126 | Karma | −0.41 | −1.00 | +0.47 | −1.00 | −0.28 | – | +0.11 |
| 127 | Malphite | −0.46 | −0.50 | −0.50 | −0.77 | +0.11 | −0.83 | +0.24 |
| 128 | Rumble | −0.46 | −0.76 | −0.76 | −0.83 | −0.17 | +0.93 | +0.38 |
| 129 | Karthus | −0.48 | −0.07 | −0.76 | −1.00 | −0.16 | – | −0.06 |
| 130 | Thresh | −0.49 | −0.62 | −1.00 | +0.10 | −0.37 | – | −0.02 |
| 131 | Lillia | −0.51 | −0.71 | −0.71 | −0.88 | −0.28 | +0.54 | +0.17 |
| 132 | Twitch | −0.54 | +0.00 | −1.00 | −1.00 | −0.23 | – | +0.05 |
| 133 | Bard | −0.54 | +0.01 | −1.00 | −1.00 | −0.28 | – | +0.08 |
| 134 | Ryze | −0.55 | −0.73 | −0.28 | −1.00 | −0.22 | – | −0.17 |
| 135 | Garen | −0.64 | −0.61 | −0.90 | −0.75 | −0.16 | −1.00 | +0.19 |
| 136 | Jarvan IV | −0.70 | −1.00 | −1.00 | −1.00 | −0.02 | −0.20 | +0.46 |
| 137 | Ahri | −0.74 | −1.00 | −0.92 | −0.95 | −0.01 | – | +0.17 |
| 138 | Caitlyn | −0.75 | −0.60 | −1.00 | −1.00 | −0.30 | −1.00 | −0.08 |
| 139 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.07 |
| 140 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.28 |
| 141 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.24 |
| 142 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.21 |
| 143 | Vladimir | −0.79 | −0.90 | −0.98 | −0.99 | −0.29 | – | −0.04 |
| 144 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | −0.23 | −0.68 | +0.13 |
| 145 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.35 |
| 146 | Morgana | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.13 |
| 147 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.36 |
| 148 | Hecarim | −0.80 | −1.00 | −0.95 | −0.99 | −0.34 | −0.89 | +0.45 |
| 149 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.02 |
| 150 | Milio | −0.81 | −1.00 | −1.00 | −1.00 | −0.21 | – | +0.09 |
| 151 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.04 |
| 152 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.09 |
| 153 | Akshan | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.07 |
| 154 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.04 |
| 155 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.15 |
| 156 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.14 |
| 157 | Vex | −0.82 | −1.00 | −1.00 | −1.00 | −0.31 | – | +0.19 |
| 158 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.01 |
| 159 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.20 |
| 160 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.01 |
| 161 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.07 |
| 162 | Syndra | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.28 |
| 163 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.33 | – | +0.08 |
| 164 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.09 |
| 165 | Nidalee | −0.83 | −0.99 | −0.99 | −1.00 | −0.32 | – | −0.08 |
| 166 | Zilean | −0.84 | −1.00 | −1.00 | −1.00 | −0.36 | – | +0.04 |
| 167 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.06 |
| 168 | Fiddlesticks | −0.85 | −1.00 | −1.00 | −1.00 | −0.30 | – | −0.35 |
| 169 | Renata Glasc | −0.85 | −1.00 | −1.00 | −1.00 | −0.34 | – | −0.29 |
| 170 | Talon | −0.85 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | −0.01 |
| 171 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.23 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | −0.54 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Vel'Koz's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Vel'Koz's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Velkoz` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.24)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Full Tilt's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Rell's (525 vs 175 attack range).

#### 2. Fizz (net +1.03)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 0.75 s; Tectonic Disruption takes 0.25 s to land, enough to react. (Fizz E Playful → Vel'Koz E Tectonic Disruption)
- **0.33** untargetable: Playful makes Fizz untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 0.75 s; Life Form Disintegration Ray lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Chum the Waters's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 3. Braum (net +0.90)

- **0.42** projectile block: Unbreakable blocks Vel'Koz's Plasma Fission, a projectile. Unbreakable for 4 s, long enough to use ahead of Plasma Fission. (Braum E Unbreakable → Vel'Koz Q Plasma Fission)
- **0.35** projectile block: Unbreakable blocks part of Vel'Koz's Tectonic Disruption, a projectile. Unbreakable for 4 s, long enough to use ahead of Tectonic Disruption. Only part of the ability is a projectile. While the effect is fully prevented by blocking the missile (e.g. with Unbreakable and Wind Wall), the missile may not be destroyed visually. The area of effect indicator appears at the end of the cast time.
  - It will persist even if the cast cancels (e.g. Vel'Koz dies before cast time completes) despite the projectile not firing. (Braum E Unbreakable → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Concussive Blows's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 4. Maokai (net +0.88)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 1.4 s; Tectonic Disruption takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Vel'Koz E Tectonic Disruption)
- **0.33** untargetable: Twisted Advance makes Maokai untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 1.4 s; Life Form Disintegration Ray lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Bramble Smash's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 400 units farther than Maokai's (525 vs 125 attack range).

#### 5. Yasuo (net +0.87)

- **0.29** projectile block: Wind Wall blocks Vel'Koz's Plasma Fission, a projectile. Wind Wall for 4 s, long enough to use ahead of Plasma Fission. (Yasuo W Wind Wall → Vel'Koz Q Plasma Fission)
- **0.28** interrupt: Last Breath's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Last Breath must land during the channel. (Yasuo R Last Breath → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Steel Tempest's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Steel Tempest must land during the channel. (Yasuo Q Steel Tempest → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 6. Rek'Sai (net +0.85)

- **0.55** untargetable: Void Rush makes Rek'Sai untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 1.5 s, long enough to use ahead of Life Form Disintegration Ray. (Rek'Sai R Void Rush → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Void Rush makes Rek'Sai untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 1.5 s, long enough to use ahead of Tectonic Disruption. (Rek'Sai R Void Rush → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Unburrow's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Rek'Sai's (525 vs 175 attack range).

#### 7. Bard (net +0.79)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 2.5 s, long enough to use ahead of Life Form Disintegration Ray. (Bard R Tempered Fate → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 2.5 s, long enough to use ahead of Tectonic Disruption. (Bard R Tempered Fate → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Tempered Fate's stasis interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Tempered Fate must land during the channel. (Bard R Tempered Fate → Vel'Koz R Life Form Disintegration Ray)

#### 8. Lissandra (net +0.79)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 2.5 s, long enough to use ahead of Life Form Disintegration Ray. (Lissandra R Frozen Tomb → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 2.5 s, long enough to use ahead of Tectonic Disruption. (Lissandra R Frozen Tomb → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Frozen Tomb's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Frozen Tomb must land during the channel. (Lissandra R Frozen Tomb → Vel'Koz R Life Form Disintegration Ray)

#### 9. Zaahen (net +0.78)

- **0.33** cc immunity: Grim Deliverance makes Zaahen immune to Vel'Koz's Tectonic Disruption (airborne, stun). Immune for ?; Tectonic Disruption takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Dreaded Return's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: The Darkin Glaive's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Zaahen's (525 vs 175 attack range).

#### 10. K'Sante (net +0.78)

- **0.28** interrupt: All Out's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). All Out must land during the channel. (K'Sante R All Out → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Ntofo Strikes's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Path Maker's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Path Maker must land during the channel. (K'Sante W Path Maker → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 375 units farther than K'Sante's (525 vs 150 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.24 | 1.40 | 0.16 |  |
| 2 | Fizz | +1.03 | 1.15 | 0.12 |  |
| 3 | Braum | +0.90 | 1.17 | 0.27 | projectile block (Unbreakable) |
| 4 | Maokai | +0.88 | 1.15 | 0.27 |  |
| 5 | Yasuo | +0.87 | 1.03 | 0.16 |  |
| 6 | Rek'Sai | +0.85 | 1.01 | 0.16 |  |
| 7 | Bard | +0.79 | 0.79 | 0.00 |  |
| 8 | Lissandra | +0.79 | 0.79 | 0.00 |  |
| 9 | Zaahen | +0.78 | 0.94 | 0.16 |  |
| 10 | K'Sante | +0.78 | 0.91 | 0.13 |  |
| 11 | Nocturne | +0.71 | 0.98 | 0.27 |  |
| 12 | Camille | +0.71 | 0.84 | 0.13 |  |
| 13 | Lulu | +0.69 | 0.69 | 0.00 |  |
| 14 | Kled | +0.65 | 0.74 | 0.09 |  |
| 15 | Anivia | +0.65 | 0.65 | 0.00 |  |
| 16 | Heimerdinger | +0.65 | 0.65 | 0.00 |  |
| 17 | Milio | +0.65 | 0.65 | 0.00 |  |
| 18 | Vladimir | +0.64 | 0.82 | 0.18 |  |
| 19 | Xayah | +0.64 | 0.64 | 0.00 |  |
| 20 | Alistar | +0.63 | 0.90 | 0.27 |  |
| 21 | Udyr | +0.62 | 0.89 | 0.27 |  |
| 22 | Evelynn | +0.60 | 0.78 | 0.18 |  |
| 23 | Shaco | +0.60 | 0.78 | 0.18 |  |
| 24 | Fiora | +0.57 | 0.82 | 0.25 |  |
| 25 | Sejuani | +0.57 | 0.82 | 0.25 |  |
| 26 | Malzahar | +0.56 | 0.96 | 0.40 |  |
| 27 | Gnar | +0.56 | 0.56 | 0.00 |  |
| 28 | Tristana | +0.56 | 0.56 | 0.00 |  |
| 29 | Viktor | +0.56 | 0.56 | 0.00 |  |
| 30 | Kayle | +0.55 | 0.55 | 0.00 |  |
| 31 | Morgana | +0.53 | 0.63 | 0.10 |  |
| 32 | Thresh | +0.53 | 0.56 | 0.03 |  |
| 33 | Nami | +0.52 | 0.52 | 0.00 |  |
| 34 | Yone | +0.51 | 0.63 | 0.12 |  |
| 35 | Renata Glasc | +0.51 | 0.51 | 0.00 |  |
| 36 | Sivir | +0.51 | 0.51 | 0.00 |  |
| 37 | Seraphine | +0.50 | 0.50 | 0.00 |  |
| 38 | Aurora | +0.48 | 0.48 | 0.00 |  |
| 39 | Xin Zhao | +0.45 | 0.68 | 0.23 |  |
| 40 | Urgot | +0.44 | 0.56 | 0.12 |  |
| 41 | Rakan | +0.44 | 0.54 | 0.10 |  |
| 42 | Aurelion Sol | +0.44 | 0.52 | 0.08 |  |
| 43 | Samira | +0.44 | 0.44 | 0.00 |  |
| 44 | Gwen | +0.43 | 0.68 | 0.25 |  |
| 45 | Ornn | +0.43 | 0.59 | 0.16 |  |
| 46 | Ashe | +0.42 | 0.42 | 0.00 |  |
| 47 | Mel | +0.42 | 0.42 | 0.00 |  |
| 48 | Yuumi | +0.39 | 0.87 | 0.48 |  |
| 49 | Annie | +0.39 | 0.39 | 0.00 |  |
| 50 | Kalista | +0.39 | 0.39 | 0.00 |  |
| 51 | Riven | +0.38 | 0.56 | 0.18 |  |
| 52 | Master Yi | +0.37 | 0.83 | 0.46 |  |
| 53 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 54 | Vex | +0.35 | 0.35 | 0.00 |  |
| 55 | Sett | +0.33 | 0.60 | 0.27 |  |
| 56 | Nilah | +0.33 | 0.53 | 0.20 |  |
| 57 | Blitzcrank | +0.31 | 0.84 | 0.53 |  |
| 58 | Taliyah | +0.30 | 0.78 | 0.48 |  |
| 59 | Rammus | +0.29 | 0.83 | 0.54 |  |
| 60 | Leona | +0.29 | 0.56 | 0.27 |  |
| 61 | Zed | +0.29 | 0.47 | 0.18 |  |
| 62 | Ahri | +0.28 | 0.28 | 0.00 |  |
| 63 | Brand | +0.28 | 0.28 | 0.00 |  |
| 64 | Cassiopeia | +0.28 | 0.28 | 0.00 |  |
| 65 | Draven | +0.28 | 0.28 | 0.00 |  |
| 66 | Elise | +0.28 | 0.28 | 0.00 |  |
| 67 | Hwei | +0.28 | 0.28 | 0.00 |  |
| 68 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 69 | Kennen | +0.28 | 0.28 | 0.00 |  |
| 70 | Orianna | +0.28 | 0.28 | 0.00 |  |
| 71 | Soraka | +0.28 | 0.28 | 0.00 |  |
| 72 | Swain | +0.28 | 0.28 | 0.00 |  |
| 73 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 74 | Vayne | +0.28 | 0.28 | 0.00 |  |
| 75 | Veigar | +0.28 | 0.28 | 0.00 |  |
| 76 | Ziggs | +0.28 | 0.28 | 0.00 |  |
| 77 | Zilean | +0.28 | 0.28 | 0.00 |  |
| 78 | Zoe | +0.28 | 0.28 | 0.00 |  |
| 79 | Viego | +0.27 | 0.60 | 0.33 |  |
| 80 | Azir | +0.26 | 0.26 | 0.00 |  |
| 81 | Neeko | +0.26 | 0.26 | 0.00 |  |
| 82 | Zyra | +0.26 | 0.26 | 0.00 |  |
| 83 | Amumu | +0.25 | 0.52 | 0.27 |  |
| 84 | Pyke | +0.24 | 0.56 | 0.32 |  |
| 85 | Sona | +0.24 | 0.24 | 0.00 |  |
| 86 | Sion | +0.21 | 0.81 | 0.60 |  |
| 87 | Malphite | +0.19 | 0.46 | 0.27 |  |
| 88 | Volibear | +0.18 | 0.35 | 0.17 |  |
| 89 | Jarvan IV | +0.18 | 0.30 | 0.12 |  |
| 90 | Kayn | +0.17 | 0.78 | 0.61 |  |
| 91 | Sylas | +0.16 | 0.28 | 0.12 |  |
| 92 | Jax | +0.15 | 0.42 | 0.27 |  |
| 93 | Briar | +0.15 | 0.28 | 0.13 |  |
| 94 | Gragas | +0.13 | 0.56 | 0.43 |  |
| 95 | Zac | +0.12 | 0.82 | 0.70 |  |
| 96 | Janna | +0.12 | 0.52 | 0.40 |  |
| 97 | Hecarim | +0.12 | 0.28 | 0.16 |  |
| 98 | Senna | +0.12 | 0.12 | 0.00 |  |
| 99 | Tahm Kench | +0.11 | 0.84 | 0.73 |  |
| 100 | Fiddlesticks | +0.11 | 0.56 | 0.45 |  |
| 101 | Bel'Veth | +0.11 | 0.28 | 0.17 |  |
| 102 | Rengar | +0.10 | 0.63 | 0.53 |  |
| 103 | Lee Sin | +0.10 | 0.28 | 0.18 |  |
| 104 | Wukong | +0.10 | 0.26 | 0.16 |  |
| 105 | Lillia | +0.10 | 0.23 | 0.13 |  |
| 106 | Garen | +0.09 | 0.56 | 0.47 |  |
| 107 | Quinn | +0.09 | 0.28 | 0.19 |  |
| 108 | Aphelios | +0.09 | 0.09 | 0.00 |  |
| 109 | Shyvana | +0.07 | 0.32 | 0.25 |  |
| 110 | Irelia | +0.06 | 0.28 | 0.22 |  |
| 111 | Ambessa | +0.06 | 0.24 | 0.18 |  |
| 112 | Aatrox | +0.05 | 0.28 | 0.23 |  |
| 113 | Nautilus | +0.05 | 0.28 | 0.23 |  |
| 114 | Qiyana | +0.05 | 0.22 | 0.17 |  |
| 115 | Warwick | +0.03 | 0.86 | 0.83 |  |
| 116 | Cho'Gath | +0.03 | 0.56 | 0.53 |  |
| 117 | Diana | +0.03 | 0.28 | 0.25 |  |
| 118 | Kassadin | +0.03 | 0.28 | 0.25 |  |
| 119 | Vi | +0.02 | 0.58 | 0.56 |  |
| 120 | Renekton | +0.01 | 0.28 | 0.27 |  |
| 121 | Galio | 0.00 | 0.76 | 0.76 |  |
| 122 | Gangplank | 0.00 | 0.53 | 0.53 |  |
| 123 | Corki | 0.00 | 0.00 | 0.00 |  |
| 124 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 125 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 126 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 127 | Karma | 0.00 | 0.00 | 0.00 |  |
| 128 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 129 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 130 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 131 | Lux | 0.00 | 0.00 | 0.00 |  |
| 132 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 133 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 134 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 135 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 136 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 137 | Xerath | -0.04 | 0.28 | 0.32 |  |
| 138 | Graves | -0.04 | 0.00 | 0.04 |  |
| 139 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 140 | Twisted Fate | -0.07 | 0.28 | 0.35 |  |
| 141 | Shen | -0.08 | 0.55 | 0.63 |  |
| 142 | Varus | -0.11 | 0.00 | 0.11 |  |
| 143 | Olaf | -0.12 | 0.41 | 0.53 |  |
| 144 | Mordekaiser | -0.13 | 0.34 | 0.47 |  |
| 145 | Skarner | -0.14 | 0.36 | 0.50 |  |
| 146 | Ivern | -0.15 | 0.00 | 0.15 |  |
| 147 | Akali | -0.18 | 0.00 | 0.18 |  |
| 148 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 149 | Talon | -0.18 | 0.00 | 0.18 |  |
| 150 | Darius | -0.19 | 0.28 | 0.47 |  |
| 151 | Trundle | -0.19 | 0.28 | 0.47 |  |
| 152 | Yorick | -0.19 | 0.28 | 0.47 |  |
| 153 | Illaoi | -0.20 | 0.07 | 0.27 |  |
| 154 | Taric | -0.22 | 0.28 | 0.50 |  |
| 155 | Poppy | -0.23 | 0.24 | 0.47 |  |
| 156 | Tryndamere | -0.23 | 0.00 | 0.23 |  |
| 157 | Pantheon | -0.25 | 0.41 | 0.66 |  |
| 158 | Singed | -0.25 | 0.28 | 0.53 |  |
| 159 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 160 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 161 | Locke | -0.27 | 0.00 | 0.27 |  |
| 162 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 163 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 164 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 165 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 166 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 167 | Karthus | -0.38 | 0.00 | 0.38 |  |
| 168 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 169 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 170 | Katarina | -0.55 | 0.00 | 0.55 |  |
| 171 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 172 | Nunu & Willump | -0.64 | 0.38 | 1.02 |  |
