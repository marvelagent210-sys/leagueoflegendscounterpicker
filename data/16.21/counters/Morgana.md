# Counters to Morgana (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Morgana: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Morgana wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Morgana --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.90 |
| 2 | Graves | +0.86 | +1.00 | +1.00 | +1.00 | +0.46 | – | +0.03 |
| 3 | Zeri | +0.86 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.81 |
| 4 | Miss Fortune | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.46 |
| 5 | Zilean | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.48 |
| 6 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.38 |
| 7 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.93 |
| 8 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.05 |
| 9 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +0.85 | +0.35 |
| 10 | Aphelios | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.06 |
| 11 | Lucian | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.47 |
| 12 | Heimerdinger | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.04 |
| 13 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.00 |
| 14 | Yunara | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.11 |
| 15 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.37 |
| 16 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.27 |
| 17 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.08 |
| 18 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.28 |
| 19 | Akshan | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.30 |
| 20 | Twitch | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +0.99 | −0.05 |
| 21 | Sona | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.22 |
| 22 | Samira | +0.82 | +1.00 | +1.00 | +0.98 | +0.23 | – | +0.12 |
| 23 | Jhin | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.01 |
| 24 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.24 |
| 25 | Cassiopeia | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.10 |
| 26 | Gnar | +0.82 | +1.00 | +1.00 | +0.88 | +0.17 | +1.00 | +0.26 |
| 27 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.04 |
| 28 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.09 |
| 29 | Urgot | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.10 |
| 30 | Rengar | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.37 |
| 31 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.24 |
| 32 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.04 |
| 33 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.54 |
| 34 | Draven | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.11 |
| 35 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +0.94 | +0.40 |
| 36 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.18 |
| 37 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.14 |
| 38 | Vel'Koz | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.09 |
| 39 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.07 |
| 40 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.04 |
| 41 | Zoe | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.01 |
| 42 | K'Sante | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.07 |
| 43 | Ezreal | +0.79 | +1.00 | +1.00 | +0.96 | +0.01 | +1.00 | +0.03 |
| 44 | Caitlyn | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.08 |
| 45 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.14 |
| 46 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.04 |
| 47 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.03 |
| 48 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.41 |
| 49 | Anivia | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.17 |
| 50 | Jinx | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.01 |
| 51 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.06 |
| 52 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.07 |
| 53 | Ziggs | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | +0.52 | +0.10 |
| 54 | Hwei | +0.77 | +0.97 | +0.90 | +1.00 | +0.04 | +1.00 | +0.01 |
| 55 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.11 |
| 56 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.08 |
| 57 | Swain | +0.77 | +0.98 | +1.00 | +1.00 | +0.06 | – | −0.25 |
| 58 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.08 |
| 59 | Kai'Sa | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.06 |
| 60 | Karma | +0.75 | +0.94 | +0.94 | +1.00 | +0.01 | – | −0.01 |
| 61 | Shyvana | +0.74 | +0.95 | +0.84 | +0.99 | −0.16 | +1.00 | +0.30 |
| 62 | Gangplank | +0.73 | +1.00 | +0.67 | +1.00 | −0.02 | +1.00 | +0.35 |
| 63 | Varus | +0.71 | +0.84 | +0.75 | +1.00 | +0.08 | +1.00 | −0.05 |
| 64 | Viktor | +0.70 | +1.00 | +1.00 | +0.70 | −0.01 | – | −0.09 |
| 65 | Kindred | +0.69 | +1.00 | +0.62 | +1.00 | +0.15 | – | −0.10 |
| 66 | Master Yi | +0.69 | +1.00 | +1.00 | +0.20 | +0.15 | +1.00 | +0.56 |
| 67 | Kayn | +0.67 | +0.82 | +0.84 | +1.00 | −0.09 | +0.82 | −0.39 |
| 68 | Nami | +0.66 | +1.00 | +1.00 | +0.22 | +0.10 | +1.00 | −0.06 |
| 69 | Soraka | +0.65 | +1.00 | +0.45 | +0.98 | +0.02 | +1.00 | −0.10 |
| 70 | Milio | +0.64 | +1.00 | +1.00 | +0.21 | +0.24 | – | −0.02 |
| 71 | Brand | +0.63 | +0.78 | +0.72 | +1.00 | −0.01 | +0.68 | −0.13 |
| 72 | Zed | +0.63 | +1.00 | +1.00 | +1.00 | −0.16 | −1.00 | +1.00 |
| 73 | Veigar | +0.61 | +1.00 | +0.84 | +0.28 | −0.02 | +1.00 | −0.08 |
| 74 | Volibear | +0.61 | +0.80 | +0.88 | +0.80 | −0.20 | +0.53 | +0.05 |
| 75 | Sett | +0.58 | +0.17 | +1.00 | +1.00 | −0.15 | +1.00 | +0.30 |
| 76 | Gragas | +0.57 | +0.64 | +0.64 | +1.00 | −0.08 | +0.59 | +0.11 |
| 77 | Senna | +0.54 | +1.00 | +1.00 | −0.33 | +0.08 | +1.00 | −0.16 |
| 78 | Ryze | +0.50 | +1.00 | −0.01 | +0.80 | −0.01 | +1.00 | −0.12 |
| 79 | Tahm Kench | +0.42 | +0.15 | +0.69 | +0.97 | −0.12 | +0.47 | −0.15 |
| 80 | Syndra | +0.41 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | +0.11 |
| 81 | Janna | +0.40 | +1.00 | +1.00 | −1.00 | +0.03 | +1.00 | −0.00 |
| 82 | Darius | +0.40 | +1.00 | +0.94 | −0.63 | +0.01 | +0.32 | +0.09 |
| 83 | Renata Glasc | +0.38 | +1.00 | +1.00 | −1.00 | +0.06 | +0.69 | −0.04 |
| 84 | Mel | +0.35 | +0.07 | +0.07 | +1.00 | +0.03 | +1.00 | +0.17 |
| 85 | Elise | +0.34 | +0.47 | +0.50 | +1.00 | +0.01 | −0.99 | −0.11 |
| 86 | Seraphine | +0.32 | +0.71 | +0.71 | −0.28 | +0.01 | – | −0.14 |
| 87 | Trundle | +0.31 | +1.00 | −0.38 | +1.00 | −0.27 | −0.27 | +0.47 |
| 88 | Bel'Veth | +0.30 | +0.69 | +1.00 | −0.91 | −0.05 | +1.00 | −0.70 |
| 89 | Teemo | +0.29 | +0.35 | −0.24 | +1.00 | +0.06 | – | +0.54 |
| 90 | Renekton | +0.26 | +0.52 | +0.55 | −0.01 | −0.07 | +0.05 | +0.02 |
| 91 | Nidalee | +0.24 | +0.03 | +0.03 | +1.00 | +0.06 | – | −0.10 |
| 92 | Gwen | +0.21 | +1.00 | +1.00 | −0.87 | −0.20 | −0.97 | +0.24 |
| 93 | Vladimir | +0.20 | −1.00 | +1.00 | +1.00 | −0.16 | – | +0.11 |
| 94 | Shaco | +0.19 | +1.00 | −1.00 | +1.00 | −0.07 | +0.00 | +0.02 |
| 95 | Kled | +0.19 | −0.26 | +0.34 | +1.00 | −0.03 | −0.32 | +0.12 |
| 96 | Yasuo | +0.19 | +0.97 | −1.00 | +0.51 | −0.06 | +0.97 | +0.13 |
| 97 | Garen | +0.19 | +1.00 | −1.00 | +1.00 | −0.08 | −0.03 | +0.03 |
| 98 | Lillia | +0.19 | +0.02 | +0.02 | +0.62 | −0.06 | +0.63 | −0.00 |
| 99 | LeBlanc | +0.18 | +0.17 | +0.65 | −0.21 | −0.01 | – | −0.06 |
| 100 | Riven | +0.15 | +1.00 | −1.00 | +1.00 | +0.25 | −1.00 | +0.24 |
| 101 | Ahri | +0.14 | −0.28 | +0.86 | −0.40 | +0.00 | +0.68 | +0.04 |
| 102 | Naafiri | +0.11 | −1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.00 |
| 103 | Wukong | +0.11 | −1.00 | +1.00 | +0.00 | +0.01 | +1.00 | +0.23 |
| 104 | Warwick | +0.10 | −1.00 | +1.00 | +1.00 | +0.08 | −1.00 | −0.24 |
| 105 | Rek'Sai | +0.08 | +1.00 | −1.00 | +1.00 | −0.17 | −0.99 | +0.03 |
| 106 | Zyra | +0.03 | +0.25 | +0.03 | −0.17 | +0.08 | −0.12 | −0.07 |
| 107 | Fizz | −0.00 | −0.78 | +1.00 | −0.59 | −0.29 | +1.00 | +0.09 |
| 108 | Karthus | −0.03 | −0.10 | +0.00 | +0.00 | −0.05 | – | +0.02 |
| 109 | Zac | −0.09 | −0.03 | −0.19 | +0.06 | −0.28 | +0.07 | −0.27 |
| 110 | Maokai | −0.10 | −0.97 | +1.00 | −0.97 | −0.07 | +1.00 | −0.05 |
| 111 | Viego | −0.11 | −1.00 | +1.00 | −1.00 | −0.18 | +1.00 | +0.35 |
| 112 | Ornn | −0.16 | −0.21 | −0.24 | −0.13 | −0.07 | −0.15 | −0.03 |
| 113 | Vex | −0.17 | −0.01 | −0.02 | −0.48 | +0.03 | −0.77 | +0.03 |
| 114 | Aurelion Sol | −0.18 | +0.03 | +0.03 | −1.00 | +0.02 | −0.01 | −0.03 |
| 115 | Irelia | −0.22 | −0.23 | −0.23 | −0.17 | −0.03 | −0.65 | −0.06 |
| 116 | Bard | −0.23 | +0.05 | +0.07 | −1.00 | −0.09 | – | −0.39 |
| 117 | Malzahar | −0.23 | +1.00 | −1.00 | −1.00 | −0.01 | – | −0.19 |
| 118 | Illaoi | −0.30 | −1.00 | −0.64 | +1.00 | −0.08 | −0.78 | +0.02 |
| 119 | Xin Zhao | −0.32 | −0.18 | −0.19 | −0.97 | −0.07 | +0.03 | −0.54 |
| 120 | Rammus | −0.34 | −0.91 | −0.90 | +1.00 | −0.12 | −0.88 | +0.42 |
| 121 | Lux | −0.37 | −0.36 | −0.35 | −0.96 | −0.01 | +0.01 | −0.02 |
| 122 | Taric | −0.40 | −0.27 | −0.67 | −0.57 | −0.04 | −0.47 | +0.03 |
| 123 | Olaf | −0.40 | −1.00 | −1.00 | +1.00 | −0.13 | −1.00 | +0.28 |
| 124 | Akali | −0.52 | −0.36 | −0.94 | −0.48 | −0.04 | −1.00 | +0.04 |
| 125 | Tristana | −0.56 | −0.96 | −1.00 | −1.00 | +0.07 | +1.00 | +0.45 |
| 126 | Xerath | −0.57 | −1.00 | −0.70 | −0.45 | −0.02 | – | +0.12 |
| 127 | Lissandra | −0.57 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.24 |
| 128 | Sion | −0.58 | −0.99 | −1.00 | +0.00 | +0.06 | −0.95 | +0.01 |
| 129 | Katarina | −0.60 | −0.56 | −1.00 | −0.56 | −0.07 | −0.99 | +0.14 |
| 130 | Rakan | −0.62 | −1.00 | −1.00 | +0.00 | −0.20 | −1.00 | +0.22 |
| 131 | Mordekaiser | −0.64 | −0.74 | −0.84 | −0.91 | −0.03 | −0.69 | +0.29 |
| 132 | Braum | −0.66 | −0.83 | −0.75 | −0.76 | −0.05 | −1.00 | −0.06 |
| 133 | Shen | −0.68 | −0.98 | −0.96 | −0.51 | −0.06 | −0.97 | +0.27 |
| 134 | Pantheon | −0.69 | −1.00 | −1.00 | −1.00 | −0.03 | +0.00 | +0.19 |
| 135 | Malphite | −0.70 | −0.96 | −0.95 | −0.80 | +0.07 | −0.95 | +0.39 |
| 136 | Diana | −0.70 | −0.95 | −0.85 | −0.82 | +0.14 | −0.96 | −0.27 |
| 137 | Rell | −0.70 | −0.92 | −0.88 | −0.93 | +0.11 | −0.88 | +0.05 |
| 138 | Lee Sin | −0.72 | −1.00 | −1.00 | −1.00 | −0.09 | −0.29 | +0.50 |
| 139 | Zaahen | −0.72 | −1.00 | −0.98 | −1.00 | +0.09 | −0.55 | +0.24 |
| 140 | Sivir | −0.74 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.60 |
| 141 | Sejuani | −0.75 | −0.98 | −0.96 | −1.00 | +0.00 | −0.77 | +0.14 |
| 142 | Kassadin | −0.77 | −0.98 | −0.98 | −1.00 | +0.08 | −1.00 | +0.13 |
| 143 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.13 |
| 144 | Cho'Gath | −0.78 | −0.94 | −0.95 | −0.94 | −0.10 | −0.94 | −0.16 |
| 145 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | +0.26 | −1.00 | −0.37 |
| 146 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.01 |
| 147 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.21 |
| 148 | Alistar | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.15 |
| 149 | Nilah | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.10 |
| 150 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.12 |
| 151 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.55 |
| 152 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.05 |
| 153 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.00 |
| 154 | Ambessa | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.34 |
| 155 | Singed | −0.80 | −1.00 | −1.00 | −0.92 | −0.24 | −1.00 | +0.29 |
| 156 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.34 |
| 157 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.28 |
| 158 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.19 |
| 159 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.04 |
| 160 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.12 |
| 161 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.07 |
| 162 | Amumu | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.19 |
| 163 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.30 | – | +0.02 |
| 164 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.31 |
| 165 | Vi | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.23 |
| 166 | Leona | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.37 |
| 167 | Skarner | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.38 |
| 168 | Yone | −0.83 | −1.00 | −0.98 | −1.00 | −0.05 | −0.98 | −0.67 |
| 169 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.11 |
| 170 | Aatrox | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.00 |
| 171 | Nautilus | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.58 |
| 172 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | +0.02 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Morgana's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Morgana's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Morgana` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +0.80)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Morgana Q Dark Binding)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Morgana R Soul Shackles)
- Watch out: Black Shield makes Morgana immune to Yuumi's Final Chapter (slow).

#### 2. Master Yi (net +0.79)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. (Master Yi Q Alpha Strike → Morgana R Soul Shackles)
- **0.51** untargetable: Alpha Strike makes Master Yi untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. (Master Yi Q Alpha Strike → Morgana Q Dark Binding)
- **0.11** cleanse: Highlander cleanses Morgana's Soul Shackles (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove stun. (Master Yi R Highlander → Morgana R Soul Shackles)
- Watch out: Morgana's basic attacks reach 275 units farther than Master Yi's (450 vs 175 attack range).

#### 3. Vladimir (net +0.67)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Morgana's Soul Shackles. Untargetable for 2 s, long enough to use ahead of Soul Shackles. (Vladimir W Sanguine Pool → Morgana R Soul Shackles)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Morgana's Dark Binding. Untargetable for 2 s, long enough to use ahead of Dark Binding. (Vladimir W Sanguine Pool → Morgana Q Dark Binding)
- Watch out: Black Shield makes Morgana immune to Vladimir's Sanguine Pool (slow).

#### 4. Sivir (net +0.65)

- **0.51** spell shield: Spell Shield's spell shield blocks Morgana's Dark Binding. Spell shield for 1.5 s, long enough to use ahead of Dark Binding. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Morgana Q Dark Binding)
- **0.28** spell shield: Spell Shield's spell shield blocks part of Morgana's Soul Shackles. Spell shield for 1.5 s, long enough to use ahead of Soul Shackles. A spell shield blocks only the first enemy ability that reaches it. Spell shield will block the tether's application and initial damage but not the aftereffects of one already applied. (Sivir E Spell Shield → Morgana R Soul Shackles)

#### 5. Kayle (net +0.61)

- **0.32** range: Kayle's basic attacks reach 175 units farther than Morgana's (625 vs 450 attack range). Morgana has no dash or blink to close the gap. (Kayle basic attacks → Morgana basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Morgana's Soul Shackles (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Soul Shackles. (Kayle R Divine Judgment → Morgana R Soul Shackles)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Morgana's Dark Binding (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Dark Binding. (Kayle R Divine Judgment → Morgana Q Dark Binding)
- Watch out: Black Shield makes Morgana immune to Kayle's Radiant Blast (slow).

#### 6. Zed (net +0.51)

- **0.55** untargetable: Death Mark makes Zed untargetable, dodging Morgana's Soul Shackles. Untargetable for 0.6 s; Soul Shackles takes 0.35 s to land, enough to react. (Zed R Death Mark → Morgana R Soul Shackles)
- **0.32** untargetable: Death Mark makes Zed untargetable, dodging Morgana's Dark Binding. Untargetable for 0.6 s; Dark Binding takes 1.33 s to land, enough to react. (Zed R Death Mark → Morgana Q Dark Binding)
- Watch out: Morgana's basic attacks reach 325 units farther than Zed's (450 vs 125 attack range).

#### 7. Gwen (net +0.49)

- **0.55** untargetable: Hallowed Mist makes Gwen untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Morgana R Soul Shackles)
- **0.51** untargetable: Hallowed Mist makes Gwen untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Morgana Q Dark Binding)
- Watch out: Morgana's basic attacks reach 300 units farther than Gwen's (450 vs 150 attack range).

#### 8. Aurora (net +0.46)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Morgana's Soul Shackles. Untargetable for 0.4 s; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Morgana R Soul Shackles)
- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Morgana's Dark Binding. Untargetable for 0.4 s; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Morgana Q Dark Binding)
- **0.14** range: Aurora's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range). Morgana has no dash or blink to close the gap. (Aurora basic attacks → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Aurora's Between Worlds (slow).

#### 9. Xayah (net +0.36)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Morgana's Soul Shackles. Untargetable for 1.5 s, long enough to use ahead of Soul Shackles. (Xayah R Featherstorm → Morgana R Soul Shackles)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Morgana's Dark Binding. Untargetable for 1.5 s, long enough to use ahead of Dark Binding. (Xayah R Featherstorm → Morgana Q Dark Binding)
- **0.14** range: Xayah's basic attacks reach 75 units farther than Morgana's (525 vs 450 attack range). Morgana has no dash or blink to close the gap. (Xayah basic attacks → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Xayah's Bladecaller (root).

#### 10. Fiora (net +0.32)

- **0.65** parry: Riposte parries Morgana's Soul Shackles and stuns back. Parry for 0.75 s; Soul Shackles takes 0.35 s to land, enough to react. Negating Soul Shackles's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Morgana R Soul Shackles)
- **0.64** parry: Riposte parries Morgana's Dark Binding and stuns back. Parry for 0.75 s; Dark Binding takes 1.33 s to land, enough to react. Negating Dark Binding's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Morgana Q Dark Binding)
- **0.06** attack speed slow: Riposte cuts Morgana's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Fiora's Riposte (cripple, slow, stun).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +0.80 | 0.98 | 0.18 |  |
| 2 | Master Yi | +0.79 | 0.95 | 0.16 |  |
| 3 | Vladimir | +0.67 | 0.82 | 0.15 |  |
| 4 | Sivir | +0.65 | 0.65 | 0.00 |  |
| 5 | Kayle | +0.61 | 0.69 | 0.08 |  |
| 6 | Zed | +0.51 | 0.71 | 0.20 |  |
| 7 | Gwen | +0.49 | 0.81 | 0.32 |  |
| 8 | Aurora | +0.46 | 0.85 | 0.39 |  |
| 9 | Xayah | +0.36 | 0.85 | 0.49 |  |
| 10 | Fiora | +0.32 | 0.99 | 0.67 |  |
| 11 | Rek'Sai | +0.26 | 0.72 | 0.46 |  |
| 12 | Olaf | +0.25 | 0.72 | 0.47 |  |
| 13 | Samira | +0.22 | 0.57 | 0.35 | projectile block (Blade Whirl) |
| 14 | Milio | +0.17 | 0.71 | 0.54 |  |
| 15 | Corki | +0.16 | 0.16 | 0.00 |  |
| 16 | Ezreal | +0.16 | 0.16 | 0.00 |  |
| 17 | Mel | +0.15 | 0.67 | 0.52 | projectile block (Rebuttal) |
| 18 | Zeri | +0.14 | 0.22 | 0.08 |  |
| 19 | Udyr | +0.11 | 0.98 | 0.87 |  |
| 20 | Nidalee | +0.11 | 0.11 | 0.00 |  |
| 21 | Gangplank | +0.10 | 0.68 | 0.58 |  |
| 22 | Kayn | +0.09 | 0.72 | 0.63 |  |
| 23 | Yunara | +0.08 | 0.22 | 0.14 |  |
| 24 | Miss Fortune | +0.06 | 0.16 | 0.10 |  |
| 25 | Fizz | +0.03 | 0.98 | 0.95 |  |
| 26 | Kai'Sa | +0.03 | 0.14 | 0.11 |  |
| 27 | Twitch | +0.02 | 0.21 | 0.19 |  |
| 28 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 29 | Teemo | -0.02 | 0.31 | 0.33 |  |
| 30 | Smolder | -0.03 | 0.16 | 0.19 |  |
| 31 | Evelynn | -0.06 | 0.72 | 0.78 |  |
| 32 | Katarina | -0.07 | 0.12 | 0.19 |  |
| 33 | Kindred | -0.08 | 0.00 | 0.08 |  |
| 34 | Kog'Maw | -0.10 | 0.00 | 0.10 |  |
| 35 | Nocturne | -0.11 | 0.77 | 0.88 |  |
| 36 | Graves | -0.11 | 0.00 | 0.11 |  |
| 37 | Karthus | -0.11 | 0.00 | 0.11 |  |
| 38 | Akshan | -0.14 | 0.00 | 0.14 |  |
| 39 | Garen | -0.16 | 0.36 | 0.52 |  |
| 40 | Zaahen | -0.21 | 0.72 | 0.93 |  |
| 41 | Lissandra | -0.24 | 0.83 | 1.07 |  |
| 42 | Caitlyn | -0.24 | 0.36 | 0.60 |  |
| 43 | Nasus | -0.24 | 0.24 | 0.48 |  |
| 44 | Annie | -0.24 | 0.19 | 0.43 |  |
| 45 | Bard | -0.25 | 0.72 | 0.97 |  |
| 46 | Tryndamere | -0.26 | 0.00 | 0.26 |  |
| 47 | Twisted Fate | -0.28 | 0.16 | 0.44 |  |
| 48 | Rengar | -0.29 | 0.78 | 1.07 |  |
| 49 | Kennen | -0.29 | 0.14 | 0.43 |  |
| 50 | Illaoi | -0.29 | 0.00 | 0.29 |  |
| 51 | Akali | -0.30 | 0.00 | 0.30 |  |
| 52 | Shaco | -0.32 | 0.72 | 1.04 |  |
| 53 | Naafiri | -0.33 | 0.00 | 0.33 |  |
| 54 | Kalista | -0.34 | 0.65 | 0.99 |  |
| 55 | Talon | -0.34 | 0.00 | 0.34 |  |
| 56 | Braum | -0.35 | 0.87 | 1.22 | projectile block (Unbreakable) |
| 57 | LeBlanc | -0.37 | 0.08 | 0.45 |  |
| 58 | Locke | -0.37 | 0.00 | 0.37 |  |
| 59 | Elise | -0.38 | 0.16 | 0.54 |  |
| 60 | Zilean | -0.39 | 0.16 | 0.55 |  |
| 61 | Malzahar | -0.40 | 0.49 | 0.89 |  |
| 62 | Ryze | -0.40 | 0.12 | 0.52 |  |
| 63 | Brand | -0.40 | 0.11 | 0.51 |  |
| 64 | Pantheon | -0.41 | 0.41 | 0.82 |  |
| 65 | Tristana | -0.42 | 0.45 | 0.87 |  |
| 66 | Draven | -0.42 | 0.18 | 0.60 |  |
| 67 | Kassadin | -0.42 | 0.00 | 0.42 |  |
| 68 | Lux | -0.44 | 0.14 | 0.58 |  |
| 69 | Jax | -0.46 | 0.25 | 0.71 |  |
| 70 | Vex | -0.47 | 0.13 | 0.60 |  |
| 71 | Jinx | -0.47 | 0.11 | 0.58 |  |
| 72 | Dr. Mundo | -0.47 | 0.00 | 0.47 |  |
| 73 | Zoe | -0.49 | 0.16 | 0.65 |  |
| 74 | Ahri | -0.49 | 0.11 | 0.60 |  |
| 75 | Senna | -0.50 | 0.24 | 0.74 |  |
| 76 | Quinn | -0.50 | 0.14 | 0.64 |  |
| 77 | Maokai | -0.52 | 0.98 | 1.50 |  |
| 78 | Xerath | -0.52 | 0.10 | 0.62 |  |
| 79 | Kha'Zix | -0.52 | 0.00 | 0.52 |  |
| 80 | Vayne | -0.53 | 0.21 | 0.74 |  |
| 81 | Veigar | -0.53 | 0.12 | 0.65 |  |
| 82 | Vel'Koz | -0.53 | 0.10 | 0.63 |  |
| 83 | Swain | -0.54 | 0.08 | 0.62 |  |
| 84 | Lulu | -0.55 | 0.40 | 0.95 |  |
| 85 | Varus | -0.56 | 0.29 | 0.85 |  |
| 86 | Ashe | -0.56 | 0.27 | 0.83 |  |
| 87 | Jhin | -0.57 | 0.13 | 0.70 |  |
| 88 | Rumble | -0.57 | 0.00 | 0.57 |  |
| 89 | Sona | -0.59 | 0.21 | 0.80 |  |
| 90 | Ekko | -0.59 | 0.00 | 0.59 |  |
| 91 | Jayce | -0.59 | 0.00 | 0.59 |  |
| 92 | Syndra | -0.60 | 0.11 | 0.71 |  |
| 93 | Kled | -0.61 | 0.68 | 1.29 |  |
| 94 | Soraka | -0.61 | 0.13 | 0.74 |  |
| 95 | Sion | -0.64 | 0.73 | 1.37 |  |
| 96 | Alistar | -0.64 | 0.57 | 1.21 |  |
| 97 | Ziggs | -0.65 | 0.13 | 0.78 |  |
| 98 | Yasuo | -0.67 | 0.66 | 1.33 | projectile block (Wind Wall) |
| 99 | Viktor | -0.67 | 0.12 | 0.79 |  |
| 100 | Bel'Veth | -0.67 | 0.00 | 0.67 |  |
| 101 | Karma | -0.68 | 0.08 | 0.76 |  |
| 102 | Renekton | -0.68 | 0.00 | 0.68 |  |
| 103 | Warwick | -0.70 | 0.72 | 1.42 |  |
| 104 | Heimerdinger | -0.70 | 0.16 | 0.86 |  |
| 105 | Ivern | -0.70 | 0.00 | 0.70 |  |
| 106 | Shen | -0.71 | 0.24 | 0.95 |  |
| 107 | Nilah | -0.71 | 0.22 | 0.93 |  |
| 108 | Fiddlesticks | -0.71 | 0.00 | 0.71 |  |
| 109 | Azir | -0.74 | 0.10 | 0.84 |  |
| 110 | Orianna | -0.74 | 0.10 | 0.84 |  |
| 111 | Irelia | -0.76 | 0.00 | 0.76 |  |
| 112 | Anivia | -0.77 | 0.18 | 0.95 |  |
| 113 | Camille | -0.79 | 0.72 | 1.51 |  |
| 114 | Aatrox | -0.79 | 0.00 | 0.79 |  |
| 115 | Hwei | -0.81 | 0.11 | 0.92 |  |
| 116 | Singed | -0.82 | 0.18 | 1.00 |  |
| 117 | Cassiopeia | -0.83 | 0.11 | 0.94 |  |
| 118 | Mordekaiser | -0.83 | 0.06 | 0.89 |  |
| 119 | Aphelios | -0.84 | 0.25 | 1.09 |  |
| 120 | Xin Zhao | -0.86 | 0.36 | 1.22 |  |
| 121 | Sylas | -0.90 | 0.00 | 0.90 |  |
| 122 | Lillia | -0.92 | 0.00 | 0.92 |  |
| 123 | Zyra | -0.94 | 0.15 | 1.09 |  |
| 124 | Nami | -0.94 | 0.11 | 1.05 |  |
| 125 | Thresh | -0.94 | 0.00 | 0.94 |  |
| 126 | Cho'Gath | -0.95 | 0.00 | 0.95 |  |
| 127 | Janna | -0.96 | 0.18 | 1.14 |  |
| 128 | Taric | -0.96 | 0.00 | 0.96 |  |
| 129 | Yorick | -0.97 | 0.00 | 0.97 |  |
| 130 | Renata Glasc | -0.98 | 0.19 | 1.17 |  |
| 131 | Seraphine | -0.98 | 0.11 | 1.09 |  |
| 132 | Diana | -0.98 | 0.00 | 0.98 |  |
| 133 | Lee Sin | -0.98 | 0.00 | 0.98 |  |
| 134 | Shyvana | -1.00 | 0.00 | 1.00 |  |
| 135 | Aurelion Sol | -1.03 | 0.11 | 1.14 |  |
| 136 | Trundle | -1.04 | 0.00 | 1.04 |  |
| 137 | Volibear | -1.04 | 0.00 | 1.04 |  |
| 138 | Neeko | -1.07 | 0.11 | 1.18 |  |
| 139 | Darius | -1.07 | 0.00 | 1.07 |  |
| 140 | Malphite | -1.09 | 0.16 | 1.25 |  |
| 141 | Gnar | -1.09 | 0.00 | 1.09 |  |
| 142 | Wukong | -1.11 | 0.00 | 1.11 |  |
| 143 | Ambessa | -1.17 | 0.00 | 1.17 |  |
| 144 | Nunu & Willump | -1.18 | 0.17 | 1.35 |  |
| 145 | Rakan | -1.25 | 0.00 | 1.25 |  |
| 146 | Riven | -1.25 | 0.00 | 1.25 |  |
| 147 | Rammus | -1.26 | 0.24 | 1.50 |  |
| 148 | Urgot | -1.28 | 0.00 | 1.28 |  |
| 149 | Pyke | -1.29 | 0.00 | 1.29 |  |
| 150 | Taliyah | -1.31 | 0.10 | 1.41 |  |
| 151 | Poppy | -1.32 | 0.00 | 1.32 |  |
| 152 | Skarner | -1.35 | 0.07 | 1.42 |  |
| 153 | Jarvan IV | -1.35 | 0.00 | 1.35 |  |
| 154 | Yone | -1.36 | 0.00 | 1.36 |  |
| 155 | Qiyana | -1.37 | 0.00 | 1.37 |  |
| 156 | Tahm Kench | -1.37 | 0.00 | 1.37 |  |
| 157 | Blitzcrank | -1.38 | 0.00 | 1.38 |  |
| 158 | Nautilus | -1.39 | 0.00 | 1.39 |  |
| 159 | Leona | -1.41 | 0.00 | 1.41 |  |
| 160 | Amumu | -1.44 | 0.00 | 1.44 |  |
| 161 | Vi | -1.44 | 0.00 | 1.44 |  |
| 162 | Zac | -1.45 | 0.00 | 1.45 |  |
| 163 | Gragas | -1.46 | 0.00 | 1.46 |  |
| 164 | Sett | -1.46 | 0.00 | 1.46 |  |
| 165 | Briar | -1.51 | 0.00 | 1.51 |  |
| 166 | Hecarim | -1.51 | 0.00 | 1.51 |  |
| 167 | Sejuani | -1.53 | 0.00 | 1.53 |  |
| 168 | Viego | -1.53 | 0.00 | 1.53 |  |
| 169 | Ornn | -1.57 | 0.00 | 1.57 |  |
| 170 | K'Sante | -1.59 | 0.00 | 1.59 |  |
| 171 | Rell | -1.60 | 0.00 | 1.60 |  |
| 172 | Galio | -1.61 | 0.00 | 1.61 |  |
